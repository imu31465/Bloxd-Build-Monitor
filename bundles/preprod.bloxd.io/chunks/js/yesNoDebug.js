export const id = 102;
export const ids = [102];
export const modules = {
  7721: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      startYesNoDebug: () => LI
    });
    var pI = iI(19),
      rI = iI(7724),
      mI = iI(1746);
    const EI = 1e3,
      gI = 400,
      wI = 200,
      MI = new Set(["KeyX", "KeyY"]);

    function uI(II) {
      const JI = [II.shift && "shift", II.ctrl && "ctrl", II.alt && "alt", II.meta && "meta", II.caps && "caps"].filter(Boolean);
      return JI.length > 0 ? JI.join("+") : "none"
    }

    function xI(II) {
      return 0 === II.count ? "reqs=0" : `reqs=${II.count} top=${II.topBusy?"busy":"ready"}`
    }

    function kI(II) {
      if (!(II instanceof Element)) return null === II ? "none" : "window";
      const JI = II.tagName.toLowerCase(),
        iI = II.classList.item(0);
      return iI ? `${JI}.${iI}` : JI
    }
    const eI = 250;

    function PI(II) {
      return {
        code: II.code,
        key: II.key,
        shift: II.shiftKey,
        ctrl: II.ctrlKey,
        alt: II.altKey,
        meta: II.metaKey,
        caps: II.getModifierState("CapsLock"),
        repeat: II.repeat,
        trusted: II.isTrusted,
        target: kI(II.target),
        textEntry: (0, rI.e)(II.target) || DI(II.target),
        password: DI(II.target)
      }
    }

    function DI(II) {
      return II instanceof HTMLInputElement && "password" === II.type
    }

    function LI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const JI = II.document,
        iI = function(II) {
          let JI = 0,
            iI = 0,
            pI = Number.NEGATIVE_INFINITY,
            rI = !1;
          const mI = new Map,
            kI = iI => {
              JI < wI && (JI += 1, II.log(JI === wI ? `${iI} (last line this page)` : iI))
            },
            eI = () => {
              const JI = II.requests();
              return JI.count !== iI && (kI(`requests ${iI}->${JI.count}`), JI.count > iI && (rI = !1), 0 === JI.count && (pI = II.now()), iI = JI.count), JI
            },
            PI = () => eI().count > 0 || II.now() - pI <= EI,
            DI = () => {
              const II = [];
              let JI = 0;
              for (const [iI, pI] of mI) pI.textEntry ? JI += 1 : II.push(iI);
              return JI > 0 && II.push(`+${JI} in a text field`), II.length > 0 ? II.join(",") : "none"
            };
          return {
            keyDown: JI => {
              const iI = mI.get(JI.code);
              if (JI.repeat && iI) return iI.repeats += 1, null;
              if (mI.set(JI.code, {
                  at: II.now(),
                  repeats: JI.repeat ? 1 : 0,
                  textEntry: JI.textEntry
                }), !PI() || JI.textEntry && (JI.password || !MI.has(JI.code) || rI)) return null;
              JI.textEntry && (rI = !0);
              const pI = {
                  reachedWindow: !1,
                  prevented: !1
                },
                EI = II.requests(),
                {
                  locked: wI,
                  focused: LI,
                  active: XI
                } = II.page(),
                HI = JI.textEntry ? `${JI.code} in a text field` : `${JI.code} key=${JI.key}`,
                qI = DI();
              return II.defer((() => {
                kI(`down ${HI}${JI.textEntry?"":` mods=${uI(JI)}`} held=${qI}${JI.repeat?" repeat":""} trusted=${JI.trusted?1:0} target=${JI.target} active=${XI} locked=${wI?1:0} focused=${LI?1:0} ${xI(EI)} window=${pI.reachedWindow?1:0} prevented=${pI.prevented?1:0}`)
              })), MI.has(JI.code) && !JI.textEntry && EI.count > 0 && II.later((() => {
                const II = eI();
                kI(`after ${JI.code} reqs ${EI.count}->${II.count}${II.count>0?" top="+(II.topBusy?"busy":"ready"):""}`)
              }), gI), pI
            },
            keyUp: JI => {
              const iI = mI.get(JI.code);
              if (mI.delete(JI.code), !PI() || JI.textEntry || null !== iI && void 0 !== iI && iI.textEntry) return;
              const pI = JI.code,
                rI = iI ? ` after=${Math.round(II.now()-iI.at)}ms repeats=${iI.repeats}` : " (down unheard)";
              kI(`up ${pI}${rI} mods=${uI(JI)} held=${DI()}`)
            },
            published: JI => {
              PI() && kI(`publish ${JI} held=${DI()} ${xI(II.requests())}`)
            },
            pressOnRequest: () => {
              kI(`press on request held=${DI()} ${xI(eI())}`)
            },
            blur: () => {
              mI.size > 0 && PI() && kI(`blur held=${DI()}`), mI.clear()
            },
            Tx: () => {
              JI >= wI || eI()
            }
          }
        }({
          log: II => {
            (0, mI.k)("yesno", II)
          },
          now: () => II.performance.now(),
          page: () => ({
            locked: null !== JI.pointerLockElement,
            focused: JI.hasFocus(),
            active: kI(JI.activeElement)
          }),
          requests: () => function(II) {
            const JI = II.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              iI = JI.item(0);
            return {
              count: JI.length,
              topBusy: null !== iI && null !== iI.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(JI),
          defer: JI => {
            II.setTimeout(JI, 0)
          },
          later: (JI, iI) => {
            II.setTimeout(JI, iI)
          }
        }),
        rI = new WeakMap;
      II.addEventListener("keydown", (II => {
        if (!(II instanceof KeyboardEvent)) return;
        const JI = iI.keyDown(PI(II));
        JI && rI.set(II, JI)
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("keydown", (II => {
        const JI = rI.get(II);
        JI && (JI.reachedWindow = !0, JI.prevented = II.defaultPrevented)
      }), {
        passive: !0
      }), II.addEventListener("keyup", (II => {
        II instanceof KeyboardEvent && iI.keyUp(PI(II))
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("pointerdown", (II => {
        II.target instanceof Element && II.target.closest(".UiRequest") && iI.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), II.addEventListener("blur", (() => {
        iI.blur()
      }));
      for (const mI of ["XKeyPressed", "YKeyPressed"]) pI.p.subscribe(mI, (() => {
        iI.published(mI)
      }));
      return II.setInterval((() => {
        iI.Tx()
      }), eI), iI
    }
  },
  7724: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      e: () => EI,
      i: () => MI
    });
    var pI = iI(4343),
      rI = iI(4349);
    const mI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function EI(II) {
      return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !mI.has(II.type))
    }

    function gI(II) {
      let JI = null;
      const iI = iI => {
          const rI = EI(iI);
          rI !== JI && (JI = rI, II(pI.f.UiCapture, pI.t.Keyboard, 0, 0, rI ? pI.t.Keyboard : 0))
        },
        rI = II => {
          iI(II.target)
        },
        mI = II => {
          iI(II.relatedTarget)
        },
        gI = () => {
          iI(document.activeElement)
        },
        wI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", rI, wI), document.addEventListener("focusout", mI, wI), document.addEventListener("keydown", gI, wI), iI(document.activeElement), () => {
        document.removeEventListener("focusin", rI, wI), document.removeEventListener("focusout", mI, wI), document.removeEventListener("keydown", gI, wI)
      }
    }
    const wI = new Map;

    function MI(II, JI) {
      var iI;
      let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      wI.set(pI, (null !== (iI = wI.get(pI)) && void 0 !== iI ? iI : 0) & ~II | JI & II);
      let mI = 0;
      for (const rI of wI.values()) mI |= rI;
      return (0, rI.A)(II, mI & II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);