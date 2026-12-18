export const id = 102;
export const ids = [102];
export const modules = {
  7715: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      startYesNoDebug: () => ue
    });
    var Me = Ne(29),
      qe = Ne(7721),
      ye = Ne(1723);
    const Ye = 1e3,
      te = 400,
      le = 200,
      se = new Set(["KeyX", "KeyY"]);

    function Qe(ee) {
      const Pe = [ee.shift && "shift", ee.ctrl && "ctrl", ee.alt && "alt", ee.meta && "meta", ee.caps && "caps"].filter(Boolean);
      return Pe.length > 0 ? Pe.join("+") : "none"
    }

    function xe(ee) {
      return 0 === ee.count ? "reqs=0" : `reqs=${ee.count} top=${ee.topBusy?"busy":"ready"}`
    }

    function Re(ee) {
      if (!(ee instanceof Element)) return null === ee ? "none" : "window";
      const Pe = ee.tagName.toLowerCase(),
        Ne = ee.classList.item(0);
      return Ne ? `${Pe}.${Ne}` : Pe
    }
    const Le = 250;

    function me(ee) {
      return {
        code: ee.code,
        key: ee.key,
        shift: ee.shiftKey,
        ctrl: ee.ctrlKey,
        alt: ee.altKey,
        meta: ee.metaKey,
        caps: ee.getModifierState("CapsLock"),
        repeat: ee.repeat,
        trusted: ee.isTrusted,
        target: Re(ee.target),
        textEntry: (0, qe.g)(ee.target) || he(ee.target),
        password: he(ee.target)
      }
    }

    function he(ee) {
      return ee instanceof HTMLInputElement && "password" === ee.type
    }

    function ue() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const Pe = ee.document,
        Ne = function(ee) {
          let Pe = 0,
            Ne = 0,
            Me = Number.NEGATIVE_INFINITY,
            qe = !1;
          const ye = new Map,
            Re = Ne => {
              Pe < le && (Pe += 1, ee.log(Pe === le ? `${Ne} (last line this page)` : Ne))
            },
            Le = () => {
              const Pe = ee.requests();
              return Pe.count !== Ne && (Re(`requests ${Ne}->${Pe.count}`), Pe.count > Ne && (qe = !1), 0 === Pe.count && (Me = ee.now()), Ne = Pe.count), Pe
            },
            me = () => Le().count > 0 || ee.now() - Me <= Ye,
            he = () => {
              const ee = [];
              let Pe = 0;
              for (const [Ne, Me] of ye) Me.textEntry ? Pe += 1 : ee.push(Ne);
              return Pe > 0 && ee.push(`+${Pe} in a text field`), ee.length > 0 ? ee.join(",") : "none"
            };
          return {
            keyDown: Pe => {
              const Ne = ye.get(Pe.code);
              if (Pe.repeat && Ne) return Ne.repeats += 1, null;
              if (ye.set(Pe.code, {
                  at: ee.now(),
                  repeats: Pe.repeat ? 1 : 0,
                  textEntry: Pe.textEntry
                }), !me() || Pe.textEntry && (Pe.password || !se.has(Pe.code) || qe)) return null;
              Pe.textEntry && (qe = !0);
              const Me = {
                  reachedWindow: !1,
                  prevented: !1
                },
                Ye = ee.requests(),
                {
                  locked: le,
                  focused: ue,
                  active: He
                } = ee.page(),
                Xe = Pe.textEntry ? `${Pe.code} in a text field` : `${Pe.code} key=${Pe.key}`,
                de = he();
              return ee.defer((() => {
                Re(`down ${Xe}${Pe.textEntry?"":` mods=${Qe(Pe)}`} held=${de}${Pe.repeat?" repeat":""} trusted=${Pe.trusted?1:0} target=${Pe.target} active=${He} locked=${le?1:0} focused=${ue?1:0} ${xe(Ye)} window=${Me.reachedWindow?1:0} prevented=${Me.prevented?1:0}`)
              })), se.has(Pe.code) && !Pe.textEntry && Ye.count > 0 && ee.later((() => {
                const ee = Le();
                Re(`after ${Pe.code} reqs ${Ye.count}->${ee.count}${ee.count>0?" top="+(ee.topBusy?"busy":"ready"):""}`)
              }), te), Me
            },
            keyUp: Pe => {
              const Ne = ye.get(Pe.code);
              if (ye.delete(Pe.code), !me() || Pe.textEntry || null !== Ne && void 0 !== Ne && Ne.textEntry) return;
              const Me = Pe.code,
                qe = Ne ? ` after=${Math.round(ee.now()-Ne.at)}ms repeats=${Ne.repeats}` : " (down unheard)";
              Re(`up ${Me}${qe} mods=${Qe(Pe)} held=${he()}`)
            },
            published: Pe => {
              me() && Re(`publish ${Pe} held=${he()} ${xe(ee.requests())}`)
            },
            pressOnRequest: () => {
              Re(`press on request held=${he()} ${xe(Le())}`)
            },
            blur: () => {
              ye.size > 0 && me() && Re(`blur held=${he()}`), ye.clear()
            },
            tR: () => {
              Pe >= le || Le()
            }
          }
        }({
          log: ee => {
            (0, ye.l)("yesno", ee)
          },
          now: () => ee.performance.now(),
          page: () => ({
            locked: null !== Pe.pointerLockElement,
            focused: Pe.hasFocus(),
            active: Re(Pe.activeElement)
          }),
          requests: () => function(ee) {
            const Pe = ee.querySelectorAll(".UiRequests .UiRequestContainer:not(.UiRequestContainer-exit):not(.UiRequestContainer-exit-active)"),
              Ne = Pe.item(0);
            return {
              count: Pe.length,
              topBusy: null !== Ne && null !== Ne.querySelector(".UiRequestOverlay:not(.UiRequestOverlayDefault)")
            }
          }(Pe),
          defer: Pe => {
            ee.setTimeout(Pe, 0)
          },
          later: (Pe, Ne) => {
            ee.setTimeout(Pe, Ne)
          }
        }),
        qe = new WeakMap;
      ee.addEventListener("keydown", (ee => {
        if (!(ee instanceof KeyboardEvent)) return;
        const Pe = Ne.keyDown(me(ee));
        Pe && qe.set(ee, Pe)
      }), {
        capture: !0,
        passive: !0
      }), ee.addEventListener("keydown", (ee => {
        const Pe = qe.get(ee);
        Pe && (Pe.reachedWindow = !0, Pe.prevented = ee.defaultPrevented)
      }), {
        passive: !0
      }), ee.addEventListener("keyup", (ee => {
        ee instanceof KeyboardEvent && Ne.keyUp(me(ee))
      }), {
        capture: !0,
        passive: !0
      }), ee.addEventListener("pointerdown", (ee => {
        ee.target instanceof Element && ee.target.closest(".UiRequest") && Ne.pressOnRequest()
      }), {
        capture: !0,
        passive: !0
      }), ee.addEventListener("blur", (() => {
        Ne.blur()
      }));
      for (const ye of ["XKeyPressed", "YKeyPressed"]) Me.l.subscribe(ye, (() => {
        Ne.published(ye)
      }));
      return ee.setInterval((() => {
        Ne.tR()
      }), Le), Ne
    }
  },
  7721: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      g: () => Ye,
      i: () => se
    });
    var Me = Ne(4223),
      qe = Ne(4231);
    const ye = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Ye(ee) {
      return ee instanceof HTMLElement && (!!(ee.isContentEditable || ee instanceof HTMLTextAreaElement || ee instanceof HTMLSelectElement) || ee instanceof HTMLInputElement && !ye.has(ee.type))
    }

    function te(ee) {
      let Pe = null;
      const Ne = Ne => {
          const qe = Ye(Ne);
          qe !== Pe && (Pe = qe, ee(Me.g.UiCapture, Me.u.Keyboard, 0, 0, qe ? Me.u.Keyboard : 0))
        },
        qe = ee => {
          Ne(ee.target)
        },
        ye = ee => {
          Ne(ee.relatedTarget)
        },
        te = () => {
          Ne(document.activeElement)
        },
        le = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", qe, le), document.addEventListener("focusout", ye, le), document.addEventListener("keydown", te, le), Ne(document.activeElement), () => {
        document.removeEventListener("focusin", qe, le), document.removeEventListener("focusout", ye, le), document.removeEventListener("keydown", te, le)
      }
    }
    const le = new Map;

    function se(ee, Pe) {
      var Ne;
      let Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      le.set(Me, (null !== (Ne = le.get(Me)) && void 0 !== Ne ? Ne : 0) & ~ee | Pe & ee);
      let ye = 0;
      for (const qe of le.values()) ye |= qe;
      return (0, qe.z)(ee, ye & ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);