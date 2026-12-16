export const id = 102;
export const ids = [102];
export const modules = {
  7648: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      startYesNoDebug: () => Zw
    });
    var Fw = Uw(25),
      Dw = Uw(7651),
      uw = Uw(1691);
    const jw = 1e3,
      pw = 400,
      ow = 200,
      Lw = new Set(["KeyX", "KeyY"]);

    function Kw(ww) {
      const Pw = [ww.shift && "shift", ww.ctrl && "ctrl", ww.alt && "alt", ww.meta && "meta", ww.caps && "caps"].filter(Boolean);
      return Pw.length > 0 ? Pw.join("+") : "none"
    }

    function tw(ww) {
      return 0 === ww.count ? "reqs=0" : `reqs=${ww.count} top=${ww.topBusy?"busy":"ready"}`
    }

    function ew(ww) {
      if (!(ww instanceof Element)) return null === ww ? "none" : "window";
      const Pw = ww.tagName.toLowerCase(),
        Uw = ww.classList.item(0);
      return Uw ? `${Pw}.${Uw}` : Pw
    }
    const Qw = 250;

    function hw(ww) {
      return {
        code: ww.code,
        key: ww.key,
        shift: ww.shiftKey,
        ctrl: ww.ctrlKey,
        alt: ww.altKey,
        meta: ww.metaKey,
        caps: ww.getModifierState("CapsLock"),
        repeat: ww.repeat,
        trusted: ww.isTrusted,
        target: ew(ww.target),
        textEntry: (0, Dw.c)(ww.target) || Ew(ww.target),
        password: Ew(ww.target)
      }
    }

    function Ew(ww) {
      return ww instanceof HTMLInputElement && "password" === ww.type
    }

    function Zw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Pw = ww.document,
        Uw = function(ww) {
          let Pw = 0,
            Uw = 0,
            Fw = Number.NEGATIVE_INFINITY,
            Dw = !1;
          const uw = new Map,
            ew = Uw => {
              Pw < ow && (Pw += 1, ww.log(Pw === ow ? `${Uw} (last line this page)` : Uw))
            },
            Qw = () => {
              const Pw = ww.requests();
              return Pw.count !== Uw && (ew(`requests ${Uw}->${Pw.count}`), Pw.count > Uw && (Dw = !1), 0 === Pw.count && (Fw = ww.now()), Uw = Pw.count), Pw
            },
            hw = () => Qw().count > 0 || ww.now() - Fw <= jw,
            Ew = () => {
              const ww = [];
              let Pw = 0;
              for (const [Uw, Fw] of uw) Fw.textEntry ? Pw += 1 : ww.push(Uw);
              return Pw > 0 && ww.push(`+${Pw} in a text field`), ww.length > 0 ? ww.join(",") : "none"
            };
          return {
            keyDown: Pw => {
              const Uw = uw.get(Pw.code);
              if (Pw.repeat && Uw) return Uw.repeats += 1, null;
              if (uw.set(Pw.code, {
                  at: ww.now(),
                  repeats: Pw.repeat ? 1 : 0,
                  textEntry: Pw.textEntry
                }), !hw() || Pw.textEntry && (Pw.password || !Lw.has(Pw.code) || Dw)) return null;
              Pw.textEntry && (Dw = !0);
              const Fw = {
                  reachedWindow: !1,
                  prevented: !1
                },
                jw = ww.requests(),
                {
                  locked: ow,
                  focused: Zw,
                  active: gw
                } = ww.page(),
                Ww = Pw.textEntry ? `${Pw.code} in a text field` : `${Pw.code} key=${Pw.key}`,
                nw = Ew();
              return ww.defer((() => {
                ew(`down ${Ww}${Pw.textEntry?"":` mods=${Kw(Pw)}`} held=${nw}${Pw.repeat?" repeat":""} trusted=${Pw.trusted?1:0} target=${Pw.target} active=${gw} locked=${ow?1:0} focused=${Zw?1:0} ${tw(jw)} window=${Fw.reachedWindow?1:0} prevented=${Fw.prevented?1:0}`)
              })), Lw.has(Pw.code) && !Pw.textEntry && jw.count > 0 && ww.later((() => {
                const ww = Qw();
                ew(`after ${Pw.code} reqs ${jw.count}->${ww.count}${ww.count>0?" top="+(ww.topBusy?"busy":"ready"):""}`)
              }), pw), Fw
            },
            keyUp: Pw => {
              const Uw = uw.get(Pw.code);
              if (uw.delete(Pw.code), !hw() || Pw.textEntry || null !== Uw && void 0 !== Uw && Uw.textEntry) return;
              const Fw = Pw.code,
                Dw = Uw ? ` after=${Math.round(ww.now()-Uw.at)}ms repeats=${Uw.repeats}` : " (down unheard)";
              ew(`up ${Fw}${Dw} mods=${Kw(Pw)} held=${Ew()}`)
            },
            published: Pw => {
              hw() && ew(`publish ${Pw} held=${Ew()} ${tw(ww.requests())}`)
            },
            pressOnRequest: () => {
              ew(`press on request held=${Ew()} ${tw(Qw())}`)
            },
            blur: () => {
              uw.size > 0 && hw() && ew(`blur held=${Ew()}`), uw.clear()
            },
            yt: () => {
              Pw >= ow || Qw()
            }
          }
        }({
          log: ww => {
            (0, uw.i)("yesno", ww)
          },
          now: () => ww.performance.now(),
          page: () => ({
            locked: null !== Pw.pointerLockElement,
            focused: Pw.hasFocus(),
            active: ew(Pw.activeElement)
          }),
          requests: () => function(ww) {
            const Pw = ww.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Uw = Pw.item(0);
            return {
              count: Pw.length,
              topBusy: null !== Uw && null !== Uw.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(Pw),
          defer: Pw => {
            ww.setTimeout(Pw, 0)
          },
          later: (Pw, Uw) => {
            ww.setTimeout(Pw, Uw)
          }
        }),
        Dw = new WeakMap;
      ww.addEventListener("keydown", (ww => {
        if (!(ww instanceof KeyboardEvent)) return;
        const Pw = Uw.keyDown(hw(ww));
        Pw && Dw.set(ww, Pw)
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("keydown", (ww => {
        const Pw = Dw.get(ww);
        Pw && (Pw.reachedWindow = !0, Pw.prevented = ww.defaultPrevented)
      }), {
        passive: !0
      }), ww.addEventListener("keyup", (ww => {
        ww instanceof KeyboardEvent && Uw.keyUp(hw(ww))
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("pointerdown", (ww => {
        ww.target instanceof Element && ww.target.closest(".UiRequest") && Uw.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), ww.addEventListener("blur", (() => {
        Uw.blur()
      }));
      for (const uw of ["XKeyPressed", "YKeyPressed"]) Fw.l.subscribe(uw, (() => {
        Uw.published(uw)
      }));
      return ww.setInterval((() => {
        Uw.yt()
      }), Qw), Uw
    }
  },
  7651: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      c: () => jw,
      f: () => Lw
    });
    var Fw = Uw(4302),
      Dw = Uw(4308);
    const uw = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function jw(ww) {
      return ww instanceof HTMLElement && (!!(ww.isContentEditable || ww instanceof HTMLTextAreaElement || ww instanceof HTMLSelectElement) || ww instanceof HTMLInputElement && !uw.has(ww.type))
    }

    function pw(ww) {
      let Pw = null;
      const Uw = Uw => {
          const Dw = jw(Uw);
          Dw !== Pw && (Pw = Dw, ww(Fw.k.UiCapture, Fw.z.Keyboard, 0, 0, Dw ? Fw.z.Keyboard : 0))
        },
        Dw = ww => {
          Uw(ww.target)
        },
        uw = ww => {
          Uw(ww.relatedTarget)
        },
        pw = () => {
          Uw(document.activeElement)
        },
        ow = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Dw, ow), document.addEventListener("focusout", uw, ow), document.addEventListener("keydown", pw, ow), Uw(document.activeElement), () => {
        document.removeEventListener("focusin", Dw, ow), document.removeEventListener("focusout", uw, ow), document.removeEventListener("keydown", pw, ow)
      }
    }
    const ow = new Map;

    function Lw(ww, Pw) {
      var Uw;
      let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      ow.set(Fw, (null !== (Uw = ow.get(Fw)) && void 0 !== Uw ? Uw : 0) & ~ww | Pw & ww);
      let uw = 0;
      for (const Dw of ow.values()) uw |= Dw;
      return (0, Dw.r)(ww, uw & ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);