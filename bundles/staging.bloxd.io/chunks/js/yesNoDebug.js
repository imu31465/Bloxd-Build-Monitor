export const id = 102;
export const ids = [102];
export const modules = {
  7841: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      startYesNoDebug: () => aU
    });
    var nU = eU(22),
      FU = eU(7849),
      OU = eU(1731);
    const pU = 1e3,
      KU = 400,
      TU = 200,
      wU = new Set(["KeyX", "KeyY"]);

    function qU(UU) {
      const jU = [UU.shift && "shift", UU.ctrl && "ctrl", UU.alt && "alt", UU.meta && "meta", UU.caps && "caps"].filter(Boolean);
      return jU.length > 0 ? jU.join("+") : "none"
    }

    function uU(UU) {
      return 0 === UU.count ? "reqs=0" : `reqs=${UU.count} top=${UU.topBusy?"busy":"ready"}`
    }

    function AU(UU) {
      if (!(UU instanceof Element)) return null === UU ? "none" : "window";
      const jU = UU.tagName.toLowerCase(),
        eU = UU.classList.item(0);
      return eU ? `${jU}.${eU}` : jU
    }
    const lU = 250;

    function JU(UU) {
      return {
        code: UU.code,
        key: UU.key,
        shift: UU.shiftKey,
        ctrl: UU.ctrlKey,
        alt: UU.altKey,
        meta: UU.metaKey,
        caps: UU.getModifierState("CapsLock"),
        repeat: UU.repeat,
        trusted: UU.isTrusted,
        target: AU(UU.target),
        textEntry: (0, FU.f)(UU.target) || WU(UU.target),
        password: WU(UU.target)
      }
    }

    function WU(UU) {
      return UU instanceof HTMLInputElement && "password" === UU.type
    }

    function aU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const jU = UU.document,
        eU = function(UU) {
          let jU = 0,
            eU = 0,
            nU = Number.NEGATIVE_INFINITY,
            FU = !1;
          const OU = new Map,
            AU = eU => {
              jU < TU && (jU += 1, UU.log(jU === TU ? `${eU} (last line this page)` : eU))
            },
            lU = () => {
              const jU = UU.requests();
              return jU.count !== eU && (AU(`requests ${eU}->${jU.count}`), jU.count > eU && (FU = !1), 0 === jU.count && (nU = UU.now()), eU = jU.count), jU
            },
            JU = () => lU().count > 0 || UU.now() - nU <= pU,
            WU = () => {
              const UU = [];
              let jU = 0;
              for (const [eU, nU] of OU) nU.textEntry ? jU += 1 : UU.push(eU);
              return jU > 0 && UU.push(`+${jU} in a text field`), UU.length > 0 ? UU.join(",") : "none"
            };
          return {
            keyDown: jU => {
              const eU = OU.get(jU.code);
              if (jU.repeat && eU) return eU.repeats += 1, null;
              if (OU.set(jU.code, {
                  at: UU.now(),
                  repeats: jU.repeat ? 1 : 0,
                  textEntry: jU.textEntry
                }), !JU() || jU.textEntry && (jU.password || !wU.has(jU.code) || FU)) return null;
              jU.textEntry && (FU = !0);
              const nU = {
                  reachedWindow: !1,
                  prevented: !1
                },
                pU = UU.requests(),
                {
                  locked: TU,
                  focused: aU,
                  active: zU
                } = UU.page(),
                fU = jU.textEntry ? `${jU.code} in a text field` : `${jU.code} key=${jU.key}`,
                tU = WU();
              return UU.defer((() => {
                AU(`down ${fU}${jU.textEntry?"":` mods=${qU(jU)}`} held=${tU}${jU.repeat?" repeat":""} trusted=${jU.trusted?1:0} target=${jU.target} active=${zU} locked=${TU?1:0} focused=${aU?1:0} ${uU(pU)} window=${nU.reachedWindow?1:0} prevented=${nU.prevented?1:0}`)
              })), wU.has(jU.code) && !jU.textEntry && pU.count > 0 && UU.later((() => {
                const UU = lU();
                AU(`after ${jU.code} reqs ${pU.count}->${UU.count}${UU.count>0?" top="+(UU.topBusy?"busy":"ready"):""}`)
              }), KU), nU
            },
            keyUp: jU => {
              const eU = OU.get(jU.code);
              if (OU.delete(jU.code), !JU() || jU.textEntry || null !== eU && void 0 !== eU && eU.textEntry) return;
              const nU = jU.code,
                FU = eU ? ` after=${Math.round(UU.now()-eU.at)}ms repeats=${eU.repeats}` : " (down unheard)";
              AU(`up ${nU}${FU} mods=${qU(jU)} held=${WU()}`)
            },
            published: jU => {
              JU() && AU(`publish ${jU} held=${WU()} ${uU(UU.requests())}`)
            },
            pressOnRequest: () => {
              AU(`press on request held=${WU()} ${uU(lU())}`)
            },
            blur: () => {
              OU.size > 0 && JU() && AU(`blur held=${WU()}`), OU.clear()
            },
            yu: () => {
              jU >= TU || lU()
            }
          }
        }({
          log: UU => {
            (0, OU.h)("yesno", UU)
          },
          now: () => UU.performance.now(),
          page: () => ({
            locked: null !== jU.pointerLockElement,
            focused: jU.hasFocus(),
            active: AU(jU.activeElement)
          }),
          requests: () => function(UU) {
            const jU = UU.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              eU = jU.item(0);
            return {
              count: jU.length,
              topBusy: null !== eU && null !== eU.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(jU),
          defer: jU => {
            UU.setTimeout(jU, 0)
          },
          later: (jU, eU) => {
            UU.setTimeout(jU, eU)
          }
        }),
        FU = new WeakMap;
      UU.addEventListener("keydown", (UU => {
        if (!(UU instanceof KeyboardEvent)) return;
        const jU = eU.keyDown(JU(UU));
        jU && FU.set(UU, jU)
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("keydown", (UU => {
        const jU = FU.get(UU);
        jU && (jU.reachedWindow = !0, jU.prevented = UU.defaultPrevented)
      }), {
        passive: !0
      }), UU.addEventListener("keyup", (UU => {
        UU instanceof KeyboardEvent && eU.keyUp(JU(UU))
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("pointerdown", (UU => {
        UU.target instanceof Element && UU.target.closest(".UiRequest") && eU.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), UU.addEventListener("blur", (() => {
        eU.blur()
      }));
      for (const OU of ["XKeyPressed", "YKeyPressed"]) nU.m.subscribe(OU, (() => {
        eU.published(OU)
      }));
      return UU.setInterval((() => {
        eU.yu()
      }), lU), eU
    }
  },
  7849: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      f: () => pU,
      g: () => wU
    });
    var nU = eU(4301),
      FU = eU(4307);
    const OU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function pU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !OU.has(UU.type))
    }

    function KU(UU) {
      let jU = null;
      const eU = eU => {
          const FU = pU(eU);
          FU !== jU && (jU = FU, UU(nU.j.UiCapture, nU.x.Keyboard, 0, 0, FU ? nU.x.Keyboard : 0))
        },
        FU = UU => {
          eU(UU.target)
        },
        OU = UU => {
          eU(UU.relatedTarget)
        },
        KU = () => {
          eU(document.activeElement)
        },
        TU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", FU, TU), document.addEventListener("focusout", OU, TU), document.addEventListener("keydown", KU, TU), eU(document.activeElement), () => {
        document.removeEventListener("focusin", FU, TU), document.removeEventListener("focusout", OU, TU), document.removeEventListener("keydown", KU, TU)
      }
    }
    const TU = new Map;

    function wU(UU, jU) {
      var eU;
      let nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      TU.set(nU, (null !== (eU = TU.get(nU)) && void 0 !== eU ? eU : 0) & ~UU | jU & UU);
      let OU = 0;
      for (const FU of TU.values()) OU |= FU;
      return (0, FU.s)(UU, OU & UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);