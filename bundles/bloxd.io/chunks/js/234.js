export const id = 234;
export const ids = [234];
export const modules = {
  38542: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      isMoreOptionsInFooter: () => Mr,
      showOnboardingPopup: () => hr
    });
    var pr = tr(72),
      sr = tr(1317),
      Kr = tr(1583),
      Cr = tr(2496),
      br = tr(1678),
      kr = tr(848),
      Sr = tr(5357),
      Rr = tr(1781),
      Nr = tr(388),
      yr = tr(1773),
      qr = tr(3299),
      Br = tr(1218),
      ar = tr.n(Br),
      er = tr(1244),
      Zr = tr(36040),
      vr = tr(3534),
      wr = tr(5079),
      xr = tr(1239),
      jr = tr(1554),
      gr = tr(1423);
    const cr = "OnboardingMorePanel";

    function lr(rr) {
      let {
        open: Lr,
        onToggle: tr
      } = rr;
      const {
        t: pr
      } = (0, sr.z)();
      return (0, gr.jsxs)("button", {
        type: "button",
        className: "OnboardingMoreOptions",
        "aria-expanded": Lr,
        "aria-controls": Lr ? cr : void 0,
        onClick: () => {
          Lr || (0, Sr.l)("more"), tr()
        },
        children: [pr("homePage:onboardingMoreOptions"), (0, gr.jsx)(jr.d, {
          name: Lr ? "caret-up" : "caret-down"
        })]
      })
    }
    const fr = Object.entries(Rr.b).filter((rr => {
      let [, Lr] = rr;
      return "default" === Lr.cosmeticPack
    }));

    function ur(rr) {
      return yr.b.default.colourGroups[rr].colours.map(((rr, Lr) => {
        let {
          rbg: tr,
          order: pr
        } = rr;
        return {
          rbg: tr,
          order: pr,
          index: Lr
        }
      })).sort(((rr, Lr) => rr.order - Lr.order))
    }
    const Hr = ur("eyes"),
      Er = ur("skin");

    function Yr(rr, Lr) {
      var tr;
      if (void 0 === Lr || "default" !== (null === (tr = (0, qr.j)(rr, Lr)) || void 0 === tr ? void 0 : tr.cosmeticPack)) return null;
      const pr = (0, qr.g)(Lr);
      return pr && [pr[0], Number(pr[1])]
    }

    function Fr(rr, Lr, tr) {
      return `${rr}_${Lr}_${tr}`
    }

    function ir(rr) {
      let {
        label: Lr,
        colours: tr,
        picked: pr,
        onPick: Kr
      } = rr;
      const {
        t: Cr
      } = (0, sr.z)();
      return (0, gr.jsxs)("div", {
        className: "OnboardingColours",
        children: [(0, gr.jsx)("div", {
          className: "OnboardingColoursLabel",
          children: Lr
        }), (0, gr.jsx)("div", {
          className: "OnboardingSwatches",
          role: "radiogroup",
          "aria-label": Lr,
          children: tr.map(((rr, Lr) => {
            let {
              rbg: tr,
              index: sr
            } = rr;
            return (0, gr.jsx)("button", {
              type: "button",
              className: ar()("OnboardingSwatch", {
                OnboardingSwatchSelected: sr === pr
              }),
              style: {
                backgroundColor: `rgb(${tr.join(",")})`
              },
              role: "radio",
              "aria-checked": sr === pr,
              "aria-label": Cr("homePage:onboardingColour", {
                number: Lr + 1
              }),
              onClick: () => {
                Kr(sr)
              }
            }, sr)
          }))
        })]
      })
    }

    function nr(rr) {
      let {
        moreOptions: Lr,
        onToggleMoreOptions: tr,
        moreOptionsBelowPresets: Kr
      } = rr;
      const {
        t: Cr
      } = (0, sr.z)(), {
        userContext: br,
        isUserContextUpdating: kr
      } = (0, xr.b)(), [, Rr] = (0, pr.useReducer)((rr => rr + 1), 0), yr = (0, pr.useRef)({}), qr = (0, pr.useRef)(null), Br = (0, pr.useRef)({}), jr = (0, wr.d)(), ur = {
        ...br.getPlayerCosmetics(),
        ...qr.current
      }, nr = (0, pr.useRef)(null);
      (0, pr.useEffect)((() => {
        var rr;
        Lr && (null === (rr = nr.current) || void 0 === rr || rr.scrollIntoView({
          block: "nearest"
        }))
      }), [Lr]);
      const Dr = (rr, Lr) => {
          (0, Zr.e)(rr, Object.entries(Lr)), jr.current ? Rr() : rr.publishUpdateIfCurrent()
        },
        Tr = function(rr) {
          let {
            isDefault: Lr = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const tr = {
            ...!kr && br.isLoggedIn() ? Br.current : qr.current,
            ...rr
          };
          if (!kr) return qr.current = null, Br.current = {}, void Dr(br, tr);
          qr.current = tr, Lr || (Br.current = {
            ...Br.current,
            ...rr
          }), Rr(), er.userContextManager.getCurrentUserContext().then((rr => {
            if (qr.current !== tr) return;
            qr.current = null;
            const Lr = Br.current;
            Br.current = {};
            const pr = rr.isLoggedIn() ? Lr : tr;
            0 !== Object.keys(pr).length ? Dr(rr, pr) : jr.current && Rr()
          })).catch((rr => {
            console.warn("Couldn't put on the onboarding look held for the account", rr), qr.current === tr && (qr.current = null, Br.current = {}, jr.current && Rr())
          }))
        },
        Jr = (0, pr.useRef)(!1);
      (0, pr.useEffect)((() => {
        Jr.current || (Jr.current = !0, !kr && br.isLoggedIn() || Tr((0, Nr.wc)(fr)[1].cosmetics, {
          isDefault: !0
        }))
      }), []), (0, pr.useEffect)((() => () => {
        br.publishUpdateIfCurrent()
      }), [br]);
      const Wr = Yr("eyes", ur.eyes),
        Pr = Yr("skin", ur.skin);
      return (0, gr.jsxs)(gr.Fragment, {
        children: [(0, gr.jsx)("div", {
          className: "OnboardingPresets",
          children: fr.map(((rr, Lr) => {
            let [tr, {
              cosmetics: pr
            }] = rr;
            const sr = function(rr, Lr) {
              return Object.entries(Lr).every((Lr => {
                let [tr, pr] = Lr;
                return "skin" === tr || ("eyes" === tr ? (null === (sr = Yr("eyes", rr.eyes)) || void 0 === sr ? void 0 : sr[0]) === (null === (Kr = Yr("eyes", pr)) || void 0 === Kr ? void 0 : Kr[0]) : rr[tr] === pr);
                var sr, Kr
              }))
            }(ur, pr);
            return (0, gr.jsx)("button", {
              type: "button",
              className: ar()("OnboardingPreset", {
                OnboardingPresetSelected: sr
              }),
              "aria-label": Cr("homePage:onboardingPreset", {
                number: Lr + 1
              }),
              "aria-pressed": sr,
              onClick: () => {
                (0, Sr.l)(`preset.${tr}`);
                const {
                  eyes: rr,
                  skin: Lr
                } = yr.current;
                Tr({
                  ...pr,
                  ...void 0 !== rr && {
                    eyes: Fr("eyes", Yr("eyes", pr.eyes)[0], rr)
                  },
                  ...void 0 !== Lr && {
                    skin: Fr("skin", "0", Lr)
                  }
                })
              },
              children: (0, gr.jsx)("div", {
                className: "OnboardingPresetImage",
                style: {
                  backgroundImage: `url(/textures/charSkins/previews/character_${tr}_preview.png)`
                }
              })
            }, tr)
          }))
        }), Kr && (0, gr.jsx)(lr, {
          open: Lr,
          onToggle: tr
        }), Lr && (0, gr.jsxs)("div", {
          ref: nr,
          id: cr,
          className: "OnboardingMore",
          children: [(0, gr.jsx)("div", {
            className: "OnboardingMorePreview",
            children: (0, gr.jsx)(vr.d, {
              cosmetics: ur
            })
          }), (0, gr.jsxs)("div", {
            className: "OnboardingMoreColours",
            children: [(0, gr.jsx)(ir, {
              label: Cr("homePage:onboardingEyeColour"),
              colours: Hr,
              picked: null === Wr || void 0 === Wr ? void 0 : Wr[1],
              onPick: rr => {
                var Lr;
                (0, Sr.l)("eyes"), yr.current.eyes = rr, Tr({
                  eyes: Fr("eyes", null !== (Lr = null === Wr || void 0 === Wr ? void 0 : Wr[0]) && void 0 !== Lr ? Lr : "0", rr)
                })
              }
            }), (0, gr.jsx)(ir, {
              label: Cr("homePage:onboardingSkinColour"),
              colours: Er,
              picked: null === Pr || void 0 === Pr ? void 0 : Pr[1],
              onPick: rr => {
                (0, Sr.l)("skin"), yr.current.skin = rr, Tr({
                  skin: Fr("skin", "0", rr)
                })
              }
            })]
          })]
        })]
      })
    }
    var Dr = tr(289),
      Tr = tr(107),
      Jr = tr(2489);

    function Wr(rr) {
      let {
        disabled: Lr,
        loading: tr,
        onPress: pr,
        withIcon: Kr
      } = rr;
      const {
        t: Cr
      } = (0, sr.z)();
      return (0, gr.jsxs)(br.d, {
        className: "OnboardingSignInButton",
        disabled: Lr,
        loading: tr,
        onClick: pr,
        children: [Kr && (0, gr.jsx)(jr.d, {
          name: "user"
        }), Cr("appPrompts:signInAction")]
      })
    }

    function Pr(rr) {
      const {
        t: Lr
      } = (0, sr.z)();
      return (0, gr.jsxs)("div", {
        className: "OnboardingSignIn",
        children: [(0, gr.jsx)(jr.d, {
          className: "OnboardingSignInIcon",
          name: "user"
        }), (0, gr.jsxs)("div", {
          className: "OnboardingSignInText",
          children: [(0, gr.jsx)("span", {
            children: Lr("appPrompts:signInTitle")
          }), (0, gr.jsx)("span", {
            className: "OnboardingSignInOptional",
            children: Lr("appPrompts:optional")
          })]
        }), (0, gr.jsx)(Wr, {
          ...rr,
          withIcon: !1
        })]
      })
    }
    var or = tr(1407),
      Or = tr(26),
      Ar = tr(35814),
      dr = tr(1548),
      Ir = tr(1920);

    function Xr(rr) {
      const {
        t: Lr
      } = (0, sr.z)(), {
        userContext: tr,
        isUserContextUpdating: Kr
      } = (0, xr.b)(), Cr = Kr ? null : tr.getPlayerName(), kr = (0, pr.useRef)(null), [Rr, Nr] = (0, pr.useState)((() => null === Cr ? (0, or.d)() : null)), [yr, qr] = (0, pr.useState)(null), [Br, ar] = (0, pr.useState)(!1), er = (0, pr.useRef)("eN"), Zr = (0, wr.d)(), vr = (0, pr.useRef)(null !== Rr), cr = (0, pr.useRef)(!1), lr = (0, pr.useRef)(null), fr = null !== Rr && void 0 !== Rr ? Rr : Cr, ur = (0, pr.useRef)(null), Hr = rr => {
        kr.current && (kr.current.value = rr), Nr(rr)
      }, Er = (0, pr.useRef)(!1);
      (0, pr.useEffect)((() => {
        var rr, Lr;
        !Br && Er.current && (Er.current = !1, null === (rr = kr.current) || void 0 === rr || rr.focus(), null === (Lr = kr.current) || void 0 === Lr || Lr.select())
      }), [Br]);
      const Yr = (0, pr.useRef)(null);
      (0, pr.useEffect)((() => {
        var rr;
        null !== yr && (null === (rr = Yr.current) || void 0 === rr || rr.scrollIntoView({
          block: "nearest"
        }))
      }), [yr]);
      const Fr = (rr, Lr) => {
        const tr = document.activeElement === kr.current || Er.current;
        ar(!0), qr(null), rr.then((rr => {
          Zr.current && (ar(!1), Er.current = tr, Lr(rr))
        }))
      };
      (0, pr.useEffect)((() => {
        var rr, Lr;
        Or.d.get("isTouchScreen") || (null === (rr = kr.current) || void 0 === rr || rr.focus(), null === (Lr = kr.current) || void 0 === Lr || Lr.select())
      }), []);
      const ir = () => {
          (0, Sr.p)(er.current), rr()
        },
        nr = (rr, Lr) => {
          var tr, pr;
          if (lr.current === rr) return er.current = null !== (tr = null === (pr = ur.current) || void 0 === pr ? void 0 : pr.outcome) && void 0 !== tr ? tr : "eN", void ir();
          lr.current = rr, qr(Lr)
        },
        Dr = rr => "refused" === rr.outcome ? rr.message : Lr((0, Ar.g)(rr.failure)),
        Tr = rr => !(rr.length >= or.h) && (qr({
          kind: "error",
          message: Lr("homePage:changeNameMinLengthError", {
            length: or.h
          })
        }), !0),
        Jr = rr => {
          var pr, sr, Kr;
          rr.toLowerCase() !== (null === (pr = null !== (sr = null === (Kr = ur.current) || void 0 === Kr ? void 0 : Kr.name) && void 0 !== sr ? sr : Cr) || void 0 === pr ? void 0 : pr.toLowerCase()) ? Tr(rr) || Fr((0, Ar.e)(tr, rr), (tr => {
            "taken" !== tr.outcome ? "refused" !== tr.outcome && "failed" !== tr.outcome ? tr.name !== rr ? (er.current = "suffixed", ur.current = {
              name: tr.name,
              outcome: er.current
            }, Hr(tr.name), qr({
              kind: "suffixed",
              taken: rr,
              name: tr.name
            })) : ir() : nr(rr, {
              kind: "error",
              message: Dr(tr)
            }) : nr(rr, {
              kind: "error",
              message: Lr("homePage:onboardingNameAllTaken")
            })
          })) : ir()
        };
      (0, pr.useEffect)((() => {
        if (!Br || null !== Cr || !cr.current) return;
        const rr = setTimeout((() => {
          cr.current = !1, ar(!1), nr(fr, {
            kind: "noAccount"
          })
        }), 2e4);
        return () => {
          clearTimeout(rr)
        }
      }), [Br, Cr]), (0, pr.useEffect)((() => {
        if (null === Cr) return;
        const rr = vr.current && "eN" === er.current && tr.isLoggedIn();
        vr.current = !1, lr.current = null, "noAccount" === (null === yr || void 0 === yr ? void 0 : yr.kind) && qr(null), rr && Hr(Cr), cr.current && (cr.current = !1, ar(!1), Jr(rr ? Cr : fr))
      }), [Cr]);
      const Wr = "error" === (null === yr || void 0 === yr ? void 0 : yr.kind) ? yr.message : "noAccount" === (null === yr || void 0 === yr ? void 0 : yr.kind) ? Lr("homePage:onboardingNameNoAccount") : null;
      return {
        field: (0, gr.jsxs)("div", {
          className: "OnboardingNameField",
          ref: Yr,
          children: [(0, gr.jsx)("div", {
            className: "OnboardingSubtitle",
            children: Lr("general:name")
          }), null === fr && (0, gr.jsx)(dr.e, {}), null !== fr && (0, gr.jsxs)("div", {
            className: "OnboardingNameRow",
            children: [(0, gr.jsx)(Ir.b, {
              className: "OnboardingNameInput",
              ariaLabel: Lr("general:name"),
              maxLength: or.f,
              defaultValue: fr,
              domRef: kr,
              forcedText: Br ? fr : null,
              onEnter: () => {
                var rr;
                null === (rr = kr.current) || void 0 === rr || rr.blur()
              },
              onValueChange: rr => {
                const tr = (0, or.m)(rr);
                tr !== rr && kr.current && (kr.current.value = tr), qr(tr !== rr ? {
                  kind: "error",
                  message: Lr("homePage:nameCharacters")
                } : null), tr !== fr && (er.current = "changed"), Nr(tr)
              }
            }), (0, gr.jsx)(br.d, {
              className: "OnboardingRandomName",
              ariaLabel: Lr("homePage:onboardingRandomName"),
              disabled: Br,
              onClick: () => {
                (() => {
                  if (qr(null), null === Cr || tr.isLoggedIn()) return Hr((0, or.d)()), void(er.current = "rolled");
                  Fr((0, Ar.k)(tr), (rr => {
                    var Lr, pr;
                    if ("refused" === rr.outcome || "failed" === rr.outcome) return Hr(tr.getPlayerName()), er.current = null !== (Lr = null === (pr = ur.current) || void 0 === pr ? void 0 : pr.outcome) && void 0 !== Lr ? Lr : "eN", void qr({
                      kind: "error",
                      message: Dr(rr)
                    });
                    er.current = "rolled", ur.current = {
                      name: rr.name,
                      outcome: "rolled"
                    }, Hr(rr.name)
                  }))
                })()
              },
              children: (0, gr.jsx)(jr.d, {
                name: "dice"
              })
            })]
          }), "suffixed" === (null === yr || void 0 === yr ? void 0 : yr.kind) && (0, gr.jsx)("div", {
            className: "OnboardingNameNote",
            children: Lr("homePage:onboardingNameSuffixed", {
              taken: yr.taken,
              name: yr.name
            })
          }), null !== Wr && (0, gr.jsx)("div", {
            className: "OnboardingNameNote OnboardingNameError",
            children: Wr
          })]
        }),
        submit: () => {
          if (!Br && null !== fr) {
            if (null === Cr) {
              if (Tr(fr)) return;
              return Er.current = document.activeElement === kr.current, cr.current = !0, ar(!0), void qr(null)
            }
            Jr(fr)
          }
        },
        busy: Br,
        ready: null !== fr
      }
    }

    function Mr(rr) {
      return rr < 500
    }

    function hr() {
      const rr = {
          finished: !1,
          signIn: !1
        },
        Lr = {
          press: null
        };
      return Kr.NotificationProvider.showCustomPopup({
        body: tr => (0, gr.jsx)(mr, {
          onFinish: Lr => {
            rr.finished || ((0, Sr.h)(), Lr && (0, Sr.y)(), rr.finished = !0, rr.signIn = Lr, tr())
          },
          doneRef: Lr
        }),
        middleScreenPopupClassName: "OnboardingPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        dismiss: () => {
          var rr;
          null === (rr = Lr.press) || void 0 === rr || rr.call(Lr)
        },
        onClose: () => {
          rr.finished || (0, Sr.f)(), rr.signIn && (0, Cr.e)()
        }
      })
    }

    function mr(rr) {
      let {
        onFinish: Lr,
        doneRef: tr
      } = rr;
      const {
        t: Kr
      } = (0, sr.z)(), [Cr, Rr] = (0, pr.useState)(!1), Nr = (0, pr.useRef)(!1), yr = Xr((() => {
        Lr(Nr.current)
      })), qr = rr => {
        Nr.current = rr, Rr(rr), yr.submit()
      };
      (0, pr.useEffect)((() => {
        !yr.busy && Cr && Rr(!1)
      }), [yr.busy, Cr]);
      const Br = yr.busy ? Cr ? "signIn" : "done" : null,
        ar = rr => ({
          loading: Br === rr,
          disabled: !yr.ready || null !== Br && Br !== rr
        }),
        er = yr.ready && !yr.busy ? () => {
          qr(!1)
        } : null,
        Zr = function() {
          const rr = "one_screen_signin" === Dr.e.onboarding_popup_v1 && (0, Tr.isMobileApp)(),
            [Lr, tr] = (0, pr.useState)(!1),
            sr = (0, wr.d)();
          (0, pr.useEffect)((() => {
            rr && (0, Jr.e)().then((rr => {
              sr.current && tr(rr)
            }))
          }), [rr, sr]);
          const {
            userContext: Kr,
            isUserContextUpdating: Cr
          } = (0, xr.b)(), [br, kr] = (0, pr.useState)(!Cr);
          (0, pr.useEffect)((() => {
            Cr || kr(!0)
          }), [Cr]);
          const Rr = rr && Lr && br && !Kr.isLoggedIn(),
            Nr = (0, pr.useRef)(!1);
          return (0, pr.useEffect)((() => {
            Rr && !Nr.current && (Nr.current = !0, (0, Sr.u)())
          }), [Rr]), Rr
        }(),
        vr = () => {
          qr(!0)
        };
      (0, pr.useEffect)((() => (tr.press = er, () => {
        tr.press = null
      })));
      const [jr, cr] = (0, pr.useState)(!1), fr = (0, kr.j)(((rr, Lr) => Mr(Lr))), ur = () => {
        cr(!jr)
      };
      return (0, pr.useEffect)((() => {
        (0, Sr.r)()
      }), []), (0, gr.jsxs)("div", {
        className: "Onboarding",
        children: [(0, gr.jsx)("div", {
          className: "OnboardingTitle",
          children: Kr("homePage:onboardingTitle")
        }), (0, gr.jsxs)("div", {
          className: "OnboardingBody",
          children: [yr.field, (0, gr.jsx)(nr, {
            moreOptions: jr,
            onToggleMoreOptions: ur,
            moreOptionsBelowPresets: !fr
          })]
        }), Zr && !fr && (0, gr.jsx)(Pr, {
          ...ar("signIn"),
          onPress: vr
        }), (0, gr.jsxs)("div", {
          className: "OnboardingFooter",
          children: [fr && (0, gr.jsx)(lr, {
            open: jr,
            onToggle: ur
          }), Zr && fr && (0, gr.jsx)(Wr, {
            ...ar("signIn"),
            onPress: vr,
            withIcon: !0
          }), (0, gr.jsx)(br.j, {
            className: "OnboardingPrimaryButton",
            padDefaultFocus: !0,
            ...ar("done"),
            onClick: () => {
              qr(!1)
            },
            children: Kr("homePage:onboardingDone")
          })]
        })]
      })
    }
  },
  36040: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(2237),
      sr = tr(1716);
    const Kr = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(rr, Lr) {
        rr !== this.userContext && this.sendHeld(), this.userContext = rr;
        for (const [pr, sr] of Lr) this.pending.set(pr, sr);
        if (null !== this.timer) return;
        const tr = this.lastSentAt + 1100 - Date.now();
        tr <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), tr), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(rr) {
        const Lr = Array.from(this.pending, (rr => {
          let [Lr, tr] = rr;
          return {
            XK: Lr,
            MK: tr
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), sr.c.updateCosmetics(rr, Lr).catch((rr => {
          console.error("Failed to update cosmetics", rr)
        }))
      }
    };

    function Cr(rr, Lr) {
      for (const [tr, pr] of Lr) rr.setPlayerCosmetics(tr, pr);
      if (null === pr.gameBridge.latest("connectedGame").websocketUrl) Kr.save(rr, Lr);
      else
        for (const [tr, sr] of Lr) pr.gameBridge.send("updateMyCosmetic", {
          XK: tr,
          MK: sr
        })
    }
  },
  35814: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => vr,
      g: () => Sr,
      j: () => ar,
      k: () => Br
    });
    var pr = tr(160),
      sr = tr(1407),
      Kr = tr(1330),
      Cr = tr(1244),
      br = tr(1987);
    const kr = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Sr(rr) {
      return kr[rr]
    }

    function Rr(rr) {
      return (0, br.b)(rr) ? "outdated" : rr instanceof pr.d ? 429 === rr.httpCode ? "busy" : "server" : "offline"
    }

    function Nr(rr, Lr, tr) {
      return (0, Cr.postJsonWithMetricsCookiesAndJsonResponse)(`${Kr.clientSideServerUrls.indexUrl}${Lr}`, tr, {
        retries: 3
      }, rr.getMetricsCookies()).catch((rr => (console.error("Bad response from the server when trying to change name:", Lr, rr), {
        outcome: "failed",
        failure: Rr(rr)
      })))
    }

    function yr(rr) {
      return "outcome" in rr && "failed" === rr.outcome
    }

    function qr(rr) {
      return console.error("Error when trying to get with new name from DB", rr), {
        outcome: "refused",
        message: rr
      }
    }
    async function Br(rr) {
      const Lr = await Nr(rr, "/index/name/random", {});
      return yr(Lr) ? Lr : "err" in Lr ? qr(Lr.err) : (rr.setPlayerName(Lr.name), {
        outcome: "changed",
        name: Lr.name
      })
    }
    async function ar(rr, Lr) {
      const tr = await Nr(rr, "/index/name/update", {
        name: Lr
      });
      return yr(tr) ? tr : "err" in tr ? qr(tr.err) : tr.nameExists ? {
        outcome: "taken"
      } : (rr.setPlayerName(Lr), {
        outcome: "changed",
        name: Lr
      })
    }

    function er(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const pr = 1 === Lr ? 1 : 10 ** (Lr - 1),
        Kr = String(pr + Math.floor(tr() * (10 ** Lr - pr)));
      return `${rr.slice(0,sr.f-Lr)}${Kr}`
    }
    const Zr = [1, 2, 3, 4];
    async function vr(rr, Lr) {
      const tr = await ar(rr, Lr);
      if ("taken" !== tr.outcome) return tr;
      for (const pr of Zr) {
        const tr = er(Lr, pr),
          sr = await ar(rr, tr);
        if ("taken" !== sr.outcome) return sr
      }
      return {
        outcome: "taken"
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);