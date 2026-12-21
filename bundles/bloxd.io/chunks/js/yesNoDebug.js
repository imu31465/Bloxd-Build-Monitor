export const id = 102;
export const ids = [102];
export const modules = {
  7677: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      startYesNoDebug: () => Dk
    });
    var rk = jk(29),
      Yk = jk(7683),
      Qk = jk(1720);
    const wk = 1e3,
      Tk = 400,
      ck = 200,
      yk = new Set(["KeyX", "KeyY"]);

    function Uk(kk) {
      const Rk = [kk.shift && "shift", kk.ctrl && "ctrl", kk.alt && "alt", kk.meta && "meta", kk.caps && "caps"].filter(Boolean);
      return Rk.length > 0 ? Rk.join("+") : "none"
    }

    function Ak(kk) {
      return 0 === kk.count ? "reqs=0" : `reqs=${kk.count} top=${kk.topBusy?"busy":"ready"}`
    }

    function Ck(kk) {
      if (!(kk instanceof Element)) return null === kk ? "none" : "window";
      const Rk = kk.tagName.toLowerCase(),
        jk = kk.classList.item(0);
      return jk ? `${Rk}.${jk}` : Rk
    }
    const Ek = 250;

    function Gk(kk) {
      return {
        code: kk.code,
        key: kk.key,
        shift: kk.shiftKey,
        ctrl: kk.ctrlKey,
        alt: kk.altKey,
        meta: kk.metaKey,
        caps: kk.getModifierState("CapsLock"),
        repeat: kk.repeat,
        trusted: kk.isTrusted,
        target: Ck(kk.target),
        textEntry: (0, Yk.d)(kk.target) || Lk(kk.target),
        password: Lk(kk.target)
      }
    }

    function Lk(kk) {
      return kk instanceof HTMLInputElement && "password" === kk.type
    }

    function Dk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Rk = kk.document,
        jk = function(kk) {
          let Rk = 0,
            jk = 0,
            rk = Number.NEGATIVE_INFINITY,
            Yk = !1;
          const Qk = new Map,
            Ck = jk => {
              Rk < ck && (Rk += 1, kk.log(Rk === ck ? `${jk} (last line this page)` : jk))
            },
            Ek = () => {
              const Rk = kk.requests();
              return Rk.count !== jk && (Ck(`requests ${jk}->${Rk.count}`), Rk.count > jk && (Yk = !1), 0 === Rk.count && (rk = kk.now()), jk = Rk.count), Rk
            },
            Gk = () => Ek().count > 0 || kk.now() - rk <= wk,
            Lk = () => {
              const kk = [];
              let Rk = 0;
              for (const [jk, rk] of Qk) rk.textEntry ? Rk += 1 : kk.push(jk);
              return Rk > 0 && kk.push(`+${Rk} in a text field`), kk.length > 0 ? kk.join(",") : "none"
            };
          return {
            keyDown: Rk => {
              const jk = Qk.get(Rk.code);
              if (Rk.repeat && jk) return jk.repeats += 1, null;
              if (Qk.set(Rk.code, {
                  at: kk.now(),
                  repeats: Rk.repeat ? 1 : 0,
                  textEntry: Rk.textEntry
                }), !Gk() || Rk.textEntry && (Rk.password || !yk.has(Rk.code) || Yk)) return null;
              Rk.textEntry && (Yk = !0);
              const rk = {
                  reachedWindow: !1,
                  prevented: !1
                },
                wk = kk.requests(),
                {
                  locked: ck,
                  focused: Dk,
                  active: bk
                } = kk.page(),
                Bk = Rk.textEntry ? `${Rk.code} in a text field` : `${Rk.code} key=${Rk.key}`,
                Ik = Lk();
              return kk.defer((() => {
                Ck(`down ${Bk}${Rk.textEntry?"":` mods=${Uk(Rk)}`} held=${Ik}${Rk.repeat?" repeat":""} trusted=${Rk.trusted?1:0} target=${Rk.target} active=${bk} locked=${ck?1:0} focused=${Dk?1:0} ${Ak(wk)} window=${rk.reachedWindow?1:0} prevented=${rk.prevented?1:0}`)
              })), yk.has(Rk.code) && !Rk.textEntry && wk.count > 0 && kk.later((() => {
                const kk = Ek();
                Ck(`after ${Rk.code} reqs ${wk.count}->${kk.count}${kk.count>0?" top="+(kk.topBusy?"busy":"ready"):""}`)
              }), Tk), rk
            },
            keyUp: Rk => {
              const jk = Qk.get(Rk.code);
              if (Qk.delete(Rk.code), !Gk() || Rk.textEntry || null !== jk && void 0 !== jk && jk.textEntry) return;
              const rk = Rk.code,
                Yk = jk ? ` after=${Math.round(kk.now()-jk.at)}ms repeats=${jk.repeats}` : " (down unheard)";
              Ck(`up ${rk}${Yk} mods=${Uk(Rk)} held=${Lk()}`)
            },
            published: Rk => {
              Gk() && Ck(`publish ${Rk} held=${Lk()} ${Ak(kk.requests())}`)
            },
            pressOnRequest: () => {
              Ck(`press on request held=${Lk()} ${Ak(Ek())}`)
            },
            blur: () => {
              Qk.size > 0 && Gk() && Ck(`blur held=${Lk()}`), Qk.clear()
            },
            vA: () => {
              Rk >= ck || Ek()
            }
          }
        }({
          log: kk => {
            (0, Qk.k)("yesno", kk)
          },
          now: () => kk.performance.now(),
          page: () => ({
            locked: null !== Rk.pointerLockElement,
            focused: Rk.hasFocus(),
            active: Ck(Rk.activeElement)
          }),
          requests: () => function(kk) {
            const Rk = kk.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              jk = Rk.item(0);
            return {
              count: Rk.length,
              topBusy: null !== jk && null !== jk.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(Rk),
          defer: Rk => {
            kk.setTimeout(Rk, 0)
          },
          later: (Rk, jk) => {
            kk.setTimeout(Rk, jk)
          }
        }),
        Yk = new WeakMap;
      kk.addEventListener("keydown", (kk => {
        if (!(kk instanceof KeyboardEvent)) return;
        const Rk = jk.keyDown(Gk(kk));
        Rk && Yk.set(kk, Rk)
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("keydown", (kk => {
        const Rk = Yk.get(kk);
        Rk && (Rk.reachedWindow = !0, Rk.prevented = kk.defaultPrevented)
      }), {
        passive: !0
      }), kk.addEventListener("keyup", (kk => {
        kk instanceof KeyboardEvent && jk.keyUp(Gk(kk))
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("pointerdown", (kk => {
        kk.target instanceof Element && kk.target.closest(".UiRequest") && jk.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("blur", (() => {
        jk.blur()
      }));
      for (const Qk of ["XKeyPressed", "YKeyPressed"]) rk.l.subscribe(Qk, (() => {
        jk.published(Qk)
      }));
      return kk.setInterval((() => {
        jk.vA()
      }), Ek), jk
    }
  },
  7683: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => wk,
      e: () => yk
    });
    var rk = jk(4281),
      Yk = jk(4290);
    const Qk = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function wk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Qk.has(kk.type))
    }

    function Tk(kk) {
      let Rk = null;
      const jk = jk => {
          const Yk = wk(jk);
          Yk !== Rk && (Rk = Yk, kk(rk.j.UiCapture, rk.w.Keyboard, 0, 0, Yk ? rk.w.Keyboard : 0))
        },
        Yk = kk => {
          jk(kk.target)
        },
        Qk = kk => {
          jk(kk.relatedTarget)
        },
        Tk = () => {
          jk(document.activeElement)
        },
        ck = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Yk, ck), document.addEventListener("focusout", Qk, ck), document.addEventListener("keydown", Tk, ck), jk(document.activeElement), () => {
        document.removeEventListener("focusin", Yk, ck), document.removeEventListener("focusout", Qk, ck), document.removeEventListener("keydown", Tk, ck)
      }
    }
    const ck = new Map;

    function yk(kk, Rk) {
      var jk;
      let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      ck.set(rk, (null !== (jk = ck.get(rk)) && void 0 !== jk ? jk : 0) & ~kk | Rk & kk);
      let Qk = 0;
      for (const Yk of ck.values()) Qk |= Yk;
      return (0, Yk.z)(kk, Qk & kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);