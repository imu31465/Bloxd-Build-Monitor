export const id = 100;
export const ids = [100];
export const modules = {
  8395: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      startYesNoDebug: () => Pk
    });
    var Xk = Ck(26),
      Sk = Ck(8398),
      Tk = Ck(2417);
    const wk = 1e3,
      ik = 400,
      Gk = 200,
      Vk = new Set(["KeyX", "KeyY"]);

    function Yk(kk) {
      const ek = [kk.shift && "shift", kk.ctrl && "ctrl", kk.alt && "alt", kk.meta && "meta", kk.caps && "caps"].filter(Boolean);
      return ek.length > 0 ? ek.join("+") : "none"
    }

    function dk(kk) {
      return 0 === kk.count ? "reqs=0" : `reqs=${kk.count} top=${kk.topBusy?"busy":"ready"}`
    }

    function uk(kk) {
      if (!(kk instanceof Element)) return null === kk ? "none" : "window";
      const ek = kk.tagName.toLowerCase(),
        Ck = kk.classList.item(0);
      return Ck ? `${ek}.${Ck}` : ek
    }
    const Kk = 250;

    function Qk(kk) {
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
        target: uk(kk.target),
        textEntry: (0, Sk.f)(kk.target) || Jk(kk.target),
        password: Jk(kk.target)
      }
    }

    function Jk(kk) {
      return kk instanceof HTMLInputElement && "password" === kk.type
    }

    function Pk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ek = kk.document,
        Ck = function(kk) {
          let ek = 0,
            Ck = 0,
            Xk = Number.NEGATIVE_INFINITY,
            Sk = !1;
          const Tk = new Map,
            uk = Ck => {
              ek < Gk && (ek += 1, kk.log(ek === Gk ? `${Ck} (last line this page)` : Ck))
            },
            Kk = () => {
              const ek = kk.requests();
              return ek.count !== Ck && (uk(`requests ${Ck}->${ek.count}`), ek.count > Ck && (Sk = !1), 0 === ek.count && (Xk = kk.now()), Ck = ek.count), ek
            },
            Qk = () => Kk().count > 0 || kk.now() - Xk <= wk,
            Jk = () => {
              const kk = [];
              let ek = 0;
              for (const [Ck, Xk] of Tk) Xk.textEntry ? ek += 1 : kk.push(Ck);
              return ek > 0 && kk.push(`+${ek} in a text field`), kk.length > 0 ? kk.join(",") : "none"
            };
          return {
            keyDown: ek => {
              const Ck = Tk.get(ek.code);
              if (ek.repeat && Ck) return Ck.repeats += 1, null;
              if (Tk.set(ek.code, {
                  at: kk.now(),
                  repeats: ek.repeat ? 1 : 0,
                  textEntry: ek.textEntry
                }), !Qk() || ek.textEntry && (ek.password || !Vk.has(ek.code) || Sk)) return null;
              ek.textEntry && (Sk = !0);
              const Xk = {
                  reachedWindow: !1,
                  prevented: !1
                },
                wk = kk.requests(),
                {
                  locked: Gk,
                  focused: Pk,
                  active: xk
                } = kk.page(),
                ck = ek.textEntry ? `${ek.code} in a text field` : `${ek.code} key=${ek.key}`,
                Ak = Jk();
              return kk.defer((() => {
                uk(`down ${ck}${ek.textEntry?"":` mods=${Yk(ek)}`} held=${Ak}${ek.repeat?" repeat":""} trusted=${ek.trusted?1:0} target=${ek.target} active=${xk} locked=${Gk?1:0} focused=${Pk?1:0} ${dk(wk)} window=${Xk.reachedWindow?1:0} prevented=${Xk.prevented?1:0}`)
              })), Vk.has(ek.code) && !ek.textEntry && wk.count > 0 && kk.later((() => {
                const kk = Kk();
                uk(`after ${ek.code} reqs ${wk.count}->${kk.count}${kk.count>0?" top="+(kk.topBusy?"busy":"ready"):""}`)
              }), ik), Xk
            },
            keyUp: ek => {
              const Ck = Tk.get(ek.code);
              if (Tk.delete(ek.code), !Qk() || ek.textEntry || null !== Ck && void 0 !== Ck && Ck.textEntry) return;
              const Xk = ek.code,
                Sk = Ck ? ` after=${Math.round(kk.now()-Ck.at)}ms repeats=${Ck.repeats}` : " (down unheard)";
              uk(`up ${Xk}${Sk} mods=${Yk(ek)} held=${Jk()}`)
            },
            published: ek => {
              Qk() && uk(`publish ${ek} held=${Jk()} ${dk(kk.requests())}`)
            },
            pressOnRequest: () => {
              uk(`press on request held=${Jk()} ${dk(Kk())}`)
            },
            blur: () => {
              Tk.size > 0 && Qk() && uk(`blur held=${Jk()}`), Tk.clear()
            },
            pd: () => {
              ek >= Gk || Kk()
            }
          }
        }({
          log: kk => {
            (0, Tk.i)("yesno", kk)
          },
          now: () => kk.performance.now(),
          page: () => ({
            locked: null !== ek.pointerLockElement,
            focused: ek.hasFocus(),
            active: uk(ek.activeElement)
          }),
          requests: () => function(kk) {
            const ek = kk.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Ck = ek.item(0);
            return {
              count: ek.length,
              topBusy: null !== Ck && null !== Ck.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(ek),
          defer: ek => {
            kk.setTimeout(ek, 0)
          },
          later: (ek, Ck) => {
            kk.setTimeout(ek, Ck)
          }
        }),
        Sk = new WeakMap;
      kk.addEventListener("keydown", (kk => {
        if (!(kk instanceof KeyboardEvent)) return;
        const ek = Ck.keyDown(Qk(kk));
        ek && Sk.set(kk, ek)
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("keydown", (kk => {
        const ek = Sk.get(kk);
        ek && (ek.reachedWindow = !0, ek.prevented = kk.defaultPrevented)
      }), {
        passive: !0
      }), kk.addEventListener("keyup", (kk => {
        kk instanceof KeyboardEvent && Ck.keyUp(Qk(kk))
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("pointerdown", (kk => {
        kk.target instanceof Element && kk.target.closest(".UiRequest") && Ck.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), kk.addEventListener("blur", (() => {
        Ck.blur()
      }));
      for (const Tk of ["XKeyPressed", "YKeyPressed"]) Xk.k.subscribe(Tk, (() => {
        Ck.published(Tk)
      }));
      return kk.setInterval((() => {
        Ck.pd()
      }), Kk), Ck
    }
  },
  8398: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      f: () => wk,
      h: () => Vk
    });
    var Xk = Ck(4728),
      Sk = Ck(4737);
    const Tk = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function wk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !Tk.has(kk.type))
    }

    function ik(kk) {
      let ek = null;
      const Ck = Ck => {
          const Sk = wk(Ck);
          Sk !== ek && (ek = Sk, kk(Xk.g.UiCapture, Xk.x.Keyboard, 0, 0, Sk ? Xk.x.Keyboard : 0))
        },
        Sk = kk => {
          Ck(kk.target)
        },
        Tk = kk => {
          Ck(kk.relatedTarget)
        },
        ik = () => {
          Ck(document.activeElement)
        },
        Gk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Sk, Gk), document.addEventListener("focusout", Tk, Gk), document.addEventListener("keydown", ik, Gk), Ck(document.activeElement), () => {
        document.removeEventListener("focusin", Sk, Gk), document.removeEventListener("focusout", Tk, Gk), document.removeEventListener("keydown", ik, Gk)
      }
    }
    const Gk = new Map;

    function Vk(kk, ek) {
      var Ck;
      let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gk.set(Xk, (null !== (Ck = Gk.get(Xk)) && void 0 !== Ck ? Ck : 0) & ~kk | ek & kk);
      let Tk = 0;
      for (const Sk of Gk.values()) Tk |= Sk;
      return (0, Sk.t)(kk, Tk & kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);