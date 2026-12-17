export const id = 102;
export const ids = [102];
export const modules = {
  7608: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      startYesNoDebug: () => xO
    });
    var TO = MO(18),
      SO = MO(7615),
      HO = MO(1687);
    const IO = 1e3,
      uO = 400,
      kO = 200,
      aO = new Set(["KeyX", "KeyY"]);

    function QO(OO) {
      const DO = [OO.shift && "shift", OO.ctrl && "ctrl", OO.alt && "alt", OO.meta && "meta", OO.caps && "caps"].filter(Boolean);
      return DO.length > 0 ? DO.join("+") : "none"
    }

    function LO(OO) {
      return 0 === OO.count ? "reqs=0" : `reqs=${OO.count} top=${OO.topBusy?"busy":"ready"}`
    }

    function gO(OO) {
      if (!(OO instanceof Element)) return null === OO ? "none" : "window";
      const DO = OO.tagName.toLowerCase(),
        MO = OO.classList.item(0);
      return MO ? `${DO}.${MO}` : DO
    }
    const zO = 250;

    function EO(OO) {
      return {
        code: OO.code,
        key: OO.key,
        shift: OO.shiftKey,
        ctrl: OO.ctrlKey,
        alt: OO.altKey,
        meta: OO.metaKey,
        caps: OO.getModifierState("CapsLock"),
        repeat: OO.repeat,
        trusted: OO.isTrusted,
        target: gO(OO.target),
        textEntry: (0, SO.h)(OO.target) || PO(OO.target),
        password: PO(OO.target)
      }
    }

    function PO(OO) {
      return OO instanceof HTMLInputElement && "password" === OO.type
    }

    function xO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const DO = OO.document,
        MO = function(OO) {
          let DO = 0,
            MO = 0,
            TO = Number.NEGATIVE_INFINITY,
            SO = !1;
          const HO = new Map,
            gO = MO => {
              DO < kO && (DO += 1, OO.log(DO === kO ? `${MO} (last line this page)` : MO))
            },
            zO = () => {
              const DO = OO.requests();
              return DO.count !== MO && (gO(`requests ${MO}->${DO.count}`), DO.count > MO && (SO = !1), 0 === DO.count && (TO = OO.now()), MO = DO.count), DO
            },
            EO = () => zO().count > 0 || OO.now() - TO <= IO,
            PO = () => {
              const OO = [];
              let DO = 0;
              for (const [MO, TO] of HO) TO.textEntry ? DO += 1 : OO.push(MO);
              return DO > 0 && OO.push(`+${DO} in a text field`), OO.length > 0 ? OO.join(",") : "none"
            };
          return {
            keyDown: DO => {
              const MO = HO.get(DO.code);
              if (DO.repeat && MO) return MO.repeats += 1, null;
              if (HO.set(DO.code, {
                  at: OO.now(),
                  repeats: DO.repeat ? 1 : 0,
                  textEntry: DO.textEntry
                }), !EO() || DO.textEntry && (DO.password || !aO.has(DO.code) || SO)) return null;
              DO.textEntry && (SO = !0);
              const TO = {
                  reachedWindow: !1,
                  prevented: !1
                },
                IO = OO.requests(),
                {
                  locked: kO,
                  focused: xO,
                  active: XO
                } = OO.page(),
                pO = DO.textEntry ? `${DO.code} in a text field` : `${DO.code} key=${DO.key}`,
                wO = PO();
              return OO.defer((() => {
                gO(`down ${pO}${DO.textEntry?"":` mods=${QO(DO)}`} held=${wO}${DO.repeat?" repeat":""} trusted=${DO.trusted?1:0} target=${DO.target} active=${XO} locked=${kO?1:0} focused=${xO?1:0} ${LO(IO)} window=${TO.reachedWindow?1:0} prevented=${TO.prevented?1:0}`)
              })), aO.has(DO.code) && !DO.textEntry && IO.count > 0 && OO.later((() => {
                const OO = zO();
                gO(`after ${DO.code} reqs ${IO.count}->${OO.count}${OO.count>0?" top="+(OO.topBusy?"busy":"ready"):""}`)
              }), uO), TO
            },
            keyUp: DO => {
              const MO = HO.get(DO.code);
              if (HO.delete(DO.code), !EO() || DO.textEntry || null !== MO && void 0 !== MO && MO.textEntry) return;
              const TO = DO.code,
                SO = MO ? ` after=${Math.round(OO.now()-MO.at)}ms repeats=${MO.repeats}` : " (down unheard)";
              gO(`up ${TO}${SO} mods=${QO(DO)} held=${PO()}`)
            },
            published: DO => {
              EO() && gO(`publish ${DO} held=${PO()} ${LO(OO.requests())}`)
            },
            pressOnRequest: () => {
              gO(`press on request held=${PO()} ${LO(zO())}`)
            },
            blur: () => {
              HO.size > 0 && EO() && gO(`blur held=${PO()}`), HO.clear()
            },
            fL: () => {
              DO >= kO || zO()
            }
          }
        }({
          log: OO => {
            (0, HO.f)("yesno", OO)
          },
          now: () => OO.performance.now(),
          page: () => ({
            locked: null !== DO.pointerLockElement,
            focused: DO.hasFocus(),
            active: gO(DO.activeElement)
          }),
          requests: () => function(OO) {
            const DO = OO.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              MO = DO.item(0);
            return {
              count: DO.length,
              topBusy: null !== MO && null !== MO.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(DO),
          defer: DO => {
            OO.setTimeout(DO, 0)
          },
          later: (DO, MO) => {
            OO.setTimeout(DO, MO)
          }
        }),
        SO = new WeakMap;
      OO.addEventListener("keydown", (OO => {
        if (!(OO instanceof KeyboardEvent)) return;
        const DO = MO.keyDown(EO(OO));
        DO && SO.set(OO, DO)
      }), {
        capture: !0,
        passive: !0
      }), OO.addEventListener("keydown", (OO => {
        const DO = SO.get(OO);
        DO && (DO.reachedWindow = !0, DO.prevented = OO.defaultPrevented)
      }), {
        passive: !0
      }), OO.addEventListener("keyup", (OO => {
        OO instanceof KeyboardEvent && MO.keyUp(EO(OO))
      }), {
        capture: !0,
        passive: !0
      }), OO.addEventListener("pointerdown", (OO => {
        OO.target instanceof Element && OO.target.closest(".UiRequest") && MO.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), OO.addEventListener("blur", (() => {
        MO.blur()
      }));
      for (const HO of ["XKeyPressed", "YKeyPressed"]) TO.k.subscribe(HO, (() => {
        MO.published(HO)
      }));
      return OO.setInterval((() => {
        MO.fL()
      }), zO), MO
    }
  },
  7615: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      h: () => IO,
      k: () => aO
    });
    var TO = MO(4205),
      SO = MO(4209);
    const HO = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function IO(OO) {
      return OO instanceof HTMLElement && (!!(OO.isContentEditable || OO instanceof HTMLTextAreaElement || OO instanceof HTMLSelectElement) || OO instanceof HTMLInputElement && !HO.has(OO.type))
    }

    function uO(OO) {
      let DO = null;
      const MO = MO => {
          const SO = IO(MO);
          SO !== DO && (DO = SO, OO(TO.i.UiCapture, TO.w.Keyboard, 0, 0, SO ? TO.w.Keyboard : 0))
        },
        SO = OO => {
          MO(OO.target)
        },
        HO = OO => {
          MO(OO.relatedTarget)
        },
        uO = () => {
          MO(document.activeElement)
        },
        kO = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", SO, kO), document.addEventListener("focusout", HO, kO), document.addEventListener("keydown", uO, kO), MO(document.activeElement), () => {
        document.removeEventListener("focusin", SO, kO), document.removeEventListener("focusout", HO, kO), document.removeEventListener("keydown", uO, kO)
      }
    }
    const kO = new Map;

    function aO(OO, DO) {
      var MO;
      let TO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      kO.set(TO, (null !== (MO = kO.get(TO)) && void 0 !== MO ? MO : 0) & ~OO | DO & OO);
      let HO = 0;
      for (const SO of kO.values()) HO |= SO;
      return (0, SO.w)(OO, HO & OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);