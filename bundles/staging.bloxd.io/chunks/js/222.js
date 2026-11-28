export const id = 222;
export const ids = [222];
export const modules = {
  37789: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      isMoreOptionsInFooter: () => Zt,
      showOnboardingPopup: () => Pt
    });
    var dt = bt(44),
      qt = bt(1204),
      Kt = bt(1461),
      Wt = bt(1545),
      Dt = bt(1130),
      Qt = bt(5029),
      Ct = bt(1653),
      Jt = bt(348),
      Vt = bt(1649),
      pt = bt(3099),
      It = bt(1116),
      Tt = bt.n(It),
      nt = bt(1145),
      ot = bt(37795),
      rt = bt(3256),
      it = bt(4748),
      Rt = bt(1136),
      zt = bt(1434),
      lt = bt(1317);
    const Bt = "OnboardingMorePanel";

    function Yt(tt) {
      let {
        open: jt,
        onToggle: bt
      } = tt;
      const {
        t: dt
      } = (0, qt.J)();
      return (0, lt.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": jt,
        "aria-controls": jt ? Bt : void 0,
        onClick: () => {
          jt || (0, Qt.l)("more"), bt()
        },
        children: [dt("homePage:onboardingMoreOptions"), (0, lt.jsx)(zt.d, {
          name: jt ? "caret-up" : "caret-down"
        })]
      })
    }
    const Nt = Object.entries(Ct.c).filter((tt => {
      let [, jt] = tt;
      return "default" === jt.cosmeticPack
    }));

    function vt(tt) {
      return Vt.d.default.colourGroups[tt].colours.map(((tt, jt) => {
        let {
          rbg: bt,
          order: dt
        } = tt;
        return {
          rbg: bt,
          order: dt,
          index: jt
        }
      })).sort(((tt, jt) => tt.order - jt.order))
    }
    const Ot = vt("eyes"),
      St = vt("skin");

    function Mt(tt, jt) {
      var bt;
      if (void 0 === jt || "default" !== (null === (bt = (0, pt.n)(tt, jt)) || void 0 === bt ? void 0 : bt.cosmeticPack)) return null;
      const dt = (0, pt.k)(jt);
      return dt && [dt[0], Number(dt[1])]
    }

    function Ht(tt, jt, bt) {
      return `${tt}_${jt}_${bt}`
    }

    function ct(tt) {
      let {
        label: jt,
        colours: bt,
        picked: dt,
        onPick: Kt
      } = tt;
      const {
        t: Wt
      } = (0, qt.J)();
      return (0, lt.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, lt.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: jt
        }), (0, lt.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": jt,
          children: bt.map(((tt, jt) => {
            let {
              rbg: bt,
              index: qt
            } = tt;
            return (0, lt.jsx)("button", {
              type: "button",
              className: Tt()("OnboardingSwatch", {
                OnboardingSwatchSelected: qt === dt
              }),
              style: {
                backgroundColor: `rgb(${bt.join(",")})`
              },
              role: "radio",
              "aria-checked": qt === dt,
              "aria-label": Wt("homePage:onboardingColour", {
                number: jt + 1
              }),
              onClick: () => {
                Kt(qt)
              }
            }, qt)
          }))
        })]
      })
    }

    function st(tt) {
      let {
        moreOptions: jt,
        onToggleMoreOptions: bt,
        moreOptionsBelowPresets: Kt
      } = tt;
      const {
        t: Wt
      } = (0, qt.J)(), {
        userContext: Dt,
        isUserContextUpdating: Ct
      } = (0, Rt.d)(), [, Vt] = (0, dt.useReducer)((tt => tt + 1), 0), pt = (0, dt.useRef)({}), It = (0, dt.useRef)(null), zt = (0, dt.useRef)({}), vt = (0, it.e)(), st = {
        ...Dt.getPlayerCosmetics(),
        ...It.current
      }, mt = (0, dt.useRef)(null);
      (0, dt.useEffect)((() => {
        var tt;
        jt && (null === (tt = mt.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }))
      }), [jt]);
      const et = (tt, jt) => {
          (0, ot.b)(tt, Object.entries(jt)), vt.current ? Vt() : tt.publishUpdateIfCurrent()
        },
        Ut = function(tt) {
          let {
            isDefault: jt = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const bt = {
            ...!Ct && Dt.isLoggedIn() ? zt.current : It.current,
            ...tt
          };
          if (!Ct) return It.current = null, zt.current = {}, void et(Dt, bt);
          It.current = bt, jt || (zt.current = {
            ...zt.current,
            ...tt
          }), Vt(), nt.userContextManager.getCurrentUserContext().then((tt => {
            if (It.current !== bt) return;
            It.current = null;
            const jt = zt.current;
            zt.current = {};
            const dt = tt.isLoggedIn() ? jt : bt;
            0 !== Object.keys(dt).length ? et(tt, dt) : vt.current && Vt()
          })).catch((tt => {
            console.warn("Couldn't put on the onboarding look held for the account", tt), It.current === bt && (It.current = null, zt.current = {}, vt.current && Vt())
          }))
        },
        Gt = (0, dt.useRef)(!1);
      (0, dt.useEffect)((() => {
        Gt.current || (Gt.current = !0, !Ct && Dt.isLoggedIn() || Ut((0, Jt.hc)(Nt)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, dt.useEffect)((() => () => {
        Dt.publishUpdateIfCurrent()
      }), [Dt]);
      const xt = Mt("eyes", st.eyes),
        ht = Mt("skin", st.skin);
      return (0, lt.jsxs)(lt.Fragment, {
        children: [(0, lt.jsx)("div", {
          className: "OnboardingPresets",
          children: Nt.map(((tt, jt) => {
            let [bt, {
              cosmetics: dt
            }] = tt;
            const qt = function(tt, jt) {
              return Object.entries(jt).every((jt => {
                let [bt, dt] = jt;
                return "skin" === bt || ("eyes" === bt ? (null === (qt = Mt("eyes", tt.eyes)) || void 0 === qt ? void 0 : qt[0]) === (null === (Kt = Mt("eyes", dt)) || void 0 === Kt ? void 0 : Kt[0]) : tt[bt] === dt);
                var qt, Kt
              }))
            }(st, dt);
            return (0, lt.jsx)("button", {
              type: "button",
              className: Tt()("OnboardingPreset", {
                OnboardingPresetSelected: qt
              }),
              "aria-label": Wt("homePage:onboardingPreset", {
                number: jt + 1
              }),
              "aria-pressed": qt,
              onClick: () => {
                (0, Qt.l)(`preset.${bt}`);
                const {
                  eyes: tt,
                  skin: jt
                } = pt.current;
                Ut({
                  ...dt,
                  ...void 0 !== tt && {
                    eyes: Ht("eyes", Mt("eyes", dt.eyes)[0], tt)
                  },
                  ...void 0 !== jt && {
                    skin: Ht("skin", "0", jt)
                  }
                })
              },
              children: (0, lt.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${bt}_preview.png)`
                }
              })
            }, bt)
          }))
        }), Kt && (0, lt.jsx)(Yt, {
          open: jt,
          onToggle: bt
        }), jt && (0, lt.jsxs)("div", {
          ref: mt,
          id: Bt,
          className: "OnboardingMore",
          children: [(0, lt.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, lt.jsx)(rt.c, {
              cosmetics: st
            })
          }), (0, lt.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, lt.jsx)(ct, {
              label: Wt("homePage:onboardingEyeColour"),
              colours: Ot,
              picked: null === xt || void 0 === xt ? void 0 : xt[1],
              onPick: tt => {
                var jt;
                (0, Qt.l)("eyes"), pt.current.eyes = tt, Ut({
                  eyes: Ht("eyes", null !== (jt = null === xt || void 0 === xt ? void 0 : xt[0]) && void 0 !== jt ? jt : "0", tt)
                })
              }
            }), (0, lt.jsx)(ct, {
              label: Wt("homePage:onboardingSkinColour"),
              colours: St,
              picked: null === ht || void 0 === ht ? void 0 : ht[1],
              onPick: tt => {
                (0, Qt.l)("skin"), pt.current.skin = tt, Ut({
                  skin: Ht("skin", "0", tt)
                })
              }
            })]
          })]
        })]
      })
    }
    var mt = bt(1295),
      et = bt(16),
      Ut = bt(35333),
      Gt = bt(1427),
      xt = bt(1814);

    function ht(tt) {
      const {
        t: jt
      } = (0, qt.J)(), {
        userContext: bt,
        isUserContextUpdating: Kt
      } = (0, Rt.d)(), Dt = Kt ? null : bt.getPlayerName(), Ct = (0, dt.useRef)(null), [Jt, Vt] = (0, dt.useState)((() => null === Dt ? (0, mt.e)() : null)), [pt, It] = (0, dt.useState)(null), [Tt, nt] = (0, dt.useState)(!1), ot = (0, dt.useRef)("tJ"), rt = (0, it.e)(), Bt = (0, dt.useRef)(null !== Jt), Yt = (0, dt.useRef)(!1), Nt = (0, dt.useRef)(null), vt = null !== Jt && void 0 !== Jt ? Jt : Dt, Ot = (0, dt.useRef)(null), St = tt => {
        Ct.current && (Ct.current.value = tt), Vt(tt)
      }, Mt = (0, dt.useRef)(!1);
      (0, dt.useEffect)((() => {
        var tt, jt;
        !Tt && Mt.current && (Mt.current = !1, null === (tt = Ct.current) || void 0 === tt || tt.focus(), null === (jt = Ct.current) || void 0 === jt || jt.select())
      }), [Tt]);
      const Ht = (0, dt.useRef)(null);
      (0, dt.useEffect)((() => {
        var tt;
        null !== pt && (null === (tt = Ht.current) || void 0 === tt || tt.scrollIntoView({
          block: "nearest"
        }))
      }), [pt]);
      const ct = (tt, jt) => {
        const bt = document.activeElement === Ct.current || Mt.current;
        nt(!0), It(null), tt.then((tt => {
          rt.current && (nt(!1), Mt.current = bt, jt(tt))
        }))
      };
      (0, dt.useEffect)((() => {
        var tt, jt;
        et.e.get("isTouchScreen") || (null === (tt = Ct.current) || void 0 === tt || tt.focus(), null === (jt = Ct.current) || void 0 === jt || jt.select())
      }), []);
      const st = () => {
          (0, Qt.p)(ot.current), tt()
        },
        ht = (tt, jt) => {
          var bt, dt;
          if (Nt.current === tt) return ot.current = null !== (bt = null === (dt = Ot.current) || void 0 === dt ? void 0 : dt.outcome) && void 0 !== bt ? bt : "tJ", void st();
          Nt.current = tt, It(jt)
        },
        Zt = tt => "refused" === tt.outcome ? tt.message : jt((0, Ut.e)(tt.failure)),
        Pt = tt => !(tt.length >= mt.h) && (It({
          kind: "error",
          message: jt("homePage:changeNameMinLengthError", {
            length: mt.h
          })
        }), !0),
        ut = tt => {
          var dt, qt, Kt;
          tt.toLowerCase() !== (null === (dt = null !== (qt = null === (Kt = Ot.current) || void 0 === Kt ? void 0 : Kt.name) && void 0 !== qt ? qt : Dt) || void 0 === dt ? void 0 : dt.toLowerCase()) ? Pt(tt) || ct((0, Ut.b)(bt, tt), (bt => {
            "taken" !== bt.outcome ? "refused" !== bt.outcome && "failed" !== bt.outcome ? bt.name !== tt ? (ot.current = "suffixed", Ot.current = {
              name: bt.name,
              outcome: ot.current
            }, St(bt.name), It({
              kind: "suffixed",
              taken: tt,
              name: bt.name
            })) : st() : ht(tt, {
              kind: "error",
              message: Zt(bt)
            }) : ht(tt, {
              kind: "error",
              message: jt("homePage:onboardingNameAllTaken")
            })
          })) : st()
        };
      (0, dt.useEffect)((() => {
        if (!Tt || null !== Dt || !Yt.current) return;
        const tt = setTimeout((() => {
          Yt.current = !1, nt(!1), ht(vt, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(tt)
        }
      }), [Tt, Dt]), (0, dt.useEffect)((() => {
        if (null === Dt) return;
        const tt = Bt.current && "tJ" === ot.current && bt.isLoggedIn();
        Bt.current = !1, Nt.current = null, "noAccount" === (null === pt || void 0 === pt ? void 0 : pt.kind) && It(null), tt && St(Dt), Yt.current && (Yt.current = !1, nt(!1), ut(tt ? Dt : vt))
      }), [Dt]);
      const gt = "error" === (null === pt || void 0 === pt ? void 0 : pt.kind) ? pt.message : "noAccount" === (null === pt || void 0 === pt ? void 0 : pt.kind) ? jt("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, lt.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Ht,
          children: [(0, lt.jsx)("div", {
            className: "OnboardingSubtitle",
            children: jt("general:name")
          }), null === vt && (0, lt.jsx)(Gt.b, {}), null !== vt && (0, lt.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, lt.jsx)(xt.c, {
              className: "OnboardingNameInput",
              ariaLabel: jt("general:name"),
              maxLength: mt.f,
              defaultValue: vt,
              domRef: Ct,
              forcedText: Tt ? vt : null,
              onEnter: () => {
                var tt;
                null === (tt = Ct.current) || void 0 === tt || tt.blur()
              },
              onValueChange: tt => {
                const bt = (0, mt.o)(tt);
                bt !== tt && Ct.current && (Ct.current.value = bt), It(bt !== tt ? {
                  kind: "error",
                  message: jt("homePage:nameCharacters")
                } : null), bt !== vt && (ot.current = "changed"), Vt(bt)
              }
            }), (0, lt.jsx)(Wt.f, {
              className: "OnboardingRandomName",
              ariaLabel: jt("homePage:onboardingRandomName"),
              disabled: Tt,
              onClick: () => {
                (() => {
                  if (It(null), null === Dt || bt.isLoggedIn()) return St((0, mt.e)()), void(ot.current = "rolled");
                  ct((0, Ut.j)(bt), (tt => {
                    var jt, dt;
                    if ("refused" === tt.outcome || "failed" === tt.outcome) return St(bt.getPlayerName()), ot.current = null !== (jt = null === (dt = Ot.current) || void 0 === dt ? void 0 : dt.outcome) && void 0 !== jt ? jt : "tJ", void It({
                      kind: "error",
                      message: Zt(tt)
                    });
                    ot.current = "rolled", Ot.current = {
                      name: tt.name,
                      outcome: "rolled"
                    }, St(tt.name)
                  }))
                })()
              },
              children: (0, lt.jsx)(zt.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === pt || void 0 === pt ? void 0 : pt.kind) && (0, lt.jsx)("div", {
            className: "OnboardingNameNote",
            children: jt("homePage:onboardingNameSuffixed", {
              taken: pt.taken,
              name: pt.name
            })
          }), null !== gt && (0, lt.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: gt
          })]
        }),
        submit: () => {
          if (!Tt && null !== vt) {
            if (null === Dt) {
              if (Pt(vt)) return;
              return Mt.current = document.activeElement === Ct.current, Yt.current = !0, nt(!0), void It(null)
            }
            ut(vt)
          }
        },
        busy: Tt,
        ready: null !== vt
      }
    }

    function Zt(tt) {
      return tt < 500
    }

    function Pt() {
      const tt = {
          finished: !1
        },
        jt = {
          press: null
        };
      return Kt.NotificationProvider.showCustomPopup({
        body: bt => (0, lt.jsx)(ut, {
          onFinish: () => {
            (0, Qt.h)(), tt.finished = !0, bt()
          },
          doneRef: jt
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var tt;
          null === (tt = jt.press) || void 0 === tt || tt.call(jt)
        },
        onClose: () => {
          tt.finished || (0, Qt.g)()
        }
      })
    }

    function ut(tt) {
      let {
        onFinish: jt,
        doneRef: bt
      } = tt;
      const {
        t: Kt
      } = (0, qt.J)(), Ct = ht(jt), Jt = Ct.ready && !Ct.busy ? Ct.submit : null;
      (0, dt.useEffect)((() => (bt.press = Jt, () => {
        bt.press = null
      })));
      const [Vt, pt] = (0, dt.useState)(!1), It = (0, Dt.l)(((tt, jt) => Zt(jt))), Tt = () => {
        pt(!Vt)
      };
      return (0, dt.useEffect)((() => {
        (0, Qt.r)()
      }), []), (0, lt.jsxs)("div", {
        className: "Onboarding",
        children: [(0, lt.jsx)("div", {
          className: "OnboardingTitle",
          children: Kt("homePage:onboardingTitle")
        }), (0, lt.jsxs)("div", {
          className: "OnboardingBody",
          children: [Ct.field, (0, lt.jsx)(st, {
            moreOptions: Vt,
            onToggleMoreOptions: Tt,
            moreOptionsBelowPresets: !It
          })]
        }), (0, lt.jsxs)("div", {
          className: "OnboardingFooter",
          children: [It && (0, lt.jsx)(Yt, {
            open: Vt,
            onToggle: Tt
          }), (0, lt.jsx)(Wt.q, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            loading: Ct.busy,
            disabled: !Ct.ready,
            onClick: Ct.submit,
            children: Kt("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  37795: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(2063),
      qt = bt(1590);
    const Kt = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(tt, jt) {
        tt !== this.userContext && this.sendHeld(), this.userContext = tt;
        for (const [dt, qt] of jt) this.pending.set(dt, qt);
        if (null !== this.timer) return;
        const bt = this.lastSentAt + 1100 - Date.now();
        bt <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), bt), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const jt = Array.from(this.pending, (tt => {
          let [jt, bt] = tt;
          return {
            aq: jt,
            Qq: bt
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), qt.c.updateCosmetics(tt, jt).catch((tt => {
          console.error("Failed to update cosmetics", tt)
        }))
      }
    };

    function Wt(tt, jt) {
      for (const [bt, dt] of jt) tt.setPlayerCosmetics(bt, dt);
      if (null === dt.gameBridge.latest("connectedGame").websocketUrl) Kt.save(tt, jt);
      else
        for (const [bt, qt] of jt) dt.gameBridge.send("updateMyCosmetic", {
          aq: bt,
          Qq: qt
        })
    }
  },
  35333: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => it,
      e: () => Ct,
      h: () => nt,
      j: () => Tt
    });
    var dt = bt(142),
      qt = bt(1295),
      Kt = bt(1215),
      Wt = bt(1145),
      Dt = bt(1873);
    const Qt = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Ct(tt) {
      return Qt[tt]
    }

    function Jt(tt) {
      return (0, Dt.c)(tt) ? "outdated" : tt instanceof dt.e ? 429 === tt.httpCode ? "busy" : "server" : "offline"
    }

    function Vt(tt, jt, bt) {
      return (0, Wt.postJsonWithMetricsCookiesAndJsonResponse)(`${Kt.clientSideServerUrls.indexUrl}${jt}`, bt, {
        retries: 3
      }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", jt, tt), {
        outcome: "failed",
        failure: Jt(tt)
      })))
    }

    function pt(tt) {
      return "outcome" in tt && "failed" === tt.outcome
    }

    function It(tt) {
      return console.error("Error when trying to get with new name from DB", tt), {
        outcome: "refused",
        message: tt
      }
    }
    async function Tt(tt) {
      const jt = await Vt(tt, "/index/name/random", {});
      return pt(jt) ? jt : "err" in jt ? It(jt.err) : (tt.setPlayerName(jt.name), {
        outcome: "changed",
        name: jt.name
      })
    }
    async function nt(tt, jt) {
      const bt = await Vt(tt, "/index/name/update", {
        name: jt
      });
      return pt(bt) ? bt : "err" in bt ? It(bt.err) : bt.nameExists ? {
        outcome: "taken"
      } : (tt.setPlayerName(jt), {
        outcome: "changed",
        name: jt
      })
    }

    function ot(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const dt = 1 === jt ? 1 : 10 ** (jt - 1),
        Kt = String(dt + Math.floor(bt() * (10 ** jt - dt)));
      return `${tt.slice(0,qt.f-jt)}${Kt}`
    }
    const rt = [1, 2, 3, 4];
    async function it(tt, jt) {
      const bt = await nt(tt, jt);
      if ("taken" !== bt.outcome) return bt;
      for (const dt of rt) {
        const bt = ot(jt, dt),
          qt = await nt(tt, bt);
        if ("taken" !== qt.outcome) return qt
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);