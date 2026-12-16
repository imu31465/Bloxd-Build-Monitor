export const id = 285;
export const ids = [285, 298];
export const modules = {
  38900: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw
    });
    var Fw = Uw(1020),
      Dw = Uw(2308),
      uw = Uw(2725),
      jw = Uw(1527),
      pw = Uw(4860),
      ow = Uw(1428);

    function Lw() {
      return (0, pw.c)(Fw.N, null !== Dw.appBridge.appHello && null === (0, uw.appHelloStore)())
    }

    function Kw() {
      const {
        t: ww
      } = (0, jw.F)();
      return Lw() ? (0, ow.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: ww("dailyDrop:updateAppToBuy")
      }) : null
    }
  },
  38664: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(4898),
      pw = Uw(1455),
      ow = Uw(1428);

    function Lw() {
      const {
        userContext: ww
      } = (0, pw.b)(), [Pw] = (0, Fw.useState)(jw.h);
      return (0, ow.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, ow.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, ow.jsx)("div", {
          className: uw()("CharacterCustomisationLoadingFigure", {
            CharacterCustomisationLoadingJsCanvas: Pw
          }),
          children: (0, ow.jsx)(jw.d, {
            outfit: ww.getPlayerCosmetics()
          })
        })]
      })
    }
  },
  38659: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => mw,
      g: () => qw
    });
    Uw(38662);
    var Fw = Uw(76),
      Dw = Uw(38664),
      uw = Uw(38285),
      jw = Uw(38281),
      pw = Uw(1853),
      ow = Uw(1455),
      Lw = Uw(2725),
      Kw = Uw(4926),
      tw = Uw(1462),
      ew = Uw(459),
      Qw = Uw(821),
      hw = Uw(3304),
      Ew = Uw(756),
      Zw = Uw(1392),
      gw = Uw(25),
      Ww = Uw(1938),
      nw = Uw(5321),
      sw = Uw(1527),
      aw = Uw(2014),
      Aw = Uw(4564),
      lw = Uw(1428);
    const dw = (0, Fw.lazy)((() => (0, Kw.c)((ww => ww.loadCharacterCustomisationUI()), (ww => ww.CharacterCustomisationUI)))),
      Hw = "openCustomisationTab";

    function qw(ww) {
      gw.l.Kt(Hw, ww), Zw.b.openPage(ew.p.CUSTOMISATION)
    }

    function Mw() {
      const {
        t: ww
      } = (0, sw.F)(), {
        userContext: Pw
      } = (0, ow.b)(), Uw = (0, uw.g)(), Fw = (0, lw.jsxs)(aw.LinkPreserveSearch, {
        className: "CharCustomisationViewProfile",
        to: (0, Qw.j)({
          name: Pw.getPlayerName()
        }),
        onClick: () => {
          Zw.b.close()
        },
        children: [(0, lw.jsx)(pw.b, {
          name: "arrow-up-right-from-square"
        }), " ", ww("profileCard:viewProfile")]
      });
      return "sideways" === Uw ? (0, lw.jsx)(jw.g, {
        children: Fw
      }) : Fw
    }

    function mw(ww) {
      var Pw, Uw, jw;
      let {
        show: pw
      } = ww;
      const {
        t: Kw
      } = (0, sw.F)(), {
        userContext: Qw
      } = (0, ow.b)(), Zw = (0, Lw.usePurchasesAllowed)(), gw = (0, Fw.useRef)(null);
      var aw, qw;
      Qw !== tw.NULL_USER_CONTEXT && (null === (Pw = gw.current) || void 0 === Pw ? void 0 : Pw.whamm) !== Qw.whamm && (gw.current = {
        whamm: Qw.whamm,
        mountKey: (null !== (aw = null === (qw = gw.current) || void 0 === qw ? void 0 : qw.mountKey) && void 0 !== aw ? aw : -1) + 1
      });
      const [mw, fw] = (0, Fw.useState)("characters"), [Bw, zw] = (0, Fw.useState)({
        tab: "characters",
        seq: 0
      }), Yw = ww => {
        zw((Pw => ({
          tab: ww,
          seq: Pw.seq + 1
        })))
      };
      (0, Ww.i)(Hw, Yw);
      const Sw = null !== (0, nw.g)(),
        iw = Qw.getOwnedCosmeticPacks(),
        kw = ew.gc.filter((ww => "pet" === ww || "aura" === ww || "hands" === ww || "walk" === ww ? Sw || (0, hw.r)(ww).some((Pw => Pw !== `${ww}_none` && (0, hw.D)(ww, Pw, iw))) : "cape" !== ww && "nameColour" !== ww || ((0, Ew.c)(Qw.getPlayerRanks()) || Zw || "cape" === ww && (0, hw.r)(ww).some((Pw => !(0, hw.w)(ww, Pw) && (0, hw.D)(ww, Pw, iw)))))).join(),
        xw = (0, Fw.useMemo)((() => kw.split(",")), [kw]);
      return pw ? (0, lw.jsx)(uw.e, {
        tabs: xw.map((ww => ({
          value: ww,
          icon: ew.M[ww],
          label: Kw(ew.N[ww])
        }))),
        value: mw,
        ariaLabel: Kw("general:customize"),
        reselectable: !0,
        onChange: Yw,
        children: (0, lw.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, lw.jsxs)("div", {
            className: "CharCustomisationMain",
            children: [(0, Aw.f)() && (0, lw.jsx)(Mw, {}), (0, lw.jsx)(Fw.Suspense, {
              fallback: (0, lw.jsx)(Dw.e, {}),
              children: (0, lw.jsx)(dw, {
                sections: xw,
                jump: Bw,
                onSectionShown: fw
              }, null !== (Uw = null === (jw = gw.current) || void 0 === jw ? void 0 : jw.mountKey) && void 0 !== Uw ? Uw : 0)
            })]
          })
        })
      }) : null
    }
  },
  38892: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => UP,
      f: () => PP
    });
    Uw(4701);
    var Fw = Uw(1527),
      Dw = Uw(3239),
      uw = Uw(4584),
      jw = Uw(76),
      pw = Uw(459),
      ow = Uw(1392);
    var Lw = Uw(1390),
      Kw = Uw.n(Lw),
      tw = Uw(1597),
      ew = Uw(1943),
      Qw = Uw(2873),
      hw = Uw(1955),
      Ew = Uw(4628),
      Zw = Uw(1428);

    function gw(ww) {
      let {
        state: Pw,
        view: Uw,
        claiming: Dw,
        onOpen: uw
      } = ww;
      const {
        t: pw
      } = (0, Fw.F)(), ow = (0, jw.useRef)(null), Lw = "ready" === Uw.kind;
      return (0, hw.c)(ow, Lw), (0, Zw.jsxs)(tw.d, {
        level: 3,
        ref: ow,
        className: Kw()("DailyDropTile", {
          DailyDropTileReady: Lw
        }),
        children: [Lw && (0, Zw.jsx)(Qw.b, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Zw.jsx)("div", {
          className: "DailyDropTileTitle",
          children: pw("dailyDrop:name")
        }), (0, Zw.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Zw.jsx)(Ew.c, {
            className: "DailyDropTileBlock"
          }), (0, Zw.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Zw.jsx)("span", {
              children: pw("dailyDrop:basicItems")
            }), " ", (0, Zw.jsx)("span", {
              children: pw("dailyDrop:collected", {
                count: Pw.collected.length,
                total: Pw.total
              })
            })]
          })]
        }), "ready" === Uw.kind && (0, Zw.jsx)(ew.n, {
          className: "DailyDropTileOpen",
          onClick: uw,
          loading: Dw,
          children: pw("dailyDrop:open")
        }), "waiting" === Uw.kind && (0, Zw.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: pw("dailyDrop:nextIn", {
            count: Uw.hours
          })
        })]
      })
    }
    var Ww = Uw(3313),
      nw = Uw(38659),
      sw = Uw(1455),
      aw = Uw(3002),
      Aw = Uw(18),
      lw = Uw(6985),
      dw = Uw(2960),
      Hw = Uw(1853),
      qw = Uw(4891),
      Mw = Uw(4898);
    const mw = 24,
      fw = Math.PI / 180;

    function Bw(ww) {
      return ww / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mw) * 2 * Math.PI
    }

    function zw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mw;
      const Fw = (ww / (2 * Math.PI / Uw) % Uw + Uw) % Uw;
      let Dw = null,
        uw = 1 / 0;
      for (let jw = 0; jw < Uw; jw++) {
        if (!Pw[jw]) continue;
        const ww = Math.abs(jw - Fw),
          pw = Math.min(ww, Uw - ww);
        pw < uw && (Dw = jw, uw = pw)
      }
      return Dw
    }

    function Yw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mw;
      const Fw = zw(ww, Pw, Uw);
      if (null === Fw) return ww;
      const Dw = Bw(Fw, Uw) - ww;
      return ww + Dw - 2 * Math.PI * Math.round(Dw / (2 * Math.PI))
    }
    const Sw = 32,
      iw = 1e3,
      kw = 3e3;

    function xw(ww) {
      if (0 === ww.width || 0 === ww.height) return !0;
      const Pw = document.createElement("canvas");
      Pw.width = Sw, Pw.height = Sw;
      const Uw = Pw.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Uw) return !0;
      Uw.drawImage(ww, 0, 0, Sw, Sw);
      const {
        data: Fw
      } = Uw.getImageData(0, 0, Sw, Sw);
      for (let Dw = 3; Dw < Fw.length; Dw += 4)
        if (Fw[Dw] > 0) return !1;
      return !0
    }

    function Gw(ww) {
      ww.width = 0, ww.height = 0
    }

    function vw() {
      return "hidden" === document.visibilityState
    }
    async function Cw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => iw;
      for (;;) {
        await (vw() ? new Promise((ww => {
          const Pw = () => {
            vw() || (document.removeEventListener("visibilitychange", Pw), ww())
          };
          document.addEventListener("visibilitychange", Pw)
        })) : Promise.resolve());
        const Uw = Math.min(Pw(), iw);
        if (Uw <= 0) return null;
        const Fw = await ww.captureFrame(Uw);
        if (null !== Fw || !vw()) return null !== Fw && xw(Fw) ? (Gw(Fw), null) : Fw
      }
    }
    async function yw(ww, Pw) {
      const Uw = performance.now();
      let Fw = 0,
        Dw = vw() ? Uw : null;
      const uw = () => {
          vw() ? Dw ??= performance.now() : null !== Dw && (Fw += performance.now() - Dw, Dw = null)
        },
        jw = () => {
          const ww = performance.now();
          return kw - (ww - Uw - Fw - (null === Dw ? 0 : ww - Dw))
        };
      document.addEventListener("visibilitychange", uw);
      try {
        let Uw = await Cw(ww);
        for (; null === Uw && Pw() && jw() > 0;) Uw = await Cw(ww, jw);
        return Uw
      } finally {
        document.removeEventListener("visibilitychange", uw)
      }
    }
    var Rw = Uw(4290);
    const Ow = 1e4;

    function Tw(ww) {
      let {
        cosmetics: Pw
      } = ww;
      return (0, Zw.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Zw.jsx)(Rw.d, {
          cosmetics: Pw
        })
      })
    }

    function Jw(ww) {
      let {
        worn: Pw,
        jw: Uw,
        pw: Dw,
        prompting: pw,
        className: ow
      } = ww;
      const {
        t: Lw
      } = (0, Fw.F)(), ew = (0, jw.useRef)(null), [Qw, hw] = (0, jw.useState)(null), [Ew, gw] = (0, jw.useState)(!1), Ww = (0, jw.useMemo)((() => ({
        ...Pw,
        [Uw]: Dw
      })), [Pw, Uw, Dw]), nw = (0, jw.useRef)([]), sw = (0, jw.useRef)(null), aw = (0, jw.useRef)(0), Aw = (0, jw.useRef)(null), lw = (0, jw.useRef)(!0), dw = (0, jw.useCallback)((() => {
        const ww = sw.current,
          Pw = nw.current,
          Uw = zw(aw.current, Pw),
          Fw = null === Uw ? null : Pw[Uw],
          Dw = null === ww || void 0 === ww ? void 0 : ww.getContext("2d");
        ww && Fw && Dw && (ww.width === Fw.width && ww.height === Fw.height || (ww.width = Fw.width, ww.height = Fw.height), Dw.clearRect(0, 0, ww.width, ww.height), Dw.drawImage(Fw, 0, 0))
      }), []);
      async function Sw(ww, Pw) {
        const Uw = performance.now(),
          Fw = () => ew.current === ww;
        let Dw = 0;
        for (const uw of function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mw;
            const Pw = [],
              Uw = new Set;
            for (let Fw = ww / 2; Fw >= 1 && Number.isInteger(Fw); Fw /= 2)
              for (let Dw = 0; Dw < ww; Dw += Fw) Uw.has(Dw) || (Uw.add(Dw), Pw.push(Dw));
            for (let Fw = 0; Fw < ww; Fw++) Uw.has(Fw) || Pw.push(Fw);
            return Pw
          }()) {
          if (!Fw()) break;
          ww.turnCamera(Bw(uw));
          const Uw = 0 === uw ? await yw(Pw, Fw) : await Cw(Pw);
          if (!Fw()) {
            null !== Uw && Gw(Uw);
            break
          }
          if (null !== Uw) nw.current[uw] = Uw, Dw++, 0 === uw && hw("stills");
          else if (0 === uw) break
        }
        Dw > 0 && console.info(`Lucky Skin Block's Before: ${Dw} stills in ${Math.round(performance.now()-Uw)} ms`)
      }

      function iw(ww) {
        var Pw, Uw;
        (null === (Pw = Aw.current) || void 0 === Pw ? void 0 : Pw.pointerId) === ww.pointerId && (Aw.current = null, lw.current || (aw.current = Yw(aw.current, nw.current), dw(), null === (Uw = ew.current) || void 0 === Uw || Uw.turnCamera(aw.current)))
      }(0, jw.useEffect)((() => {
        "stills" === Qw && dw()
      }), [Qw, dw]), (0, jw.useEffect)((() => () => {
        for (const ww of nw.current) ww && Gw(ww);
        nw.current = []
      }), []);
      const kw = pw,
        xw = kw ? {
          onPointerDown: ww => {
            null === Aw.current && (ww.currentTarget.setPointerCapture(ww.pointerId), Aw.current = {
              pointerId: ww.pointerId,
              startX: ww.clientX,
              startTurn: aw.current
            })
          },
          onPointerMove: ww => {
            const Pw = Aw.current;
            var Uw;
            null !== Pw && Pw.pointerId === ww.pointerId && (aw.current = Pw.startTurn - (ww.clientX - Pw.startX) * fw, dw(), lw.current || null === (Uw = ew.current) || void 0 === Uw || Uw.turnCamera(aw.current))
          },
          onPointerUp: iw,
          onPointerCancel: iw
        } : {};
      return (0, Zw.jsxs)("div", {
        className: Kw()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: kw
        }, ow),
        children: [(0, Zw.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Zw.jsxs)(tw.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...xw,
            children: ["stills" === Qw && (0, Zw.jsx)("canvas", {
              ref: sw,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Qw && (0, Zw.jsx)(Tw, {
              cosmetics: Pw
            }), null === Qw && (0, Zw.jsx)(Mw.g, {
              outfit: Pw
            })]
          }), (0, Zw.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Lw("dailyDrop:before")
          })]
        }), (0, Zw.jsx)(Hw.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Zw.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Zw.jsxs)(tw.d, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, Zw.jsx)("div", {
              className: Kw()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Ew
              }),
              children: (0, Zw.jsx)(qw.c, {
                ref: ew,
                loadingCover: !1,
                onReady: () => {
                  var ww, Uw;
                  null === (ww = ew.current) || void 0 === ww || ww.resetCamera(), null === (Uw = ew.current) || void 0 === Uw || Uw.setAllCosmetics(Pw)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const ww = ew.current;
                      if (!ww) return;
                      const Pw = ww.getDevTools();
                      try {
                        Pw && await Sw(ww, Pw)
                      } catch (jw) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", jw)
                      } finally {
                        lw.current = !1
                      }
                      if (ew.current !== ww) return;
                      nw.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, uw.u)("daily_drop.before_head", "no_front_still"), hw("head")), null === Aw.current && (aw.current = Yw(aw.current, nw.current)), ww.turnCamera(aw.current), dw(), ww.updateCosmetic(Uw, Dw);
                      const Fw = new Promise((ww => {
                        setTimeout(ww, Ow)
                      }));
                      await Promise.race([ww.ensureReadyForCapture(Uw), Fw]).catch((ww => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ww)
                      })), ew.current === ww && gw(!0)
                    }()
                  }))
                }
              })
            }), !Ew && (0, Zw.jsx)(Mw.g, {
              outfit: Ww
            }), (0, Zw.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...xw
            })]
          }), (0, Zw.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Lw("dailyDrop:after")
          })]
        })]
      })
    }
    var Vw = Uw(38485),
      rw = Uw(3177);
    const Iw = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Xw = {
        opening: 900,
        shrinking: 700
      };

    function Nw(ww) {
      let {
        drop: Pw,
        onClose: Uw
      } = ww;
      const {
        t: Dw
      } = (0, Fw.F)(), {
        userContext: pw
      } = (0, sw.b)(), {
        state: ow,
        view: Lw
      } = (0, uw.y)(), [Qw, hw] = (0, jw.useState)("closed"), [gw] = (0, jw.useState)((() => ({
        ...pw.getPlayerCosmetics()
      }))), [qw] = (0, jw.useState)((() => (0, uw.h)(Pw, gw))), [Mw, mw] = (0, jw.useState)(!1), [fw, Bw] = (0, jw.useState)(!1), [zw] = (0, jw.useState)((() => null === ow ? Promise.resolve(null) : (0, Vw.f)(ow))), [Yw, Sw] = (0, jw.useState)(null), iw = (0, aw.b)(), {
        gameState: kw
      } = (0, Aw.p)(["gameState"]);
      async function xw() {
        const ww = await zw;
        iw.current && (null === ww ? (Uw(), (0, Vw.l)(ow)) : ((0, rw.g)(), Sw(ww), hw("remind")))
      }

      function Gw(ww) {
        null !== Yw && (0, Vw.c)(Yw, ww), Uw()
      }(0, jw.useEffect)((() => {
        (0, uw.u)("daily_drop.reveal_step", Qw)
      }), [Qw]), (0, jw.useEffect)((() => {
        const ww = Xw[Qw];
        if (void 0 === ww) return;
        const Pw = setTimeout((() => {
          hw(Iw[Qw])
        }), ww);
        return () => {
          clearTimeout(Pw)
        }
      }), [Qw]);
      const vw = Dw(`dailyDrop:kind_${qw.jw}`),
        Cw = ow && Dw("dailyDrop:collected", {
          count: ow.collected.length,
          total: ow.total
        }),
        yw = "revealed" === Qw || "shrinking" === Qw,
        Rw = "equip" !== Qw && "remind" !== Qw;
      return (0, Zw.jsx)(lw.e, {
        className: "DailyDropRevealScreen",
        close: "remind" === Qw ? () => {
          Gw(!1)
        } : Uw,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Zw.jsxs)(tw.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Kw()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Qw,
            DailyDropRevealShrinking: "shrinking" === Qw,
            DailyDropRevealFiguresShown: "shrinking" === Qw || "equip" === Qw || "remind" === Qw
          }),
          children: [(0, Zw.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Zw.jsx)(Jw, {
              className: "DailyDropRevealStageFigures",
              worn: gw,
              jw: qw.jw,
              pw: qw.pw,
              prompting: !Rw
            }), ("closed" === Qw || "opening" === Qw) && (0, Zw.jsx)(Ew.c, {
              className: "DailyDropRevealBlock",
              open: "opening" === Qw
            }), yw && (0, Zw.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Zw.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Ww.n)(qw.jw,qw.pw).previewTex}.png`,
                alt: vw,
                draggable: !1
              })
            })]
          }), Rw && (0, Zw.jsxs)(Zw.Fragment, {
            children: [(0, Zw.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Zw.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: yw ? vw : Dw("dailyDrop:name")
              }), "closed" === Qw && (0, Zw.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Dw("dailyDrop:tapToOpen")
              }), "revealed" === Qw && (0, Zw.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Dw("dailyDrop:tapToContinue")
              })]
            }), (0, Zw.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Dw("closed" === Qw ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                hw(Iw[Qw])
              }
            })]
          }), "equip" === Qw && (0, Zw.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Zw.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: vw
            }), (0, Zw.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Dw("dailyDrop:equipQuestion")
            }), (0, Zw.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Zw.jsx)(ew.g, {
                className: "DailyDropRevealButton",
                disabled: Mw,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, uw.u)("daily_drop.not_now", Pw), xw()
                },
                children: Dw("dailyDrop:notNow")
              }), (0, Zw.jsx)(ew.g, {
                className: "DailyDropRevealButton",
                loading: Mw,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, uw.u)("daily_drop.equip", Pw), mw(!0), Bw(!1);
                    try {
                      await (0, uw.f)(pw, qw.jw, qw.pw)
                    } catch (ww) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ww), mw(!1), void Bw(!0)
                    }
                    await xw()
                  }()
                },
                children: Dw("dailyDrop:equip")
              })]
            }), fw && (0, Zw.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Dw("dailyDrop:equipFailed")
            }), !(0, Aw.g)(kw) && (0, Zw.jsxs)(dw.c, {
              disabled: Mw,
              onClick: () => {
                (0, uw.u)("daily_drop.customise", Pw), (0, nw.g)(qw.jw), Uw()
              },
              children: [Dw("dailyDrop:customise"), " ", (0, Zw.jsx)(Hw.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Cw && (0, Zw.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Cw, "waiting" === (null === Lw || void 0 === Lw ? void 0 : Lw.kind) && ` \xb7 ${Dw("dailyDrop:nextInInline",{count:Lw.hours})}`]
            })]
          }), "remind" === Qw && (0, Zw.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Zw.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Dw("dailyDrop:remindTitle")
            }), (0, Zw.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Dw("dailyDrop:remindSubtitle")
            }), (0, Zw.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Zw.jsx)(ew.g, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Gw(!1)
                },
                children: Dw("dailyDrop:remindNo")
              }), (0, Zw.jsx)(ew.n, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Gw(!0)
                },
                children: Dw("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var bw = Uw(38900),
      wP = Uw(38285);

    function PP(ww, Pw) {
      const {
        t: Uw
      } = (0, Fw.F)(), Dw = function(ww, Pw) {
        const {
          state: Uw,
          view: Fw
        } = (0, uw.y)(), [Dw, Lw] = (0, jw.useState)(!1), [Kw, tw] = (0, jw.useState)(!1), [ew, Qw] = (0, jw.useState)(null), hw = (0, jw.useRef)(null), Ew = (0, jw.useRef)(!1), Zw = Pw && "ready" === (null === Fw || void 0 === Fw ? void 0 : Fw.kind);
        (0, jw.useEffect)((() => {
          ww ? Zw && !Ew.current && (Ew.current = !0, (0, uw.u)("daily_drop.shown", "tile")) : Ew.current = !1
        }), [ww, Zw]), (0, jw.useEffect)((() => {
          ww || (sw(), tw(!1))
        }), [ww]);
        const gw = ww && null === ew && !(0, uw.q)(Fw);
        (0, jw.useEffect)((() => {
          gw && ow.b.openPage(pw.p.CUSTOMISATION)
        }), [gw]);
        const Ww = (0, jw.useRef)(!1),
          nw = (0, jw.useRef)(ww);

        function sw() {
          null !== hw.current && (hw.current = null, Qw(null))
        }
        return nw.current = ww, {
          state: Uw,
          view: Fw,
          claiming: Dw,
          claimFailed: Kw,
          reveal: ew,
          open: async function() {
            if (!Ww.current) {
              Ww.current = !0, Lw(!0), tw(!1);
              try {
                const {
                  state: ww,
                  drop: Pw
                } = await (0, uw.c)();
                if (null === ww || null === Pw) return;
                if (!nw.current) return;
                (0, uw.u)("daily_drop.open", Pw), hw.current = {
                  state: ww,
                  drop: Pw
                }, Qw(hw.current)
              } catch (ww) {
                console.error("Failed to claim the Lucky Skin Block", ww), nw.current && tw(!0)
              } finally {
                Ww.current = !1, Lw(!1)
              }
            }
          },
          closeReveal: sw
        }
      }(ww, Pw);
      return {
        shown: (0, uw.q)(Dw.view) || null !== Dw.reveal,
        tile: Dw.state && Dw.view && (0, Zw.jsx)(gw, {
          state: Dw.state,
          view: Dw.view,
          claiming: Dw.claiming,
          onOpen: Dw.open
        }),
        claimFailed: Dw.claimFailed && (0, Zw.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Uw("dailyDrop:claimFailed")
        }),
        reveal: Dw.reveal && (0, Zw.jsx)(Nw, {
          drop: Dw.reveal.drop,
          onClose: Dw.closeReveal
        })
      }
    }

    function UP(ww) {
      let {
        show: Pw
      } = ww;
      const Uw = PP(Pw, Pw);
      return (0, Dw.H)(Pw && Uw.shown, (0, Dw.I)(), (ww => {
        (0, uw.u)("daily_drop.store_only_open", ww)
      })), Pw && Uw.shown ? (0, Zw.jsx)(wP.b, {
        className: "Store",
        children: (0, Zw.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Uw.claimFailed, Uw.tile && (0, Zw.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Uw.tile, (0, Zw.jsx)(bw.e, {})]
          }), Uw.reveal]
        })
      }) : null
    }
  },
  38485: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => hw,
      f: () => Qw,
      h: () => gw,
      l: () => Ww
    });
    var Fw = Uw(18),
      Dw = Uw(3177),
      uw = Uw(3188),
      jw = Uw(2191),
      pw = Uw(3199),
      ow = Uw(36),
      Lw = Uw(1462),
      Kw = Uw(4584);
    const tw = "dailyDropReminderAsked_";
    async function ew() {
      const ww = await Lw.userContextManager.getCurrentUserContext();
      return tw + ww.whamm
    }

    function Qw(ww) {
      return async function(ww) {
        if (ww.remindersOn || (0, Fw.g)(Fw.d.get("gameState"))) return null;
        const Pw = await ew();
        if (null !== ow.h.getItem(Pw)) return null;
        const [Uw, jw] = await Promise.all([(0, uw.g)().catch((ww => (console.error("Couldn't tell whether this device can take push notifications:", ww), null))), Ew()]);
        if (null === Uw && !jw) return null;
        if (null !== Uw && ((0, Dw.c)() || (0, uw.i)())) return null;
        return {
          askedKey: Pw,
          requester: Uw
        }
      }(ww).catch((ww => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ww), null)))
    }

    function hw(ww, Pw) {
      ow.h.setItem(ww.askedKey, !0), (0, uw.m)(), (0, Kw.u)("daily_drop.remind", Pw ? "yes" : "no"), Pw && Zw(ww.requester)
    }

    function Ew() {
      return (0, pw.c)().then((ww => ww.app + ww.browser + ww.msnPlay > 0), (ww => (console.error("Couldn't tell where push notifications reach this account:", ww), !0)))
    }
    async function Zw(ww) {
      const Pw = (0, Kw.x)({
          remindersOn: !0
        }),
        Uw = null === ww ? Promise.resolve() : ww(),
        [Fw, Dw] = await Promise.allSettled([Pw, Uw]);
      "rejected" === Fw.status && console.error("Failed to turn on Lucky Skin Block reminders:", Fw.reason), "rejected" === Dw.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Dw.reason), "rejected" !== Fw.status && "rejected" !== Dw.status || jw.d.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }

    function gw() {
      ew().then((ww => {
        ow.h.setItem(ww, !0)
      }), (ww => {
        console.error("Failed to keep the Lucky Skin Block reminders choice:", ww)
      }))
    }
    async function Ww(ww) {
      let Pw = null;
      try {
        const Uw = await ew();
        null === ww || ww.remindersOn || null !== ow.h.getItem(Uw) || (Pw = Uw)
      } catch (Fw) {
        console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Fw)
      }
      if (null === Pw) return void await (0, Dw.j)("dailyDrop");
      const Uw = Pw;
      await (0, Dw.j)("dailyDrop", {
        copy: {
          title: "mobilePushNotifications:optInTitle",
          subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
        },
        onAllow: () => {
          ow.h.setItem(Uw, !0), Zw(null)
        }
      })
    }
  },
  38643: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => gw,
      g: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(127),
      uw = Uw(6022),
      jw = Uw(1527),
      pw = Uw(1853),
      ow = Uw(1597),
      Lw = Uw(1943),
      Kw = Uw(38634),
      tw = Uw(1428);
    const ew = 1024;

    function Qw() {
      return !(0, Dw.isMobileApp)()
    }
    const hw = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Ew(ww) {
      var Pw;
      const Uw = null === (Pw = /\.([a-z0-9]+)$/i.exec(ww.name)) || void 0 === Pw ? void 0 : Pw[1].toLowerCase(),
        Fw = "" === ww.type && void 0 !== Uw ? hw[Uw] : void 0;
      return void 0 === Fw ? ww : new File([ww], ww.name, {
        type: Fw,
        lastModified: ww.lastModified
      })
    }

    function Zw(ww, Pw) {
      return ww.contentTypes.some((ww => ww === Pw))
    }

    function gw(ww) {
      let {
        files: Pw,
        onChange: Uw,
        limits: Dw,
        disabled: Qw
      } = ww;
      const {
        t: hw
      } = (0, jw.F)(), gw = (0, Fw.useRef)(null), [Ww, nw] = (0, Fw.useState)(null), sw = (0, Kw.o)(Dw);
      return (0, tw.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, tw.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, tw.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [(0, Kw.B)(Dw) && hw("feedback:attachHintClips", sw), !(0, Kw.B)(Dw) && hw("feedback:attachHintImages", sw)]
          }), (0, tw.jsx)("input", {
            ref: gw,
            type: "file",
            accept: Dw.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ww => {
              var Fw;
              const uw = Array.from(null !== (Fw = ww.target.files) && void 0 !== Fw ? Fw : []);
              ww.target.value = "";
              const jw = function(ww, Pw, Uw) {
                const Fw = [...ww];
                let Dw = null;
                for (const uw of Pw.map(Ew)) {
                  let ww = null;
                  Zw(Uw, uw.type) ? 0 === uw.size ? ww = "invalid" : uw.size > Uw.maxFileBytes ? ww = "attachmentTooLarge" : Fw.length >= Uw.maxFiles && (ww = "tooManyAttachments") : ww = "attachmentTypeNotAllowed", null === ww ? Fw.push(uw) : Dw ??= ww
                }
                return {
                  files: Fw,
                  refusal: Dw
                }
              }(Pw, uw, Dw);
              nw(jw.refusal), Uw(jw.files)
            }
          }), (0, tw.jsx)(Lw.g, {
            className: "PlayerFeedbackAttachButton",
            disabled: Qw || Pw.length >= Dw.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, uw.f)(gw.current)
            },
            children: hw("feedback:attach")
          })]
        }), Pw.length > 0 && (0, tw.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: Pw.map(((ww, Fw) => {
            return (0, tw.jsxs)(ow.d, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, tw.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ww.name
              }), (0, tw.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Dw = ww.size, Dw >= Kw.c ? `${(Dw/Kw.c).toFixed(1)} MB` : `${Math.max(1,Math.round(Dw/ew))} KB`)
              }), (0, tw.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": hw("feedback:removeFile", {
                  name: ww.name
                }),
                onClick: () => {
                  nw(null), Uw(Pw.filter(((ww, Pw) => Pw !== Fw)))
                },
                children: (0, tw.jsx)(pw.b, {
                  name: "xmark"
                })
              })]
            }, `${Fw}:${ww.name}`);
            var Dw
          }))
        }), null !== Ww && (0, tw.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: hw((0, Kw.r)(Ww, Dw), sw)
        })]
      })
    }
  },
  38631: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => hw,
      g: () => Ew,
      j: () => tw,
      n: () => Qw,
      q: () => ew
    });
    var Fw = Uw(1462);
    const Dw = "guest",
      uw = {
        kind: "bug",
        categories: {
          bug: null,
          feedback: null
        },
        severities: {
          bug: "minor",
          feedback: null
        },
        text: "",
        game: ""
      };
    let jw = uw,
      pw = null,
      ow = 0;

    function Lw() {
      var ww;
      const Pw = Fw.userContextManager.peekCurrentUserContextOwner();
      return null === Pw ? null : null !== (ww = Pw.signedInAccountId()) && void 0 !== ww ? ww : Dw
    }

    function Kw(ww, Pw) {
      return ww.kind === Pw.kind && ww.categories.bug === Pw.categories.bug && ww.categories.feedback === Pw.categories.feedback && ww.severities.bug === Pw.severities.bug && ww.severities.feedback === Pw.severities.feedback && ww.text === Pw.text && ww.game === Pw.game
    }

    function tw() {
      const ww = Lw();
      return null !== ww && null !== pw && ww !== pw && Zw(), {
        opened: jw,
        owner: null !== ww && void 0 !== ww ? ww : pw,
        confirmedSends: ow
      }
    }

    function ew(ww, Pw) {
      jw = function(ww) {
        let {
          categories: Pw,
          text: Uw,
          game: Fw
        } = ww;
        return null === Pw.bug && null === Pw.feedback && "" === Uw && "" === Fw
      }(ww) ? uw : ww, pw = null !== Pw && void 0 !== Pw ? Pw : Lw()
    }

    function Qw(ww, Pw) {
      Pw.confirmedSends !== ow && Kw(ww, Pw.opened) || ew(ww, Pw.owner)
    }

    function hw(ww) {
      ow++, Kw(jw, ww) && Zw()
    }

    function Ew(ww) {
      const Pw = Lw();
      return Kw(jw, ww) && (null === Pw || null === pw || Pw === pw)
    }

    function Zw() {
      jw = uw, pw = null
    }
  },
  38634: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => tw,
      c: () => Kw,
      e: () => Dw,
      i: () => ow,
      j: () => uw,
      k: () => Fw,
      o: () => ew,
      r: () => hw,
      t: () => Lw,
      w: () => pw,
      z: () => jw
    });
    const Fw = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Dw = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      uw = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      jw = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      pw = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      ow = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Lw = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      Kw = 1048576;

    function tw(ww) {
      return ww.contentTypes.some((ww => ww.startsWith("video/")))
    }

    function ew(ww) {
      return {
        min: String(ww.minTextLength),
        max: String(ww.maxFiles),
        size: String(Math.floor(ww.maxFileBytes / Kw))
      }
    }
    const Qw = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function hw(ww, Pw) {
      return "attachmentTypeNotAllowed" !== ww || tw(Pw) ? Qw[ww] : "feedback:fileTypeImages"
    }
  },
  38652: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(459),
      Dw = Uw(1392),
      uw = Uw(127),
      jw = Uw(2191);

    function pw(ww) {
      "inGame" === ww ? (Dw.b.openPage(Fw.p.LOBBY_LEADERBOARD), jw.d.showMessage({
        translationKey: "feedback:reportPlayerInGame"
      })) : uw.featureFlags.useSocialFeatures ? (Dw.b.openPage(Fw.p.SOCIAL), jw.d.showMessage({
        translationKey: "feedback:reportPlayerOutOfGame"
      })) : jw.d.showMessage({
        translationKey: "general:reportFromGame"
      })
    }
  },
  38259: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(38262);

    function uw() {
      const [ww, Pw] = (0, Fw.useState)(Dw.p);
      return (0, Fw.useEffect)((() => {
        const ww = () => {
          Pw((0, Dw.p)())
        };
        return ww(), (0, Dw.c)(ww)
      }), []), ww
    }
  },
  38907: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(2122),
      uw = Uw(18),
      jw = Uw(1409),
      pw = Uw(1527),
      ow = Uw(1813),
      Lw = Uw(1853),
      Kw = Uw(5391),
      tw = Uw(1943),
      ew = Uw(6783),
      Qw = Uw(1629),
      hw = Uw(3239),
      Ew = Uw(4255),
      Zw = Uw(4271),
      gw = Uw(4243),
      Ww = Uw(1428);

    function nw(ww) {
      let {
        close: Pw
      } = ww;
      const {
        t: Uw
      } = (0, pw.F)(), [uw, jw] = (0, Fw.useState)(!1), ow = (hw = window.location.origin, Zw = Uw("giftCard:heading"), {
        link: `${hw}${Dw.h}`,
        text: Zw
      });
      var hw, Zw;
      return (0, Ww.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, Ww.jsx)(Qw.c, {
          children: Uw("giftCardExitPrompt:title")
        }), (0, Ww.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Uw("giftCardExitPrompt:text")
        }), (0, Ww.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, Ww.jsxs)(tw.n, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, gw.d)(), Pw()
            },
            children: [Uw("giftCardExitPrompt:view"), " ", (0, Ww.jsx)(Lw.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Ww.jsx)(Kw.e, {
            getLink: () => ow.link,
            shareText: ow.text,
            label: ww => ww ? (0, Ww.jsxs)(Ww.Fragment, {
              children: [(0, Ww.jsx)(Lw.b, {
                name: "up-from-bracket"
              }), " ", Uw("giftCardExitPrompt:share")]
            }) : (0, Ww.jsxs)(Ww.Fragment, {
              children: [(0, Ww.jsx)(Lw.b, {
                name: "copy"
              }), " ", Uw("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, Ww.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, Ww.jsx)(ew.b, {
            checked: uw,
            onChange: ww => {
              var Pw;
              Pw = ww.target.checked, jw(Pw), (0, Ew.m)(Pw)
            }
          }), Uw("giftCardExitPrompt:neverAgain")]
        }), (0, Ww.jsx)(tw.P, {
          className: "GiftCardExitPromptCancel",
          onClick: Pw,
          children: Uw("general:cancel")
        })]
      })
    }

    function sw(ww) {
      const Pw = (0, Zw.p)(),
        Uw = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => {
        var Fw, Dw;
        if (ww) return void(Uw.current = (0, Ew.g)());
        const pw = Uw.current;
        if (null === pw) return;
        Uw.current = null;
        const Lw = (0, Ew.p)(Date.now());
        (0, Ew.d)({
          giftCardsInStore: Pw,
          menuClosed: "pause" === (null !== (Fw = null === (Dw = (0, jw.z)(uw.d.get("menuStack"))) || void 0 === Dw ? void 0 : Dw.kind) && void 0 !== Fw ? Fw : "pause"),
          inGame: (0, uw.g)(uw.d.get("gameState")),
          idleVisit: (0, Ew.t)(pw) && "giftCardRedeem" !== (0, hw.l)(),
          ...(0, Ew.k)(),
          today: Lw
        }) && ((0, Ew.n)(Lw), ow.NotificationProvider.showCustomPopup({
          body: ww => (0, Ww.jsx)(nw, {
            close: ww
          }),
          disableExitButton: !0,
          unlockPointerKey: "GiftCardExitPrompt"
        }))
      }), [ww])
    }
  },
  38381: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow
    });
    var Fw = Uw(1527),
      Dw = Uw(2960),
      uw = Uw(38387),
      jw = Uw(38394),
      pw = Uw(1428);

    function ow() {
      const {
        t: ww
      } = (0, Fw.F)();
      return (0, uw.i)() ? (0, pw.jsxs)("div", {
        className: "SettingBox",
        children: [(0, pw.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ww("giftCardRedeem:settingsLabel")
        }), (0, pw.jsx)(Dw.c, {
          onClick: jw.d,
          children: ww("giftCardRedeem:link")
        })]
      }) : null
    }
  },
  38857: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      e: () => Kw
    });
    const Fw = Uw.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Dw = Uw.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      uw = Uw.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      jw = Uw.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      pw = Uw.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      ow = new Map([
        [2100, Fw],
        [5250, uw],
        [11e3, jw],
        [22e3, pw]
      ]);

    function Lw(ww) {
      return ow.get(ww)
    }
    const Kw = Dw
  },
  38394: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(1813),
      Dw = Uw(3239),
      uw = Uw(38396),
      jw = Uw(1428);

    function pw() {
      Fw.NotificationProvider.showCustomPopup({
        body: ww => (0, jw.jsx)(uw.e, {
          initialCode: null,
          onSpend: () => {
            ww(), (0, Dw.t)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }
  },
  38910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tw
    });
    var Fw = Uw(76),
      Dw = Uw(1527),
      uw = Uw(5064),
      jw = Uw(1597),
      pw = Uw(4636),
      ow = Uw(38914),
      Lw = Uw(38921),
      Kw = Uw(1428);

    function tw(ww) {
      let {
        view: Pw,
        highlight: Uw,
        scrollSignal: tw,
        onScrolledIntoView: ew
      } = ww;
      const {
        t: Qw
      } = (0, Dw.F)(), {
        purchaseUnderWay: hw,
        notice: Ew,
        needsLogin: Zw,
        buyPack: gw
      } = (0, Lw.f)("banner");
      (0, pw.N)(Pw.arm, "banner");
      const Ww = (0, Fw.useRef)(null);
      return (0, Fw.useEffect)((() => {
        var ww;
        tw > 0 && (null === (ww = Ww.current) || void 0 === ww || ww.scrollIntoView({
          block: "nearest"
        }), ew())
      }), [tw]), (0, Kw.jsxs)(jw.d, {
        level: 3,
        size: "medium",
        ref: Ww,
        className: "NewPlayerDealBanner",
        children: [(0, Kw.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Kw.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Qw("newPlayerDeal:title")
          }), (0, Kw.jsx)(ow.b, {
            endsAt: Pw.endsAt
          })]
        }), (0, Kw.jsx)(ow.c, {
          view: Pw,
          needsLogin: Zw,
          busy: hw,
          highlight: Uw,
          onBuy: ww => {
            gw(Pw, ww)
          }
        }), (0, Kw.jsx)(uw.d, {
          notice: Ew,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
  },
  38914: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ew,
      c: () => gw
    });
    Uw(38916);
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(1597),
      ow = Uw(1943),
      Lw = Uw(4665),
      Kw = Uw(1853),
      tw = Uw(4297),
      ew = Uw(5037),
      Qw = Uw(3248),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        endsAt: Pw,
        className: Uw,
        children: Fw
      } = ww;
      return (0, hw.jsxs)(pw.d, {
        level: 2,
        as: "span",
        className: uw()("NewPlayerDealClock", Uw),
        children: [(0, hw.jsx)(Kw.b, {
          name: "hourglass"
        }), (0, hw.jsx)(Lw.e, {
          toTime: Pw
        }), Fw]
      })
    }

    function Zw(ww) {
      let {
        offered: Pw,
        needsLogin: Uw,
        busy: Fw,
        highlight: Dw,
        lit: Lw,
        onBuy: Kw
      } = ww;
      const {
        t: Ew
      } = (0, jw.F)(), {
        pack: Zw
      } = Pw, gw = (0, ew.f)(Pw.package), Ww = Ew("newPlayerDeal:split", {
        usual: Zw.usualGems.toLocaleString(),
        bonus: (Zw.gems - Zw.usualGems).toLocaleString()
      });
      return (0, hw.jsxs)(pw.d, {
        level: 2,
        className: uw()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Dw
        }),
        children: [(0, hw.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Lw && (0, hw.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, hw.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, hw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, hw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, hw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, hw.jsx)("img", {
            src: Qw.b[Pw.tier],
            alt: "",
            draggable: !1
          }), (0, hw.jsx)(pw.d, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Ew("newPlayerDeal:tag")
          })]
        }), (0, hw.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, hw.jsx)(tw.e, {
            className: "NewPlayerDealPackAmount",
            amount: Zw.gems
          }), Lw && (0, hw.jsx)(pw.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Ww
          }), !Lw && (0, hw.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Ww
          })]
        }), (0, hw.jsx)(ow.n, {
          className: "NewPlayerDealBuy",
          loading: Fw,
          onClick: Kw,
          ariaLabel: Ew("newPlayerDeal:buyLabel", {
            amount: Zw.gems.toLocaleString(),
            price: gw
          }),
          children: Ew(Uw ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: gw
          })
        })]
      })
    }

    function gw(ww) {
      let {
        view: Pw,
        needsLogin: Uw,
        busy: Dw,
        highlight: ow,
        lit: Lw = !1,
        limitBelow: Kw = !0,
        onBuy: tw
      } = ww;
      const {
        t: ew
      } = (0, jw.F)();
      return (0, hw.jsxs)("div", {
        className: uw()("NewPlayerDealPacks", Pw.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [Pw.packs.map(((ww, Pw) => (0, hw.jsxs)(Fw.Fragment, {
          children: [Pw > 0 && (0, hw.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, hw.jsx)("i", {})
          }), (0, hw.jsx)(Zw, {
            offered: ww,
            needsLogin: Uw,
            busy: Dw,
            highlight: ow === ww.pack.packageId,
            lit: Lw,
            onBuy: () => {
              tw(ww)
            }
          })]
        }, ww.pack.packageId))), Kw && (0, hw.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, hw.jsx)(pw.d, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: ew("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38927: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew
    });
    Uw(38916);
    var Fw = Uw(1527),
      Dw = Uw(1813),
      uw = Uw(4670),
      jw = Uw(1943),
      pw = Uw(4297),
      ow = Uw(4644),
      Lw = Uw(1428);

    function Kw(ww) {
      let {
        wallet: Pw,
        close: Uw
      } = ww;
      const {
        t: Dw
      } = (0, Fw.F)();
      return (0, Lw.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Lw.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Lw.jsx)("span", {
            children: Dw("newPlayerDeal:giftable")
          }), (0, Lw.jsx)(pw.e, {
            amount: (0, uw.getGiftableBalance)(Pw)
          }), (0, Lw.jsx)("span", {
            children: Dw("newPlayerDeal:ungiftable")
          }), (0, Lw.jsx)(pw.e, {
            amount: Pw.ungiftable
          })]
        }), (0, Lw.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Dw("newPlayerDeal:ungiftableWhy")
        }), (0, Lw.jsx)(jw.n, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Uw,
          children: Dw("general:ok")
        })]
      })
    }

    function tw(ww) {
      Dw.NotificationProvider.showCustomPopup({
        body: Pw => (0, Lw.jsx)(Kw, {
          wallet: ww,
          close: Pw
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    async function ew(ww) {
      var Pw;
      if ("gift" === (null === (Pw = (0, ow.i)()) || void 0 === Pw ? void 0 : Pw.show)) return void tw(ow.c);
      const Uw = await (0, uw.getPremiumCurrencyWallet)();
      null !== Uw && Uw.ungiftable > 0 && ww() && tw(Uw)
    }
  },
  38921: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => lw,
      f: () => Hw
    });
    Uw(38916);
    var Fw = Uw(4733),
      Dw = Uw(1972),
      uw = Uw(4724),
      jw = Uw(4779),
      pw = Uw(4828),
      ow = Uw(4753),
      Lw = Uw(1527),
      Kw = Uw(1813),
      tw = Uw(1455),
      ew = Uw(1943),
      Qw = Uw(1853),
      hw = Uw(4297),
      Ew = Uw(4670),
      Zw = Uw(4802),
      gw = Uw(4636),
      Ww = Uw(4644),
      nw = Uw(4652),
      sw = Uw(1428);
    const aw = new pw.e(ow.getBillingClient, ow.addPurchaseRecordListener);

    function Aw(ww, Pw) {
      return (null === ww || !(0, gw.p)(ww)) && ((0, Dw.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${Pw.pack.packageId}`
      }), null !== ww && (0, gw.t)(ww), (0, Zw.m)() || lw(Pw.pack.gems), !0)
    }

    function lw(ww) {
      Kw.NotificationProvider.showCustomPopup({
        body: Pw => (0, sw.jsx)(dw, {
          gems: ww,
          close: Pw
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function dw(ww) {
      let {
        gems: Pw,
        close: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Lw.F)();
      return (0, sw.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, sw.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, sw.jsx)(Qw.b, {
            name: "circle-check"
          }), (0, sw.jsx)(hw.e, {
            amount: Pw
          }), (0, sw.jsx)("span", {
            children: Fw("newPlayerDeal:added")
          })]
        }), (0, sw.jsx)(ew.n, {
          className: "NewPlayerDealAddedOk",
          onClick: Uw,
          children: Fw("general:ok")
        })]
      })
    }

    function Hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Uw
      } = (0, tw.b)(), Dw = (ww, Uw) => {
        Pw(), (0, uw.c)(ww, Uw, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: pw,
        notice: Lw,
        buy: Kw
      } = (0, jw.s)(Dw), ew = (0, ow.usePageBillingEligible)(Uw), Qw = (0, Ww.i)(), hw = null === Qw ? !ew : Qw.guest && !Uw.isLoggedIn();
      return {
        purchaseUnderWay: pw,
        notice: Lw,
        needsLogin: hw,
        buyPack: function(Pw, uw) {
          (0, gw.z)("new_player_deal.buy", (0, nw.c)(Pw.arm, ww, uw.pack.packageId)), null === Qw ? Kw(function(ww) {
            return {
              sku: ww.pack.packageId,
              tier: ww.tier,
              amount: ww.pack.gems,
              bonusPercent: 0,
              package: ww.package
            }
          }(uw), null, "newPlayerDeal", {
            followPending: !1
          }).then((ww => {
            ! function(ww, Pw, Uw) {
              const Dw = (0, gw.b)(Pw);
              switch (ww.kind) {
                case "completed":
                  Aw(Dw, Uw);
                  break;
                case "pending":
                case "blocked":
                  aw.followForPage(ww.intentId, (() => {
                    Ew.premiumCurrencyWalletStore.refresh(), Aw(Dw, Uw)
                  }));
                  break;
                case "unknownPackage":
                  (0, gw.F)(Pw, null);
                  break;
                case "failed":
                  ww.errorKey === Fw.f.newPlayerDealUnavailable && (0, gw.F)(Pw, null)
              }
            }(ww, Uw, uw)
          })) : hw ? Dw(uw.pack.packageId, null) : Aw((0, gw.b)(Uw), uw) && (0, Zw.m)() && (0, Zw.y)({
            amount: uw.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: uw.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39025: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Aw,
      e: () => dw,
      i: () => lw
    });
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(4325),
      jw = Uw(1597),
      pw = Uw(1943),
      ow = Uw(1853),
      Lw = Uw(1527),
      Kw = Uw(18),
      tw = Uw(1409),
      ew = Uw(39027),
      Qw = Uw(39034),
      hw = Uw(39070);
    const Ew = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function Zw(ww, Pw) {
      const Uw = 0 === ww.kills ? null : Pw(1 === ww.kills && ww.finalKill ? "postMatch:potgFinalKill" : Ew[Math.min(ww.kills, Ew.length - 1)]);
      if (0 === ww.beds) return null !== Uw && void 0 !== Uw ? Uw : "";
      if (null === Uw) return 1 === ww.beds ? Pw("postMatch:potgBedBreak") : Pw("postMatch:potgBedBreaks", {
        count: String(ww.beds)
      });
      const Fw = 1 === ww.beds ? Pw("postMatch:potgBedBreakJoined") : Pw("postMatch:potgBedBreaks", {
        count: String(ww.beds)
      });
      return Pw("postMatch:potgKillsAndBeds", {
        kills: Uw,
        beds: Fw
      })
    }
    var gw = Uw(39079),
      Ww = Uw(1428);
    let nw = null;
    const sw = new Set;

    function aw() {
      const ww = lw(),
        Pw = function() {
          const [ww, Pw] = (0, Fw.useState)(nw);
          return (0, Fw.useEffect)((() => {
            const ww = () => {
              Pw(nw)
            };
            return sw.add(ww), ww(), () => {
              sw.delete(ww)
            }
          }), []), ww
        }(),
        Uw = (0, gw.g)(),
        Dw = (0, ew.c)(),
        {
          isUiHidden: uw
        } = (0, Kw.p)(["isUiHidden"]);
      return null === ww || Pw === ww.key || Uw || Dw || uw ? null : ww
    }

    function Aw() {
      const ww = aw(),
        Pw = function() {
          const {
            isTouchScreen: ww,
            menuStack: Pw
          } = (0, Kw.p)(["isTouchScreen", "menuStack"]);
          return !ww && (0, tw.f)(Pw) && !(0, tw.i)(Pw, Dw.p.SHOP) && !(0, tw.i)(Pw, Dw.p.WORLD_CODE)
        }(),
        {
          crosshairGameView: Uw
        } = (0, Kw.p)(["crosshairGameView"]);
      return null === ww || !Pw || Uw ? null : (0, Ww.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Ww.jsx)(dw, {
          offer: ww,
          close: () => {
            ! function(ww) {
              nw = ww;
              for (const Pw of sw) Pw()
            }(ww.key)
          }
        })
      })
    }

    function lw() {
      const ww = (0, uw.n)("matchReplay");
      return null !== ww && (0, Qw.c)(ww.key) ? null : ww
    }

    function dw(ww) {
      let {
        offer: Pw,
        close: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Lw.F)();
      return (0, Ww.jsxs)(jw.d, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== Pw.play && (0, Ww.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Ww.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: Fw("postMatch:playOfTheGame", {
              name: Pw.play.name
            })
          }), (0, Ww.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: Zw(Pw.play, Fw)
          })]
        }), (0, Ww.jsxs)(pw.k, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ww, Uw;
            (0, Qw.f)(Pw.key, null !== (ww = null === (Uw = Pw.play) || void 0 === Uw ? void 0 : Uw.playerEntityId) && void 0 !== ww ? ww : null).catch(hw.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Ww.jsx)(ow.b, {
            name: "play"
          }), " ", null !== Pw.play ? Fw("postMatch:watch") : Fw("postMatch:watchMatch")]
        }), void 0 !== Uw && (0, Ww.jsx)(pw.l, {
          className: "MatchReplayCardClose",
          onClick: Uw,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  38991: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Jw
    });
    Uw(38995);
    var Fw = Uw(1527),
      Dw = Uw(7116),
      uw = Uw(1951),
      jw = Uw(1455),
      pw = Uw(1390),
      ow = Uw.n(pw),
      Lw = Uw(1597),
      Kw = Uw(1853),
      tw = Uw(1825),
      ew = Uw(2067),
      Qw = Uw(5028);

    function hw(ww, Pw) {
      return null === ww ? {
        name: Pw("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Ew(ww)
    }

    function Ew(ww) {
      var Pw;
      return {
        name: null !== (Pw = ew.c[ww].displayName) && void 0 !== Pw ? Pw : ww,
        previewUrl: (0, Qw.b)(ww)
      }
    }
    var Zw = Uw(76),
      gw = Uw(5124),
      Ww = Uw(1629),
      nw = Uw(4297),
      sw = Uw(5007),
      aw = Uw(2725),
      Aw = Uw(3239),
      lw = Uw(1943),
      dw = Uw(1428);

    function Hw(ww) {
      let {
        className: Pw,
        onBeforeOpen: Uw
      } = ww;
      const {
        t: Dw
      } = (0, Fw.F)();
      return (0, aw.usePurchasesAllowed)() ? (0, dw.jsxs)(lw.n, {
        className: Pw,
        onClick: () => {
          null === Uw || void 0 === Uw || Uw(), (0, Aw.t)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, dw.jsx)(Kw.b, {
          name: "gift"
        }), " ", Dw("store:sendGift")]
      }) : null
    }
    var qw = Uw(38953);

    function Mw(ww, Pw, Uw) {
      let Fw = null;
      return null !== Uw && (Fw = Uw.unlocked[Pw] ? 0 : ww.superGems - Uw.superGems), {
        pack: ww.pack,
        earnedBy: (0, dw.jsx)(nw.e, {
          amount: ww.superGems
        }),
        toGo: Fw
      }
    }

    function mw(ww, Pw) {
      (0, qw.g)((0, dw.jsx)(fw, {
        prize: ww,
        accruing: Pw
      }))
    }

    function fw(ww) {
      let {
        prize: {
          pack: Pw,
          earnedBy: Uw,
          toGo: Dw,
          topPlaces: uw
        },
        accruing: jw
      } = ww;
      const {
        t: pw
      } = (0, Fw.F)(), Lw = hw(Pw, pw), tw = (0, Zw.useMemo)((() => null === Pw ? null : (0, gw.k)(Pw)), [Pw]), Qw = function(ww, Pw, Uw) {
        if (null === Pw) return null;
        if (0 === Pw) return ww("seasonPass:giftingUnlocked");
        return Uw ? ww("seasonPass:giftingPreviewLocked", {
          superGems: Pw.toLocaleString()
        }) : ww("seasonPass:seasonOver")
      }(pw, Dw, jw);
      return (0, dw.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, dw.jsx)(Ww.c, {
          children: Lw.name
        }), (0, dw.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, dw.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Uw
          }), (0, dw.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, dw.jsx)(Kw.b, {
              name: "gift"
            }), pw("seasonPass:giftingTab")]
          })]
        }), (0, dw.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== tw && (0, dw.jsx)(qw.c, {
            outfit: tw
          }), null === tw && (0, dw.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, dw.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Lw.previewUrl && (0, dw.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Lw.previewUrl,
                alt: "",
                draggable: !1
              }), null === Lw.previewUrl && (0, dw.jsx)(Kw.b, {
                name: "crown"
              })]
            })
          })]
        }), null === Pw && (0, dw.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: pw("seasonPass:giftingUltraCharacterText")
        }), null !== Pw && void 0 !== uw && (0, dw.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, dw.jsx)(sw.b, {
            tier: ew.c[Pw].tier
          }), pw("seasonPass:giftingTopPrizeText", {
            places: uw
          })]
        }), null !== Qw && (0, dw.jsxs)("div", {
          className: ow()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Dw
          }),
          children: [(0, dw.jsx)(Kw.b, {
            name: 0 === Dw ? "check" : "lock"
          }), Qw]
        }), 0 !== Dw && jw && (0, dw.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, dw.jsx)(Hw, {
            onBeforeOpen: qw.e
          })
        })]
      })
    }
    var Bw = Uw(5286);

    function zw(ww) {
      let {
        config: Pw,
        own: Uw,
        accruing: Dw
      } = ww;
      const {
        t: uw
      } = (0, Fw.F)(), jw = (0, aw.usePurchasesAllowed)(), pw = (0, Bw.f)(Dw && jw);
      return (0, dw.jsxs)(Lw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, dw.jsxs)("div", {
          children: [(0, dw.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, dw.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: uw("seasonPass:giftingExplainerTitle")
            }), (0, dw.jsx)(tw.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, dw.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, dw.jsx)("li", {
                  children: uw("seasonPass:giftingUltraCharacterText")
                }), (0, dw.jsx)("li", {
                  children: uw("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, dw.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: uw("seasonPass:giftingExplainerText")
          })]
        }), (0, dw.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [Pw.tiers.map(((ww, Pw) => (0, dw.jsx)(Yw, {
            prize: Mw(ww, Pw, Uw),
            accruing: Dw
          }, ww.pack))), (0, dw.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), Pw.topPacks.map(((ww, Pw) => {
            let {
              pack: Fw,
              places: jw
            } = ww;
            return (0, dw.jsx)(Yw, {
              prize: {
                pack: Fw,
                earnedBy: uw("seasonPass:giftingTopPlaces", {
                  places: jw
                }),
                toGo: null !== Uw && void 0 !== Uw && Uw.topPacksOwned[Pw] ? 0 : null,
                topPlaces: jw
              },
              accruing: Dw
            }, Fw)
          })), (0, dw.jsx)(Yw, {
            prize: {
              pack: null,
              earnedBy: uw("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Dw
          })]
        }), Dw && (0, dw.jsx)(Hw, {
          className: "SeasonGiftingExplainerCta"
        }), pw && (0, dw.jsx)(Bw.b, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function Yw(ww) {
      let {
        prize: Pw,
        accruing: Uw
      } = ww;
      const {
        t: Dw
      } = (0, Fw.F)(), uw = hw(Pw.pack, Dw);
      return (0, dw.jsxs)("button", {
        type: "button",
        className: ow()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === Pw.pack
        }),
        onClick: () => {
          mw(Pw, Uw)
        },
        children: [(0, dw.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== uw.previewUrl && (0, dw.jsx)("img", {
            src: uw.previewUrl,
            alt: "",
            draggable: !1
          }), null === uw.previewUrl && (0, dw.jsx)(Kw.b, {
            name: "crown"
          })]
        }), (0, dw.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: uw.name
        }), (0, dw.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: Pw.earnedBy
        })]
      })
    }
    Uw(39004);
    var Sw = Uw(7125),
      iw = Uw(5156),
      kw = Uw(4950);

    function xw(ww) {
      var Pw, Uw;
      let {
        leaderboard: uw,
        config: pw,
        accruing: tw
      } = ww;
      const {
        t: ew
      } = (0, Fw.F)(), hw = (0, Dw.f)(uw), Ew = (0, Qw.b)((0, Sw.c)(pw).pack), {
        userContext: Zw
      } = (0, jw.b)(), gw = (0, Sw.g)(pw.tiers, uw.own.superGems, Zw.playerHasRank("developer"), !0 === uw.totalsForAll) ? uw.own.superGems : null, Ww = pw.tiers.length, nw = void 0 !== uw.around && uw.around.length > 0 ? uw.around : null, sw = null !== nw && nw[0].rank > (null !== (Pw = null === (Uw = uw.entries.at(-1)) || void 0 === Uw ? void 0 : Uw.rank) && void 0 !== Pw ? Pw : 0) + 1;
      return (0, dw.jsxs)(Lw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, dw.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: ew("seasonPass:giftingLeaderboard")
        }), 0 === uw.entries.length && (0, dw.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: ew("seasonPass:giftingEmpty")
        }), uw.entries.length > 0 && (0, dw.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: uw.entries.map((ww => (0, dw.jsx)(Gw, {
            entry: ww,
            totalsForAll: !0 === uw.totalsForAll,
            config: pw,
            accruing: tw,
            topPackUrl: Ew,
            lastTier: Ww
          }, ww.player.name)))
        }), null !== nw && (0, dw.jsxs)("div", {
          className: ow()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === uw.totalsForAll
          }),
          children: [sw && (0, dw.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, dw.jsx)(Kw.b, {
              name: "ellipsis"
            })
          }), (0, dw.jsx)("ol", {
            className: ow()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !sw
            }),
            role: "list",
            children: nw.map((ww => (0, dw.jsx)(Gw, {
              entry: ww,
              totalsForAll: !0 === uw.totalsForAll,
              config: pw,
              accruing: tw,
              topPackUrl: Ew,
              lastTier: Ww
            }, ww.player.name)))
          })]
        }), null === nw && null !== hw && (0, dw.jsxs)("div", {
          className: ow()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === uw.totalsForAll
          }),
          children: ["number" === typeof hw && (0, dw.jsxs)(dw.Fragment, {
            children: [(0, dw.jsx)("span", {
              className: "SeasonGiftingRank",
              children: hw.toLocaleString()
            }), (0, dw.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: ew("seasonPass:giftingYou")
            })]
          }), "unnumbered" === hw && (0, dw.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ew("seasonPass:giftingYou")
          }), "unranked" === hw && (0, dw.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: ew("seasonPass:giftingNotRanked", {
              places: iw.e.toLocaleString()
            })
          }), (0, dw.jsx)(yw, {
            superGems: gw,
            lastTier: Ww
          })]
        })]
      })
    }

    function Gw(ww) {
      let {
        entry: Pw,
        totalsForAll: Uw,
        config: Dw,
        accruing: uw,
        topPackUrl: jw,
        lastTier: pw
      } = ww;
      const {
        t: Lw
      } = (0, Fw.F)();
      return (0, dw.jsxs)("li", {
        className: ow()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: Pw.isOwn,
          SeasonGiftingRowTop: null !== Pw.topPlace
        }),
        children: [(0, dw.jsx)("span", {
          className: "SeasonGiftingRank",
          children: Pw.rank.toLocaleString()
        }), (0, dw.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, dw.jsx)(kw.c, {
            playerSocialPreview: {
              ...Pw.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Uw && (0, dw.jsx)(Cw, {
          topPlace: Pw.topPlace,
          config: Dw,
          accruing: uw
        }), !Uw && (0, dw.jsxs)(dw.Fragment, {
          children: [1 === Pw.topPlace && (0, dw.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: Lw("seasonPass:giftingWinsCharacter"),
            "aria-label": Lw("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, dw.jsx)(Kw.b, {
              name: "crown"
            })
          }), null !== Pw.topPlace && null !== jw && (0, dw.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: jw,
            alt: Lw("seasonPass:giftingWinsCape"),
            title: Lw("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, dw.jsx)(yw, {
          superGems: Pw.superGems,
          lastTier: pw
        })]
      })
    }
    const vw = {
      seasonGifting1GiftBot: "robot"
    };

    function Cw(ww) {
      let {
        topPlace: Pw,
        config: Uw,
        accruing: Dw
      } = ww;
      const {
        t: uw
      } = (0, Fw.F)(), pw = (0, jw.b)().userContext.getOwnedCosmeticPacks();
      if (null === Pw) return null;
      const Lw = [];
      1 === Pw && Lw.push({
        key: "ultra",
        name: uw("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: uw("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const tw = [...Uw.topPacks].sort(((ww, Pw) => ww.places - Pw.places));
      for (const {
          pack: Fw,
          places: jw
        }
        of tw)
        if (Pw <= jw) {
          var ew;
          const ww = Ew(Fw);
          Lw.push({
            key: Fw,
            name: ww.name,
            previewUrl: ww.previewUrl,
            icon: null !== (ew = vw[Fw]) && void 0 !== ew ? ew : null,
            prize: {
              pack: Fw,
              earnedBy: uw("seasonPass:giftingTopPlaces", {
                places: jw
              }),
              toGo: pw.includes(Fw) ? 0 : null,
              topPlaces: jw
            }
          })
        } return (0, dw.jsx)(dw.Fragment, {
        children: Lw.map((ww => {
          let {
            key: Pw,
            name: Uw,
            previewUrl: Fw,
            icon: uw,
            prize: jw
          } = ww;
          return (0, dw.jsxs)("button", {
            type: "button",
            className: ow()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === uw
            }),
            title: Uw,
            "aria-label": Uw,
            onClick: () => {
              mw(jw, Dw)
            },
            children: [null !== uw && (0, dw.jsx)(Kw.b, {
              name: uw
            }), null === uw && null !== Fw && (0, dw.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Fw,
              alt: "",
              draggable: !1
            })]
          }, Pw)
        }))
      })
    }

    function yw(ww) {
      let {
        superGems: Pw,
        lastTier: Uw
      } = ww;
      const {
        t: Dw
      } = (0, Fw.F)();
      return null === Pw ? (0, dw.jsx)(tw.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Dw("seasonPass:giftingTotalsHidden", {
          tier: Uw
        })
      }) : (0, dw.jsx)(nw.e, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: Pw
      })
    }

    function Rw(ww) {
      var Pw, Uw;
      let {
        config: uw,
        own: jw,
        accruing: pw
      } = ww;
      const {
        t: tw
      } = (0, Fw.F)(), ew = null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.superGems) && void 0 !== Pw ? Pw : 0, Qw = null !== (Uw = null === jw || void 0 === jw ? void 0 : jw.unlocked) && void 0 !== Uw ? Uw : [], hw = uw.tiers[uw.tiers.length - 1], gw = null !== jw && Qw.every(Boolean), Ww = Math.min((0, Sw.b)(uw.tiers, ew), uw.tiers.length - 1);
      return (0, dw.jsxs)(Lw.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, dw.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, dw.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: tw("seasonPass:giftingYourGifts")
          }), gw && pw && (0, dw.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: tw("seasonPass:giftingAllUnlocked")
          }), !pw && (0, dw.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: tw("seasonPass:seasonOver")
          })]
        }), null !== jw && (0, dw.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": tw("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": hw.superGems,
          "aria-valuenow": Math.min(ew, hw.superGems),
          "aria-valuetext": tw("seasonPass:giftingTotalA11y", {
            superGems: ew.toLocaleString()
          })
        }), (0, dw.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: uw.tiers.map(((ww, Pw) => {
            const Uw = Ew(ww.pack),
              Fw = (0, Dw.d)(uw.tiers, Pw, ew);
            return (0, dw.jsxs)(Zw.Fragment, {
              children: [(0, dw.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, dw.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Fw + "%"
                  }
                }), null !== jw && Pw === Ww && (0, dw.jsx)(Lw.d, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Fw
                  },
                  children: (0, dw.jsx)(nw.e, {
                    amount: ew
                  })
                })]
              }), (0, dw.jsxs)("button", {
                type: "button",
                className: ow()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Qw[Pw]
                }),
                onClick: () => {
                  mw(Mw(ww, Pw, jw), pw)
                },
                children: [(0, dw.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, dw.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: tw("seasonPass:previewTier", {
                      tier: Pw + 1
                    })
                  }), null !== Uw.previewUrl && (0, dw.jsx)("img", {
                    src: Uw.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Qw[Pw] && (0, dw.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: tw("seasonPass:giftingUnlocked"),
                    children: (0, dw.jsx)(Kw.b, {
                      name: "check"
                    })
                  })]
                }), (0, dw.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Uw.name
                }), (0, dw.jsx)(nw.e, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ww.superGems
                })]
              })]
            }, ww.pack)
          }))
        })]
      })
    }
    var Ow = Uw(39009),
      Tw = Uw(7128);

    function Jw(ww) {
      let {
        seasonId: Pw,
        config: Uw,
        accruing: pw
      } = ww;
      const {
        t: ow
      } = (0, Fw.F)(), {
        state: Lw,
        retry: Kw
      } = (0, Tw.e)(Pw, !0), tw = (0, jw.b)().userContext.getOwnedCosmeticPacks(), ew = "loaded" === Lw.status ? {
        superGems: Lw.leaderboard.own.superGems,
        unlocked: (0, Dw.j)(Uw.tiers, Lw.leaderboard.own.superGems, tw),
        topPacksOwned: Uw.topPacks.map((ww => {
          let {
            pack: Pw
          } = ww;
          return tw.includes(Pw)
        }))
      } : null;
      return (0, dw.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, dw.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Lw.status && (0, dw.jsxs)(dw.Fragment, {
            children: [(0, dw.jsx)(Rw, {
              config: Uw,
              own: null,
              accruing: pw
            }), (0, dw.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, dw.jsx)(uw.d, {})
            })]
          }), "error" === Lw.status && (0, dw.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, dw.jsx)(Ow.e, {
              message: ow("seasonPass:errorLoadGifting"),
              onRetry: Kw
            })
          }), "loaded" === Lw.status && null !== ew && (0, dw.jsxs)(dw.Fragment, {
            children: [(0, dw.jsx)(Rw, {
              config: Uw,
              own: ew,
              accruing: pw
            }), (0, dw.jsx)(xw, {
              leaderboard: Lw.leaderboard,
              config: Uw,
              accruing: pw
            })]
          })]
        }), (0, dw.jsx)(zw, {
          config: Uw,
          own: ew,
          accruing: pw
        })]
      })
    }
  },
  38938: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(1527),
      Dw = Uw(5321),
      uw = Uw(1943),
      jw = Uw(1428);

    function pw(ww) {
      let {
        count: Pw,
        claiming: Uw
      } = ww;
      const {
        t: pw
      } = (0, Fw.F)();
      return 0 === Pw ? null : (0, jw.jsx)(uw.n, {
        className: "SeasonPassClaimAllButton",
        loading: Uw,
        onClick: () => {
          Dw.d.claimAll().catch((ww => {
            console.error("Failed to claim all season pass rewards", ww)
          }))
        },
        children: pw("seasonPass:claimAll", {
          count: Pw
        })
      })
    }
  },
  39009: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(1527),
      Dw = Uw(1943),
      uw = Uw(1428);

    function jw(ww) {
      let {
        message: Pw,
        onRetry: Uw
      } = ww;
      const {
        t: jw
      } = (0, Fw.F)();
      return (0, uw.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, uw.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: Pw
        }), (0, uw.jsx)(Dw.g, {
          className: "SeasonPassScreenRetry",
          onClick: Uw,
          children: jw("seasonPass:retry")
        })]
      })
    }
  },
  38987: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw
    });
    const Fw = {
        left: 1,
        right: 1
      },
      Dw = {
        left: 0,
        right: 0
      };

    function uw(ww, Pw, Uw, uw, jw) {
      const pw = Math.max(0, Math.min(1, jw));
      if (ww < Pw) return Fw;
      const ow = uw && Pw < Uw;
      return ww === Pw ? ow ? {
        left: 1,
        right: Math.min(1, 2 * pw)
      } : Fw : ow && ww === Pw + 1 ? {
        left: 0 === Pw ? pw : Math.max(0, 2 * pw - 1),
        right: 0
      } : Dw
    }
  },
  38416: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      h: () => Lw
    });
    var Fw = Uw(459),
      Dw = Uw(38358),
      uw = Uw(1527),
      jw = Uw(4461),
      pw = Uw(1428);
    const ow = {
      appStore: {
        name: Dw.m.appStore,
        ...Fw.kc.appStore
      },
      googlePlay: {
        name: Dw.m.googlePlay,
        ...Fw.kc.googlePlay
      },
      discord: {
        name: Dw.m.discord,
        ...Fw.kc.discord
      }
    };

    function Lw(ww) {
      let {
        warning: Pw,
        subscriptions: Uw
      } = ww;
      const {
        t: Fw
      } = (0, uw.F)();
      return null !== Uw && 0 === Uw.length ? (0, pw.jsx)(pw.Fragment, {
        children: Fw(Pw)
      }) : (0, pw.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Fw(Pw), null === Uw && (0, pw.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Fw("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Uw && (0, pw.jsxs)(pw.Fragment, {
          children: [(0, pw.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Fw("auth:deleteAccountStoreSubscriptions")
          }), (0, pw.jsx)(jw.c, {
            className: "DeleteAccountSubtitleLinks",
            links: Uw.map((ww => {
              let {
                store: Pw,
                managementUrl: Uw
              } = ww;
              return {
                ...ow[Pw],
                url: Uw
              }
            }))
          })]
        })]
      })
    }

    function Kw(ww) {
      let {
        deletion: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, uw.F)(), Dw = ww => null === ww ? "" : (0, uw.g)(Fw.code, Pw.message, ww, {
        dateStyle: "medium"
      });
      return (0, pw.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Uw(Pw.message, {
          date: Dw(Pw.erasesAt),
          until: Dw(Pw.keptUntil),
          reviewDate: Dw(Pw.reviewAt)
        }), (0, pw.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Uw("auth:accountDeletionFooter")
        })]
      })
    }
  },
  38493: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw
    });
    var Fw = Uw(76),
      Dw = Uw(18),
      uw = Uw(1177),
      jw = Uw(1527),
      pw = Uw(1188),
      ow = Uw(1182);
    var Lw = Uw(9697),
      Kw = Uw(1428);

    function tw() {
      const {
        t: ww
      } = (0, jw.F)(), {
        clientEscMenuOptions: Pw
      } = (0, Dw.p)(["clientEscMenuOptions"]), Uw = (0, ow.k)(uw.o), tw = (0, Fw.useRef)({
        landscape: !1,
        portrait: !1
      });
      tw.current.landscape ||= (0, pw.c)(), tw.current.portrait ||= (0, pw.g)();
      const ew = function(ww, Pw, Uw) {
        return ww ? Pw ? ["portrait", "landscape"] : ["portrait"] : Uw ? ["landscape", "portrait"] : ["landscape"]
      }(Uw, tw.current.landscape, tw.current.portrait);
      return (0, Kw.jsx)(Kw.Fragment, {
        children: ew.map((Uw => {
          const Fw = function(ww) {
              return "portrait" === ww ? "cameraFOVPortrait" : "cameraFOV"
            }(Uw),
            jw = "portrait" === Uw || ew.length > 1,
            pw = ww("portrait" === Uw ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Kw.jsx)(Lw.j, {
            name: jw ? `${ww("settingsMenu:fieldOfView")} (${pw})` : ww("settingsMenu:fieldOfView"),
            min: uw.i,
            max: uw.g,
            step: 1,
            initValue: Pw[Fw],
            onChange: ww => {
              Dw.d.setClientEscMenuOptions("cameraFOVPortrait" === Fw ? {
                cameraFOVPortrait: ww
              } : {
                cameraFOV: ww
              })
            }
          }, Uw)
        }))
      })
    }
  },
  38428: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => dw,
      e: () => lw
    });
    Uw(38431);
    var Fw = Uw(76),
      Dw = Uw(1527),
      uw = Uw(18),
      jw = Uw(127),
      pw = Uw(38438),
      ow = Uw(5241),
      Lw = Uw(1577),
      Kw = Uw(1927),
      tw = Uw(38447),
      ew = Uw(9697),
      Qw = Uw(4325),
      hw = Uw(38454),
      Ew = Uw(38470),
      Zw = Uw(1392),
      gw = Uw(6695),
      Ww = Uw(4564),
      nw = Uw(1943),
      sw = Uw(1428);

    function aw() {
      const {
        state: ww
      } = (0, gw.C)();
      return (0, Ww.f)() && (0, gw.k)(ww) ? (0, sw.jsxs)("div", {
        className: "SettingBox SettingsGamePicks",
        children: [(0, sw.jsx)("span", {
          className: "SliderText",
          children: "Your game picks"
        }), (0, sw.jsx)(nw.g, {
          onClick: () => {
            var ww, Pw;
            Zw.b.close();
            (null !== (ww = null === (Pw = (0, Ww.k)()) || void 0 === Pw ? void 0 : Pw.changePicks) && void 0 !== ww ? ww : gw.l)()
          },
          children: "Change"
        })]
      }) : null
    }
    const Aw = [.8, .9, 1, 1.1, 1.25];

    function lw(ww, Pw) {
      if (null !== ww && "site" !== ww) return Pw("disableChat" === ww ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const dw = (0, Fw.memo)((function(ww) {
      let {
        inGame: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, Dw.F)(), {
        clientEscMenuOptions: Zw,
        showDebugOverlay: gw,
        isTouchScreen: Ww
      } = (0, uw.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), nw = (0, Qw.n)("hideCoordinates"), dw = (0, tw.e)();
      let Hw = "settingsMenu:showCoordinates",
        qw = "settingsMenu:showChunkCoordinates";

      function Mw(ww) {
        const Pw = new Intl.DisplayNames([ww], {
          type: "language"
        }).of(ww);
        return Pw.charAt(0).toUpperCase() + Pw.slice(1)
      }
      return nw && (Hw = "settingsMenu:showCoordinatesHidden", qw = "settingsMenu:showChunkCoordinatesHidden"), (0, sw.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, sw.jsx)(aw, {}), Pw && jw.featureFlags.canUseInviteLinks && (0, sw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, sw.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Uw("settingsMenu:inviteLink")
          }), (0, sw.jsx)(pw.d, {})]
        }), (0, sw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, sw.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Uw("settingsMenu:language")
          }), (0, sw.jsx)(ow.b, {
            options: Object.entries(Dw.o).map((ww => {
              let [Pw, Uw] = ww;
              return {
                label: (0, sw.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, sw.jsx)("img", {
                    src: Uw.flagImg,
                    alt: "flag"
                  }), (0, sw.jsxs)("span", {
                    children: [Mw(Pw), " ", (0, sw.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", Pw, ")"]
                    })]
                  })]
                }),
                value: Pw
              }
            })),
            value: Fw.code,
            onChange: ww => {
              Lw.i.get().setCurrentLanguage(ww.value)
            }
          })]
        }), (0, sw.jsx)(ew.f, {
          label: Uw("settingsMenu:uiSize"),
          options: Aw.map((ww => ({
            value: String(ww),
            label: `${Math.round(100*ww)}%`
          }))),
          value: String(Zw.uiSize),
          onChange: ww => {
            uw.d.setClientEscMenuOptions({
              uiSize: Number(ww)
            })
          },
          circleInfoText: Uw("settingsMenu:uiSizeInfo")
        }), Pw && Ww && (0, Ew.e)() && (0, sw.jsx)(hw.d, {}), !(0, jw.isMobileApp)() && (0, Kw.j)() && jw.featureFlags.useForceRotateForceFullscreenOverlay && (0, sw.jsx)(ew.e, {
          label: Uw("settingsMenu:disableFullscreenMode"),
          checked: Zw.disableFullscreen,
          onClick: ww => {
            uw.d.setClientEscMenuOptions({
              disableFullscreen: ww
            })
          }
        }), (0, sw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, sw.jsx)(ew.e, {
            label: Uw(Hw),
            checked: Zw.showCoordinates,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showCoordinates: ww
              })
            },
            disabled: nw
          }), (0, sw.jsx)(ew.e, {
            label: Uw(qw),
            checked: Zw.showChunkCoordinates,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showChunkCoordinates: ww
              })
            },
            disabled: nw
          }), (0, sw.jsx)(ew.e, {
            label: Uw("settingsMenu:showFps"),
            checked: Zw.showFPS,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showFPS: ww
              })
            }
          }), "site" !== dw && (0, sw.jsx)(ew.e, {
            label: Uw("settingsMenu:showChat"),
            checked: null === dw && Zw.showChat,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showChat: ww
              })
            },
            disabled: null !== dw,
            note: lw(dw, Uw)
          }), (0, sw.jsx)(ew.e, {
            label: Uw("settingsMenu:showDebugOverlay"),
            checked: gw,
            onClick: ww => {
              uw.d.set({
                showDebugOverlay: ww
              })
            }
          }), (0, sw.jsx)(ew.e, {
            label: Uw("settingsMenu:showNewItemIndicator"),
            checked: Zw.showNewItemIndicator,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showNewItemIndicator: ww
              })
            }
          }), (0, sw.jsx)(ew.e, {
            label: Uw("settingsMenu:showTeamSymbols"),
            checked: Zw.showTeamSymbols,
            onClick: ww => {
              uw.d.setClientEscMenuOptions({
                showTeamSymbols: ww
              })
            },
            circleInfoText: Uw("settingsMenu:showTeamSymbolsInfo")
          })]
        })]
      })
    }))
  },
  38510: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(18),
      uw = Uw(127),
      jw = Uw(6915),
      pw = Uw(1527),
      ow = Uw(38512),
      Lw = Uw(1943),
      Kw = Uw(1938),
      tw = Uw(9697),
      ew = Uw(1428);

    function Qw() {
      var ww;
      const {
        t: Pw
      } = (0, pw.F)(), {
        clientEscMenuOptions: Uw
      } = (0, Dw.p)(["clientEscMenuOptions"]), [uw, Lw] = (0, Fw.useState)(!1), [Qw, Ew] = (0, Fw.useState)(!1), Zw = () => {
        Lw((0, ow.t)()), Ew((0, jw.f)("pixelScale"))
      };
      (0, Fw.useEffect)((() => (Zw(), (0, ow.E)(Zw))), []), (0, Kw.i)("appManagerUpdated|clientEscMenuOptions", Zw);
      const gw = Uw.pixelSmoothing && (Qw || uw) ? (0, ew.jsx)(hw, {
        on: !Qw
      }) : null;
      return (0, ew.jsx)(tw.j, {
        name: Pw("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ww = Uw.pixelScale) && void 0 !== ww ? ww : 1,
        onChange: ww => {
          const Pw = ww !== Dw.d.get("clientEscMenuOptions").pixelScale || (0, ow.p)();
          Pw && (0, jw.i)("pixelScale"), Dw.d.setClientEscMenuOptions({
            pixelScale: ww
          }), Pw && (0, ow.f)()
        },
        circleInfoText: Pw("settingsMenu:pixelScaleInfo"),
        note: uw ? Pw("settingsMenu:pixelScaleLowered") : void 0,
        format: ww => `${ww}x`,
        labelAction: gw
      })
    }

    function hw(ww) {
      let {
        on: Pw
      } = ww;
      const {
        t: Uw
      } = (0, pw.F)();
      return (0, ew.jsx)(Lw.W, {
        ariaLabel: Uw("settingsMenu:pixelScaleAutoLabel"),
        active: Pw,
        pressed: Pw,
        onClick: () => {
          Pw ? (0, jw.i)("pixelScale") : ((0, jw.e)("pixelScale"), Dw.d.setClientEscMenuOptions({
            pixelScale: (0, uw.getDeviceDefaultPixelScale)()
          })), (0, ow.f)()
        },
        children: Uw("settingsMenu:pixelScaleAuto")
      })
    }
  },
  38331: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(1591),
      uw = Uw(1527),
      jw = Uw(127),
      pw = Uw(38339),
      ow = Uw(1455),
      Lw = Uw(1943),
      Kw = Uw(2289),
      tw = Uw(1853),
      ew = Uw(1428);

    function Qw(ww) {
      var Pw;
      let {
        onRenamed: Uw,
        passEscape: Qw = !1,
        autoFocus: hw = !1
      } = ww;
      const {
        t: Ew
      } = (0, uw.F)(), {
        userContext: Zw
      } = (0, ow.b)(), [gw, Ww] = (0, Fw.useState)(null !== (Pw = Zw.getPlayerName()) && void 0 !== Pw ? Pw : ""), [nw, sw] = (0, Fw.useState)(null), [aw, Aw] = (0, Fw.useState)(!1), lw = (0, Fw.useRef)(null), dw = (0, Fw.useRef)(Uw);
      dw.current = Uw;
      const Hw = (0, Fw.useRef)(!0);

      function qw(ww) {
        ww !== gw && ((0, Dw.l)(ww) ? (ww = (0, Dw.p)(ww), sw(Ew("homePage:nameCharacters"))) : sw(null), lw.current && (lw.current.value = ww), Ww(ww))
      }
      return (0, Fw.useEffect)((() => (Hw.current = !0, () => {
        Hw.current = !1
      })), []), (0, Fw.useEffect)((() => {
        var ww;
        Ww(null !== (ww = Zw.getPlayerName()) && void 0 !== ww ? ww : "")
      }), [Zw]), (0, Fw.useEffect)((() => {
        var ww;
        hw && (null === (ww = lw.current) || void 0 === ww || ww.focus())
      }), []), (0, ew.jsxs)(ew.Fragment, {
        children: [(0, ew.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, ew.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [jw.featureFlags.canChangeName && (0, ew.jsx)(Kw.e, {
              className: "EnterName",
              placeholderText: Ew("homePage:enterName"),
              maxLength: Dw.h,
              defaultValue: gw,
              onValueChange: ww => {
                qw(ww)
              },
              forcedText: aw || !jw.featureFlags.canChangeName ? gw : null,
              blurOnEnter: !0,
              passEscape: Qw,
              domRef: lw
            }), (0, ew.jsx)(Lw.g, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                qw((0, Dw.e)())
              },
              children: (0, ew.jsx)(tw.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !jw.featureFlags.canChangeName && (0, ew.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Dw.d)(gw, !jw.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, ew.jsx)(Lw.g, {
            className: "ChooseNameButton",
            disabled: aw || gw === Zw.getPlayerName(),
            onClick: () => {
              gw.length < Dw.i ? sw(Ew("homePage:changeNameMinLengthError", {
                length: Dw.i
              })) : gw.length > Dw.h ? sw(Ew("homePage:changeNameMaxLengthError", {
                length: Dw.h
              })) : (Aw(!0), sw(null), (0, pw.m)(Zw, gw).then((ww => {
                var Pw;
                "changed" === ww.outcome && (null === (Pw = dw.current) || void 0 === Pw || Pw.call(dw, ww.name));
                Hw.current && (Aw(!1), "taken" === ww.outcome ? sw(Ew("homePage:nameTaken")) : "refused" === ww.outcome ? sw(ww.message) : "failed" === ww.outcome && sw(Ew((0, pw.i)(ww.failure))))
              })))
            },
            children: Ew("general:choose")
          })]
        }), nw && (0, ew.jsx)("div", {
          className: "ChooseAccNameError",
          children: nw
        })]
      })
    }
  },
  38476: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(1527),
      uw = Uw(18),
      jw = Uw(1938),
      pw = Uw(3199),
      ow = Uw(3188),
      Lw = Uw(3002),
      Kw = Uw(1943),
      tw = Uw(1428);
    const ew = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Qw() {
      const {
        t: ww
      } = (0, Dw.F)(), Pw = (0, Lw.b)(), {
        mobilePushNotificationsCanAsk: Uw
      } = (0, uw.p)(["mobilePushNotificationsCanAsk"]), [Qw, hw] = (0, Fw.useState)(null), [Ew, Zw] = (0, Fw.useState)(!1), [gw, Ww] = (0, Fw.useState)(null), [nw, sw] = (0, Fw.useState)(!1), aw = (0, Fw.useCallback)((() => {
        (0, pw.c)().then((ww => {
          Pw.current && (hw(ww), Zw(!1))
        })).catch((ww => {
          console.error("Failed to load push notification targets:", ww), Pw.current && Zw(!0)
        }))
      }), [Pw]), Aw = (0, Fw.useCallback)((() => {
        (0, ow.g)().then((ww => {
          Pw.current && Ww((() => ww))
        }))
      }), [Pw]);
      (0, Fw.useEffect)((() => {
        aw()
      }), [aw]), (0, Fw.useEffect)((() => {
        Aw()
      }), [Aw, Uw]), (0, jw.i)(pw.e, aw);
      const lw = null === Qw ? [] : Object.keys(ew).filter((ww => Qw[ww] > 0));
      return (0, tw.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, tw.jsx)("div", {
          className: "SliderText",
          children: ww("notificationSettings:pushNotifications")
        }), null === Qw && Ew && (0, tw.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ww("notificationSettings:pushTargetsLoadFailed")
        }), null !== Qw && 0 === lw.length && (0, tw.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ww("notificationSettings:pushTargetsNone")
        }), lw.length > 0 && (0, tw.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: lw.map((Pw => {
            var Uw;
            return (0, tw.jsx)("li", {
              children: ww(ew[Pw], {
                count: null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw[Pw]) && void 0 !== Uw ? Uw : 0
              })
            }, Pw)
          }))
        }), null !== gw && (0, tw.jsx)(Kw.g, {
          className: "PushNotificationSettingsButton",
          loading: nw,
          onClick: () => {
            sw(!0), gw().catch((ww => {
              console.error("Failed to turn on push notifications:", ww)
            })).finally((() => {
              Pw.current && (sw(!1), Aw())
            }))
          },
          children: ww("notificationSettings:pushTurnOn")
        })]
      })
    }
  },
  38368: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(2725),
      uw = Uw(1527),
      jw = Uw(5203),
      pw = Uw(5263),
      ow = Uw(4232),
      Lw = Uw(1943),
      Kw = Uw(1390),
      tw = Uw.n(Kw),
      ew = Uw(1428);

    function Qw(ww) {
      let {
        subscribable: Pw,
        days: Uw,
        price: Kw,
        buying: Qw,
        onBuyDays: hw
      } = ww;
      const {
        t: Ew
      } = (0, uw.F)(), [Zw, gw] = (0, Fw.useState)(Dw.subscriptionsSold), Ww = (0, jw.g)(Pw && Zw), nw = Pw && Zw && !Ww;
      return (0, ew.jsxs)(ew.Fragment, {
        children: [Pw && (0, ew.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, ew.jsx)(pw.d, {
            onOfferedChange: gw,
            source: "accountSettings"
          })
        }), nw && (0, ew.jsx)(jw.c, {
          days: Uw,
          price: Kw,
          disabled: Qw,
          onClick: hw
        }), !nw && (0, ew.jsxs)(Lw.n, {
          className: tw()("AccountSettingsHyperRankProlong", {
            GemSalientB: Ww
          }),
          loading: Qw,
          onClick: hw,
          children: [(0, ew.jsx)(ow.h, {}), Ew("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Uw,
            price: Kw
          })]
        })]
      })
    }
  },
  38610: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => sw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1943),
      pw = Uw(38612),
      ow = Uw(2629),
      Lw = Uw(2683),
      Kw = Uw(6568),
      tw = Uw(18),
      ew = Uw(1392),
      Qw = Uw(2590),
      hw = Uw(9697),
      Ew = Uw(4325),
      Zw = Uw(38617),
      gw = Uw(12450),
      Ww = Uw(1142),
      nw = Uw(1428);
    const sw = (0, Fw.memo)((function() {
      const {
        clientEscMenuOptions: ww
      } = (0, tw.p)(["clientEscMenuOptions"]), {
        recording: Pw,
        clipping: Uw,
        hasClipBuffer: Dw
      } = (0, Lw.i)("replayRecorder"), sw = (0, Lw.h)("connectedGame", (ww => ww.replay)), aw = (0, Kw.h)(), Aw = !1 === (0, Ew.n)("canRecordReplays"), lw = !(0, Zw.g)();
      (0, Fw.useEffect)((() => {
        ow.gameBridge.send("setRecorderPrefs", {
          clipping: ww.enableClipping,
          clipSeconds: ww.clipDurationSeconds
        })
      }), [ww.enableClipping, ww.clipDurationSeconds]);
      const dw = aw || sw,
        Hw = !dw && !Aw && !lw,
        qw = Pw || Hw,
        Mw = Hw,
        mw = Mw && Uw && !Pw;

      function fw() {
        qw && ow.gameBridge.send("toggleRecording", null)
      }
      return (0, nw.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, nw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nw.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: Pw ? (0, nw.jsxs)(nw.Fragment, {
              children: [(0, nw.jsxs)(jw.P, {
                className: "ReplayViewerCategoryButton",
                onClick: fw,
                disabled: !qw,
                children: [(0, nw.jsx)("span", {
                  children: "Stop Recording"
                }), (0, nw.jsx)(Qw.e, {
                  noaAction: "recordGame"
                })]
              }), (0, nw.jsx)(pw.e, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, nw.jsxs)(jw.g, {
              className: "ReplayViewerCategoryButton",
              onClick: fw,
              disabled: !qw,
              children: [(0, nw.jsx)("span", {
                children: "Start Recording"
              }), (0, nw.jsx)(Qw.e, {
                noaAction: "recordGame"
              })]
            })
          }), lw && (0, nw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: gw.d.appCantSave.text
          }), Aw && !lw && (0, nw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), dw && !Pw && !lw && (0, nw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, nw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, nw.jsx)(hw.e, {
            label: "Enable clipping",
            checked: ww.enableClipping,
            disabled: !Mw,
            onClick: function(ww) {
              Mw && tw.d.setClientEscMenuOptions({
                enableClipping: ww
              })
            },
            className: uw()({
              SettingBoxDisabled: !Mw
            })
          }), (0, nw.jsx)(hw.j, {
            name: "Clip duration (seconds)",
            min: Ww.k,
            max: Ww.j,
            step: Ww.d,
            initValue: ww.clipDurationSeconds,
            onChange: function(ww) {
              tw.d.setClientEscMenuOptions({
                clipDurationSeconds: ww
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !Mw || !ww.enableClipping
          })]
        }), (0, nw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nw.jsxs)(jw.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              mw && ow.gameBridge.send("saveClip", null)
            },
            disabled: !mw,
            children: [(0, nw.jsx)("span", {
              children: "Record clip"
            }), (0, nw.jsx)(Qw.e, {
              noaAction: "recordClip"
            })]
          }), ww.enableClipping && !Dw && Mw && !Pw && (0, nw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), Pw && (0, nw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, nw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nw.jsxs)(jw.g, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Kw.g)(!0), ew.b.close()
            },
            disabled: aw,
            children: [(0, nw.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, nw.jsx)(Qw.e, {
              noaAction: "replayViewerOpen"
            })]
          }), aw && (0, nw.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, nw.jsxs)("div", {
          className: "SettingBox",
          children: [(0, nw.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, nw.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }))
  },
  38251: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => gw,
      d: () => Qw,
      e: () => Zw,
      i: () => Ew,
      k: () => Ww
    });
    var Fw = Uw(2577),
      Dw = Uw(38255),
      uw = Uw(797),
      jw = Uw(18),
      pw = Uw(2629),
      ow = Uw(6907),
      Lw = Uw(36),
      Kw = Uw(6788);
    const tw = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function ew(ww) {
      return tw.has(ww) ? pw.gameBridge.lookup("iH", null) : null
    }

    function Qw(ww) {
      if (!(0, uw.C)(jw.d.get("clientEscMenuOptions")[ww])) return jw.d.get("clientEscMenuOptions")[ww];
      const Pw = ew(ww);
      return null !== Pw ? Pw[tw.get(ww)] : Lw.h.getItem(ww)
    }

    function hw(ww, Pw, Uw) {
      return null !== Uw && ww >= Pw && Uw > ww
    }

    function Ew(ww) {
      let Pw, Uw = null;
      const jw = {
        own(jw) {
          const pw = function(ww, Pw) {
            if ((0, uw.C)(Lw.h.getItem(ww))) return null;
            const Uw = "vertical" === tw.get(ww) ? 1 : 0;
            return (0, Fw.d)((0, ow.e)()[Uw], Pw[Uw], (0, Dw.c)(Pw)[Uw])
          }(ww, jw);
          return void 0 !== Pw && pw === Pw || (Uw = pw), Uw
        },
        toSave(ww, Uw, Fw) {
          const Dw = jw.own(Fw);
          return Pw = hw(ww, Uw, Dw) ? Dw : ww, Pw
        }
      };
      return jw
    }

    function Zw(ww, Pw, Uw) {
      return Fw => {
        const Dw = Pw.own(Uw);
        return hw(Fw, ww, Dw) ? `\u2066${`${Dw}\xa0\u2192\xa0${Fw}`}\u2069` : String(Fw)
      }
    }

    function gw(ww, Pw) {
      return !0 === ww.showFog && ww.fogChunkDistance > Pw
    }

    function Ww(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pw;
      if ("useTouchControls" === ww) return void(0, Kw.d)(Pw);
      ww in jw.d.get("clientEscMenuOptions") && jw.d.setClientEscMenuOptions({
        [ww]: Pw
      });
      const Fw = ew(ww);
      null !== Fw && pw.gameBridge.send("setChunkAddDistance", {
        ...Fw,
        [tw.get(ww)]: Pw
      }), Lw.h.setItem(ww, Uw)
    }
  },
  38497: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw
    });
    var Fw = Uw(38503);

    function Dw(ww, Pw, Uw, Dw, uw, jw) {
      return jw ? {
        translationKey: "ios27WebGpuPause:graphicsLabel",
        checked: !1,
        disabled: !0
      } : (0, Fw.c)(Uw, Dw) && !0 === Pw ? {
        translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
        checked: !0,
        disabled: !0
      } : {
        translationKey: !1 !== Pw ? "settingsMenu:newWebGpu" : uw ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
        checked: ww && !1 !== Pw,
        disabled: !0 !== Pw
      }
    }
  },
  38672: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => BF
    });
    var Fw = Uw(1597),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1392),
      pw = Uw(1943),
      ow = Uw(459),
      Lw = Uw(5241),
      Kw = Uw(127),
      tw = Uw(12138),
      ew = Uw(2629),
      Qw = Uw(2683),
      hw = Uw(38678),
      Ew = Uw(472),
      Zw = Uw(38692),
      gw = Uw(1768),
      Ww = Uw(6326),
      nw = Uw(797),
      sw = Uw(1853),
      aw = Uw(2780),
      Aw = Uw(7903),
      lw = Uw(1428);

    function dw(ww) {
      let {
        item: Pw,
        size: Uw
      } = ww;
      const {
        image: Fw,
        schematicId: Dw,
        imageColour: uw
      } = Pw;
      if (Dw) return (0, lw.jsx)("div", {
        className: "ShopSchematic",
        style: Uw && {
          width: `${Uw.width}rem`,
          height: `${Uw.height}rem`
        },
        children: (0, lw.jsx)(Aw.e, {
          game: {
            schematicId: Dw
          }
        })
      });
      var jw, pw, ow;
      if ((0, aw.i)(Fw)) return Uw ? (0, lw.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Uw.width}rem`,
          height: "0",
          minHeight: `${Uw.height}rem`
        },
        children: (0, lw.jsx)(aw.e, {
          itemName: Fw,
          amount: null !== (jw = Pw.amount) && void 0 !== jw ? jw : 0,
          amountFontSize: Uw.height / 4 + "rem",
          enchantmentTier: null === (pw = Pw.enchant) || void 0 === pw ? void 0 : pw.tier
        })
      }) : (0, lw.jsx)(aw.e, {
        itemName: Fw,
        amount: 0,
        enchantmentTier: null === (ow = Pw.enchant) || void 0 === ow ? void 0 : ow.tier
      });
      const Lw = Fw.slice(-4);
      return ".jpg" === Lw || ".png" === Lw ? (0, lw.jsx)(Hw, {
        image: Fw,
        width: null === Uw || void 0 === Uw ? void 0 : Uw.width
      }) : (0, lw.jsx)(sw.b, {
        name: Fw,
        className: "SelectedItemImage",
        style: {
          color: uw
        }
      })
    }

    function Hw(ww) {
      let {
        image: Pw,
        width: Uw
      } = ww;
      const {
        gameNameWithVariation: Fw
      } = (0, Qw.i)("connectedGame"), Dw = Pw.endsWith(".jpg");
      return (0, lw.jsx)("img", {
        className: uw()({
          ShopPixelImage: !Dw
        }),
        style: void 0 === Uw ? void 0 : {
          width: `${Dw?1.6*Uw:Uw}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Ew.Wb)(Fw)}/${Pw}`,
        alt: Pw,
        draggable: !1
      })
    }
    var qw = Uw(25),
      Mw = Uw(1938),
      mw = Uw(4325),
      fw = Uw(2873),
      Bw = Uw(38311),
      zw = Uw(2581),
      Yw = Uw(38699),
      Sw = Uw(2289),
      iw = Uw(76),
      kw = Uw(1527),
      xw = Uw(1587),
      Gw = Uw(448),
      vw = Uw(2274),
      Cw = Uw(12243),
      yw = Uw(4334),
      Rw = Uw(4341),
      Ow = Uw(38704);
    const Tw = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function Jw(ww) {
      for (const {
          threshold: Pw,
          suffix: Uw
        }
        of Tw)
        if (ww >= Pw) {
          const Fw = ww / Pw;
          return Fw >= 100 ? `${Math.floor(Fw)}${Uw}` : Fw >= 10 ? `${Fw.toFixed(1).replace(/\.0$/,"")}${Uw}` : `${Fw.toFixed(2).replace(/\.?0+$/,"")}${Uw}`
        } return String(ww)
    }
    var Vw = Uw(1951),
      rw = Uw(5074);
    const Iw = {
        normal: "0.8em",
        big: "1em"
      },
      Xw = (0, iw.memo)((function(ww) {
        let {
          item: Pw,
          amount: Uw = 0,
          size: Fw = "normal",
          tier: Dw = null
        } = ww;
        return (0, lw.jsx)("div", {
          className: uw()("SmpSlot", `SmpSlot-${Fw}`),
          children: Pw && (0, lw.jsx)(aw.e, {
            itemName: Pw,
            amount: Uw > 1 ? Uw : 0,
            amountFontSize: Iw[Fw],
            enchantmentTier: Dw
          })
        })
      }));

    function Nw(ww) {
      let {
        enchant: Pw
      } = ww;
      const Uw = Pw ? (0, hw.m)(Pw.enchantments) : [];
      return 0 === Uw.length ? null : (0, lw.jsx)("small", {
        className: "SmpEnchantments",
        children: Uw.map((ww => {
          let [Uw, Fw] = ww;
          return (0, lw.jsxs)("span", {
            children: [(0, lw.jsx)(zw.d, {
              text: [{
                icon: (0, hw.i)(Uw, null === Pw || void 0 === Pw ? void 0 : Pw.enchantmentData)
              }]
            }), (0, hw.l)(Uw, Fw)]
          }, Uw)
        }))
      })
    }

    function bw(ww) {
      let {
        amount: Pw,
        exact: Uw = !1,
        className: Fw
      } = ww;
      return (0, lw.jsxs)("span", {
        className: uw()("SmpGold", Fw),
        children: [(0, lw.jsx)("span", {
          className: "SmpCoin",
          children: (0, lw.jsx)(aw.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Uw ? Pw.toLocaleString("en-US") : Jw(Pw)]
      })
    }

    function wP(ww) {
      let {
        className: Pw,
        children: Uw
      } = ww;
      return (0, lw.jsx)(Fw.d, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: Pw,
        children: Uw
      })
    }

    function PP(ww) {
      let {
        className: Pw,
        children: Uw,
        ...Dw
      } = ww;
      return (0, lw.jsx)(Fw.d, {
        ...Dw,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: Pw,
        children: Uw
      })
    }

    function UP(ww) {
      let {
        count: Pw = 5,
        grid: Uw = !1
      } = ww;
      return (0, lw.jsx)("div", {
        className: Uw ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: Pw
        }, ((ww, Pw) => (0, lw.jsxs)(wP, {
          className: uw()(Uw ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, lw.jsx)("div", {
            className: uw()("SmpSlot", Uw ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, lw.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, lw.jsx)("b", {}), (0, lw.jsx)("small", {})]
          }), (0, lw.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, Pw)))
      })
    }

    function FP(ww) {
      let {
        title: Pw,
        children: Uw
      } = ww;
      return (0, lw.jsxs)(Fw.d, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, lw.jsx)("b", {
          children: Pw
        }), Uw && (0, lw.jsx)("small", {
          children: Uw
        })]
      })
    }

    function DP(ww) {
      let {
        entry: Pw
      } = ww;
      return (0, lw.jsx)(FP, {
        title: (0, lw.jsx)(zw.d, {
          text: Pw.item.customTitle
        }),
        children: (0, lw.jsx)(zw.d, {
          text: Pw.item.description
        })
      })
    }

    function uP(ww) {
      return 0 === ww.options.length ? null : (0, lw.jsx)(rw.c, {
        ...ww,
        className: uw()("SmpChoice", ww.className),
        reselectable: !0
      })
    }

    function jP() {
      return (0, lw.jsx)("span", {
        className: "SmpLoader",
        children: (0, lw.jsx)(Vw.d, {})
      })
    }

    function pP(ww) {
      let {
        value: Pw,
        onChange: Uw,
        min: Fw = 1,
        max: Dw,
        step: uw = 1,
        label: jw
      } = ww;
      const pw = (0, iw.useRef)(null),
        ow = (0, iw.useRef)(Pw);
      ow.current = Pw;
      const [Lw, Kw] = (0, iw.useState)(null), tw = ww => Math.max(Fw, Math.min(Dw, Math.floor(ww))), ew = ww => {
        const Pw = ow.current,
          Fw = "function" === typeof uw ? uw(Pw, ww) : uw,
          Dw = tw(Pw + Fw * ww);
        ow.current = Dw, Uw(Dw)
      };
      (0, iw.useEffect)((() => {
        if (null === Lw) return;
        let ww;
        const Pw = () => {
            Kw(null)
          },
          Uw = setTimeout((() => {
            ww = setInterval((() => {
              ew(Lw);
              const ww = ow.current;
              (Lw > 0 ? ww >= Dw : ww <= Fw) && Pw()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", Pw), window.addEventListener("pointercancel", Pw), window.addEventListener("blur", Pw), () => {
          clearTimeout(Uw), clearInterval(ww), window.removeEventListener("pointerup", Pw), window.removeEventListener("pointercancel", Pw), window.removeEventListener("blur", Pw)
        }
      }), [Lw]), (0, iw.useEffect)((() => {
        const ww = pw.current;
        ww && document.activeElement !== ww && ww.value !== String(Pw) && (ww.value = String(Pw))
      }), [Pw]), (0, iw.useEffect)((() => {
        const ww = pw.current;
        if (!ww) return;
        const Pw = () => {
          ww.value = String(ow.current)
        };
        return ww.addEventListener("blur", Pw), () => {
          ww.removeEventListener("blur", Pw)
        }
      }), []);
      const Qw = ww => (0, lw.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ww>0?"More":"Less"} ${jw}`,
        disabled: ww > 0 ? Pw >= Dw : Pw <= Fw,
        onPointerDown: Pw => {
          0 === Pw.button && (ew(ww), Kw(ww))
        },
        onKeyDown: Pw => {
          "Enter" !== Pw.key && " " !== Pw.key || ew(ww)
        },
        onContextMenu: ww => {
          ww.preventDefault()
        },
        children: ww > 0 ? "+" : "\u2212"
      });
      return (0, lw.jsxs)("div", {
        className: "SmpStepper",
        children: [Qw(-1), (0, lw.jsx)(Sw.e, {
          className: "SmpStepperInput",
          domRef: pw,
          defaultValue: String(Pw),
          ariaLabel: jw,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ww => {
            const Pw = ww.replace(/[^\d]/g, "");
            pw.current && Pw !== ww && (pw.current.value = Pw), "" !== Pw && Uw(tw(Number(Pw)))
          }
        }), Qw(1)]
      })
    }

    function oP(ww) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ww))) - 1))
    }
    var LP = Uw(38707),
      KP = Uw(824);
    const tP = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    KP.p, Ew.Mc.length;
    new Map;
    var eP = Uw(6183);

    function QP(ww, Pw) {
      var Uw;
      return Pw && (null === (Uw = ww[Pw]) || void 0 === Uw ? void 0 : Uw.smp) || null
    }

    function hP(ww, Pw) {
      const Uw = [];
      for (const Dw of (0, Ow.j)(ww)) {
        var Fw;
        const uw = ww[Dw];
        (null === (Fw = uw.smp) || void 0 === Fw ? void 0 : Fw.kind) === Pw && Uw.push({
          key: Dw,
          item: uw,
          meta: uw.smp
        })
      }
      return Uw
    }

    function EP(ww, Pw) {
      var Uw;
      return null !== (Uw = hP(ww, Pw)[0]) && void 0 !== Uw ? Uw : null
    }
    const ZP = "50% 0% 50% 0%",
      gP = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function WP(ww) {
      const Pw = ww - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Uw,
          suffix: Fw
        }
        of gP)
        if (Pw >= Uw) return `${Math.floor(Pw/Uw)}${Fw}`;
      return "<1s"
    }

    function nP(ww) {
      const Pw = ww.map(tw.d),
        Uw = [];
      return Pw.forEach(((ww, Fw) => {
        const Dw = function(ww) {
            const Pw = ww.match(/\d+/);
            return Pw ? Number(Pw[0]) : 0
          }(ww),
          uw = Fw === Pw.length - 1;
        (uw || 1 === Dw || 10 === Dw || 100 === Dw) && Uw.push({
          label: ww,
          quantity: Dw,
          isAll: uw
        })
      })), Uw
    }
    let sP = null;

    function aP(ww, Pw) {
      const Uw = Pw.trim().toLowerCase();
      if (!Uw) return [];
      const Fw = ww => {
          if (ww === Uw) return 0;
          if (ww.startsWith(Uw)) return 1;
          const Pw = ww.indexOf(Uw);
          return -1 === Pw ? -1 : 2 + Pw
        },
        Dw = [];
      for (const pw of ww) {
        const ww = [Fw(pw.lowerLabel), Fw(pw.lowerName)].filter((ww => -1 !== ww));
        ww.length && Dw.push({
          item: pw,
          rank: Math.min(...ww)
        })
      }
      if (Dw.length > 0) return Dw.sort(((ww, Pw) => ww.rank - Pw.rank)).map((ww => ww.item));
      const uw = [...Uw],
        jw = ww => {
          let Pw = 0;
          for (const Uw of uw) {
            if (Pw = ww.indexOf(Uw, Pw), -1 === Pw) return !1;
            Pw++
          }
          return !0
        };
      return ww.filter((ww => jw(ww.lowerLabel) || jw(ww.lowerName)))
    }

    function AP(ww, Pw) {
      var Uw;
      return null !== (Uw = null === ww || void 0 === ww ? void 0 : ww[Pw]) && void 0 !== Uw ? Uw : Pw
    }

    function lP(ww, Pw) {
      const Uw = ww.userInput;
      return void 0 !== Pw && "dropdown" === (null === Uw || void 0 === Uw ? void 0 : Uw.type) && Uw.dropdownOptions.map(tw.d).includes(Pw) ? Pw : function(ww) {
        const Pw = ww.userInput;
        if ("dropdown" !== (null === Pw || void 0 === Pw ? void 0 : Pw.type) || 0 === Pw.dropdownOptions.length) return null;
        const Uw = Pw.dropdownOptions.map(tw.d);
        return Pw.initialValue && Uw.includes(Pw.initialValue) ? Pw.initialValue : Uw[Uw.length - 1]
      }(ww)
    }

    function dP(ww) {
      return void 0 === ww ? "" : JSON.stringify(ww)
    }
    const HP = (0, iw.createContext)(null);

    function qP() {
      return (0, iw.useContext)(HP)
    }
    var MP = Uw(5478);
    const mP = (0, iw.memo)((function(ww) {
        let {
          name: Pw,
          label: Uw,
          onPick: Fw
        } = ww;
        return (0, lw.jsxs)(PP, {
          className: "SmpCatalogueTile",
          title: Uw,
          onClick: () => {
            Fw(Pw)
          },
          children: [(0, lw.jsx)(Xw, {
            item: Pw,
            size: "big"
          }), (0, lw.jsx)("span", {
            children: Uw
          })]
        })
      })),
      fP = (0, iw.memo)((function(ww) {
        let {
          items: Pw,
          query: Uw,
          onPick: Fw
        } = ww;
        const {
          t: Dw
        } = (0, kw.F)(), [uw, jw] = (0, iw.useState)(new Set), pw = (0, iw.useMemo)((() => function(ww) {
          const Pw = new Map;
          for (const Uw of ww) {
            let ww = Pw.get(Uw.category);
            ww || (ww = [], Pw.set(Uw.category, ww)), ww.push(Uw)
          }
          return [...tP, "other"].filter((ww => Pw.has(ww))).map((ww => ({
            category: ww,
            items: Pw.get(ww)
          })))
        }(Pw)), [Pw]), ow = (0, iw.useMemo)((() => aP(Pw, Uw).slice(0, 60)), [Pw, Uw]);
        return Uw.trim() ? 0 === ow.length ? (0, lw.jsx)(FP, {
          title: Dw("smpShop:noItemsFound", {
            query: Uw.trim()
          }),
          children: Dw("smpShop:tryShorterName")
        }) : (0, lw.jsx)(MP.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: ZP,
          observerUpdateDeps: [Uw],
          children: ow.map((ww => (0, lw.jsx)(mP, {
            name: ww.name,
            label: ww.label,
            onPick: Fw
          }, ww.name)))
        }) : (0, lw.jsx)(lw.Fragment, {
          children: pw.map((ww => {
            let {
              category: Pw,
              items: Uw
            } = ww;
            const pw = uw.has(Pw) || Uw.length <= 48,
              ow = pw ? Uw : Uw.slice(0, 48);
            return (0, lw.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, lw.jsxs)("h4", {
                children: [Dw("other" === Pw ? "smpShop:otherItems" : `creativeInventory:${Pw}`), !pw && (0, lw.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    jw(new Set([...uw, Pw]))
                  },
                  children: Dw("smpShop:showAll", {
                    count: Uw.length
                  })
                })]
              }), (0, lw.jsx)(MP.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: ZP,
                observerUpdateDeps: [pw],
                children: ow.map((ww => (0, lw.jsx)(mP, {
                  name: ww.name,
                  label: ww.label,
                  onPick: Fw
                }, ww.name)))
              })]
            }, Pw)
          }))
        })
      }));

    function BP(ww, Pw) {
      const {
        searched: Uw,
        shown: Fw,
        searchFor: Dw,
        loading: uw
      } = function(ww, Pw) {
        var Uw;
        const Fw = qP(),
          [Dw, uw] = (0, iw.useState)(void 0),
          jw = (0, iw.useRef)(void 0),
          pw = (0, iw.useRef)(0),
          ow = (0, iw.useRef)(void 0),
          Lw = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.meta.item) && void 0 !== Uw ? Uw : null,
          Kw = !!ww && Fw.isPending(ww.key);
        (0, iw.useEffect)((() => {
          if (!ww || Kw || !Pw || void 0 === Dw || Dw === Lw) return;
          const Uw = Dw === jw.current && Fw.gaveUpAt(ww.key) > pw.current && ow.current !== Dw;
          (Dw !== jw.current || Uw) && Fw.act(ww.key, null !== Dw && void 0 !== Dw ? Dw : "*", Uw) && (Uw && (ow.current = Dw), jw.current = Dw, pw.current = Date.now())
        }), [ww, Kw, Pw, Dw, Lw, Fw]);
        const tw = (0, iw.useCallback)((ww => {
            jw.current = void 0, ow.current = void 0, uw(ww)
          }), []),
          ew = void 0 !== Dw && Dw !== Lw && (Kw || jw.current !== Dw);
        return {
          searched: Lw,
          shown: ew ? Dw : Lw,
          searchFor: tw,
          loading: ew || Kw || null !== Lw && !Pw
        }
      }(ww, Pw), jw = (0, iw.useMemo)((() => function() {
        var ww;
        let Pw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Dw = `${(0,eP.g)()}\x1f${Pw.join("\x1e")}\x1f${Uw.join("\x1e")}\x1f${JSON.stringify(Fw)}`;
        if ((null === (ww = sP) || void 0 === ww ? void 0 : ww.key) === Dw) return sP.items;
        const uw = new Set(Uw),
          jw = new Set,
          pw = [],
          ow = (ww, Pw) => {
            var Uw;
            if (!ww || jw.has(ww) || uw.has(ww)) return;
            jw.add(ww);
            const Dw = null !== (Uw = Fw[ww]) && void 0 !== Uw ? Uw : ww;
            pw.push({
              name: ww,
              label: Dw,
              lowerLabel: Dw.toLowerCase(),
              lowerName: ww.toLowerCase(),
              category: Pw
            })
          };
        for (const Kw of (0, LP.creativeItemIds)()) {
          var Lw;
          (0, LP.itemIsDisabled)(Kw, !0, !0, !1) || (0, LP.showOnlyInCreativeSearch)(Kw) || ow((0, eP.f)(Kw), null !== (Lw = (0, LP.creativeCategoryOf)(Kw)) && void 0 !== Lw ? Lw : "other")
        }
        for (const Kw of Pw) ow(Kw, "other");
        return sP = {
          key: Dw,
          items: pw
        }, pw
      }(null === ww || void 0 === ww ? void 0 : ww.meta.extra, null === ww || void 0 === ww ? void 0 : ww.meta.excluded, null === ww || void 0 === ww ? void 0 : ww.meta.names)), [null === ww || void 0 === ww ? void 0 : ww.meta.extra, null === ww || void 0 === ww ? void 0 : ww.meta.excluded, null === ww || void 0 === ww ? void 0 : ww.meta.names]), [pw, ow] = (0, iw.useState)(""), [Lw, Kw] = (0, iw.useState)(0), [tw, ew] = (0, iw.useState)("recent"), Qw = (0, iw.useCallback)((ww => {
        ow(""), Kw((ww => ww + 1)), Dw(ww)
      }), [Dw]), hw = "browse" === tw || "" !== pw.trim();
      return {
        searched: Uw,
        shown: Fw,
        searchFor: Dw,
        loading: uw,
        catalogue: jw,
        names: null === ww || void 0 === ww ? void 0 : ww.meta.names,
        query: pw,
        setQuery: ow,
        searchBoxKey: Lw,
        pickItem: Qw,
        setView: ew,
        browsing: hw
      }
    }

    function zP(ww) {
      let {
        browser: Pw,
        children: Uw
      } = ww;
      const {
        t: Fw
      } = (0, kw.F)(), Dw = qP();
      return (0, lw.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, lw.jsx)("div", {
          className: "SmpSearch",
          children: (0, lw.jsx)(Sw.e, {
            className: "SmpSearchInput",
            placeholderText: Fw("smpShop:searchPlaceholder"),
            defaultValue: Pw.query,
            onValueChange: ww => {
              Pw.setQuery(ww), Pw.searched && ww.trim() && Pw.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ww = aP(Pw.catalogue, Pw.query)[0];
              ww ? Pw.pickItem(ww.name) : Pw.query.trim() && Dw.notify(Fw("smpShop:noItemsFound", {
                query: Pw.query.trim()
              }))
            }
          }, Pw.searchBoxKey)
        }), Uw]
      })
    }

    function YP(ww) {
      let {
        browser: Pw,
        recentLabel: Uw,
        children: Fw
      } = ww;
      const {
        t: Dw
      } = (0, kw.F)();
      return (0, lw.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, lw.jsx)(uP, {
          options: [{
            value: "recent",
            label: Uw
          }, {
            value: "browse",
            label: Dw("smpShop:browseItems")
          }],
          value: Pw.browsing ? "browse" : "recent",
          onChange: Pw.setView,
          ariaLabel: Dw("smpShop:show")
        }), !Pw.browsing && Fw]
      })
    }

    function SP(ww) {
      let {
        item: Pw,
        names: Uw,
        summary: Fw,
        onBack: Dw,
        children: uw
      } = ww;
      const {
        t: jw
      } = (0, kw.F)();
      return (0, lw.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, lw.jsx)(pw.e, {
          className: "SmpBackButton",
          onClick: Dw,
          children: jw("general:back")
        }), (0, lw.jsx)(Xw, {
          item: Pw,
          size: "big"
        }), (0, lw.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, lw.jsx)("b", {
            children: AP(Uw, Pw)
          }), Fw && (0, lw.jsx)("small", {
            children: Fw
          })]
        }), uw]
      })
    }

    function iP(ww) {
      let {
        browser: Pw,
        className: Uw,
        action: Fw,
        above: Dw,
        list: jw,
        summary: pw,
        recentLabel: ow,
        listControls: Lw,
        onBack: Kw
      } = ww;
      return (0, lw.jsxs)("div", {
        className: uw()("SmpScreen", Uw),
        children: [(0, lw.jsx)(zP, {
          browser: Pw,
          children: Fw
        }), Pw.shown && (0, lw.jsx)(SP, {
          item: Pw.shown,
          names: Pw.names,
          summary: !Pw.loading && pw,
          onBack: () => {
            null === Kw || void 0 === Kw || Kw(), Pw.searchFor(null)
          },
          children: Lw
        }), Dw, Pw.shown ? jw : (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsx)(YP, {
            browser: Pw,
            recentLabel: ow,
            children: Lw
          }), Pw.browsing ? (0, lw.jsx)(fP, {
            items: Pw.catalogue,
            query: Pw.query,
            onPick: Pw.pickItem
          }) : jw]
        })]
      })
    }

    function kP(ww, Pw) {
      const Uw = ww.map((ww => {
        let {
          meta: Pw
        } = ww;
        return Pw.pricePerItem
      }));
      return "min" === Pw ? Math.min(...Uw) : Math.max(...Uw)
    }
    var xP = Uw(9593);
    const GP = (0, iw.memo)((function(ww) {
      var Pw, Uw, Fw;
      const {
        t: Dw
      } = (0, kw.F)(), uw = null === ww.seller, jw = ww.quantity * ww.pricePerItem;
      return (0, lw.jsxs)(wP, {
        className: ww.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, lw.jsx)(Xw, {
          item: ww.item,
          amount: ww.quantity,
          size: ww.grid ? "big" : "normal",
          tier: null !== (Pw = null === (Uw = ww.enchant) || void 0 === Uw ? void 0 : Uw.tier) && void 0 !== Pw ? Pw : null
        }), (0, lw.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, lw.jsx)("b", {
            children: (0, lw.jsx)(zw.d, {
              text: null !== (Fw = ww.title) && void 0 !== Fw ? Fw : `${ww.quantity}x ${ww.item}`
            })
          }), (0, lw.jsx)(Nw, {
            enchant: ww.enchant
          }), (0, lw.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, lw.jsx)("span", {
              children: uw ? Dw("smpShop:you") : (0, lw.jsx)(zw.d, {
                text: [{
                  entityName: ww.seller
                }]
              })
            }), (0, lw.jsx)("span", {
              children: Dw("smpShop:timeLeft", {
                time: WP(ww.expiresAt)
              })
            })]
          })]
        }), (0, lw.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, lw.jsx)(bw, {
            amount: ww.pricePerItem
          }), (0, lw.jsx)("small", {
            children: Dw("smpShop:each")
          })]
        }), (0, lw.jsx)(pw.g, {
          className: "SmpBuyButton",
          disabled: uw || !ww.canAfford && !ww.busy,
          loading: ww.busy,
          onClick: () => {
            ww.onBuy(ww.itemKey)
          },
          children: uw ? Dw("smpShop:yours") : (0, lw.jsx)(bw, {
            amount: jw
          })
        })]
      })
    }));

    function vP(ww) {
      let {
        view: Pw,
        onChange: Uw
      } = ww;
      const {
        t: Fw
      } = (0, kw.F)();
      return (0, lw.jsx)(rw.c, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Fw("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, lw.jsx)(sw.b, {
            name: "list"
          }),
          ariaLabel: Fw("smpShop:listView")
        }, {
          value: "grid",
          label: (0, lw.jsx)(sw.b, {
            name: "grid-2"
          }),
          ariaLabel: Fw("smpShop:gridView")
        }],
        value: Pw,
        onChange: Uw
      })
    }

    function CP(ww) {
      let {
        entries: Pw,
        view: Uw
      } = ww;
      const {
        t: Fw
      } = (0, kw.F)(), Dw = qP(), uw = "grid" === Uw;
      return (0, lw.jsxs)(lw.Fragment, {
        children: [!uw && (0, lw.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, lw.jsx)("span", {}), (0, lw.jsx)("span", {
            children: Fw("smpShop:columnItem")
          }), (0, lw.jsx)("span", {
            children: Fw("smpShop:columnPriceEach")
          }), (0, lw.jsx)("span", {
            children: Fw("smpShop:columnTotal")
          })]
        }), (0, lw.jsx)(MP.e, {
          lazyLoadedClassName: uw ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: ZP,
          observerUpdateDeps: [Pw.length],
          children: Pw.map((ww => {
            let {
              key: Pw,
              item: Uw,
              meta: Fw
            } = ww;
            const jw = Fw.quantity * Fw.pricePerItem;
            return (0, lw.jsx)(GP, {
              itemKey: Pw,
              item: Fw.item,
              title: Uw.customTitle,
              quantity: Fw.quantity,
              pricePerItem: Fw.pricePerItem,
              seller: Fw.seller,
              expiresAt: Fw.expiresAt,
              enchant: Uw.enchant,
              busy: Dw.isPending(Pw) || null !== Fw.seller && !1 === Uw.canBuy,
              canAfford: Dw.canAfford(Uw, jw),
              grid: uw,
              onBuy: Dw.act
            }, Pw)
          }))
        }, Uw)]
      })
    }
    const yP = [1, 10, 100],
      RP = [1, 10, 100, 999];

    function OP(ww) {
      var Pw, Uw, Dw, jw, ow, Lw, Kw, tw, ew, Qw;
      const {
        t: hw
      } = (0, kw.F)(), Ew = qP(), {
        creator: Zw,
        mode: gw
      } = ww, [Ww, nw] = (0, iw.useState)(null !== (Pw = null === Zw || void 0 === Zw ? void 0 : Zw.meta.item) && void 0 !== Pw ? Pw : null), [aw, Aw] = (0, iw.useState)(1), [dw, Hw] = (0, iw.useState)(0), [qw, Mw] = (0, iw.useState)(""), [mw, fw] = (0, iw.useState)(0), Bw = (0, iw.useRef)(Ww), zw = (0, iw.useRef)(!1), [Yw, xw] = (0, iw.useState)(!1), Gw = null !== (Uw = null === Zw || void 0 === Zw ? void 0 : Zw.meta.item) && void 0 !== Uw ? Uw : null, vw = null !== (Dw = null === Zw || void 0 === Zw ? void 0 : Zw.meta.owned) && void 0 !== Dw ? Dw : 0;
      (0, iw.useEffect)((() => {
        ww.searching || null === Gw || Gw === Bw.current || (Bw.current = Gw, zw.current = !1, nw(Gw), Hw(0), Aw("list" === gw ? Math.max(1, vw) : 1))
      }), [Gw, ww.searching]);
      const Cw = !!Zw && !!Ww && Zw.meta.item === Ww,
        yw = Cw ? Zw.meta.owned : null !== (jw = null === (ow = ww.inventory) || void 0 === ow || null === (Lw = ow.find((ww => ww.item === Ww))) || void 0 === Lw ? void 0 : Lw.quantity) && void 0 !== jw ? jw : 0,
        Rw = "list" === gw ? Math.max(1, yw) : 45954,
        Ow = null !== (Kw = ww.prices[0]) && void 0 !== Kw ? Kw : null,
        Tw = ww.prices.length ? Math.round(ww.prices.reduce(((ww, Pw) => ww + Pw), 0) / ww.prices.length) : null,
        Vw = null === (tw = ww.inventory) || void 0 === tw || null === (ew = tw.find((ww => ww.item === Ww))) || void 0 === ew ? void 0 : ew.sellPrice;
      (0, iw.useEffect)((() => {
        var ww;
        Cw && (Aw((ww => "list" === gw ? Math.min(Math.max(1, ww), Math.max(1, yw)) : ww)), zw.current || Hw(null !== (ww = null !== Ow && void 0 !== Ow ? Ow : Tw) && void 0 !== ww ? ww : Math.max(1, null !== Vw && void 0 !== Vw ? Vw : 1)))
      }), [Cw, yw, Ww, Ow, Tw]);
      const rw = ww => {
          zw.current = !0, Hw(ww)
        },
        Iw = Pw => {
          var Uw, Fw, Dw;
          Bw.current = Pw, zw.current = !1, xw(!1), Mw(""), fw((ww => ww + 1)), nw(Pw), Hw(0), Aw("list" === gw && null !== (Uw = null === (Fw = ww.inventory) || void 0 === Fw || null === (Dw = Fw.find((ww => ww.item === Pw))) || void 0 === Dw ? void 0 : Dw.quantity) && void 0 !== Uw ? Uw : 1), (null === Zw || void 0 === Zw ? void 0 : Zw.meta.item) !== Pw && ww.onPickItem(Pw)
        },
        Nw = aw * dw,
        wP = "list" === gw && null !== Zw && void 0 !== Zw && Zw.meta.fee ? function(ww, Pw) {
          const Uw = Math.max(0, Pw - ww.taxFreeAllowance);
          return Math.ceil(Math.round(Uw * ww.rate * 1e6) / 1e6)
        }(Zw.meta.fee, Nw) : 0,
        UP = !!Zw && Ew.isPending(Zw.key),
        FP = Cw && !ww.searching && aw >= 1 && dw >= 1 && ("order" === gw || yw >= aw) && !UP,
        DP = !!Ww && !Cw && !ww.searching && aw >= 1 && dw >= 1,
        LP = () => {
          FP ? Ew.act(Zw.key, `${aw}|${dw}`) : DP && (ww.onPickItem(Ww), xw(!0))
        };
      (0, iw.useEffect)((() => {
        Yw && Cw && !ww.searching && (xw(!1), LP())
      }), [Yw, Cw, ww.searching]);
      const KP = !!Ww && !Cw && (ww.searching || Yw),
        tP = Ww ? AP(ww.names, Ww) : "",
        eP = (0, iw.useMemo)((() => aP(ww.catalogue, qw).slice(0, 8)), [ww.catalogue, qw]),
        QP = ("list" === gw ? yP.filter((ww => ww < yw)) : RP).map((ww => ({
          value: ww,
          label: String(ww)
        })));
      "list" === gw && yw > 0 && QP.push({
        value: yw,
        label: hw("smpShop:all", {
          count: yw
        })
      });
      const hP = [];
      return null !== Ow && (Ow > 1 && hP.push({
        value: Ow - 1,
        label: hw("smpShop:undercut", {
          price: Jw(Ow - 1)
        })
      }), hP.push({
        value: Ow,
        label: hw("smpShop:lowest", {
          price: Jw(Ow)
        })
      })), null !== Tw && Tw !== Ow && hP.push({
        value: Tw,
        label: hw("smpShop:average", {
          price: Jw(Tw)
        })
      }), (0, lw.jsxs)(Fw.d, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, lw.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, lw.jsx)("b", {
            children: hw("list" === gw ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, lw.jsx)(PP, {
            className: "SmpIconButton",
            "aria-label": hw("smpShop:close"),
            onClick: ww.onClose,
            children: (0, lw.jsx)(sw.b, {
              name: "xmark"
            })
          })]
        }), "list" === gw && (0, lw.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Qw = ww.inventory) && void 0 !== Qw && Qw.length ? ww.inventory.map((ww => {
            let {
              item: Pw,
              quantity: Uw
            } = ww;
            return (0, lw.jsx)(PP, {
              title: Pw,
              className: uw()("SmpPickerSlot", {
                SmpPickerSlotOn: Pw === Ww
              }),
              onClick: () => {
                Iw(Pw)
              },
              children: (0, lw.jsx)(Xw, {
                item: Pw,
                amount: Uw
              })
            }, Pw)
          })) : (0, lw.jsx)("span", {
            className: "SmpMuted",
            children: hw("smpShop:nothingToList")
          })
        }), ("list" === gw || !Ww) && (0, lw.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, lw.jsx)(Sw.e, {
            className: "SmpSearchInput",
            placeholderText: hw("list" === gw ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: qw,
            onValueChange: Mw,
            blurOnEnter: !0,
            onEnter: () => {
              eP[0] && Iw(eP[0].name)
            }
          }, mw), eP.length > 0 && (0, lw.jsx)("div", {
            className: "SmpPicker",
            children: eP.map((ww => {
              let {
                name: Pw
              } = ww;
              return (0, lw.jsx)(PP, {
                title: Pw,
                className: uw()("SmpPickerSlot", {
                  SmpPickerSlotOn: Pw === Ww
                }),
                onClick: () => {
                  Iw(Pw)
                },
                children: (0, lw.jsx)(Xw, {
                  item: Pw
                })
              }, Pw)
            }))
          })]
        }), Ww && (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsxs)("div", {
            className: "SmpPickedName",
            children: [tP, KP && (0, lw.jsx)(jP, {})]
          }), (0, lw.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, lw.jsxs)("div", {
              className: "SmpField",
              children: [(0, lw.jsxs)("span", {
                children: [hw("smpShop:quantity"), "list" === gw && Cw && (0, lw.jsx)("small", {
                  children: hw("smpShop:youHave", {
                    count: yw
                  })
                })]
              }), (0, lw.jsx)(pP, {
                value: aw,
                onChange: Aw,
                max: Rw,
                label: hw("smpShop:quantity")
              }), (0, lw.jsx)(uP, {
                options: QP,
                value: aw,
                onChange: Aw,
                ariaLabel: hw("smpShop:quantity")
              })]
            }), (0, lw.jsxs)("div", {
              className: "SmpField",
              children: [(0, lw.jsx)("span", {
                children: hw("smpShop:pricePerItem")
              }), (0, lw.jsx)(pP, {
                value: Math.max(1, dw),
                onChange: rw,
                max: 9999999,
                step: oP,
                label: hw("smpShop:pricePerItem")
              }), (0, lw.jsx)(uP, {
                options: hP,
                value: dw,
                onChange: rw,
                ariaLabel: hw("smpShop:pricePerItem")
              })]
            })]
          }), "list" === gw && (0, lw.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, lw.jsxs)("span", {
              children: [hw("smpShop:youGet"), " ", (0, lw.jsx)(bw, {
                amount: Math.max(0, Nw - wP),
                exact: !0
              })]
            }), (0, lw.jsx)("small", {
              children: wP > 0 ? hw("smpShop:listingFee", {
                fee: wP.toLocaleString("en-US")
              }) : hw("smpShop:listingRules")
            })]
          }), (0, lw.jsx)(pw.r, {
            className: "SmpSubmit",
            disabled: !FP && !DP && !UP,
            loading: UP || KP || Cw && ww.searching,
            onClick: LP,
            children: "list" === gw ? hw("smpShop:listButton", {
              count: aw,
              item: tP
            }) : (0, lw.jsxs)(lw.Fragment, {
              children: [hw("smpShop:orderButton", {
                count: aw,
                item: tP
              }), " ", dw >= 1 && (0, lw.jsx)(bw, {
                amount: Nw
              })]
            })
          })]
        })]
      })
    }

    function cP() {
      var ww;
      const {
        t: Pw
      } = (0, kw.F)(), Uw = qP(), Fw = null === (ww = Uw.shopInfo[Uw.categoryKey]) || void 0 === ww ? void 0 : ww.items, Dw = EP(Fw, "search"), uw = EP(Fw, "creator"), jw = hP(Fw, "enchantedCreator"), ow = hP(Fw, "listing"), Lw = EP(Fw, "empty"), Kw = BP(Dw, ow.length > 0 || null !== Lw), {
        searched: tw,
        shown: ew,
        loading: Qw
      } = Kw, [hw, Ew] = (0, iw.useState)(!1), [Zw, gw] = function() {
        const [ww, Pw] = (0, xP.e)("smpMarketView", "list");
        return ["grid" === ww ? "grid" : "list", Pw]
      }(), Ww = "grid" === Zw, nw = (0, iw.useMemo)((() => ow.filter((ww => {
        let {
          meta: Pw
        } = ww;
        return null !== Pw.seller && Pw.item === tw
      })).map((ww => {
        let {
          meta: Pw
        } = ww;
        return Pw.pricePerItem
      })).sort(((ww, Pw) => ww - Pw))), [ow, tw]), sw = (0, iw.useMemo)((() => {
        const ww = new Set(Kw.catalogue.map((ww => {
          let {
            name: Pw
          } = ww;
          return Pw
        })));
        return function(ww) {
          for (const Pw in ww)
            if ("sell" === ww[Pw].smp) return hP(ww[Pw].items, "sell").filter((ww => {
              let {
                item: Pw
              } = ww;
              return !Pw.enchant
            })).map((ww => {
              let {
                meta: Pw
              } = ww;
              return {
                item: Pw.item,
                quantity: Pw.quantity,
                sellPrice: Pw.pricePerItem
              }
            }));
          return []
        }(Uw.shopInfo).filter((Pw => {
          let {
            item: Uw
          } = Pw;
          return ww.has(Uw)
        }))
      }), [Uw.shopInfo, Kw.catalogue]);
      return (0, lw.jsx)(iP, {
        browser: Kw,
        className: "SmpMarketTab",
        recentLabel: Pw("smpShop:recentlyListed"),
        action: (0, lw.jsx)(pw.r, {
          className: "SmpSellButton",
          onClick: () => {
            Ew((ww => !ww))
          },
          children: Pw("smpShop:sell")
        }),
        above: hw && (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsx)(OP, {
            mode: "list",
            creator: uw,
            inventory: sw,
            catalogue: Kw.catalogue,
            names: Kw.names,
            searching: Qw,
            prices: nw,
            onPickItem: Kw.searchFor,
            onClose: () => {
              Ew(!1)
            }
          }), jw.length > 0 && (0, lw.jsx)(TP, {
            entries: jw
          })]
        }),
        listControls: (0, lw.jsx)(vP, {
          view: Zw,
          onChange: gw
        }),
        summary: ew && (ow.length > 0 ? Pw(1 === ow.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: ow.length,
          price: Jw(kP(ow, "min"))
        }) : Pw("smpShop:noOneSelling", {
          item: AP(Kw.names, ew)
        })),
        list: Qw ? (0, lw.jsx)(UP, {
          grid: Ww
        }) : ow.length > 0 ? (0, lw.jsx)(CP, {
          entries: ow,
          view: Zw
        }) : Lw ? (0, lw.jsx)(DP, {
          entry: Lw
        }) : (0, lw.jsx)(UP, {
          count: 3,
          grid: Ww
        })
      })
    }

    function TP(ww) {
      let {
        entries: Pw
      } = ww;
      const {
        t: Uw
      } = (0, kw.F)(), Fw = qP(), [Dw, uw] = (0, iw.useState)({});
      return (0, lw.jsx)("div", {
        className: "SmpList",
        children: Pw.map((ww => {
          var Pw, jw, ow;
          let {
            key: Lw,
            item: Kw,
            meta: tw
          } = ww;
          const ew = null !== (Pw = Dw[Lw]) && void 0 !== Pw ? Pw : 1;
          return (0, lw.jsxs)(wP, {
            className: "SmpRow",
            children: [(0, lw.jsx)(Xw, {
              item: tw.item,
              amount: tw.quantity,
              tier: null !== (jw = null === (ow = Kw.enchant) || void 0 === ow ? void 0 : ow.tier) && void 0 !== jw ? jw : null
            }), (0, lw.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, lw.jsx)("b", {
                children: (0, lw.jsx)(zw.d, {
                  text: Kw.customTitle
                })
              }), (0, lw.jsx)(Nw, {
                enchant: Kw.enchant
              })]
            }), (0, lw.jsx)(pP, {
              value: ew,
              onChange: ww => {
                uw({
                  ...Dw,
                  [Lw]: ww
                })
              },
              max: 9999999,
              step: oP,
              label: Uw("smpShop:pricePerItem")
            }), (0, lw.jsxs)(pw.r, {
              loading: Fw.isPending(Lw),
              onClick: () => {
                Fw.act(Lw, String(ew))
              },
              children: [Uw("smpShop:list"), " ", (0, lw.jsx)(bw, {
                amount: ew
              })]
            })]
          }, Lw)
        }))
      })
    }
    const JP = (0, iw.memo)((function(ww) {
      let {
        itemKey: Pw,
        item: Uw,
        quantity: Fw,
        pricePerItem: Dw,
        tier: jw,
        selected: pw,
        onSelect: ow
      } = ww;
      return (0, lw.jsxs)(PP, {
        className: uw()("SmpInventorySlot", {
          SmpInventorySlotOn: pw
        }),
        title: Uw,
        onClick: () => {
          ow(Pw)
        },
        children: [(0, lw.jsx)(Xw, {
          item: Uw,
          amount: Fw,
          tier: jw
        }), (0, lw.jsx)(bw, {
          amount: Dw
        })]
      })
    }));

    function VP() {
      var ww;
      const {
        t: Pw
      } = (0, kw.F)(), Uw = qP(), Dw = null === (ww = Uw.shopInfo[Uw.categoryKey]) || void 0 === ww ? void 0 : ww.items, jw = hP(Dw, "sell"), pw = EP(Dw, "empty"), [ow, Lw] = (0, iw.useState)(null), [Kw, tw] = (0, iw.useState)({}), ew = jw.find((ww => {
        let {
          key: Pw
        } = ww;
        return Pw === ow
      }));
      return 0 === jw.length ? (0, lw.jsx)("div", {
        className: "SmpScreen",
        children: (0, lw.jsx)(FP, {
          title: pw ? (0, lw.jsx)(zw.d, {
            text: pw.item.customTitle
          }) : Pw("smpShop:nothingToSell"),
          children: pw && (0, lw.jsx)(zw.d, {
            text: pw.item.description
          })
        })
      }) : (0, lw.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, lw.jsx)("div", {
          className: "SmpInventoryGrid",
          children: jw.map((ww => {
            var Pw, Uw;
            let {
              key: Fw,
              item: Dw,
              meta: uw
            } = ww;
            return (0, lw.jsx)(JP, {
              itemKey: Fw,
              item: uw.item,
              quantity: uw.quantity,
              pricePerItem: uw.pricePerItem,
              tier: null !== (Pw = null === (Uw = Dw.enchant) || void 0 === Uw ? void 0 : Uw.tier) && void 0 !== Pw ? Pw : null,
              selected: Fw === ow,
              onSelect: Lw
            }, Fw)
          }))
        }), (0, lw.jsx)(Fw.d, {
          level: 3,
          surface: "panel",
          className: uw()("SmpSellBar", {
            SmpSellBarIdle: !ew
          }),
          children: ew ? (0, lw.jsx)(rP, {
            entry: ew,
            choice: lP(ew.item, Kw[ew.key]),
            onChoose: ww => {
              tw({
                ...Kw,
                [ew.key]: ww
              })
            }
          }) : (0, lw.jsx)("span", {
            className: "SmpMuted",
            children: Pw("smpShop:tapToSell")
          })
        })]
      })
    }

    function rP(ww) {
      var Pw, Uw, Fw, Dw;
      let {
        entry: uw,
        choice: jw,
        onChoose: ow
      } = ww;
      const {
        t: Lw
      } = (0, kw.F)(), Kw = qP(), {
        key: ew,
        item: Qw,
        meta: hw
      } = uw, Ew = nP("dropdown" === (null === (Pw = Qw.userInput) || void 0 === Pw ? void 0 : Pw.type) ? Qw.userInput.dropdownOptions : []), Zw = null === jw ? 0 : -(0, tw.c)(Qw, jw);
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)(Xw, {
          item: hw.item,
          amount: hw.quantity,
          tier: null !== (Uw = null === (Fw = Qw.enchant) || void 0 === Fw ? void 0 : Fw.tier) && void 0 !== Uw ? Uw : null
        }), (0, lw.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, lw.jsx)("b", {
            children: (0, lw.jsx)(zw.d, {
              text: null !== (Dw = Qw.customTitle) && void 0 !== Dw ? Dw : hw.item
            })
          }), (0, lw.jsx)(Nw, {
            enchant: Qw.enchant
          }), (0, lw.jsx)("small", {
            children: Lw("smpShop:sellEach", {
              count: hw.quantity
            })
          })]
        }), (0, lw.jsx)(uP, {
          options: Ew.map((ww => {
            let {
              label: Pw,
              quantity: Uw,
              isAll: Fw
            } = ww;
            return {
              value: Pw,
              label: Fw ? Lw("smpShop:all", {
                count: Uw
              }) : String(Uw)
            }
          })),
          value: jw,
          onChange: ow,
          ariaLabel: Lw("smpShop:quantity")
        }), (0, lw.jsxs)(pw.r, {
          loading: Kw.isPending(ew),
          disabled: null === jw,
          onClick: () => {
            Kw.act(ew, jw)
          },
          children: [Lw("smpShop:sellButton"), " ", (0, lw.jsx)(bw, {
            amount: Zw
          })]
        })]
      })
    }
    var IP = Uw(756),
      XP = Uw(4055),
      NP = Uw(1455),
      bP = Uw(2808),
      wU = Uw(2718),
      PU = Uw(4047);

    function UU(ww) {
      let {
        count: Pw
      } = ww;
      const {
        t: Uw
      } = (0, kw.F)(), Fw = (0, NP.b)().userContext.getPlayerRanks().includes(IP.e.rank), Dw = (0, wU.e)(), uw = Fw ? XP.k : XP.f;
      return (0, lw.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Uw(Pw > uw ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: Pw,
          limit: uw
        }), !Fw && Dw && (0, lw.jsxs)(PP, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, PU.s)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, lw.jsx)(bP.e, {}), " ", Uw("smpShop:hyperRankUpTo", {
            count: XP.k
          })]
        })]
      })
    }

    function FU() {
      var ww;
      const {
        t: Pw
      } = (0, kw.F)(), Uw = qP(), Fw = null === (ww = Uw.shopInfo[Uw.categoryKey]) || void 0 === ww ? void 0 : ww.items, Dw = hP(Fw, "collect"), uw = hP(Fw, "myListing"), jw = (ww, Pw) => Uw.isPending(ww) || !1 === Pw.canBuy;
      return (0, lw.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, lw.jsx)("h3", {
          className: "SmpSectionTitle",
          children: Pw("smpShop:readyToCollect")
        }), Dw.length > 0 ? (0, lw.jsx)("div", {
          className: "SmpList",
          children: Dw.map((ww => {
            var Fw, Dw;
            let {
              key: uw,
              item: ow,
              meta: Lw
            } = ww;
            return (0, lw.jsxs)(wP, {
              className: "SmpRow",
              children: [(0, lw.jsx)(Xw, {
                item: "sold" === Lw.type ? "Gold Coin" : Lw.item,
                amount: "sold" === Lw.type ? 0 : Lw.quantity,
                tier: null !== (Fw = null === (Dw = ow.enchant) || void 0 === Dw ? void 0 : Dw.tier) && void 0 !== Fw ? Fw : null
              }), (0, lw.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, lw.jsx)("b", {
                  children: (0, lw.jsx)(zw.d, {
                    text: ow.customTitle
                  })
                }), (0, lw.jsx)(Nw, {
                  enchant: ow.enchant
                }), (0, lw.jsx)("small", {
                  children: (0, lw.jsx)(zw.d, {
                    text: ow.description
                  })
                })]
              }), (0, lw.jsx)(pw.n, {
                loading: jw(uw, ow),
                onClick: () => {
                  Uw.act(uw)
                },
                children: Pw("smpShop:collect")
              })]
            }, uw)
          }))
        }) : (0, lw.jsx)(FP, {
          title: Pw("smpShop:nothingToCollect"),
          children: Pw("smpShop:nothingToCollectHint")
        }), (0, lw.jsx)(UU, {
          count: uw.length
        }), uw.length > 0 ? (0, lw.jsx)("div", {
          className: "SmpList",
          children: uw.map((ww => {
            var Fw, Dw;
            let {
              key: uw,
              item: ow,
              meta: Lw
            } = ww;
            return (0, lw.jsxs)(wP, {
              className: "SmpRow",
              children: [(0, lw.jsx)(Xw, {
                item: Lw.item,
                amount: Lw.quantity,
                tier: null !== (Fw = null === (Dw = ow.enchant) || void 0 === Dw ? void 0 : Dw.tier) && void 0 !== Fw ? Fw : null
              }), (0, lw.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, lw.jsx)("b", {
                  children: (0, lw.jsx)(zw.d, {
                    text: ow.customTitle
                  })
                }), (0, lw.jsx)(Nw, {
                  enchant: ow.enchant
                }), (0, lw.jsx)("small", {
                  children: Pw("smpShop:timeLeft", {
                    time: WP(Lw.expiresAt)
                  })
                })]
              }), (0, lw.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, lw.jsx)(bw, {
                  amount: Lw.pricePerItem
                }), (0, lw.jsx)("small", {
                  children: Pw("smpShop:each")
                })]
              }), (0, lw.jsx)(pw.P, {
                loading: jw(uw, ow),
                onClick: () => {
                  Uw.act(uw)
                },
                children: Pw("smpShop:cancel")
              })]
            }, uw)
          }))
        }) : (0, lw.jsx)(FP, {
          title: Pw("smpShop:noActiveListings"),
          children: Pw("smpShop:noActiveListingsHint")
        })]
      })
    }

    function DU(ww) {
      let {
        done: Pw,
        of: Uw
      } = ww;
      return (0, lw.jsx)("span", {
        className: "SmpProgress",
        children: (0, lw.jsx)("i", {
          style: {
            width: `${Math.min(100,Pw/Math.max(1,Uw)*100)}%`
          }
        })
      })
    }

    function uU(ww) {
      var Pw, Uw, Fw;
      let {
        entry: Dw,
        choice: uw,
        onChoose: jw
      } = ww;
      const {
        t: ow
      } = (0, kw.F)(), Lw = qP(), {
        key: Kw,
        item: tw,
        meta: ew
      } = Dw, Qw = "dropdown" === (null === (Pw = tw.userInput) || void 0 === Pw ? void 0 : Pw.type) ? tw.userInput.dropdownOptions : [], hw = !0 === ew.processing, Ew = null !== ew.creator && (ew.owned > 0 || hw), Zw = Ew && ew.owned > 0 ? nP(Qw) : [], gw = null === uw ? 0 : null !== (Uw = null === (Fw = Zw.find((ww => ww.label === uw))) || void 0 === Fw ? void 0 : Fw.quantity) && void 0 !== Uw ? Uw : 0;
      return (0, lw.jsxs)(wP, {
        className: "SmpRow SmpOrderRow",
        children: [(0, lw.jsx)(Xw, {
          item: ew.item
        }), (0, lw.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, lw.jsx)("b", {
            children: (0, lw.jsx)(zw.d, {
              text: tw.customTitle
            })
          }), (0, lw.jsxs)("small", {
            children: [(0, lw.jsx)(bw, {
              amount: ew.pricePerItem
            }), " ", ow("smpShop:each"), " \xb7", " ", null === ew.creator ? ow("smpShop:you") : (0, lw.jsx)(zw.d, {
              text: [{
                entityName: ew.creator
              }]
            })]
          }), (0, lw.jsx)(DU, {
            done: ew.delivered,
            of: ew.wanted
          })]
        }), Ew ? (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsx)(uP, {
            options: Zw.map((ww => {
              let {
                label: Pw,
                quantity: Uw,
                isAll: Fw
              } = ww;
              return {
                value: Pw,
                label: Fw ? ow("smpShop:max", {
                  count: Uw
                }) : String(Uw)
              }
            })),
            value: uw,
            onChange: jw,
            ariaLabel: ow("smpShop:quantity")
          }), (0, lw.jsxs)(pw.r, {
            loading: Lw.isPending(Kw) || hw,
            disabled: null === uw,
            onClick: () => {
              Lw.act(Kw, uw)
            },
            children: [ow("smpShop:deliver"), " ", (0, lw.jsx)(bw, {
              amount: gw * ew.pricePerItem
            })]
          })]
        }) : (0, lw.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === ew.creator ? ow("smpShop:yourOrder") : ow("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function jU() {
      var ww;
      const {
        t: Pw
      } = (0, kw.F)(), Uw = qP(), Fw = null === (ww = Uw.shopInfo[Uw.categoryKey]) || void 0 === ww ? void 0 : ww.items, Dw = EP(Fw, "search"), uw = EP(Fw, "creator"), jw = hP(Fw, "order"), ow = EP(Fw, "empty"), Lw = BP(Dw, jw.length > 0 || null !== ow), [Kw, tw] = (0, iw.useState)(!1), [ew, Qw] = (0, iw.useState)({});
      return (0, lw.jsx)(iP, {
        browser: Lw,
        recentLabel: Pw("smpShop:recentOrders"),
        action: (0, lw.jsx)(pw.r, {
          onClick: () => {
            tw((ww => !ww))
          },
          children: Pw("smpShop:createOrder")
        }),
        above: Kw && (0, lw.jsx)(OP, {
          mode: "order",
          creator: uw,
          catalogue: Lw.catalogue,
          names: Lw.names,
          searching: Lw.loading,
          prices: [],
          onPickItem: Lw.searchFor,
          onClose: () => {
            tw(!1)
          }
        }),
        onBack: () => {
          tw(!1)
        },
        summary: jw.length > 0 && Pw(1 === jw.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: jw.length,
          price: Jw(kP(jw, "max"))
        }),
        list: Lw.loading ? (0, lw.jsx)(UP, {}) : jw.length > 0 ? (0, lw.jsx)(MP.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: ZP,
          observerUpdateDeps: [jw.length],
          children: jw.map((ww => (0, lw.jsx)(uU, {
            entry: ww,
            choice: lP(ww.item, ew[ww.key]),
            onChoose: Pw => {
              Qw({
                ...ew,
                [ww.key]: Pw
              })
            }
          }, ww.key)))
        }) : ow ? (0, lw.jsx)(DP, {
          entry: ow
        }) : (0, lw.jsx)(UP, {
          count: 3
        })
      })
    }

    function pU() {
      var ww;
      const {
        t: Pw
      } = (0, kw.F)(), Uw = qP(), Fw = hP(null === (ww = Uw.shopInfo[Uw.categoryKey]) || void 0 === ww ? void 0 : ww.items, "myOrder");
      return 0 === Fw.length ? (0, lw.jsx)("div", {
        className: "SmpScreen",
        children: (0, lw.jsx)(FP, {
          title: Pw("smpShop:noOrders"),
          children: Pw("smpShop:noOrdersHint")
        })
      }) : (0, lw.jsx)("div", {
        className: "SmpScreen",
        children: (0, lw.jsx)("div", {
          className: "SmpList",
          children: Fw.map((ww => {
            let {
              key: Fw,
              item: Dw,
              meta: uw
            } = ww;
            const jw = Uw.isPending(Fw) || !1 === Dw.canBuy;
            return (0, lw.jsxs)(wP, {
              className: "SmpRow",
              children: [(0, lw.jsx)(Xw, {
                item: uw.item,
                amount: uw.collectable
              }), (0, lw.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, lw.jsx)("b", {
                  children: (0, lw.jsx)(zw.d, {
                    text: Dw.customTitle
                  })
                }), (0, lw.jsxs)("small", {
                  children: [(0, lw.jsx)(bw, {
                    amount: uw.pricePerItem
                  }), " ", Pw("smpShop:each"), uw.collectable > 0 && ` \xb7 ${Pw("smpShop:readyCount",{count:uw.collectable})}`]
                }), (0, lw.jsx)(DU, {
                  done: uw.delivered,
                  of: uw.wanted
                })]
              }), uw.collectable > 0 ? (0, lw.jsx)(pw.n, {
                loading: jw,
                onClick: () => {
                  Uw.act(Fw)
                },
                children: Pw("smpShop:collectCount", {
                  count: uw.collectable
                })
              }) : (0, lw.jsx)(pw.P, {
                loading: jw,
                onClick: () => {
                  Uw.act(Fw)
                },
                children: Pw("smpShop:cancel")
              })]
            }, Fw)
          }))
        })
      })
    }
    const oU = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      LU = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function KU(ww, Pw) {
      let Uw = !1;
      const Fw = {};
      for (const Dw in ww) Pw(Dw, ww[Dw]) ? Fw[Dw] = ww[Dw] : Uw = !0;
      return Uw ? Fw : ww
    }

    function tU(ww) {
      var Pw, Uw, Dw, jw;
      const {
        show: pw,
        shopInfo: ow,
        selectedCategoryKey: Lw
      } = ww, {
        t: Kw
      } = (0, kw.F)(), ew = null !== Lw && void 0 !== Lw ? Lw : "", Qw = QP(ow, ew), hw = null === (Pw = ow[ew]) || void 0 === Pw ? void 0 : Pw.items, Ew = null !== Qw, [Zw, gw] = (0, iw.useState)({}), [Ww, nw] = (0, iw.useState)([]), [aw, Aw] = (0, iw.useState)(!1), [dw, Hw] = (0, iw.useState)(null), [, qw] = (0, iw.useState)(0), Mw = (0, iw.useRef)(0), mw = (0, iw.useRef)({}), fw = (0, iw.useRef)({
        items: hw,
        pending: Zw,
        shopInfo: ow,
        active: Ew,
        show: pw,
        canAfford: ww.canAfford,
        buy: ww.buy
      });
      fw.current = {
        items: hw,
        pending: Zw,
        shopInfo: ow,
        active: Ew,
        show: pw,
        canAfford: ww.canAfford,
        buy: ww.buy
      };
      const Bw = (0, iw.useCallback)((ww => {
        Mw.current++;
        const Pw = Mw.current;
        nw((Uw => [{
          id: Pw,
          text: ww
        }, ...Uw].slice(0, 8))), Hw(Pw)
      }), []);
      (0, iw.useEffect)((() => {
        if (null === dw) return;
        const ww = setTimeout((() => {
          Hw(null)
        }), Ow.c);
        return () => {
          clearTimeout(ww)
        }
      }), [dw]), (0, iw.useEffect)((() => {
        const Pw = ww.message;
        if (!Pw) return;
        const {
          shopInfo: Uw,
          active: Fw,
          items: Dw
        } = fw.current, uw = null !== Pw.categoryKey ? null !== QP(Uw, Pw.categoryKey) : Fw;
        (uw || Fw) && Bw(Pw.text), uw && gw((ww => KU(ww, (ww => {
          var Pw, Uw;
          return !oU.has(null === Dw || void 0 === Dw || null === (Pw = Dw[ww]) || void 0 === Pw || null === (Uw = Pw.smp) || void 0 === Uw ? void 0 : Uw.kind)
        }))))
      }), [ww.message, Bw]), (0, iw.useEffect)((() => {
        gw((ww => KU(ww, ((ww, Pw) => dP(null === hw || void 0 === hw ? void 0 : hw[ww]) === Pw.snapshot))))
      }), [ow, hw]);
      const Yw = Object.keys(Zw).length > 0;
      (0, iw.useEffect)((() => {
        if (!Yw) return;
        const ww = setInterval((() => {
          const {
            pending: ww,
            items: Pw,
            show: Uw
          } = fw.current;
          if (!Uw) return;
          qw((ww => ww + 1));
          const Fw = Date.now(),
            Dw = Object.keys(ww).filter((Uw => Fw - ww[Uw].at >= 12e3 && dP(null === Pw || void 0 === Pw ? void 0 : Pw[Uw]) === ww[Uw].snapshot));
          if (0 === Dw.length) return;
          const uw = Dw.some((Uw => {
            var Fw, Dw;
            return "search" !== (null === Pw || void 0 === Pw || null === (Fw = Pw[Uw]) || void 0 === Fw || null === (Dw = Fw.smp) || void 0 === Dw ? void 0 : Dw.kind) || ww[Uw].resend
          }));
          for (const jw of Dw) mw.current[jw] = Fw;
          gw((ww => KU(ww, (ww => !Dw.includes(ww))))), uw && Bw(Kw("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ww)
        }
      }), [Yw]), (0, iw.useEffect)((() => {
        gw({})
      }), [ew]), (0, iw.useEffect)((() => {
        pw || Aw(!1)
      }), [pw]);
      const Sw = (0, iw.useCallback)((function(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Fw,
            pending: Dw,
            canAfford: uw,
            buy: jw
          } = fw.current, pw = null === Fw || void 0 === Fw ? void 0 : Fw[ww];
          if (!pw || ww in Dw || !1 === pw.canBuy) return !1;
          if (!uw(pw, (0, tw.c)(pw, Pw))) return !1;
          jw(ww, pw, Pw);
          const ow = {
            snapshot: dP(pw),
            at: Date.now(),
            resend: Uw
          };
          return fw.current.pending = {
            ...fw.current.pending,
            [ww]: ow
          }, gw((Pw => ({
            ...Pw,
            [ww]: ow
          }))), !0
        }), []),
        xw = (0, iw.useMemo)((() => ({
          shopInfo: ow,
          categoryKey: ew,
          canAfford: ww.canAfford,
          isPending: ww => ww in Zw,
          gaveUpAt: ww => {
            var Pw;
            return null !== (Pw = mw.current[ww]) && void 0 !== Pw ? Pw : 0
          },
          act: Sw,
          notify: Bw
        })), [ow, ew, ww.canAfford, Zw, Sw, Bw]),
        Gw = Math.min(...Object.values(Zw).map((ww => ww.at))),
        vw = Yw && Date.now() - Gw > 1500,
        Cw = Ww.length > 1,
        yw = null !== (Uw = null === (Dw = ow[ew]) || void 0 === Dw ? void 0 : Dw.customTitle) && void 0 !== Uw ? Uw : ew,
        Rw = null === (jw = ow[ew]) || void 0 === jw ? void 0 : jw.description;
      let Tw = null;
      return "market" === Qw ? Tw = (0, lw.jsx)(cP, {}) : "sell" === Qw ? Tw = (0, lw.jsx)(VP, {}) : "collect" === Qw ? Tw = (0, lw.jsx)(FU, {}) : "orders" === Qw ? Tw = (0, lw.jsx)(jU, {}) : "myOrders" === Qw && (Tw = (0, lw.jsx)(pU, {})), (0, lw.jsx)(HP.Provider, {
        value: xw,
        children: (0, lw.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Ew,
          children: (0, lw.jsxs)("div", {
            className: "SmpShop",
            children: [(0, lw.jsx)("header", {
              className: "SmpHeader",
              children: (0, lw.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, lw.jsxs)("h2", {
                  children: [Qw && (0, lw.jsx)(sw.b, {
                    name: LU[Qw]
                  }), Kw(yw)]
                }), Rw && (0, lw.jsx)("p", {
                  children: (0, lw.jsx)(zw.d, {
                    text: Rw
                  })
                })]
              })
            }), (0, lw.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: pw && Tw
            }), (0, lw.jsxs)("button", {
              type: "button",
              className: uw()("SmpStatus", {
                SmpStatusWaiting: Yw,
                SmpStatusFresh: !Yw && null !== dw,
                SmpStatusHasHistory: Cw
              }),
              "aria-live": "polite",
              "aria-expanded": Cw ? aw : void 0,
              onClick: () => {
                Cw && Aw((ww => !ww))
              },
              children: [Yw ? (0, lw.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, lw.jsx)(jP, {}), Kw(vw ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Ww[0] ? (0, lw.jsx)("span", {
                className: "SmpStatusText",
                children: (0, lw.jsx)(zw.d, {
                  text: Ww[0].text
                })
              }, Ww[0].id) : (0, lw.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Kw("smpShop:ready")
              }), Cw && (0, lw.jsx)("small", {
                children: Kw("smpShop:recentMessages", {
                  count: Ww.length
                })
              })]
            }), aw && Cw && (0, lw.jsx)(Fw.d, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: Ww.map((ww => (0, lw.jsx)("div", {
                children: (0, lw.jsx)(zw.d, {
                  text: ww.text
                })
              }, ww.id)))
            })]
          })
        })
      })
    }
    var eU = Uw(2654),
      QU = Uw(38714);
    const hU = "\x1floadout";

    function EU(ww) {
      const Pw = [];
      for (const Uw in ww) {
        const Fw = ww[Uw].loadout;
        Fw && Pw.push({
          categoryKey: Uw,
          config: Fw
        })
      }
      return Pw.sort(((ww, Pw) => ZU(ww.config) - ZU(Pw.config)))
    }

    function ZU(ww) {
      return "gun" === ww.slot ? 0 : ww.tier
    }

    function gU(ww) {
      const Pw = [];
      for (const Uw of (0, Ow.j)(ww)) ww[Uw].loadout ? Pw.includes(hU) || Pw.push(hU) : Pw.push(Uw);
      return Pw
    }

    function WU(ww, Pw) {
      const Uw = [];
      for (const Fw in ww) {
        const Dw = ww[Fw].loadout;
        (null === Dw || void 0 === Dw ? void 0 : Dw.kind) === Pw && Uw.push({
          key: Fw,
          item: ww[Fw],
          meta: Dw
        })
      }
      return Uw.sort(((ww, Pw) => {
        const Uw = sU(ww.meta) - sU(Pw.meta);
        return 0 !== Uw ? Uw : ww.meta.free !== Pw.meta.free ? ww.meta.free ? -1 : 1 : ww.key.localeCompare(Pw.key)
      }))
    }
    const nU = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function sU(ww) {
      return "gun" === ww.kind ? nU.indexOf(ww.gunClass) : 0
    }
    const aU = ["damage", "fireRate", "accuracy"];

    function AU(ww, Pw) {
      var Uw, Fw, Dw;
      const uw = QU.c[ww];
      if (!uw) return null;
      const jw = {
        ...uw,
        ...Pw
      };
      return {
        damage: jw.damage * (null !== (Uw = jw.shotPelletCount) && void 0 !== Uw ? Uw : 1),
        fireRate: lU(jw.fireRate, null !== (Fw = jw.burstCount) && void 0 !== Fw ? Fw : 1, null !== (Dw = jw.burstDelay) && void 0 !== Dw ? Dw : 0),
        accuracy: -(jw.altInaccuracyStanding + jw.altInaccuracyFromShot),
        clipSize: jw.clipSize
      }
    }

    function lU(ww, Pw, Uw) {
      return 6e4 * Pw / (6e4 / ww + (Pw - 1) * Uw)
    }

    function dU(ww, Pw, Uw, Fw) {
      if ("accuracy" !== ww) return Uw <= 0 ? 1 : Pw / Uw;
      const Dw = Math.sqrt(-Fw) - Math.sqrt(-Uw);
      return Dw <= 0 ? 1 : 1 - (Math.sqrt(-Pw) - Math.sqrt(-Uw)) / Dw * .94
    }

    function HU(ww) {
      let {
        iconName: Pw
      } = ww;
      return ew.gameBridge.lookup("isItemName", Pw) ? (0, lw.jsx)(aw.e, {
        itemName: Pw,
        amount: 1
      }) : (0, lw.jsx)(sw.b, {
        name: Pw,
        className: "2x"
      })
    }

    function qU(ww) {
      let {
        currency: Pw,
        className: Uw,
        iconRef: Fw
      } = ww;
      return (0, lw.jsx)("span", {
        ref: Fw,
        className: Uw,
        style: {
          color: Pw.iconColour
        },
        children: (0, lw.jsx)(HU, {
          iconName: Pw.icon
        })
      })
    }
    const MU = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function mU(ww) {
      let {
        entry: Pw,
        stats: Uw,
        bars: Fw,
        compared: Dw,
        buy: jw,
        canAfford: pw,
        currency: ow
      } = ww;
      const {
        t: Lw
      } = (0, kw.F)(), {
        meta: Kw
      } = Pw;
      return (0, lw.jsxs)("div", {
        className: uw()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Kw.equipped,
          LoadoutCardLocked: !Kw.unlocked
        }),
        children: [!Kw.unlocked && (0, lw.jsx)(sw.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, lw.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, lw.jsx)(aw.e, {
            itemName: Kw.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, lw.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, lw.jsx)("b", {
            children: Pw.key
          }), (0, lw.jsxs)("small", {
            children: [Lw(MU[Kw.gunClass]), Uw && (0, lw.jsxs)(lw.Fragment, {
              children: [" \xb7 ", Lw("loadoutShop:rounds", {
                count: Uw.clipSize
              })]
            })]
          })]
        }), Uw && Fw && (0, lw.jsx)("div", {
          className: "LoadoutStats",
          children: aU.map((ww => {
            const Pw = Dw ? function(ww, Pw) {
              const Uw = Math.max(Math.abs(ww), Math.abs(Pw), 1);
              return Math.abs(ww - Pw) / Uw < .05 ? null : ww > Pw ? "better" : "worse"
            }(Uw[ww], Dw[ww]) : null;
            return (0, lw.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, lw.jsx)("span", {
                children: Lw(`loadoutShop:${ww}`)
              }), (0, lw.jsx)("div", {
                className: "LoadoutBar",
                children: (0, lw.jsx)("i", {
                  className: uw()({
                    LoadoutBarBetter: "better" === Pw,
                    LoadoutBarWorse: "worse" === Pw
                  }),
                  style: {
                    width: 100 * Fw[ww] + "%"
                  }
                })
              })]
            }, ww)
          }))
        }), (0, lw.jsx)(BU, {
          entry: Pw,
          buy: jw,
          canAfford: pw,
          currency: ow
        })]
      })
    }

    function fU(ww) {
      let {
        entry: Pw,
        buy: Uw,
        canAfford: Fw,
        currency: Dw
      } = ww;
      const {
        meta: jw
      } = Pw;
      return (0, lw.jsxs)("div", {
        className: uw()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: jw.equipped,
          LoadoutCardLocked: !jw.unlocked
        }),
        children: [!jw.unlocked && (0, lw.jsx)(sw.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, lw.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, lw.jsx)(sw.b, {
            name: jw.icon
          })
        }), (0, lw.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, lw.jsx)("b", {
            children: Pw.key
          }), (0, lw.jsx)("small", {
            children: jw.description
          })]
        }), (0, lw.jsx)(BU, {
          entry: Pw,
          buy: Uw,
          canAfford: Fw,
          currency: Dw
        })]
      })
    }

    function BU(ww) {
      let {
        entry: Pw,
        buy: Uw,
        canAfford: Fw,
        currency: Dw
      } = ww;
      const {
        t: jw
      } = (0, kw.F)(), {
        meta: ow,
        item: Lw
      } = Pw, Kw = () => {
        Uw(Pw.key, Lw)
      };
      return (0, lw.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [ow.equipped && (0, lw.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, lw.jsx)(sw.b, {
            name: "check"
          }), jw("loadoutShop:equipped")]
        }), ow.unlocked && !ow.equipped && (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsx)("span", {
            className: "LoadoutCardState",
            children: ow.free ? jw("loadoutShop:free") : jw("loadoutShop:owned")
          }), (0, lw.jsx)(pw.g, {
            className: "LoadoutCardButton",
            disabled: !Fw,
            onClick: Kw,
            children: jw("loadoutShop:equip")
          })]
        }), !ow.unlocked && (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsxs)("span", {
            className: uw()("LoadoutPrice", {
              LoadoutPriceShort: !Fw
            }),
            children: [Dw && (0, lw.jsx)(qU, {
              currency: Dw,
              className: "LoadoutPriceIcon"
            }), Lw.cost]
          }), (0, lw.jsx)(pw.n, {
            className: "LoadoutCardButton",
            disabled: !Fw,
            onClick: Kw,
            children: jw("loadoutShop:unlock")
          })]
        })]
      })
    }

    function zU(ww) {
      let {
        shopInfo: Pw,
        selectedCategoryKey: Uw,
        selectCategory: Fw,
        buy: Dw,
        canAfford: uw,
        currencyAmounts: jw
      } = ww;
      const {
        t: pw
      } = (0, kw.F)(), ow = EU(Pw), {
        loadout: Lw,
        items: Kw
      } = Pw[Uw], ew = ww => uw(ww, (0, tw.c)(ww, null)), Qw = {
        buy: (ww, Pw) => {
          ew(Pw) && Dw(ww, Pw)
        },
        affordable: ew,
        currencyAmounts: jw
      };
      return (0, lw.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, lw.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, lw.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, lw.jsx)("h2", {
              children: pw("loadoutShop:title")
            }), (0, lw.jsx)("p", {
              children: pw("loadoutShop:subtitle")
            })]
          }), (0, lw.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: ow.map((ww => {
              var Dw, uw;
              const {
                config: pw
              } = ww;
              return (0, lw.jsxs)(iw.Fragment, {
                children: ["perk" === pw.slot && (0, lw.jsx)(SU, {
                  points: pw.points,
                  reached: (null !== (Dw = null === jw || void 0 === jw || null === (uw = jw[pw.pointsCurrency]) || void 0 === uw ? void 0 : uw.amount) && void 0 !== Dw ? Dw : 0) >= pw.points
                }), (0, lw.jsx)(iU, {
                  slot: ww,
                  items: Pw[ww.categoryKey].items,
                  selected: ww.categoryKey === Uw,
                  onClick: () => {
                    Fw(ww.categoryKey)
                  }
                })]
              }, ww.categoryKey)
            }))
          }), (0, lw.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Lw || void 0 === Lw ? void 0 : Lw.slot) && (0, lw.jsx)(xU, {
              items: Kw,
              ...Qw
            }), "perk" === (null === Lw || void 0 === Lw ? void 0 : Lw.slot) && (0, lw.jsxs)(lw.Fragment, {
              children: [(0, lw.jsx)("p", {
                className: "LoadoutPickerNote",
                children: pw("loadoutShop:tierPicker", {
                  tier: Lw.tier,
                  points: Lw.points
                })
              }), (0, lw.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: WU(Kw, "perk").map((ww => (0, lw.jsx)(fU, {
                  entry: ww,
                  buy: Qw.buy,
                  canAfford: ew(ww.item),
                  currency: YU(jw, ww.item)
                }, ww.key)))
              })]
            })]
          })]
        })
      })
    }

    function YU(ww, Pw) {
      return Pw.currency ? null === ww || void 0 === ww ? void 0 : ww[Pw.currency] : void 0
    }

    function SU(ww) {
      let {
        points: Pw,
        reached: Uw
      } = ww;
      const {
        t: Fw
      } = (0, kw.F)();
      return (0, lw.jsxs)("div", {
        className: uw()("LoadoutStep", {
          LoadoutStepReached: Uw
        }),
        title: Fw("loadoutShop:pointsTooltip", {
          points: Pw
        }),
        children: [(0, lw.jsx)(sw.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, lw.jsxs)("span", {
          children: [Uw && (0, lw.jsx)(sw.b, {
            name: "check"
          }), Fw("loadoutShop:points", {
            points: Pw
          })]
        })]
      })
    }

    function iU(ww) {
      let {
        slot: Pw,
        items: Uw,
        selected: Fw,
        onClick: Dw
      } = ww;
      const {
        t: jw
      } = (0, kw.F)(), {
        config: pw
      } = Pw, ow = "gun" === pw.slot ? kU(WU(Uw, "gun")) : kU(WU(Uw, "perk")), Lw = "gun" === pw.slot ? jw("loadoutShop:gun") : jw("loadoutShop:tier", {
        tier: pw.tier
      });
      return (0, lw.jsxs)("button", {
        type: "button",
        className: uw()("LoadoutSlot", {
          LoadoutSlotSelected: Fw,
          LoadoutSlotEmpty: !ow
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Fw ? "true" : void 0,
        "aria-pressed": Fw,
        onClick: Dw,
        children: [(0, lw.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === ow || void 0 === ow ? void 0 : ow.meta.kind) && (0, lw.jsx)(aw.e, {
            itemName: ow.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === ow || void 0 === ow ? void 0 : ow.meta.kind) && (0, lw.jsx)(sw.b, {
            name: ow.meta.icon
          }), !ow && (0, lw.jsx)(sw.b, {
            name: "plus"
          })]
        }), (0, lw.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, lw.jsx)("small", {
            children: Lw
          }), (0, lw.jsx)("b", {
            children: ow ? ow.key : jw("gun" === pw.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function kU(ww) {
      var Pw;
      return null !== (Pw = ww.find((ww => ww.meta.equipped))) && void 0 !== Pw ? Pw : null
    }

    function xU(ww) {
      let {
        items: Pw,
        buy: Uw,
        affordable: Fw,
        currencyAmounts: Dw
      } = ww;
      const {
        t: uw
      } = (0, kw.F)(), jw = WU(Pw, "gun"), pw = kU(jw), ow = {};
      for (const {
          meta: Qw
        }
        of jw) {
        const ww = eU.b.get(`${Qw.gun}GunStats`),
          Pw = AU(Qw.gun, ww);
        Pw && (ow[Qw.gun] = Pw)
      }
      const Lw = function(ww) {
          const Pw = {},
            Uw = {};
          for (const Dw of aU) {
            Pw[Dw] = -1 / 0, Uw[Dw] = 1 / 0;
            for (const Fw in ww) Pw[Dw] = Math.max(Pw[Dw], ww[Fw][Dw]), Uw[Dw] = Math.min(Uw[Dw], ww[Fw][Dw])
          }
          const Fw = {};
          for (const Dw in ww) {
            Fw[Dw] = {};
            for (const uw of aU) Fw[Dw][uw] = Math.max(.06, dU(uw, ww[Dw][uw], Pw[uw], Uw[uw]))
          }
          return Fw
        }(ow),
        Kw = pw ? ow[pw.meta.gun] : void 0,
        [tw, ew] = uw("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, lw.jsxs)(lw.Fragment, {
        children: [pw && (0, lw.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [tw, (0, lw.jsx)("b", {
            className: "LoadoutGold",
            children: pw.key
          }), ew]
        }), (0, lw.jsx)("div", {
          className: "LoadoutGunGrid",
          children: jw.map((ww => (0, lw.jsx)(mU, {
            entry: ww,
            stats: ow[ww.meta.gun],
            bars: Lw[ww.meta.gun],
            compared: ww.meta.equipped ? void 0 : Kw,
            buy: Uw,
            canAfford: Fw(ww.item),
            currency: YU(Dw, ww.item)
          }, ww.key)))
        })]
      })
    }
    var GU = Uw(18),
      vU = Uw(2360),
      CU = Uw(38718),
      yU = Uw(1182),
      RU = Uw(6319),
      OU = Uw(38720);

    function cU(ww, Pw, Uw) {
      const Fw = ww.filter((ww => ww !== Pw));
      return Fw.splice(Uw, 0, Pw), Fw
    }

    function TU(ww, Pw) {
      return ww.length === Pw.length && ww.every(((ww, Uw) => ww === Pw[Uw]))
    }
    var JU = Uw(38736);

    function VU(ww) {
      let {
        count: Pw,
        max: Uw,
        canReset: Dw,
        onReset: jw,
        onDone: pw
      } = ww;
      const {
        t: ow
      } = (0, kw.F)(), [Lw, Kw] = (0, iw.useState)(!1);
      return (0, iw.useEffect)((() => {
        if (!Lw) return;
        const ww = window.setTimeout((() => {
          Kw(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ww)
        }
      }), [Lw]), (0, lw.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, lw.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: ow("bedwarsShop:editing")
        }), (0, lw.jsxs)(Fw.d, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: uw()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: Pw >= Uw
          }),
          title: ow("bedwarsShop:pinnedCount", {
            pinned: Pw,
            max: Uw
          }),
          children: [(0, lw.jsx)(sw.b, {
            name: "thumbs-up"
          }), Pw, "/", Uw]
        }), (0, lw.jsxs)(Fw.d, {
          level: 3,
          surface: "raised",
          interactive: Dw,
          as: "button",
          type: "button",
          className: uw()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Lw
          }),
          disabled: !Dw,
          "aria-label": ow("bedwarsShop:resetQuickBuy"),
          title: ow("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Lw ? (Kw(!1), jw()) : Kw(!0)
          },
          children: [(0, lw.jsx)(sw.b, {
            name: "rotate-left"
          }), Lw && ow("bedwarsShop:resetConfirm")]
        }), (0, lw.jsxs)(Fw.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: pw,
          children: [(0, lw.jsx)(sw.b, {
            name: "check"
          }), ow("bedwarsShop:done")]
        })]
      })
    }
    var rU = Uw(2590),
      IU = Uw(38744),
      XU = Uw(1966);

    function NU(ww) {
      let {
        item: Pw,
        state: Uw,
        currency: Fw
      } = ww;
      const {
        t: Dw
      } = (0, kw.F)();
      if ((0, OU.z)(Uw)) {
        var uw;
        const ww = null === (uw = Pw.bedwars) || void 0 === uw ? void 0 : uw.tiers,
          Fw = void 0 !== ww && ww.owned >= ww.total;
        return (0, lw.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, lw.jsx)(sw.b, {
            name: "done" === Uw ? "check" : "xmark"
          }), Fw && Dw("bedwarsShop:max"), !Fw && Pw.buyButtonText && (0, lw.jsx)(zw.d, {
            text: Pw.buyButtonText
          })]
        })
      }
      return (0, lw.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Fw && (0, lw.jsx)(qU, {
          currency: Fw,
          className: "BedwarsTilePriceIcon"
        }), (0, lw.jsx)("b", {
          children: (0, tw.c)(Pw, null)
        }), "short" === Uw && (0, lw.jsx)(sw.b, {
          name: "lock"
        })]
      })
    }

    function bU(ww) {
      let {
        paid: Pw,
        price: Uw
      } = ww;
      return (0, lw.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, lw.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * Pw / Uw + "%"
          }
        }), (0, lw.jsxs)("b", {
          children: [Pw, "/", Uw]
        })]
      })
    }

    function wF(ww) {
      var Pw;
      let {
        item: Uw
      } = ww;
      return (0, lw.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, lw.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Uw.image && (0, lw.jsx)(dw, {
            item: Uw
          }), (null !== (Pw = Uw.amount) && void 0 !== Pw ? Pw : 0) > 1 && (0, lw.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Uw.amount
          })]
        })
      })
    }

    function PF(ww) {
      var Pw, Uw, Dw, jw, pw, ow;
      let {
        itemKey: Lw,
        keyCode: Kw,
        touch: tw,
        item: ew,
        state: Qw,
        currency: hw,
        waiting: Ew,
        actions: Zw
      } = ww;
      const {
        t: gw
      } = (0, kw.F)(), Ww = (0, iw.useRef)(null), nw = (0, iw.useRef)({
        itemKey: Lw,
        state: Qw,
        actions: Zw
      });
      nw.current = {
        itemKey: Lw,
        state: Qw,
        actions: Zw
      };
      const aw = (0, iw.useRef)(null),
        Aw = (0, iw.useRef)(0),
        dw = (0, iw.useRef)(0),
        Hw = (0, iw.useRef)(null),
        qw = (0, iw.useRef)(!1),
        Mw = !0 === (null === (Pw = ew.bedwars) || void 0 === Pw ? void 0 : Pw.stackable),
        mw = null === (Uw = ew.bedwars) || void 0 === Uw ? void 0 : Uw.board,
        fw = () => {
          var ww, Pw;
          window.clearTimeout(Aw.current), window.clearInterval(dw.current), null === (ww = Hw.current) || void 0 === ww || ww.abort(), Hw.current = null, aw.current = null, null === (Pw = Ww.current) || void 0 === Pw || Pw.classList.remove("BedwarsTileHolding")
        };
      (0, iw.useEffect)((() => fw), []);
      const Bw = (0, OU.z)(Qw);
      return (0, lw.jsxs)(Fw.d, {
        as: "button",
        level: 3,
        interactive: !Bw,
        ref: Ww,
        type: "button",
        className: uw()("BedwarsTile", `BedwarsTile-${Qw}`),
        "data-key-code": null !== Kw && void 0 !== Kw ? Kw : void 0,
        "aria-disabled": Bw || void 0,
        "data-pad-repeat": null !== (Dw = (0, Cw.e)(ew)) && void 0 !== Dw ? Dw : void 0,
        "data-pad-repeat-wait": Ew || void 0,
        onPointerDown: ww => {
          if (ww.button > 0 || (0, vw.s)(ww.nativeEvent)) return;
          fw(), qw.current = !1, aw.current = {
            x: ww.clientX,
            y: ww.clientY
          };
          const Pw = "mouse" !== ww.pointerType;
          Aw.current = window.setTimeout((() => {
            (ww => {
              const Pw = Ww.current;
              if (!aw.current || !Pw) return;
              const Uw = Mw && "buy" === nw.current.state;
              if ((Uw || ww) && (qw.current = !0, ww && nw.current.actions.showTip(nw.current.itemKey, Pw), Uw && nw.current.actions.attempt(nw.current.itemKey, Pw, !1))) {
                Pw.classList.add("BedwarsTileHolding");
                const ww = new AbortController;
                window.addEventListener("pointerdown", fw, {
                  capture: !0,
                  signal: ww.signal
                }), window.addEventListener("blur", fw, {
                  signal: ww.signal
                }), document.addEventListener("visibilitychange", fw, {
                  signal: ww.signal
                }), Hw.current = ww;
                let Uw = 0;
                dw.current = window.setInterval((() => {
                  (++Uw > 16 || !nw.current.actions.attempt(nw.current.itemKey, Pw, !0)) && fw()
                }), 250)
              }
            })(Pw)
          }), 380)
        },
        onPointerMove: ww => {
          const Pw = aw.current;
          !Pw || qw.current || (0, XU.e)(Pw, ww) || window.clearTimeout(Aw.current)
        },
        onPointerUp: fw,
        onPointerCancel: fw,
        onPointerLeave: ww => {
          fw(), "mouse" === ww.pointerType && Zw.showTip(null, null)
        },
        onPointerEnter: ww => {
          "mouse" === ww.pointerType && Ww.current && Zw.showTip(Lw, Ww.current)
        },
        onContextMenu: ww => {
          ww.preventDefault()
        },
        onClick: ww => {
          const Pw = qw.current && ww.detail > 0;
          ww.detail > 0 && (qw.current = !1), Pw || Ww.current && Zw.attempt(Lw, Ww.current, !1)
        },
        children: [(Kw || tw || ew.badge) && (0, lw.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Kw && (0, lw.jsx)(rU.e, {
            keyCode: Kw,
            padHidesKey: !0
          }), tw && (0, lw.jsx)(Fw.d, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: ww => {
              ww.stopPropagation()
            },
            onClick: ww => {
              ww.stopPropagation(), Zw.showTip(Lw, Ww.current)
            },
            children: (0, lw.jsx)(sw.b, {
              name: "circle-info"
            })
          }), ew.badge && (0, lw.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, lw.jsx)(zw.d, {
              text: ew.badge.text
            })
          })]
        }), (null === (jw = ew.bedwars) || void 0 === jw ? void 0 : jw.tiers) && (0, lw.jsx)(IU.e, {
          owned: ew.bedwars.tiers.owned,
          total: ew.bedwars.tiers.total
        }), (0, lw.jsx)(wF, {
          item: ew
        }), (0, lw.jsxs)("span", {
          className: "BedwarsTileName",
          children: [mw && gw(`bedwarsShop:${mw}`), !mw && (0, lw.jsx)(zw.d, {
            text: null !== (pw = ew.customTitle) && void 0 !== pw ? pw : Lw
          })]
        }), mw && (0, lw.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, lw.jsx)(zw.d, {
            text: ew.description
          })
        }), (null === (ow = ew.bedwars) || void 0 === ow ? void 0 : ow.chipIn) && (0, lw.jsx)(bU, {
          paid: ew.bedwars.chipIn.paid,
          price: ew.bedwars.chipIn.price
        }), (0, lw.jsx)(NU, {
          item: ew,
          state: Qw,
          currency: hw
        })]
      })
    }

    function UF(ww) {
      ww.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function FF(ww) {
      var Pw, Uw;
      let {
        itemKey: Dw,
        item: jw,
        className: pw,
        corner: ow,
        extra: Lw,
        bar: Kw,
        ...tw
      } = ww;
      return (0, lw.jsxs)(Fw.d, {
        as: "button",
        level: 3,
        type: "button",
        className: uw()("BedwarsTile", "BedwarsEditTile", pw),
        onContextMenu: ww => {
          ww.preventDefault()
        },
        ...tw,
        children: [(0, lw.jsx)("span", {
          className: "BedwarsTileCorner",
          children: ow
        }), Lw, (null === (Pw = jw.bedwars) || void 0 === Pw ? void 0 : Pw.tiers) && (0, lw.jsx)(IU.e, {
          owned: jw.bedwars.tiers.owned,
          total: jw.bedwars.tiers.total
        }), (0, lw.jsx)(wF, {
          item: jw
        }), (0, lw.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, lw.jsx)(zw.d, {
            text: null !== (Uw = jw.customTitle) && void 0 !== Uw ? Uw : Dw
          })
        }), Kw]
      })
    }

    function DF(ww) {
      let {
        shopInfo: Pw,
        categoryKey: Uw,
        editable: Dw,
        draft: jw,
        setDraft: pw,
        touch: ow,
        tileStateOf: Lw,
        currencyOf: Kw,
        keyCodes: tw
      } = ww;
      const {
        t: ew
      } = (0, kw.F)(), Qw = Dw.maxPins, [hw, Ew] = (0, iw.useState)(null), Zw = null !== hw && jw.includes(hw) ? hw : null, gw = function(ww) {
        const [Pw, Uw] = (0, iw.useState)(null), Fw = (0, iw.useRef)(null), Dw = (0, iw.useRef)(null), uw = (0, iw.useRef)(!1), jw = (0, iw.useRef)(ww);
        return jw.current = ww, (0, iw.useEffect)((() => () => {
          var ww;
          null === (ww = Dw.current) || void 0 === ww || ww.abort()
        }), []), {
          dragging: Pw,
          ghostRef: Fw,
          onPointerDown: (ww, Pw) => {
            var pw;
            if (uw.current = !1, Pw.button > 0 || (0, vw.s)(Pw.nativeEvent)) return;
            null === (pw = Dw.current) || void 0 === pw || pw.abort();
            const ow = new AbortController;
            Dw.current = ow;
            const Lw = {
                x: Pw.clientX,
                y: Pw.clientY
              },
              Kw = Pw.pointerId;
            let tw = !1;
            window.addEventListener("pointermove", (Pw => {
              if (Pw.pointerId !== Kw || !tw && (0, XU.e)(Lw, Pw)) return;
              tw || (tw = !0, Uw({
                pin: ww,
                x: Pw.clientX,
                y: Pw.clientY
              }));
              const Dw = Fw.current;
              Dw && (Dw.style.left = `${Pw.clientX}px`, Dw.style.top = `${Pw.clientY}px`), jw.current(ww, Pw.clientX, Pw.clientY)
            }), {
              signal: ow.signal
            });
            const ew = ww => {
              ww.pointerId === Kw && (ow.abort(), tw && (uw.current = !0, Uw(null)))
            };
            window.addEventListener("pointerup", ew, {
              signal: ow.signal
            }), window.addEventListener("pointercancel", ew, {
              signal: ow.signal
            })
          },
          endsDrag: () => {
            const ww = uw.current;
            return uw.current = !1, ww
          }
        }
      }(((ww, Pw, Uw) => {
        var Fw;
        const Dw = null === (Fw = document.elementFromPoint(Pw, Uw)) || void 0 === Fw ? void 0 : Fw.closest("[data-qb-slot]"),
          uw = Dw ? Math.min(Number(Dw.dataset.qbSlot), jw.length - 1) : -1; - 1 !== uw && jw[uw] !== ww && pw(cU(jw, ww, uw))
      })), Ww = Pw[Uw].items;
      if (Uw !== Dw.categoryKey) return (0, lw.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, OU.J)(Ww).map((ww => {
          var Pw;
          const Uw = Ww[ww],
            Fw = null === (Pw = Uw.bedwars) || void 0 === Pw ? void 0 : Pw.pin,
            Dw = void 0 !== Fw && jw.includes(Fw);
          return (0, lw.jsx)(FF, {
            itemKey: ww,
            item: Uw,
            className: uw()({
              BedwarsEditTilePinned: Dw,
              BedwarsEditTileOff: void 0 === Fw || !Dw && jw.length >= Qw
            }),
            "aria-disabled": void 0 === Fw || void 0,
            "aria-pressed": Dw,
            corner: null,
            bar: (0, lw.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, lw.jsx)(sw.b, {
                name: Dw ? "check" : "plus"
              }), ew(Dw ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ww => {
              const Pw = void 0 === Fw ? null : function(ww, Pw, Uw) {
                return ww.includes(Pw) ? ww.filter((ww => ww !== Pw)) : ww.length < Uw ? [...ww, Pw] : null
              }(jw, Fw, Qw);
              Pw ? pw(Pw) : UF(ww.currentTarget)
            }
          }, ww)
        }))
      });
      const nw = function(ww) {
          const Pw = new Map;
          for (const {
              categoryKey: Fw,
              tab: Dw
            }
            of(0, OU.k)(ww)) {
            if (null === Dw || "quickBuy" === Dw) continue;
            const uw = ww[Fw].items;
            for (const ww in uw) {
              var Uw;
              const Dw = null === (Uw = uw[ww].bedwars) || void 0 === Uw ? void 0 : Uw.pin;
              void 0 === Dw || Pw.has(Dw) || Pw.set(Dw, {
                categoryKey: Fw,
                itemKey: ww
              })
            }
          }
          return Pw
        }(Pw),
        aw = jw.flatMap((ww => {
          const Uw = nw.get(ww);
          return Uw ? [{
            pin: ww,
            ...Uw,
            item: Pw[Uw.categoryKey].items[Uw.itemKey]
          }] : []
        })),
        Aw = function(ww) {
          return (0, OU.J)(ww).filter((Pw => {
            var Uw;
            return void 0 === (null === (Uw = ww[Pw].bedwars) || void 0 === Uw ? void 0 : Uw.pin)
          }))
        }(Ww),
        Hw = Math.max(0, Qw - aw.length),
        qw = gw.dragging && nw.get(gw.dragging.pin),
        Mw = ww => {
          null !== Zw && pw(cU(jw, Zw, Math.min(ww, jw.length - 1))), Ew(null)
        };
      return (0, lw.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [aw.map(((ww, Pw) => {
          var Uw, Dw;
          let {
            pin: Qw,
            itemKey: hw,
            item: Ww
          } = ww;
          const nw = ow ? null : null !== (Uw = tw[Pw]) && void 0 !== Uw ? Uw : null;
          return (0, lw.jsx)(FF, {
            itemKey: hw,
            item: Ww,
            className: uw()("BedwarsEditTileMovable", `BedwarsTile-${Lw(Ww)}`, {
              BedwarsEditTileSelected: Zw === Qw,
              BedwarsEditTileDragging: (null === (Dw = gw.dragging) || void 0 === Dw ? void 0 : Dw.pin) === Qw
            }),
            "data-qb-slot": Pw,
            "data-pad-key": `quickBuy-${Qw}`,
            "aria-pressed": Zw === Qw,
            corner: (0, lw.jsxs)(lw.Fragment, {
              children: [nw && (0, lw.jsx)(rU.e, {
                keyCode: nw,
                padHidesKey: !0
              }), ow && (0, lw.jsx)(sw.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, lw.jsx)(Fw.d, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": ew("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ww => {
                ww.stopPropagation()
              },
              onClick: ww => {
                ww.stopPropagation(), Ew(null), pw(jw.filter((ww => ww !== Qw)))
              },
              children: (0, lw.jsx)(sw.b, {
                name: "xmark"
              })
            }),
            bar: (0, lw.jsx)(NU, {
              item: Ww,
              state: Lw(Ww),
              currency: Kw(Ww)
            }),
            onPointerDown: ww => {
              gw.onPointerDown(Qw, ww)
            },
            onClick: () => {
              gw.endsDrag() || (null === Zw || Zw === Qw ? Ew(Zw === Qw ? null : Qw) : Mw(Pw))
            }
          }, Qw)
        })), Aw.map(((ww, Pw) => {
          var Uw;
          const Fw = Ww[ww],
            Dw = ow ? null : null !== (Uw = tw[aw.length + Pw]) && void 0 !== Uw ? Uw : null;
          return (0, lw.jsx)(FF, {
            itemKey: ww,
            item: Fw,
            className: uw()("BedwarsEditTileLocked", `BedwarsTile-${Lw(Fw)}`),
            "data-qb-slot": aw.length + Pw,
            title: ew("bedwarsShop:luckyLocked"),
            corner: (0, lw.jsxs)(lw.Fragment, {
              children: [Dw && (0, lw.jsx)(rU.e, {
                keyCode: Dw,
                padHidesKey: !0
              }), Fw.badge && (0, lw.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, lw.jsx)(zw.d, {
                  text: Fw.badge.text
                })
              })]
            }),
            extra: (0, lw.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, lw.jsx)(sw.b, {
                name: "lock"
              })
            }),
            bar: (0, lw.jsx)(NU, {
              item: Fw,
              state: Lw(Fw),
              currency: Kw(Fw)
            }),
            onClick: ww => {
              null === Zw ? UF(ww.currentTarget) : Mw(jw.length - 1)
            }
          }, ww)
        })), Array.from({
          length: Hw
        }, ((ww, Pw) => (0, lw.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": aw.length + Aw.length + Pw,
          children: (0, lw.jsx)(sw.b, {
            name: "plus"
          })
        }, Pw))), gw.dragging && qw && (0, lw.jsx)("span", {
          ref: gw.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: gw.dragging.x,
            top: gw.dragging.y
          },
          children: (0, lw.jsx)(dw, {
            item: Pw[qw.categoryKey].items[qw.itemKey]
          })
        })]
      })
    }
    var uF = Uw(2658);
    const jF = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      pF = new Map([
        [uF.g, "shield-halved"],
        [uF.h, "gavel"],
        [uF.k, "hammer"]
      ]);

    function oF(ww) {
      let {
        tabs: Pw,
        labels: Uw,
        named: Dw,
        selectedCategoryKey: jw,
        selectCategory: pw,
        traderDot: ow,
        disabled: Lw,
        editKey: Kw,
        manageLobby: tw
      } = ww;
      const {
        t: ew
      } = (0, kw.F)();
      return (0, lw.jsxs)("nav", {
        className: uw()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Dw
        }),
        "data-pad-tabs": "2",
        children: [Pw.map(((ww, Pw) => {
          var Kw;
          const {
            categoryKey: tw,
            tab: ew
          } = ww, Qw = tw === jw, hw = Uw[Pw], Ew = Lw(ww);
          return (0, lw.jsxs)(Fw.d, {
            level: 3,
            surface: "raised",
            interactive: !Ew,
            as: "button",
            type: "button",
            className: uw()("BedwarsShopTab", {
              BedwarsShopTabSelected: Qw
            }),
            "aria-label": Dw ? void 0 : hw,
            title: Dw ? void 0 : hw,
            "aria-pressed": Qw,
            disabled: Ew,
            "data-pad-tab": !0,
            "data-pad-selected": Qw ? "true" : void 0,
            "data-pad-default-focus": Qw && (0, Cw.i)(tw) || void 0,
            onClick: () => {
              pw(tw)
            },
            children: [(0, lw.jsx)(sw.b, {
              name: null === ew ? null !== (Kw = pF.get(tw)) && void 0 !== Kw ? Kw : "list" : jF[ew]
            }), Dw && (0, lw.jsx)("span", {
              className: "BedwarsShopTabName",
              children: hw
            }), (0, OU.A)(ew) && !Qw && ow && (0, lw.jsx)(fw.b, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, tw)
        })), Kw && (0, lw.jsx)(Fw.d, {
          level: 3,
          surface: "raised",
          interactive: !Kw.disabled,
          as: "button",
          type: "button",
          className: uw()("BedwarsShopTab", {
            BedwarsShopTabSelected: Kw.editing
          }),
          "aria-label": ew(Kw.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: ew(Kw.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Kw.editing,
          disabled: Kw.disabled,
          onClick: Kw.toggle,
          children: (0, lw.jsx)(sw.b, {
            name: Kw.editing ? "check" : "pen"
          })
        }), tw && (0, lw.jsx)(Fw.d, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": ew("lobbyManageEntry:manageLobby"),
          title: ew("lobbyManageEntry:manageLobby"),
          onClick: tw,
          "data-pad-destructive": !0,
          children: (0, lw.jsx)(sw.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function LF(ww) {
      var Pw;
      const Uw = function(ww) {
          var Pw;
          const Uw = (0, OU.k)(ww).find((ww => {
              let {
                tab: Pw
              } = ww;
              return "quickBuy" === Pw
            })),
            Fw = Uw && (null === (Pw = ww[Uw.categoryKey].bedwars) || void 0 === Pw ? void 0 : Pw.quickBuy);
          return Uw && Fw ? {
            categoryKey: Uw.categoryKey,
            ...Fw
          } : null
        }(ww),
        [Fw, Dw] = (0, iw.useState)(null),
        uw = (0, iw.useRef)(Fw);
      uw.current = Fw;
      const jw = null === Uw || void 0 === Uw ? void 0 : Uw.pins,
        pw = (0, iw.useRef)(jw);
      pw.current = jw;
      const [ow, Lw] = (0, iw.useState)(null), Kw = () => {
        var ww;
        const Pw = uw.current;
        if (!Pw) return null;
        const Uw = null !== (ww = pw.current) && void 0 !== ww ? ww : Pw.from;
        return TU(Pw.pins, Pw.from) || TU(Pw.pins, Uw) ? null : (ew.gameBridge.send("saveBedwarsQuickBuy", {
          pins: Pw.pins
        }), Uw)
      }, tw = () => {
        const ww = Kw();
        ww && Lw(ww), Dw(null)
      }, Qw = null !== Uw;
      (0, iw.useEffect)((() => {
        !Qw && uw.current && tw()
      }), [Qw]), (0, iw.useEffect)((() => () => {
        Kw()
      }), []);
      const hw = null !== ow && void 0 !== jw && TU(jw, ow);
      return ow && !hw && Lw(null), {
        editable: Uw,
        saving: hw,
        draft: null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.pins) && void 0 !== Pw ? Pw : null,
        setDraft: ww => {
          Dw((Pw => Pw && {
            from: Pw.from,
            pins: ww
          }))
        },
        start: () => {
          Uw && Dw({
            from: Uw.pins,
            pins: [...Uw.pins]
          })
        },
        finish: tw
      }
    }

    function KF(ww) {
      let {
        scrollerRef: Pw
      } = ww;
      const Uw = (0, iw.useRef)(null),
        Dw = (0, iw.useRef)(null);
      (0, iw.useEffect)((() => {
        const ww = Pw.current,
          Fw = Uw.current,
          uw = Dw.current;
        if (!ww || !Fw || !uw) return;
        const jw = () => {
          const Pw = ww.clientHeight / Math.max(1, ww.scrollHeight);
          Fw.classList.toggle("BedwarsShopScrollbarIdle", ww.scrollHeight - ww.clientHeight <= 1);
          const Uw = Math.max(28, Math.round(Fw.clientHeight * Math.min(1, Pw))),
            Dw = Math.max(1, ww.scrollHeight - ww.clientHeight);
          uw.style.height = `${Uw}px`, uw.style.transform = `translateY(${Math.round((Fw.clientHeight-Uw)*ww.scrollTop/Dw)}px)`
        };
        jw(), ww.addEventListener("scroll", jw, {
          passive: !0
        });
        const pw = new ResizeObserver(jw);
        return pw.observe(ww), ww.firstElementChild && pw.observe(ww.firstElementChild), () => {
          ww.removeEventListener("scroll", jw), pw.disconnect()
        }
      }), [Pw]);
      return (0, lw.jsx)("div", {
        ref: Uw,
        className: "BedwarsShopScrollbar",
        onPointerDown: ww => {
          const Uw = Pw.current,
            Fw = Dw.current;
          if (!Uw || !Fw || ww.target !== ww.currentTarget) return;
          const uw = ww.clientY < Fw.getBoundingClientRect().top;
          Uw.scrollBy({
            top: (uw ? -1 : 1) * Uw.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, lw.jsx)(Fw.d, {
          level: 2,
          surface: "control",
          ref: Dw,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ww => {
            const Fw = Pw.current,
              uw = Uw.current,
              jw = Dw.current;
            if (!Fw || !uw || !jw) return;
            ww.preventDefault(), ww.stopPropagation(), jw.setPointerCapture(ww.pointerId);
            const pw = ww.clientY,
              ow = Fw.scrollTop,
              Lw = (Fw.scrollHeight - Fw.clientHeight) / Math.max(1, uw.clientHeight - jw.offsetHeight),
              Kw = ww => {
                Fw.scrollTop = ow + (ww.clientY - pw) * Lw
              },
              tw = () => {
                jw.removeEventListener("pointermove", Kw), jw.removeEventListener("pointerup", tw), jw.removeEventListener("pointercancel", tw)
              };
            jw.addEventListener("pointermove", Kw), jw.addEventListener("pointerup", tw), jw.addEventListener("pointercancel", tw)
          }
        })
      })
    }
    var tF = Uw(38754),
      eF = Uw(4677),
      QF = Uw(38751);

    function hF(ww) {
      let {
        currencyAmounts: Pw,
        fx: Uw,
        onFxEnd: Fw
      } = ww;
      return (0, lw.jsx)("div", {
        className: "BedwarsShopWallet",
        children: Pw && EF(Object.keys(Pw)).map((ww => {
          const Dw = Pw[ww];
          return Dw.hidden ? null : (0, lw.jsx)(ZF, {
            currency: ww,
            info: Dw,
            fx: Uw.filter((Pw => Pw.currency === ww)),
            onFxEnd: Fw
          }, ww)
        }))
      })
    }

    function EF(ww) {
      const Pw = ww => {
        const Pw = QF.b.indexOf(ww);
        return -1 === Pw ? QF.b.length : Pw
      };
      return [...ww].sort(((ww, Uw) => Pw(ww) - Pw(Uw)))
    }

    function ZF(ww) {
      var Pw;
      let {
        currency: Uw,
        info: Dw,
        fx: jw,
        onFxEnd: pw
      } = ww;
      const ow = (0, iw.useRef)(null),
        Lw = (0, iw.useRef)(null);
      (0, eF.g)(Uw, Lw);
      const Kw = (0, eF.j)(Uw, Dw.amount),
        tw = null === (Pw = jw.findLast((ww => null === ww.amount))) || void 0 === Pw ? void 0 : Pw.id;
      return (0, iw.useEffect)((() => {
        var ww;
        void 0 !== tw && (null === (ww = ow.current) || void 0 === ww || ww.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [tw]), (0, lw.jsxs)(Fw.d, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: ow,
        className: uw()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Kw
        }),
        title: Uw,
        children: [(0, lw.jsx)(qU, {
          currency: Dw,
          className: "BedwarsShopChipIcon",
          iconRef: Lw
        }), (0, lw.jsx)("b", {
          children: (0, tF.d)(Kw, 4)
        }), jw.map((ww => (0, lw.jsx)("i", {
          className: null === ww.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            pw(ww.id)
          },
          children: null !== ww.amount && `-${ww.amount}`
        }, ww.id)))]
      })
    }
    const gF = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    var WF = Uw(38757);
    const nF = ["upgrades", "luckyUpgrades"],
      sF = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function aF(ww) {
      var Pw, Uw, Dw;
      const {
        shopInfo: jw,
        selectedCategoryKey: pw,
        selectCategory: ow,
        canAfford: Lw,
        currencyAmounts: Kw,
        awaitingPurchase: ew,
        message: Qw,
        renderCategoryRows: hw,
        manageLobby: Ew
      } = ww, {
        t: Zw
      } = (0, kw.F)(), {
        isTouchScreen: gw
      } = (0, GU.p)(["isTouchScreen"]), Ww = !0 === (null === (Pw = (0, JU.e)()) || void 0 === Pw ? void 0 : Pw.goldDot), nw = (0, iw.useContext)(CU.b), sw = (0, yU.k)(OU.h), aw = (0, OU.d)(jw, sw), Aw = (0, OU.D)(jw, aw), Hw = (0, OU.R)(jw, aw, sw), qw = (0, iw.useRef)(null), Mw = (0, iw.useRef)(null), mw = (0, iw.useRef)(null), fw = (0, iw.useRef)(0), [Bw, Yw] = (0, iw.useState)(null), [Sw, xw] = (0, iw.useState)([]), [Gw, vw] = (0, iw.useState)([]), Cw = LF(jw), yw = Cw.draft, Rw = (0, OU.k)(jw), Ow = (0, iw.useRef)(null), Tw = Rw.map((ww => {
        var Pw;
        let {
          categoryKey: Uw,
          tab: Fw
        } = ww;
        return Zw(null === Fw ? null !== (Pw = jw[Uw].customTitle) && void 0 !== Pw ? Pw : Uw : `bedwarsShop:${Fw}`)
      })), Jw = [...Tw, Ew && "manageLobby", Cw.editable && "editQuickBuy", yw && "editing"].join(), Vw = function(ww, Pw) {
        const [Uw, Fw] = (0, iw.useState)(""), [Dw, uw] = (0, iw.useState)("measureIcons"), jw = (0, iw.useRef)(0), [pw, ow] = (0, iw.useState)(""), Lw = `${Uw}|${Pw}`, Kw = (0, iw.useRef)(null);
        return (0, iw.useLayoutEffect)((() => {
          const Pw = ww.current;
          if (!Pw) return;
          const Uw = new ResizeObserver((() => {
            var ww, Uw;
            const Dw = Pw.querySelector(gF);
            Fw(`${Pw.offsetWidth}:${null!==(ww=null===Dw||void 0===Dw?void 0:Dw.offsetWidth)&&void 0!==ww?ww:0}x${null!==(Uw=null===Dw||void 0===Dw?void 0:Dw.offsetHeight)&&void 0!==Uw?Uw:0}`)
          }));
          return Uw.observe(Pw), Kw.current = Uw, () => {
            Uw.disconnect(), Kw.current = null
          }
        }), [ww]), (0, iw.useLayoutEffect)((() => {
          var Pw;
          const Uw = Kw.current,
            Fw = null === (Pw = ww.current) || void 0 === Pw ? void 0 : Pw.querySelector(gF);
          if (Uw && Fw) return Uw.observe(Fw), () => {
            Uw.unobserve(Fw)
          }
        }), [ww, Pw]), (0, iw.useLayoutEffect)((() => {
          uw("measureIcons")
        }), [Uw, Pw]), (0, iw.useLayoutEffect)((() => {
          const Pw = ww.current;
          if (Pw && 0 !== Pw.offsetWidth)
            if ("measureIcons" === Dw) jw.current = Pw.offsetHeight, uw("measureNames");
            else if ("measureNames" === Dw) {
            ow(Lw);
            const ww = Pw.querySelector(".BedwarsShopTabs"),
              Uw = Pw.getBoundingClientRect().right - parseFloat(getComputedStyle(Pw).paddingRight),
              Fw = Pw.scrollWidth > Pw.clientWidth + 1 || null !== ww && ww.getBoundingClientRect().right > Uw + 1;
            uw(Pw.offsetHeight > jw.current || Fw ? "icons" : "names")
          }
        }), [Dw, Uw, ww, Lw]), {
          named: "names" === Dw || "measureNames" === Dw,
          settled: ("names" === Dw || "icons" === Dw) && pw === Lw
        }
      }(Ow, Jw), rw = function(ww, Pw, Uw, Fw, Dw) {
        const [uw, jw] = (0, iw.useState)(""), [pw, ow] = (0, iw.useState)(!1);
        return (0, iw.useLayoutEffect)((() => {
          const Pw = ww.current;
          if (!Pw) return;
          const Uw = new ResizeObserver((() => {
            jw(`${Pw.offsetWidth}x${Pw.offsetHeight}`)
          }));
          return Uw.observe(Pw), () => {
            Uw.disconnect()
          }
        }), [ww]), (0, iw.useLayoutEffect)((() => {
          ow(!1)
        }), [uw, Fw]), (0, iw.useLayoutEffect)((() => {
          const ww = Pw.current,
            Fw = Uw.current;
          !pw && Dw && ww && Fw && ww.offsetHeight > 0 && Fw.offsetHeight > ww.offsetHeight + 1 && ow(!0)
        }), [Pw, Uw, pw, Dw, uw, Fw]), pw
      }(qw, Mw, mw, `${Hw}|${Jw}`, Vw.settled), Iw = null === (Uw = Rw.find((ww => ww.categoryKey === pw))) || void 0 === Uw ? void 0 : Uw.tab, Xw = (0, OU.v)(null !== Iw && void 0 !== Iw ? Iw : null), Nw = jw[pw].items, bw = (0, OU.m)(Nw), wP = (0, OU.J)(Nw), PP = (0, OU.Q)(jw, pw, sw), UP = ww => Lw(ww, (0, tw.c)(ww, null)), FP = ww => ww.currency ? null === Kw || void 0 === Kw ? void 0 : Kw[ww.currency] : void 0, DP = (0, iw.useRef)({
        props: ww,
        items: Nw,
        selectedTab: Iw
      });
      DP.current = {
        props: ww,
        items: Nw,
        selectedTab: Iw
      }, (0, iw.useEffect)((() => {
        var ww;
        null === (ww = Mw.current) || void 0 === ww || ww.scrollTo({
          top: 0
        }), Yw(null)
      }), [pw]), (0, RU.c)((ww => !gw && sF.includes(ww.code) && !ww.ctrlKey && !ww.altKey && !ww.metaKey && !(0, vU.isTypingInInput)()), (ww => {
        var Pw, Uw;
        (ww.stopPropagation(), ww.repeat) || (null === (Pw = Mw.current) || void 0 === Pw || null === (Uw = Pw.querySelector(`.BedwarsTile[data-key-code="${ww.code}"]`)) || void 0 === Uw || Uw.click())
      }));
      const uP = ww => {
          xw((Pw => [...Pw, ww]))
        },
        jP = {
          attempt: (ww, Pw, Uw) => {
            const {
              props: Fw,
              items: Dw,
              selectedTab: uw
            } = DP.current, jw = Dw[ww];
            if (!jw) return !1;
            if (Uw && Fw.awaitingPurchase) return !0;
            const pw = (0, tw.c)(jw, null),
              ow = (0, OU.N)(jw, Fw.canAfford(jw, pw));
            if ("buy" !== ow) return Pw.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === ow && jw.currency && uP({
              id: fw.current++,
              currency: jw.currency,
              amount: null
            }), !1;
            Fw.buy(ww, jw), Pw.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), jw.currency && pw > 0 && uP({
              id: fw.current++,
              currency: jw.currency,
              amount: pw
            });
            const Lw = Pw.querySelector(".BedwarsTileArtBox");
            if (Lw && uw && !nF.includes(uw)) {
              const ww = Lw.getBoundingClientRect(),
                Pw = {
                  id: fw.current++,
                  item: jw,
                  left: ww.left,
                  top: ww.top,
                  size: ww.width,
                  drop: window.innerHeight - ww.top
                };
              vw((ww => [...ww, Pw]))
            }
            return !0
          },
          showTip: (ww, Pw) => {
            if (null === ww || null === Pw) return void Yw(null);
            const Uw = Pw.getBoundingClientRect();
            Yw({
              itemKey: ww,
              left: Uw.left + Uw.width / 2,
              top: Uw.top,
              bottom: Uw.bottom
            })
          }
        },
        pP = (ww, Pw, Uw) => {
          var Fw;
          const Dw = Nw[Pw];
          return (0, lw.jsx)(PF, {
            itemKey: Pw,
            keyCode: null !== (Fw = sF[Uw]) && void 0 !== Fw ? Fw : null,
            touch: gw,
            item: Dw,
            state: (0, OU.N)(Dw, UP(Dw)),
            currency: FP(Dw),
            waiting: ew,
            actions: jP
          }, ww)
        },
        oP = Cw.editable,
        LP = oP && {
          editing: null !== yw,
          disabled: Cw.saving,
          toggle: () => {
            null === yw ? Cw.start() : Cw.finish(), ow(oP.categoryKey)
          }
        },
        KP = Bw ? Nw[Bw.itemKey] : void 0;
      (0, WF.j)(void 0 !== KP, Yw);
      const tP = {
        "--bwRows": Aw,
        "--bwCols": aw.columns,
        "--bwTileMinW": `${aw.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, lw.jsxs)("div", {
        ref: qw,
        className: uw()("BedwarsShopHost", {
          BedwarsShopTouch: gw,
          BedwarsShopScrolls: rw,
          BedwarsShopFullTiles: aw.fullTiles
        }),
        style: tP,
        children: [(0, lw.jsxs)(Fw.d, {
          level: 3,
          size: "large",
          surface: "panel",
          className: uw()("BedwarsShop", {
            BedwarsShopEditing: yw
          }),
          children: [(0, lw.jsxs)("header", {
            ref: Ow,
            className: "BedwarsShopHead",
            children: [(0, lw.jsx)(oF, {
              tabs: Rw,
              labels: Tw,
              named: Vw.named,
              selectedCategoryKey: pw,
              selectCategory: ow,
              traderDot: Ww,
              disabled: ww => {
                let {
                  categoryKey: Pw,
                  tab: Uw
                } = ww;
                return null !== yw && ! function(ww, Pw) {
                  return "quickBuy" === ww || Object.values(Pw).some((ww => {
                    var Pw;
                    return void 0 !== (null === (Pw = ww.bedwars) || void 0 === Pw ? void 0 : Pw.pin)
                  }))
                }(Uw, jw[Pw].items)
              },
              editKey: LP,
              manageLobby: Ew
            }), yw && oP && LP && (0, lw.jsx)(VU, {
              count: yw.length,
              max: oP.maxPins,
              canReset: !TU(yw, oP.defaults),
              onReset: () => {
                Cw.setDraft([...oP.defaults])
              },
              onDone: LP.toggle
            }), !yw && (0, lw.jsx)(hF, {
              currencyAmounts: Kw,
              fx: Sw,
              onFxEnd: ww => {
                xw((Pw => Pw.filter((Pw => Pw.id !== ww))))
              }
            }), (0, lw.jsx)("div", {
              ref: nw,
              className: "BedwarsShopClose"
            })]
          }), (0, lw.jsxs)(Fw.d, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": Hw
            },
            children: [(0, lw.jsx)("div", {
              ref: mw,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, lw.jsx)("div", {
              ref: Mw,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                Yw(null)
              },
              children: (0, lw.jsxs)("div", {
                className: uw()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, OU.q)(Nw)
                }),
                children: [Xw && (0, lw.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: hw()
                }), bw.length > 0 && (0, lw.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": bw.length
                  },
                  children: bw.map(((ww, Pw) => {
                    let {
                      stat: Uw,
                      itemKey: Fw
                    } = ww;
                    return pP(Uw, Fw, Pw)
                  }))
                }), yw && oP && !Xw && (0, lw.jsx)(DF, {
                  shopInfo: jw,
                  categoryKey: pw,
                  editable: oP,
                  draft: yw,
                  setDraft: Cw.setDraft,
                  touch: gw,
                  tileStateOf: ww => (0, OU.N)(ww, UP(ww)),
                  currencyOf: FP,
                  keyCodes: sF
                }, pw), !yw && !Xw && (0, lw.jsx)("div", {
                  className: uw()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== PP
                  }),
                  style: null === PP ? void 0 : {
                    "--bwGridRows": PP
                  },
                  children: wP.map(((ww, Pw) => pP(ww, ww, bw.length + Pw)))
                })]
              })
            }), (0, lw.jsx)(KF, {
              scrollerRef: Mw
            })]
          }), Qw]
        }), Bw && KP && (0, lw.jsxs)(Fw.d, {
          level: 3,
          surface: "page",
          className: uw()("BedwarsShopTip", {
            BedwarsShopTipBelow: Bw.top < 120
          }),
          style: {
            "--bwTipX": `${Bw.left}px`,
            top: Bw.top < 120 ? Bw.bottom : Bw.top
          },
          children: [(0, lw.jsx)("b", {
            children: (0, lw.jsx)(zw.d, {
              text: null !== (Dw = KP.customTitle) && void 0 !== Dw ? Dw : Bw.itemKey
            })
          }), (0, lw.jsx)(zw.d, {
            text: KP.description
          })]
        }), Gw.map((ww => (0, lw.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ww.left,
            top: ww.top,
            width: ww.size,
            height: ww.size,
            "--bwDrop": `${ww.drop}px`
          },
          onAnimationEnd: () => {
            vw((Pw => Pw.filter((Pw => Pw.id !== ww.id))))
          },
          children: ww.item.image && (0, lw.jsx)(dw, {
            item: ww.item
          })
        }, ww.id)))]
      })
    }

    function AF(ww) {
      let {
        currency: Pw,
        info: Uw,
        smaller: Fw,
        show: Dw
      } = ww;
      const jw = (0, iw.useRef)(null);
      (0, eF.g)(Pw, jw, Dw);
      const pw = (0, eF.j)(Pw, Uw.amount);
      return (0, lw.jsxs)("div", {
        className: uw()("ShopCurrencyDiv", {
          SmallText: Fw
        }),
        children: [(0, lw.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, lw.jsx)("div", {
            ref: jw,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Uw.iconColour
            },
            children: (0, lw.jsx)(HU, {
              iconName: Uw.icon
            })
          }), "\xa0", (0, tF.d)(pw, 6)]
        }), void 0 !== Uw.subtext && Uw.subtext.length > 0 && (0, lw.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, lw.jsx)(zw.d, {
            text: Uw.subtext
          })
        })]
      })
    }
    var lF = Uw(868);
    class dF {
      constructor(ww) {
        this.info = ww
      }
      static fromShopInfo(ww) {
        const Pw = {};
        for (const Uw in ww) {
          const Fw = !0 === ww[Uw].redDot && !0 !== ww[Uw].forceRemoveRedDot;
          Pw[Uw] = {
            redDot: Fw,
            items: {}
          };
          for (const Dw in ww[Uw].items) {
            const Fw = ww[Uw].items[Dw],
              uw = !0 === Fw.redDot && !0 !== Fw.forceRemoveRedDot;
            Pw[Uw].items[Dw] = {
              redDot: uw
            }
          }
        }
        return new dF(Pw)
      }
      anyCategoryHasRedDots() {
        for (const ww in this.info)
          if (this.categoryHasRedDot(ww)) return !0;
        return !1
      }
      doesCategoryExist(ww) {
        return !(0, nw.C)(this.info[ww])
      }
      categoryHasRedDot(ww) {
        return !0 === this.info[ww].redDot
      }
      updateCategoryRedDot(ww, Pw) {
        this.info[ww].redDot = Pw
      }
      doesItemExist(ww, Pw) {
        return this.doesCategoryExist(ww) && !(0, nw.C)(this.info[ww].items[Pw])
      }
      itemHasRedDot(ww, Pw) {
        return !0 === this.info[ww].items[Pw].redDot
      }
      updateItemRedDot(ww, Pw, Uw) {
        this.info[ww].items[Pw].redDot = Uw
      }
      shallowCopy() {
        return new dF(this.info)
      }
    }

    function HF(ww, Pw) {
      return `${ww}\x1f${Pw}`
    }

    function qF(ww, Pw, Uw) {
      const Fw = dF.fromShopInfo(ww);
      for (const pw in ww) {
        var Dw;
        if (Uw.doesCategoryExist(pw)) {
          (null === (Dw = Pw[pw]) || void 0 === Dw ? void 0 : Dw.redDot) === ww[pw].redDot && Fw.updateCategoryRedDot(pw, Uw.categoryHasRedDot(pw));
          for (const Dw in ww[pw].items) {
            var uw, jw;
            Uw.doesItemExist(pw, Dw) && ((null === (uw = Pw[pw]) || void 0 === uw || null === (jw = uw.items[Dw]) || void 0 === jw ? void 0 : jw.redDot) === ww[pw].items[Dw].redDot && Fw.updateItemRedDot(pw, Dw, Uw.itemHasRedDot(pw, Dw)))
          }
        }
      }
      return Fw
    }

    function MF(ww, Pw, Uw, Fw, Dw) {
      if (null !== Pw && !Fw) return Pw;
      if (null === Uw || !ww[Uw] || Dw && !Fw) {
        const Pw = (0, OU.p)(ww);
        return Pw.length > 0 ? Pw[0] : null
      }
      return Uw
    }

    function mF(ww, Pw, Uw) {
      if ((0, nw.C)(ww) || 0 === Object.keys(ww).length) return {
        shopInfo: {},
        redDotInfo: dF.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Fw,
        autoSelectCategory: Dw
      } = function(ww) {
        const Pw = lF.siteUsedData[lF.siteUsed].adConfig.showRewardedAds,
          Uw = {};
        let Fw = null;
        for (const Dw in ww) {
          const uw = ww[Dw],
            jw = {};
          let pw = !1;
          for (const ww in uw.items) {
            const Uw = uw.items[ww];
            (0, tw.i)(Uw, Pw) && (jw[ww] = Uw, pw = !0)
          }
          pw && (Uw[Dw] = {
            ...uw,
            items: jw
          }, !0 === uw.autoSelectCategory && (Fw = Dw))
        }
        return {
          shopInfo: Uw,
          autoSelectCategory: Fw
        }
      }(ww);
      return {
        shopInfo: Fw,
        redDotInfo: qF(Fw, Pw.shopInfo, Pw.redDotInfo),
        selectedCategoryKey: MF(Fw, Dw, Pw.selectedCategoryKey, Uw, (0, OU.u)(Fw) && !(0, OU.u)(Pw.shopInfo))
      }
    }

    function fF(ww, Pw, Uw, Fw, Dw) {
      const uw = {},
        jw = (ww, Pw, jw, pw) => {
          var ow, Lw;
          const Kw = HF(ww, Pw),
            ew = null !== (ow = Uw[Kw]) && void 0 !== ow ? ow : Uw[Pw];
          if (null !== (Lw = pw.userInput) && void 0 !== Lw && Lw.type) switch (pw.userInput.type) {
            case "dropdown": {
              var Qw;
              const ww = !ew || !pw.userInput.dropdownOptions.some((ww => (0, tw.d)(ww) === ew)),
                Pw = pw.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === jw || void 0 === jw || null === (Qw = jw.userInput) || void 0 === Qw ? void 0 : Qw.type) || JSON.stringify(jw.userInput.dropdownOptions) !== JSON.stringify(pw.userInput.dropdownOptions)),
                Uw = pw.userInput,
                Fw = !(0, nw.C)(Uw.initialValue) && Uw.dropdownOptions.some((ww => (0, tw.d)(ww) === Uw.initialValue));
              var hw;
              if (ww || Pw)
                if (Fw) uw[Kw] = null !== (hw = pw.userInput.initialValue) && void 0 !== hw ? hw : null;
                else pw.userInput.dropdownOptions.length > 0 ? uw[Kw] = (0, tw.d)(pw.userInput.dropdownOptions[0]) : uw[Kw] = null;
              else uw[Kw] = ew;
              return
            }
            case "text":
            case "number":
              var Ew, Zw, gw;
              if ((null === jw || void 0 === jw ? void 0 : jw.userInput) !== pw.userInput) uw[Kw] = null !== (Ew = null !== (Zw = pw.userInput.initialValue) && void 0 !== Zw ? Zw : ew) && void 0 !== Ew ? Ew : "";
              else uw[Kw] = null !== (gw = null !== ew && void 0 !== ew ? ew : pw.userInput.initialValue) && void 0 !== gw ? gw : "";
              return;
            case "color":
              var Ww, sw, aw;
              if ((null === jw || void 0 === jw ? void 0 : jw.userInput) !== pw.userInput) uw[Kw] = null !== (Ww = null !== (sw = pw.userInput.initialValue) && void 0 !== sw ? sw : ew) && void 0 !== Ww ? Ww : "#000000";
              else uw[Kw] = null !== (aw = null !== ew && void 0 !== ew ? ew : pw.userInput.initialValue) && void 0 !== aw ? aw : "#000000";
              return;
            case "player": {
              const ww = (0, tw.e)(Fw, Dw, pw.userInput);
              return void(ew && ww.includes(ew) ? uw[Kw] = ew : uw[Kw] = ww.length > 0 ? ww[0] : null)
            }
          }
        };
      for (const ow in ww)
        for (const Uw in ww[ow].items) {
          var pw;
          const Fw = ww[ow].items[Uw];
          jw(ow, Uw, null === (pw = Pw[ow]) || void 0 === pw ? void 0 : pw.items[Uw], Fw)
        }
      return uw
    }
    const BF = (0, iw.memo)((function(ww) {
      let {
        show: Pw,
        LegacySidebar: Uw
      } = ww;
      const {
        t: Dw
      } = (0, kw.F)(), Lw = (0, Qw.h)("players", iF), Kw = (0, Qw.h)("players", kF), nw = (0, yw.d)(), [sw, aw] = (0, iw.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: dF.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), Aw = (0, iw.useRef)(""), Hw = (0, iw.useRef)(null), Sw = (0, iw.useRef)(0), xw = (0, iw.useRef)(void 0), Gw = (0, iw.useRef)(null), Tw = (0, iw.useRef)(sw), Jw = (0, iw.useRef)(null), Vw = (0, iw.useRef)(!1), rw = sw.redDotInfo.anyCategoryHasRedDots(), [Iw, Xw] = (0, iw.useState)(null), Nw = (0, iw.useRef)(!1);
      let bw = !1,
        wP = 0,
        PP = 0;
      if (sw.currencyAmounts) {
        for (const ww in sw.currencyAmounts) {
          var UP;
          const Pw = sw.currencyAmounts[ww];
          Pw.hidden || (wP++, (null === (UP = Pw.subtext) || void 0 === UP ? void 0 : UP.length) > 0 && PP++)
        }
        bw = wP + PP > 4
      }(0, iw.useEffect)((() => {
        qw.l.Kt("showShopIconRedDot", rw, !0)
      }), [rw]), (0, iw.useEffect)((() => {
        ew.gameBridge.send("setShopOpen", Pw), Pw || (clearTimeout(xw.current), aw((ww => ww.awaitingPurchase ? {
          ...ww,
          awaitingPurchase: !1
        } : ww)))
      }), [Pw]), (0, iw.useEffect)((() => () => {
        ew.gameBridge.send("setShopOpen", !1), clearTimeout(xw.current)
      }), []), (0, iw.useEffect)((() => {
        var ww;
        Tw.current = sw, (0, JU.d)((null !== (ww = Jw.current) && void 0 !== ww ? ww : sw).shopInfo, sw.currencyAmounts)
      }), [sw]), (0, iw.useEffect)((() => {
        if (null === Iw) return;
        return (0, vw.d)("pointerdown", (ww => {
          const Pw = ww.target;
          null !== Pw && void 0 !== Pw && Pw.closest(".ShopItem") || Xw(null)
        }))
      }), [Iw]);
      const FP = ww => {
          aw((Pw => ({
            ...Pw,
            ...ww
          })))
        },
        DP = ww => {
          var Pw;
          clearTimeout(null === (Pw = sw.onBoughtInfo) || void 0 === Pw ? void 0 : Pw.timeout);
          const Uw = setTimeout((() => {
            FP({
              onBoughtInfo: null
            })
          }), Ow.c);
          Aw.current = ww, FP({
            onBoughtInfo: {
              text: ww,
              timeout: Uw,
              categoryKey: Hw.current
            }
          })
        },
        uP = ww => {
          const Pw = mF(ww, sw, !0);
          return (0 === Object.keys(Pw.shopInfo).length || Vw.current && !(0, OU.u)(Pw.shopInfo)) && jw.b.closePage(ow.p.SHOP), {
            ...Pw,
            userInputsPerItem: fF(Pw.shopInfo, sw.shopInfo, sw.userInputsPerItem, Lw, Kw)
          }
        },
        jP = () => {
          var ww;
          return null !== (ww = Jw.current) && void 0 !== ww ? ww : sw
        },
        pP = ww => {
          const Pw = jP(),
            Uw = mF(ww, Pw, !1);
          Jw.current = Uw, (0, JU.d)(Uw.shopInfo, Tw.current.currencyAmounts);
          const Fw = Uw.redDotInfo.anyCategoryHasRedDots();
          Fw !== Pw.redDotInfo.anyCategoryHasRedDots() && qw.l.Kt("showShopIconRedDot", Fw, !0)
        },
        oP = () => {
          const ww = Jw.current;
          null !== ww && (Jw.current = null, aw((Pw => {
            const Uw = fF(ww.shopInfo, Pw.shopInfo, Pw.userInputsPerItem, Lw, Kw);
            return {
              ...Pw,
              ...ww,
              userInputsPerItem: Uw
            }
          })))
        },
        LP = (ww, Pw, Uw) => {
          const Fw = sw.selectedCategoryKey,
            Dw = HF(Fw, ww),
            uw = null !== Uw && void 0 !== Uw ? Uw : sw.userInputsPerItem[Dw],
            jw = {
              categoryKey: Fw,
              itemKey: ww,
              userInput: uw
            };
          if (Hw.current = Fw, Pw.isRewardedAd) {
            if (Date.now() - Sw.current < 5e3) return;
            (0, gw.eb)((() => {
              var Uw, Fw, uw;
              console.log("bought rewarded ad");
              const pw = Jw.current,
                ow = (null !== pw && void 0 !== pw ? pw : Tw.current).shopInfo,
                Lw = jw.categoryKey ? null === (Uw = ow[jw.categoryKey]) || void 0 === Uw ? void 0 : Uw.items[ww] : null;
              if (!Lw || !Lw.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Fw = Pw.userInput) || void 0 === Fw ? void 0 : Fw.type) === (null === Lw || void 0 === Lw || null === (uw = Lw.userInput) || void 0 === uw ? void 0 : uw.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Kw,
                userInputsPerItem: tw
              } = Tw.current, Qw = eP.current;
              jw.userInput = (null === pw ? tw : fF(pw.shopInfo, Kw, tw, Qw.playerIds, Qw.localPlayerId))[Dw], ew.gameBridge.send("buyShopItem", jw), Pw.onBoughtMessage && DP(Pw.onBoughtMessage)
            })), Sw.current = Date.now()
          } else {
            ew.gameBridge.send("buyShopItem", jw), FP({
              awaitingPurchase: !0
            }), clearTimeout(xw.current), xw.current = setTimeout((() => {
              Gw.current = null, FP({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ww = (0, tw.c)(Pw, uw);
            if (Gw.current = null, !isNaN(ww) && (0, Ow.g)(sw.currencyAmounts, Pw.currency)) {
              0 !== ww && (Gw.current = {
                currency: Pw.currency,
                amountBefore: sw.currencyAmounts[Pw.currency].amount
              });
              const Uw = {
                ...sw.currencyAmounts
              };
              Uw[Pw.currency].amount -= ww, FP({
                currencyAmounts: Uw
              })
            }
            Pw.onBoughtMessage && DP(Pw.onBoughtMessage)
          }
        },
        KP = (ww, Pw) => {
          if (null === Pw || !ww.shopInfo[Pw]) return ww;
          let Uw = ww.redDotInfo;
          return Uw.categoryHasRedDot(Pw) && (Uw.updateCategoryRedDot(Pw, !1), Uw = Uw.shallowCopy()), {
            ...ww,
            selectedCategoryKey: Pw,
            redDotInfo: Uw
          }
        },
        tP = ww => {
          oP(), aw((Pw => KP(Pw, ww)))
        };
      (0, Mw.i)(Cw.n, (() => {
        oP(), aw((ww => {
          const Pw = (0, Cw.o)((0, OU.p)(ww.shopInfo), ww.selectedCategoryKey, (Pw => (0, Cw.k)(ww.shopInfo[Pw].items)));
          return Pw === ww.selectedCategoryKey ? ww : KP(ww, Pw)
        }))
      })), (0, Mw.i)("showShopFromServer", (ww => {
        let {
          toggle: Uw,
          Xu: Fw
        } = ww;
        const Dw = 0 !== Object.keys(jP().shopInfo).length;
        Fw && tP(Fw), !Dw || Uw && Pw ? jw.b.closePage(ow.p.SHOP) : jw.b.openPage(ow.p.SHOP)
      })), (0, Mw.i)(Ow.h, (ww => {
        tP(ww), jw.b.openPage(ow.p.SHOP)
      })), (0, Mw.i)("closeShopOnDamaged", (() => {
        Pw && jw.b.close()
      })), (0, Mw.i)("overShopInfo", (ww => {
        DP(ww)
      })), (0, mw.j)("currencyAmounts", (ww => {
        var Pw;
        const Uw = Gw.current;
        Uw && (null === ww || void 0 === ww || null === (Pw = ww[Uw.currency]) || void 0 === Pw ? void 0 : Pw.amount) === Uw.amountBefore ? FP({
          currencyAmounts: ww
        }) : (Gw.current = null, FP({
          currencyAmounts: ww,
          awaitingPurchase: !1
        }))
      })), (0, mw.j)("shopInfo", (ww => {
        Pw ? FP({
          ...uP(ww),
          awaitingPurchase: !1
        }) : pP(ww)
      })), (0, iw.useLayoutEffect)((() => {
        Pw && (Vw.current = (0, OU.u)(jP().shopInfo), oP())
      }), [Pw]);
      const eP = (0, iw.useRef)({
        playerIds: Lw,
        localPlayerId: Kw
      });
      (0, iw.useEffect)((() => {
        eP.current.playerIds === Lw && eP.current.localPlayerId === Kw || (eP.current = {
          playerIds: Lw,
          localPlayerId: Kw
        }, Pw ? aw((ww => {
          const Pw = uP(ww.shopInfo);
          return {
            ...ww,
            ...Pw
          }
        })) : pP(jP().shopInfo))
      }), [Lw, Kw]);
      const hP = sw.selectedCategoryKey,
        EP = (0, wU.e)(),
        ZP = (ww, Pw) => (0, Ow.d)(sw.currencyAmounts, ww, Pw),
        gP = (ww, Pw) => {
          var Uw, Dw, jw;
          const ow = HF(hP, ww),
            Lw = sw.shopInfo[hP].items[ww],
            Kw = EP ? Lw : function(ww) {
              var Pw, Uw, Fw, Dw, uw;
              const jw = ww.ifHyperRankUnsold;
              if (!jw) return ww;
              return {
                ...ww,
                canBuy: null !== (Pw = jw.canBuy) && void 0 !== Pw ? Pw : ww.canBuy,
                buyButtonText: null !== (Uw = jw.buyButtonText) && void 0 !== Uw ? Uw : ww.buyButtonText,
                customTitle: null !== (Fw = jw.customTitle) && void 0 !== Fw ? Fw : ww.customTitle,
                description: null !== (Dw = jw.description) && void 0 !== Dw ? Dw : ww.description,
                hidden: null !== (uw = jw.hidden) && void 0 !== uw ? uw : ww.hidden
              }
            }(Lw);
          if (Kw.hidden) return null;
          const ew = sw.userInputsPerItem[ow],
            Qw = (0, tw.c)(Kw, ew),
            gw = ZP(Kw, Qw),
            Ww = Kw.enchant,
            nw = Ww ? (0, Ew.Ab)(null !== (Uw = Kw.customTitle) && void 0 !== Uw ? Uw : ww, {
              colour: Ew.tb[Ww.tier]
            }) : null !== (Dw = Kw.customTitle) && void 0 !== Dw ? Dw : ww,
            aw = Pw => {
              const Uw = null !== Pw && void 0 !== Pw ? Pw : ew,
                Fw = void 0 !== Pw ? (0, tw.c)(Kw, Pw) : Qw;
              ZP(Kw, Fw) && null !== Uw && LP(ww, Kw, Pw);
              let Dw = sw.redDotInfo;
              Dw.itemHasRedDot(hP, ww) && (Dw.updateItemRedDot(hP, ww, !1), Dw = Dw.shallowCopy()), FP({
                redDotInfo: Dw
              })
            };
          return Kw.hyperRankOffer && !Kw.userInput ? (0, lw.jsx)(Yw.d, {
            title: nw,
            buttonText: Kw.buyButtonText,
            onClick: () => {
              aw()
            }
          }, ow) : (0, lw.jsxs)(Fw.d, {
            level: 3,
            size: "medium",
            interactive: !Kw.userInput && gw,
            className: uw()("ShopItem", {
              ShopItemNoInput: !Kw.userInput,
              ShopItemNoInputCanBuy: !Kw.userInput && gw,
              ShopItemNoInputSelected: Kw.isSelected,
              ShopItemEnchant: !!Ww
            }),
            "data-pad-focusable": !Kw.userInput || void 0,
            "data-pad-unavailable": !Kw.userInput && !gw || void 0,
            "data-pad-repeat": null !== (jw = (0, Cw.e)(Kw)) && void 0 !== jw ? jw : void 0,
            "data-pad-repeat-wait": sw.awaitingPurchase || void 0,
            onClick: () => {
              if (Ww && Nw.current) {
                if (Iw !== ow) return void Xw(ow);
                Xw(null)
              }
              Kw.userInput || aw()
            },
            onPointerDown: ww => {
              Ww && (Nw.current = (0, Zw.o)(ww))
            },
            onPointerEnter: ww => {
              Ww && !(0, Zw.o)(ww) && Xw(ow)
            },
            onPointerLeave: ww => {
              Ww && !(0, Zw.o)(ww) && Xw((ww => ww === ow ? null : ww))
            },
            style: {
              zIndex: Object.keys(sw.shopInfo[hP].items).length - Pw
            },
            children: [sw.redDotInfo.itemHasRedDot(hP, ww) && (0, lw.jsx)(fw.b, {
              top: "-6px",
              right: "-6px"
            }), Kw.badge && (0, lw.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, lw.jsx)("div", {
                className: uw()("ShopBadgeMain", Kw.badge.type),
                children: (0, lw.jsx)(zw.d, {
                  text: Kw.badge.text
                })
              })
            }), (0, lw.jsx)("div", {
              className: "ShopItemLeft",
              children: Kw.image && (0, lw.jsx)(dw, {
                item: Kw,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, lw.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, lw.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, lw.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, lw.jsx)(zw.d, {
                    text: nw
                  })
                }), (0, lw.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, lw.jsx)(zw.d, {
                    text: Kw.description
                  })
                })]
              }), Kw.userInput && (0, lw.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: ww => {
                  ww.stopPropagation()
                },
                children: [(0, lw.jsx)(YF, {
                  item: Kw,
                  currInput: ew,
                  updateInput: Pw => {
                    ((ww, Pw, Uw) => {
                      const Fw = HF(ww, Pw),
                        Dw = {
                          ...sw.userInputsPerItem
                        };
                      Dw[Fw] = Uw, FP({
                        userInputsPerItem: Dw
                      })
                    })(hP, ww, Pw)
                  },
                  onSubmit: ww => {
                    aw(ww)
                  }
                }), ("dropdown" !== Kw.userInput.type || !Kw.userInput.autoSubmit) && (0, lw.jsx)(pw.g, {
                  className: "ItemCostButton",
                  disabled: !gw && null !== ew,
                  onClick: () => {
                    aw()
                  },
                  children: (0, lw.jsx)(zF, {
                    item: Kw,
                    cost: Qw,
                    currencyAmounts: sw.currencyAmounts
                  })
                })]
              })]
            }), !Kw.userInput && (0, lw.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, lw.jsx)(zF, {
                item: Kw,
                cost: Qw,
                currencyAmounts: sw.currencyAmounts
              })
            }), Ww && Iw === ow && (0, lw.jsxs)(Fw.d, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, lw.jsx)(zw.d, {
                text: nw
              }), (0, lw.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, lw.jsx)(zw.d, {
                  text: (0, hw.e)("", Ww.enchantments, Ww.enchantmentData)
                })
              })]
            })]
          }, ow)
        },
        WP = function(ww) {
          for (const Pw in ww)
            if (ww[Pw].smp) return !0;
          return !1
        }(sw.shopInfo),
        nP = QP(sw.shopInfo, hP),
        sP = function(ww, Pw) {
          var Uw;
          return !!Pw && !(null === (Uw = ww[Pw]) || void 0 === Uw || !Uw.loadout)
        }(sw.shopInfo, hP),
        aP = () => {
          (0, Rw.h)({
            page: (0, Rw.e)(),
            source: "shop"
          })
        },
        AP = (0, OU.u)(sw.shopInfo),
        lP = AP && Pw,
        dP = () => {
          var ww, Uw;
          return (0, lw.jsxs)(lw.Fragment, {
            children: [(null === (ww = sw.shopInfo[hP]) || void 0 === ww ? void 0 : ww.description) && (0, lw.jsx)(Fw.d, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, lw.jsx)(zw.d, {
                text: sw.shopInfo[hP].description
              })
            }), Pw && (0, lw.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, Ow.j)(null === (Uw = sw.shopInfo[hP]) || void 0 === Uw ? void 0 : Uw.items).map(((ww, Pw) => gP(ww, Pw)))
            })]
          })
        },
        HP = (0, lw.jsx)("div", {
          className: uw()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== sw.onBoughtInfo
          }),
          children: (0, lw.jsx)(zw.d, {
            text: Aw.current
          })
        });
      return (0, lw.jsxs)(Ww.c, {
        className: uw()("Menu ShopBody", {
          ShopBodyBedwars: lP
        }),
        show: Pw,
        children: [lP && sw.shopInfo[hP] && (0, lw.jsx)(aF, {
          shopInfo: sw.shopInfo,
          selectedCategoryKey: hP,
          selectCategory: tP,
          buy: LP,
          canAfford: ZP,
          currencyAmounts: sw.currencyAmounts,
          awaitingPurchase: sw.awaitingPurchase,
          message: HP,
          renderCategoryRows: dP,
          manageLobby: nw ? aP : null
        }), 0 !== Object.keys(sw.shopInfo).length && !AP && (0, lw.jsxs)(lw.Fragment, {
          children: [(0, lw.jsxs)("div", {
            className: "MenuSideBar",
            children: [(() => {
              const ww = ww => Uw ? ww : Dw(ww),
                Pw = {
                  items: gU(sw.shopInfo).map((Pw => {
                    var Uw;
                    return Pw === hU ? {
                      id: Pw,
                      title: ww("loadoutShop:title"),
                      redDot: !1
                    } : {
                      id: Pw,
                      title: ww(null !== (Uw = sw.shopInfo[Pw].customTitle) && void 0 !== Uw ? Uw : Pw),
                      redDot: sw.redDotInfo.categoryHasRedDot(Pw)
                    }
                  })),
                  link: nw ? {
                    faIcon: "users-gear",
                    title: ww("lobbyManageEntry:manageLobby"),
                    onClick: aP
                  } : void 0,
                  selectedItemId: sP ? hU : hP,
                  onClick: ww => {
                    ww !== hU ? tP(ww) : sP || tP(EU(sw.shopInfo)[0].categoryKey)
                  },
                  padStartsOnTab: (0, Cw.i)(hP)
                };
              return Uw ? (0, lw.jsx)(Uw, {
                ...Pw
              }) : (0, lw.jsx)(Bw.e, {
                ...Pw
              })
            })(), (0, lw.jsx)("div", {
              className: "MenuSideBarFooter",
              children: sw.currencyAmounts && Object.keys(sw.currencyAmounts).map((ww => {
                const Uw = sw.currencyAmounts[ww];
                return Uw.hidden ? null : (0, lw.jsx)(AF, {
                  currency: ww,
                  info: Uw,
                  smaller: bw,
                  show: Pw
                }, ww)
              }))
            })]
          }), (0, lw.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [WP && (0, lw.jsx)(tU, {
              show: Pw,
              shopInfo: sw.shopInfo,
              selectedCategoryKey: hP,
              buy: (ww, Pw, Uw) => {
                LP(ww, Pw, Uw)
              },
              canAfford: ZP,
              message: sw.onBoughtInfo
            }), sP && Pw && (0, lw.jsxs)(lw.Fragment, {
              children: [HP, (0, lw.jsx)(zU, {
                shopInfo: sw.shopInfo,
                selectedCategoryKey: hP,
                selectCategory: tP,
                buy: LP,
                canAfford: ZP,
                currencyAmounts: sw.currencyAmounts
              })]
            }), null === nP && !sP && (0, lw.jsxs)(lw.Fragment, {
              children: [HP, (0, lw.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, lw.jsx)("div", {
                  className: "ShopItemsInner",
                  children: dP()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function zF(ww) {
      let {
        item: Pw,
        cost: Uw,
        currencyAmounts: Fw
      } = ww;
      const Dw = !isNaN(Uw) && 0 !== Uw && (0, Ow.g)(Fw, Pw.currency);
      let uw = null;
      return Pw.buyButtonText ? uw = Pw.buyButtonText : Dw ? (uw = Uw, Pw.sell && (uw = -1 * Uw), uw = uw.toString()) : 0 === Uw ? uw = "Free" : Pw.isRewardedAd && (uw = "Watch ad"), (0, nw.C)(uw) || " " === uw ? null : (0, lw.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Dw && (0, lw.jsx)("div", {
          style: {
            color: Fw[Pw.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, lw.jsx)(HU, {
            iconName: Fw[Pw.currency].icon
          })
        }), (0, lw.jsx)("div", {
          className: "BuyItemCost",
          children: (0, lw.jsx)(zw.d, {
            text: uw
          })
        })]
      })
    }

    function YF(ww) {
      let {
        item: Pw,
        currInput: Uw,
        updateInput: Fw,
        onSubmit: Dw
      } = ww;
      const {
        t: uw
      } = (0, kw.F)(), jw = (0, iw.useRef)(null);
      if ((0, iw.useEffect)((() => {
          const ww = jw.current;
          ww && ww.value !== Uw && document.activeElement !== ww && (ww.value = null !== Uw && void 0 !== Uw ? Uw : "")
        }), [Uw]), !Pw.userInput) return null;
      let pw = Pw.userInput;
      if (Kw.featureFlags.sanitizeShopInput && "text" === Pw.userInput.type && (pw = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === pw.type || "number" === pw.type) {
        var ow, ew;
        console.assert(void 0 !== Uw, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Pw)}`);
        const ww = "text" === pw.type && pw.wordCharsOnly;
        return (0, lw.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, lw.jsx)(Sw.e, {
            className: "ShopItemUserInputText",
            placeholderText: uw(pw.placeholderText),
            defaultValue: Uw,
            domRef: jw,
            onValueChange: (Pw, Uw) => {
              !0 === ww && (Pw = (0, Gw.hb)(Pw)), jw.current.value = Pw, Fw(Pw)
            },
            onEnter: Dw,
            type: pw.type
          }, (null !== (ow = pw.initialValue) && void 0 !== ow ? ow : "") + (null !== (ew = pw.placeholderText) && void 0 !== ew ? ew : ""))
        })
      }
      if ("dropdown" === pw.type) {
        console.assert(void 0 !== Uw, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Pw)}`);
        const ww = pw.autoSubmit;
        return (0, lw.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, lw.jsx)(Lw.b, {
            revealOnOpen: !0,
            options: pw.dropdownOptions.map((ww => (0, tw.d)(ww))),
            value: Uw,
            onChange: Pw => {
              let {
                value: Uw
              } = Pw;
              Fw(Uw), ww && Dw(Uw)
            }
          })
        })
      }
      return "player" === pw.type ? (0, lw.jsx)(SF, {
        userInput: pw,
        currInput: Uw,
        updateInput: Fw
      }) : "color" === pw.type ? (0, lw.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, lw.jsx)("input", {
          type: "color",
          value: Uw,
          onChange: ww => {
            Fw(ww.target.value)
          }
        })
      }) : null
    }

    function SF(ww) {
      let {
        userInput: Pw,
        currInput: Uw,
        updateInput: Fw
      } = ww;
      const Dw = (0, Qw.i)("players"),
        uw = (0, Qw.i)("hiddenPlayerNames"),
        jw = (0, tw.e)(Dw.ids, Dw.localId, Pw);
      return (0, lw.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, lw.jsx)(Lw.b, {
          revealOnOpen: !0,
          options: jw.map((ww => {
            const {
              name: Pw
            } = Dw.byId[ww];
            return {
              value: ww,
              label: null === Pw ? "" : (0, xw.g)(Pw, uw)
            }
          })),
          value: Uw,
          onChange: ww => {
            let {
              value: Pw
            } = ww;
            Fw(Pw)
          }
        })
      })
    }

    function iF(ww) {
      let {
        ids: Pw
      } = ww;
      return Pw
    }

    function kF(ww) {
      let {
        localId: Pw
      } = ww;
      return Pw
    }
  },
  38699: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew
    });
    var Fw = Uw(1597),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1972),
      pw = Uw(1966),
      ow = Uw(2808),
      Lw = Uw(2581),
      Kw = Uw(1428);

    function tw(ww) {
      return Array.isArray(ww) ? ww.map((ww => "object" === typeof ww && "style" in ww && ww.style ? {
        ...ww,
        style: {
          ...ww.style,
          colour: void 0,
          color: void 0
        }
      } : ww)) : ww
    }

    function ew(ww) {
      var Pw, Uw;
      let {
        title: Dw,
        buttonText: ew,
        onClick: Qw,
        analyticsClick: hw,
        touchPressOn: Ew,
        compact: Zw = !1
      } = ww;
      return (0, Kw.jsxs)(Fw.d, {
        level: 2,
        className: uw()("ShopHyperOffer", {
          Compact: Zw
        }),
        "data-pad-focusable": !0,
        ...(0, jw.getAnalyticsClickAttributes)(hw),
        ...Ew ? (0, pw.f)(Qw, Ew) : {
          onClick: Qw
        },
        children: [(0, Kw.jsx)(ow.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Kw.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Kw.jsx)(Lw.d, {
            text: null !== (Pw = tw(Dw)) && void 0 !== Pw ? Pw : ""
          })
        }), !Zw && void 0 !== ew && (0, Kw.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Kw.jsx)(Lw.d, {
            text: null !== (Uw = tw(ew)) && void 0 !== Uw ? Uw : ""
          })
        })]
      })
    }
  },
  38325: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tw,
      f: () => Kw
    });
    var Fw = Uw(1527),
      Dw = Uw(127),
      uw = Uw(7225),
      jw = Uw(1455),
      pw = Uw(1943),
      ow = Uw(1853),
      Lw = Uw(1428);

    function Kw(ww) {
      return Dw.featureFlags.useLogin && (null !== ww.loggedInInfo || ww.isLoggedIn())
    }

    function tw(ww) {
      let {
        className: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Fw.F)(), {
        userContext: Dw
      } = (0, jw.b)();
      return Kw(Dw) ? (0, Lw.jsxs)(pw.P, {
        onClick: () => {
          (0, uw.d)(Dw.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Dw.type
        },
        className: Pw,
        children: [(0, Lw.jsx)(ow.b, {
          name: "right-from-bracket"
        }), Uw("auth:signOut")]
      }) : null
    }
  },
  38372: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => gw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(7082),
      jw = Uw(1527),
      pw = Uw(1853),
      ow = Uw(1943),
      Lw = Uw(1998),
      Kw = Uw(1813),
      tw = Uw(4470),
      ew = Uw(1597),
      Qw = Uw(1428);
    const hw = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Ew(ww) {
      let {
        platform: Pw
      } = ww;
      const Uw = "youtube" === Pw;
      return (0, Qw.jsxs)("span", {
        className: Dw()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Uw
        }),
        children: [Uw && (0, Qw.jsx)(tw.b, {
          variant: "white"
        }), !Uw && (0, Qw.jsx)(pw.b, {
          name: hw[Pw].icon,
          kit: "brands"
        })]
      })
    }

    function Zw(ww) {
      let {
        platform: Pw,
        link: Uw,
        editable: Fw,
        userContext: Dw,
        onLinksUpdated: tw
      } = ww;
      const {
        t: Zw
      } = (0, jw.F)(), gw = hw[Pw];
      if (!Uw && !Fw) return null;

      function Ww() {
        var ww;
        if (!Dw || !tw) return;
        Kw.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: gw.name
            }
          },
          prefixText: uw.q[Pw],
          placeholderText: "playBloxd",
          initialValue: null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.handle) && void 0 !== ww ? ww : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Uw ? "general:remove" : void 0
        }).getResult().then((async ww => {
          if ("notificationTornDown" !== ww && null !== ww) try {
            "submit" === ww.type ? await Lw.e.setSocialLink(Dw, Pw, ww.value) : await Lw.e.clearSocialLink(Dw, Pw), tw()
          } catch (Uw) {
            console.error("Failed to update social link", Uw), Kw.NotificationProvider.showAlertPopup({
              title: Uw.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Uw) {
        const ww = `@${Uw.handle}`;
        return (0, Qw.jsxs)(ew.d, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": gw.color
          },
          href: Uw.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Qw.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Qw.jsx)(Ew, {
              platform: Pw
            }), (0, Qw.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Qw.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ww
              })
            })]
          }), Fw && (0, Qw.jsx)(ew.d, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, ow.ib)({
              stopPropagation: !0
            }),
            onClick: ww => {
              ww.stopPropagation(), ww.preventDefault(), Ww()
            },
            children: (0, Qw.jsx)(pw.b, {
              name: "pen-to-square"
            })
          }), !Fw && (0, Qw.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Qw.jsx)(pw.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Qw.jsxs)(ew.d, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": gw.color
        },
        ...(0, ow.ib)(),
        onClick: () => {
          Ww()
        },
        children: [(0, Qw.jsx)(Ew, {
          platform: Pw
        }), (0, Qw.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Qw.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: gw.name
          }), (0, Qw.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Zw("homePage:profileSocialLinkAdd")
          })]
        }), (0, Qw.jsx)(ew.d, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Qw.jsx)(pw.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function gw(ww) {
      let {
        socialLinks: Pw,
        editable: Uw = !1,
        userContext: Fw,
        onLinksUpdated: Dw
      } = ww;
      if (!Uw && 0 === Pw.length) return null;
      const jw = new Map(Pw.map((ww => [ww.platform, ww]))),
        pw = Uw ? uw.p : Pw.map((ww => ww.platform));
      return (0, Qw.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Qw.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: pw.map((ww => (0, Qw.jsx)(Zw, {
            platform: ww,
            link: jw.get(ww),
            editable: Uw,
            userContext: Fw,
            onLinksUpdated: Dw
          }, ww)))
        })
      })
    }
  },
  38352: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => kw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(2725),
      jw = Uw(38358),
      pw = Uw(76),
      ow = Uw(4770),
      Lw = Uw(4765),
      Kw = Uw(756),
      tw = Uw(166),
      ew = Uw(472),
      Qw = Uw(2947),
      hw = Uw(4232),
      Ew = Uw(1455),
      Zw = Uw(2180),
      gw = Uw(868),
      Ww = Uw(1577),
      nw = Uw(4248),
      sw = Uw(4832),
      aw = Uw(38361),
      Aw = Uw(4746),
      lw = Uw(4753);
    const dw = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function Hw() {
      (0, Qw.i)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function qw() {
      try {
        var ww;
        const {
          offering: Pw
        } = await (0, lw.getBillingClient)().getOfferings((0, hw.l)(Kw.e.id).placementId);
        return null !== (ww = null === Pw || void 0 === Pw ? void 0 : Pw.packages.find(Aw.isPricedPackage)) && void 0 !== ww ? ww : null
      } catch (Pw) {
        return console.warn("Billing: loading the rank plan's price failed:", Pw), null
      }
    }

    function Mw(ww) {
      const {
        userContext: Pw
      } = (0, Ew.b)(), {
        superRankInfo: Uw
      } = Pw, Fw = (0, uw.usePurchasesAllowed)(), Dw = (0, ew.Cc)(Uw), Qw = ww && Fw && (Dw || Pw.ranksMayChange), [hw, Aw] = (0, pw.useState)(null), [Mw, mw] = (0, pw.useState)(!1), [fw, Bw] = (0, pw.useState)(!1), [zw, Yw] = (0, pw.useState)(null);
      (0, pw.useEffect)((() => {
        if (!Qw) return;
        let ww = !1;
        const Uw = () => {
          Promise.all([(0, lw.getBillingClient)().getSubscriptions(), qw()]).then((Uw => {
            let [Fw, Dw] = Uw;
            ww || (Aw({
              for: Pw,
              answer: Fw,
              pkg: Dw
            }), mw(!1))
          }), (Pw => {
            console.error("Billing: loading the player's subscriptions failed:", Pw), ww || mw(!0)
          }))
        };
        Uw();
        const Fw = Zw.d.addRefetchListener("billing", Uw);
        return () => {
          ww = !0, Fw()
        }
      }), [Qw, Pw]);
      const Sw = Qw && Dw && null !== hw && hw.for === Pw ? function(ww, Pw, Uw, Fw) {
        var Dw;
        const {
          customerInfo: pw,
          actions: ow
        } = ww, ew = Kw.l[(0, Kw.j)(Kw.l, Pw)], Qw = void 0 === ew ? void 0 : (0, tw.e)(pw.entitlements, ew.entitlementId), hw = (0, aw.d)(pw, Pw, Fw);
        if (void 0 === Qw || null === hw) return null;
        const Ew = Object.entries(pw.subscriptions).find((ww => {
          let [, Pw] = ww;
          return Pw.productId === Qw.productId && Pw.store === Qw.store && !(0, Lw.f)(Pw.status)
        }));
        if (void 0 === Ew) return null;
        const [Zw, gw] = Ew, Ww = (0, uw.getBillingStore)(), nw = (null === Uw || void 0 === Uw ? void 0 : Uw.productId) === gw.productId && gw.store === Ww;
        return {
          key: Zw,
          tierId: Pw,
          info: gw,
          actions: null !== (Dw = (0, tw.e)(ow, Zw)) && void 0 !== Dw ? Dw : dw,
          date: hw,
          pkg: nw ? Uw : null,
          storePage: (0, jw.h)(gw, Ww)
        }
      }(hw.answer, Uw.tier, hw.pkg, Date.now()) : null;

      function iw() {
        return !(0, uw.sessionActsForAccount)(Pw) && (Hw(), !0)
      }

      function kw(ww) {
        ww instanceof ow.e && "loginRequired" === ww.code ? Hw() : Yw(function(ww) {
          return ww instanceof ow.e && "storeUnavailable" === ww.code ? (console.warn("Billing: the store didn't take a subscription change:", ww), "store:subscriptionStoreUnavailable") : ww instanceof ow.e && "subscriptionActionUnavailable" === ww.code ? (console.warn("Billing: a subscription action billing no longer offers:", ww), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", ww), "store:subscriptionChangeFailed")
        }(ww))
      }
      return {
        subscription: Sw,
        loadFailed: Qw && Dw && Mw,
        busy: fw,
        errorKey: zw,
        change: async function(ww, Uw) {
          if (null === Sw || fw || iw()) return;
          if (void 0 !== Uw && !await Uw()) return;
          Bw(!0), Yw(null);
          const Fw = (0, lw.getBillingClient)();
          try {
            const Uw = await ("cancel" === ww ? Fw.cancelSubscription(Sw.key) : Fw.resumeSubscription(Sw.key));
            Aw({
              for: Pw,
              answer: Uw,
              pkg: Sw.pkg
            }), (0, sw.h)()
          } catch (Dw) {
            kw(Dw)
          } finally {
            Bw(!1)
          }
        },
        openManagePage: async function() {
          if (null === Sw || fw || iw()) return;
          const ww = (0, gw.isDiscordClient)() ? null : window.open("", "_blank");
          Bw(!0), Yw(null);
          try {
            const Pw = await (0, lw.getBillingClient)().subscriptionManagementUrl(Sw.key, Ww.i.get().getCurrentLanguageCode());
            null === ww ? await (0, nw.k)(Pw) : (ww.opener = null, ww.location.href = Pw)
          } catch (Pw) {
            null === ww || void 0 === ww || ww.close(), kw(Pw)
          } finally {
            Bw(!1)
          }
        }
      }
    }
    var mw = Uw(1527),
      fw = Uw(1813),
      Bw = Uw(5037),
      zw = Uw(1853),
      Yw = Uw(1943),
      Sw = Uw(1428);

    function iw(ww, Pw) {
      return new Date(ww).toLocaleDateString(Pw, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function kw(ww) {
      var Pw;
      let {
        showing: Uw = !0,
        className: Fw
      } = ww;
      const {
        t: pw,
        selectedLanguage: ow
      } = (0, mw.F)(), {
        subscription: Lw,
        loadFailed: Kw,
        busy: tw,
        errorKey: ew,
        change: Qw,
        openManagePage: Ew
      } = Mw(Uw);
      if (Kw) return (0, Sw.jsx)("div", {
        className: Dw()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Fw),
        children: pw("store:subscriptionLoadFailed")
      });
      if (null === Lw) return null;
      const {
        date: Zw,
        info: gw,
        actions: Ww,
        pkg: sw,
        storePage: aw
      } = Lw, Aw = Zw.renews ? "store:renewsOn" : "store:endsOn", lw = iw(Zw.at, (0, mw.r)(ow.code, Aw)), dw = pw((0, hw.l)(Lw.tierId).nameKey), Hw = null !== gw.billingIssueDetectedAt, qw = null === aw ? null : pw("store:manageInStore", {
        store: jw.m[aw.store]
      }), kw = null !== (Pw = null === aw || void 0 === aw ? void 0 : aw.url) && void 0 !== Pw ? Pw : null;
      return (0, Sw.jsxs)("div", {
        className: Dw()("RankSubscriptionManage", Fw),
        children: [(0, Sw.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [pw(Aw, {
            date: lw
          }), Zw.renews && null !== sw && (0, uw.subscriptionsSold)() && (0, Sw.jsxs)(Sw.Fragment, {
            children: [" \xb7 ", pw("store:pricePerMonth", {
              price: (0, Bw.f)(sw)
            })]
          })]
        }), Hw && (0, Sw.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Sw.jsx)(zw.b, {
            name: "triangle-exclamation"
          }), " ", pw("store:paymentFailing", {
            rank: dw
          })]
        }), null !== qw && null === kw && (0, Sw.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: qw
        }), (0, Sw.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== kw && (0, Sw.jsx)(Yw.k, {
            onClick: () => {
              (0, nw.k)(kw).catch((() => {}))
            },
            children: qw
          }), Ww.manage && (0, Sw.jsx)(Yw.k, {
            disabled: tw,
            onClick: () => {
              Ew()
            },
            children: pw(Hw ? "store:updatePayment" : "payments:manageSubscription")
          }), Ww.resume && (0, Sw.jsx)(Yw.g, {
            loading: tw,
            onClick: () => {
              Qw("resume")
            },
            children: pw("store:resumeSubscription")
          }), Ww.cancel && (0, Sw.jsx)(Yw.P, {
            loading: tw,
            onClick: () => {
              Qw("cancel", (() => async function(ww, Pw, Uw) {
                const Fw = Date.now() >= ww.info.currentPeriodEnd;
                return !0 === await fw.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Fw ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: Pw
                    },
                    subtitle: {
                      rank: Pw,
                      date: Uw
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(Lw, dw, iw(gw.currentPeriodEnd, (0, mw.r)(ow.code, "store:cancelKeepsUntil")))))
            },
            children: pw("store:cancelSubscription")
          })]
        }), null !== ew && (0, Sw.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: pw(ew)
        })]
      })
    }
  },
  38348: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ww
    });
    var Fw = Uw(76),
      Dw = Uw(1557),
      uw = Uw(756),
      jw = Uw(776),
      pw = Uw(4726),
      ow = Uw(1527),
      Lw = Uw(1813),
      Kw = Uw(4670),
      tw = Uw(1462),
      ew = Uw(1943),
      Qw = Uw(5103),
      hw = Uw(1428);

    function Ew(ww) {
      let {
        preview: Pw
      } = ww;
      const {
        t: Uw
      } = (0, ow.F)(), Fw = (0, Qw.e)(Pw, "store:retiredRankRefundText"), jw = Pw.premiumCurrency.toLocaleString();
      return (0, hw.jsx)(hw.Fragment, {
        children: Uw("store:retiredRankRefundText", {
          time: Fw,
          amount: jw,
          superFriendLimit: (0, Dw.d)([uw.o.rank]),
          friendLimit: (0, Dw.d)([])
        })
      })
    }

    function Zw(ww, Pw) {
      Lw.NotificationProvider.showAlertPopup({
        title: ww,
        textOpts: Pw,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function gw(ww, Pw, Uw) {
      const Fw = Pw instanceof jw.d ? Pw.errorMessageForUser : null;
      null === Fw && console.error(`Retired rank refund: ${ww} failed:`, Pw), Zw(null !== Fw && void 0 !== Fw ? Fw : Uw)
    }

    function Ww(ww) {
      let {
        className: Pw
      } = ww;
      const {
        t: Uw
      } = (0, ow.F)(), [Dw, uw] = (0, Fw.useState)(!1);
      return (0, hw.jsx)(ew.k, {
        className: Pw,
        loading: Dw,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          uw(!0), async function() {
            let ww;
            try {
              ww = await (0, pw.f)()
            } catch (Pw) {
              return void gw("loading the preview", Pw, "store:rankCheckFailed")
            }
            if (!0 === await Lw.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, hw.jsx)(Ew, {
                  preview: ww
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ww = await (0, pw.k)();
              (await tw.userContextManager.getCurrentUserContext()).setRanks(ww.ranks), Kw.premiumCurrencyWalletStore.refresh(), Zw("store:retiredRankRefunded", {
                title: {
                  amount: ww.premiumCurrency.toLocaleString()
                }
              })
            } catch (Pw) {
              gw("refunding", Pw, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            uw(!1)
          }))
        },
        children: Uw("store:retiredRankRefund")
      })
    }
  },
  38806: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => FP
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(5037),
      pw = Uw(2067),
      ow = Uw(5198),
      Lw = Uw(38809),
      Kw = Uw(2059),
      tw = Uw(4236),
      ew = Uw(1527),
      Qw = Uw(1959),
      hw = Uw(5124),
      Ew = Uw(3135),
      Zw = Uw(4864),
      gw = Uw(1853),
      Ww = Uw(2014),
      nw = Uw(1597),
      sw = Uw(38783),
      aw = Uw(1955),
      Aw = Uw(3248),
      lw = Uw(2069),
      dw = Uw(38831),
      Hw = Uw(4891),
      qw = Uw(38823),
      Mw = Uw(1428);

    function mw(ww) {
      let {
        character: Pw,
        drawn: Uw,
        onDrawn: Fw
      } = ww;
      const jw = (0, uw.useRef)(null);
      if ((0, uw.useContext)(qw.e)) return null;
      const pw = (0, dw.b)(Pw);
      return (0, Mw.jsx)("div", {
        className: Dw()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Uw
        }),
        children: (0, Mw.jsx)(Hw.c, {
          ref: jw,
          framing: "store",
          turntableFromYaw: Uw ? pw.yaw : null,
          loadingCover: Uw,
          onReady: () => {
            var ww, Uw;
            null === (ww = jw.current) || void 0 === ww || ww.setOrbit(pw), null === (Uw = jw.current) || void 0 === Uw || Uw.setAllCosmetics(lw.c[Pw].cosmetics)
          },
          onDrawn: Fw
        })
      })
    }
    var fw = Uw(5007),
      Bw = Uw(5016),
      zw = Uw(5021),
      Yw = Uw(5144);
    const Sw = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      iw = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function kw(ww) {
      var Pw;
      let {
        tile: Uw,
        seasonPass: Fw,
        canGoLive: jw,
        live: Lw,
        busy: Ew,
        highlight: lw,
        onLiveStart: dw,
        onLiveEnd: Hw,
        onOpen: qw,
        onAct: Yw,
        onNeedRecipient: kw
      } = ww;
      const {
        t: xw
      } = (0, ew.F)(), {
        pack: Gw,
        state: vw
      } = Uw, Cw = pw.c[Gw], yw = (0, pw.g)(Gw), Rw = (0, Aw.p)(Gw), Ow = Zw.j[Rw], Tw = iw.has(Rw), {
        tier: Jw
      } = Cw, Vw = (0, zw.f)(Gw), rw = "legendary" === Jw || "mythic" === Jw || "ultra" === Jw, Iw = (0, uw.useRef)(null);
      (0, aw.c)(Iw, "epic" === Jw || rw || Tw);
      const [Xw, Nw] = (0, uw.useState)(!1);
      return !Lw && Xw && Nw(!1), (0, Mw.jsx)(nw.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: Iw,
        className: Dw()("StoreCharacterCard", Sw[Jw], {
          StoreCharacterCardOwned: "owned" === vw || "recipientOwns" === vw,
          StoreCharacterCardGift: (0, ow.l)(vw),
          StoreCharacterCardItem: void 0 === yw
        }),
        onPointerMove: ww => {
          "mouse" !== ww.pointerType || 0 === ww.movementX && 0 === ww.movementY || !jw || Lw || void 0 === yw || dw()
        },
        onPointerLeave: Hw,
        children: (0, Mw.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, Mw.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Ow && (0, Mw.jsx)(Ow, {
              simple: !0
            })
          }), rw && (0, Mw.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, Mw.jsxs)(Ww.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, Kw.e)({
              kind: "pack",
              pack: Gw
            }, Date.now()),
            "data-store-item": Gw,
            onClick: ww => {
              (0, Qw.e)(ww) && (ww.preventDefault(), qw())
            },
            children: [(0, Mw.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, Mw.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, Mw.jsx)("div", {
                className: Dw()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: Xw
                }),
                style: {
                  backgroundImage: `url(${(0,Aw.w)(Gw)})`
                }
              }), Lw && void 0 !== yw && (0, Mw.jsx)(mw, {
                character: yw,
                drawn: Xw,
                onDrawn: () => {
                  Nw(!0)
                }
              })]
            }), (0, Mw.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (Pw = Cw.displayName) && void 0 !== Pw ? Pw : Gw
            }), (0, Mw.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, Mw.jsx)(fw.b, {
                tier: Jw
              }), Vw && (0, Mw.jsxs)("span", {
                className: "StoreTierLabel StoreCharacterAnimated",
                children: [(0, Mw.jsx)(gw.b, {
                  name: "film"
                }), xw("packPerks:badgeAnimated")]
              }), null !== Fw && (0, hw.P)(Fw, Gw) && (0, Mw.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: xw("store:inBlockPass", {
                  emoji: Fw.emoji
                })
              })]
            })]
          }), (0, Mw.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Tw && (0, Mw.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, Mw.jsx)(sw.b, {})
          }), (0, Mw.jsx)(Bw.c, {
            pack: Gw,
            iconOnly: !0,
            className: Dw()({
              PackAnimatedBadgeBelowOwned: "owned" === vw
            })
          }), "owned" === vw && (0, Mw.jsx)("span", {
            className: "StoreCharacterOwned",
            title: xw("general:owned"),
            "aria-label": xw("general:owned"),
            children: (0, Mw.jsx)(gw.b, {
              name: "check"
            })
          }), (0, Mw.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, Mw.jsx)(ow.f, {
              state: vw,
              item: Gw,
              price: (0, tw.h)(Gw),
              busy: Ew,
              highlight: lw,
              onAct: Yw,
              onNeedRecipient: kw
            })
          })]
        })
      })
    }

    function xw(ww) {
      let {
        tiles: Pw,
        busy: Uw,
        highlightItem: Fw,
        onOpen: Dw,
        onAct: jw,
        onNeedRecipient: pw,
        livePack: ow,
        setLivePack: Lw
      } = ww;
      const [Kw] = (0, uw.useState)(Ew.j), tw = (0, Yw.b)();
      return (0, Mw.jsx)("div", {
        className: "StoreCharacterGrid",
        children: Pw.map((ww => (0, Mw.jsx)(kw, {
          tile: ww,
          seasonPass: tw,
          canGoLive: !Kw,
          live: ow === ww.pack,
          busy: Uw,
          highlight: Fw === ww.pack,
          onLiveStart: () => {
            Lw(ww.pack)
          },
          onLiveEnd: () => {
            Lw((Pw => Pw === ww.pack ? null : Pw))
          },
          onOpen: () => {
            Dw(ww.pack)
          },
          onAct: () => {
            jw(ww.pack)
          },
          onNeedRecipient: pw
        }, ww.pack)))
      })
    }
    const Gw = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      vw = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var Cw = Uw(849);
    const yw = new URLSearchParams(window.location.search).has("storeFeatured"),
      Rw = yw || "featured" === Cw.c.store_featured_v1;
    var Ow = Uw(4232),
      Tw = Uw(38843),
      Jw = Uw(38852),
      Vw = Uw(4271),
      rw = Uw(1943),
      Iw = Uw(38857),
      Xw = Uw(4243),
      Nw = Uw(38394),
      bw = Uw(4255);

    function wP() {
      (0, bw.h)(), (0, Nw.d)()
    }

    function PP() {
      const {
        t: ww
      } = (0, ew.F)();
      return (0, Mw.jsxs)(nw.d, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, Mw.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, Mw.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: Iw.e,
            alt: "",
            draggable: !1
          }), (0, Mw.jsx)(gw.b, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, Mw.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: ww("giftCard:subline")
        }), (0, Mw.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, Mw.jsxs)(rw.n, {
            className: "GiftCardStoreTileBuy",
            onClick: Xw.d,
            ariaLabel: ww("giftCard:storeTileBuyLabel"),
            children: [ww("general:buy"), " ", (0, Mw.jsx)(gw.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Mw.jsx)(rw.W, {
            className: "GiftCardStoreTileRedeem",
            onClick: wP,
            children: ww("giftCardRedeem:redeem")
          })]
        })]
      })
    }

    function UP(ww) {
      let {
        mountAtOnce: Pw,
        children: Uw
      } = ww;
      const Fw = (0, uw.useRef)(null),
        [Dw, jw] = (0, uw.useState)(Pw),
        pw = (0, Tw.d)();
      return (0, uw.useLayoutEffect)((() => {
        const ww = Fw.current;
        ww && ww.getBoundingClientRect().top < ww.parentElement.getBoundingClientRect().bottom && jw(!0)
      }), []), Dw || pw ? (0, Mw.jsx)(Mw.Fragment, {
        children: Uw
      }) : (0, Mw.jsx)("div", {
        ref: Fw
      })
    }

    function FP(ww) {
      const [Pw, Uw] = (0, uw.useState)(null), [Fw, Dw] = (0, uw.useState)(ww.hidden);
      return Fw !== ww.hidden && (Dw(ww.hidden), ww.hidden || Uw(null)), (0, Mw.jsx)(qw.e.Provider, {
        value: ww.hidden,
        children: (0, Mw.jsx)(DP, {
          ...ww,
          livePack: Pw,
          setLivePack: Uw
        })
      })
    }
    const DP = (0, uw.memo)(uP, ((ww, Pw) => Pw.hidden));

    function uP(ww) {
      let {
        layout: Pw,
        livePack: Uw,
        setLivePack: Fw,
        mountAtOnce: Kw,
        bundleGift: tw,
        superRankTotalDays: Qw,
        busy: hw,
        highlightItem: Ew,
        onOpen: Zw,
        onAct: gw,
        onNeedRecipient: Ww,
        dailyDropTile: nw,
        dealBanner: sw,
        rankWearer: aw,
        portrait: Aw
      } = ww;
      const {
        t: lw
      } = (0, ew.F)(), dw = (0, Vw.p)(), Hw = Pw.packs.filter((ww => void 0 === (0, pw.g)(ww.pack) && !(0, pw.m)(ww.pack))), qw = Pw.packs.filter((ww => void 0 !== (0, pw.g)(ww.pack))), mw = Pw.packs.filter((ww => (0, pw.m)(ww.pack))), {
        featured: fw,
        rest: Bw
      } = Rw ? function(ww, Pw) {
        const Uw = new Map(ww.map((ww => [ww.pack, ww]))),
          Fw = ww => ww.flatMap((ww => {
            const Pw = Uw.get(ww);
            return Pw ? [Pw] : []
          })),
          Dw = Fw(Gw),
          uw = Pw ? Dw.slice(0, Dw.length - Dw.length % 2) : Dw,
          jw = new Set([...Gw, ...vw]),
          pw = ww.filter((ww => !jw.has(ww.pack)));
        return {
          featured: uw,
          rest: [...Dw.slice(uw.length), ...Fw(vw), ...pw]
        }
      }(qw, Aw) : {
        featured: [],
        rest: qw
      }, zw = fw.length > 0, Yw = zw && null !== Pw.superRank && "hyper" === (0, Ow.p)(Date.now()).look;
      (0, uw.useEffect)((() => {
        !yw && (0, Cw.j)("store_featured_v1") && (0, Cw.l)("store_featured_v1")
      }), []);
      const Sw = null === Uw,
        iw = null !== Pw.superRank && (0, Mw.jsx)(Lw.d, {
          state: Pw.superRank.state,
          urgent: Pw.superRank.urgent,
          daysLeft: Pw.superRankDaysLeft,
          totalDays: Qw,
          recipientHasSuperRank: Pw.recipientHasSuperRank,
          wearer: aw,
          live: Sw,
          portrait: Aw,
          half: Yw,
          busy: hw,
          highlight: "superRank" === Ew,
          onOpen: () => {
            Zw("superRank")
          },
          onAct: () => {
            gw("superRank")
          },
          onNeedRecipient: Ww
        });
      return (0, Mw.jsxs)(Mw.Fragment, {
        children: [(0, Mw.jsx)(jw.d, {
          className: "StoreSuperGems",
          gift: tw,
          highlightSku: Ew,
          leadingTile: nw,
          afterLeadingTile: sw
        }), iw && !Yw && (0, Mw.jsxs)(Mw.Fragment, {
          children: [(0, Mw.jsx)(Jw.b, {
            title: lw("store:rank")
          }), iw]
        }), zw && (0, Mw.jsxs)(Mw.Fragment, {
          children: [(0, Mw.jsx)(Jw.b, {
            title: lw("store:featured")
          }), (0, Mw.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Mw.jsxs)("div", {
              className: Dw()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Yw
              }),
              style: {
                "--featuredCount": fw.length
              },
              children: [Yw && iw, (0, Mw.jsx)(xw, {
                tiles: fw,
                busy: hw,
                highlightItem: Ew,
                onOpen: Zw,
                onAct: gw,
                onNeedRecipient: Ww,
                livePack: Uw,
                setLivePack: Fw
              })]
            })
          })]
        }), (0, Mw.jsxs)(UP, {
          mountAtOnce: Kw,
          children: [Hw.length > 0 && (0, Mw.jsxs)(Mw.Fragment, {
            children: [(0, Mw.jsx)(Jw.b, {
              title: lw("store:bundles")
            }), (0, Mw.jsx)("div", {
              className: "StorePackGrid",
              children: Hw.map((ww => (0, Mw.jsx)(ow.b, {
                pack: ww.pack,
                state: ww.state,
                busy: hw,
                onOpen: () => {
                  Zw(ww.pack)
                },
                onAct: () => {
                  gw(ww.pack)
                },
                onNeedRecipient: Ww
              }, ww.pack)))
            })]
          }), (0, Mw.jsxs)(UP, {
            mountAtOnce: Kw,
            children: [(0, Mw.jsx)(Jw.b, {
              title: lw("store:characters")
            }), (0, Mw.jsx)(xw, {
              tiles: Bw,
              busy: hw,
              highlightItem: Ew,
              onOpen: Zw,
              onAct: gw,
              onNeedRecipient: Ww,
              livePack: Uw,
              setLivePack: Fw
            }), mw.length > 0 && (0, Mw.jsxs)(Mw.Fragment, {
              children: [(0, Mw.jsx)(Jw.b, {
                title: lw("store:premiumItems")
              }), (0, Mw.jsx)(xw, {
                tiles: mw,
                busy: hw,
                highlightItem: Ew,
                onOpen: Zw,
                onAct: gw,
                onNeedRecipient: Ww,
                livePack: Uw,
                setLivePack: Fw
              })]
            }), dw && (0, Mw.jsxs)(Mw.Fragment, {
              children: [(0, Mw.jsx)(Jw.b, {
                title: lw("giftCard:storeTileTitle")
              }), (0, Mw.jsx)(PP, {})]
            })]
          })]
        })]
      })
    }
  },
  38809: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => qw,
      e: () => dw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1557),
      pw = Uw(2078),
      ow = Uw(1527),
      Lw = Uw(1853),
      Kw = Uw(1597),
      tw = Uw(38363),
      ew = Uw(2725),
      Qw = Uw(38813),
      hw = Uw(5198),
      Ew = Uw(4232),
      Zw = Uw(2758),
      gw = Uw(5588),
      Ww = Uw(5181),
      nw = Uw(5263),
      sw = Uw(38823),
      aw = Uw(5048),
      Aw = Uw(1428);

    function lw() {
      const {
        t: ww
      } = (0, ow.F)();
      return (0, Aw.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Aw.jsxs)("li", {
          children: [(0, Aw.jsx)(Lw.b, {
            name: "check"
          }), (0, Aw.jsx)(hw.c, {
            text: ww("store:colourfulNames")
          })]
        }), (0, Aw.jsxs)("li", {
          children: [(0, Aw.jsx)(Lw.b, {
            name: "check"
          }), ww("store:perkCapes")]
        }), (0, Aw.jsxs)("li", {
          children: [(0, Aw.jsx)(Lw.b, {
            name: "check"
          }), ww("store:perkNoAdverts")]
        }), (0, Aw.jsxs)("li", {
          children: [(0, Aw.jsx)(Lw.b, {
            name: "check"
          }), ww("store:perkFriends", {
            count: (0, jw.d)(["super"])
          })]
        })]
      })
    }

    function dw(ww, Pw) {
      return 1 === Pw ? ww("store:oneDayLeft") : ww("store:daysLeft", {
        days: Pw
      })
    }

    function Hw(ww) {
      let {
        daysLeft: Pw,
        totalDays: Uw,
        urgent: Fw
      } = ww;
      const {
        t: Dw
      } = (0, ow.F)(), jw = Uw > 0 ? Math.min(1, Math.max(.03, Pw / Uw)) : 1;
      return (0, Aw.jsxs)("div", {
        className: uw()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Fw
        }),
        children: [(0, Aw.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: dw(Dw, Pw)
        }), (0, Aw.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Aw.jsx)("i", {
            style: {
              width: 100 * jw + "%"
            }
          })
        })]
      })
    }

    function qw(ww) {
      var Pw;
      let {
        state: Uw,
        urgent: Dw,
        daysLeft: jw,
        totalDays: Lw,
        recipientHasSuperRank: dw,
        busy: qw,
        highlight: Mw,
        onOpen: mw,
        onAct: fw,
        onNeedRecipient: Bw,
        wearer: zw,
        live: Yw,
        portrait: Sw,
        half: iw = !1
      } = ww;
      const {
        t: kw
      } = (0, ow.F)(), xw = Date.now(), Gw = (0, Ew.p)(xw), vw = "hyper" === Gw.look, Cw = vw ? void 0 : Qw.f, yw = (0, hw.l)(Uw), Rw = (0, Ew.q)(xw), {
        days: Ow
      } = Rw.product, Tw = kw("store:recipientHasSuperRank", {
        giftDays: Ow
      }), Jw = null === (Pw = (0, tw.b)("subscribed" === Uw)) || void 0 === Pw ? void 0 : Pw.text, Vw = vw && !yw && "subscribed" !== Uw && "pending" !== Uw && (0, ew.subscriptionsSold)(), [rw, Iw] = (0, Fw.useState)(!0), Xw = (0, Fw.useContext)(sw.e), Nw = (0, Fw.useRef)(null);
      return (0, aw.b)(Nw), (0, Aw.jsx)(Kw.d, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: uw()("StoreTile StoreSuperRankTile", {
          StoreTileGift: yw,
          StoreSuperRankTileUrgent: "recharge" === Uw && Dw,
          StoreSuperRankTileWithChip: dw,
          StoreSuperRankTileGiftReady: "gift" === Uw,
          StoreHyperRankTile: vw,
          StoreHyperRankTileHalf: iw
        }),
        ...(0, hw.i)(kw(Gw.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: Cw,
        onFocus: Cw,
        onClick: mw,
        children: (0, Aw.jsxs)("div", {
          className: "StoreTileClip",
          children: [vw && (0, Aw.jsx)(gw.b, {
            className: "StoreHyperRankTileStage",
            wearer: zw,
            active: Yw && !Xw,
            turnable: !0
          }), !vw && (0, Aw.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${Gw.artUrl})`
            }
          }), yw && (0, Aw.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, Aw.jsxs)("div", {
            className: "StoreTileContent",
            children: [dw && (0, Aw.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: Tw,
              children: Tw
            }), (0, Aw.jsx)("div", {
              ref: Nw,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, Aw.jsx)(Ew.g, {
                tierId: (0, Zw.k)(xw).id
              })
            }), yw && (0, Aw.jsx)("div", {
              className: "StoreTilePitch",
              children: kw("store:giftPitch", {
                days: Ow
              })
            }), "recharge" === Uw && (0, Aw.jsx)(Hw, {
              daysLeft: jw,
              totalDays: Lw,
              urgent: Dw
            }), Jw && (0, Aw.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, Aw.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: Jw
              })
            }), vw && (0, Aw.jsx)(Ww.f, {
              portrait: Sw,
              summary: iw
            }), !vw && (0, Aw.jsx)(lw, {}), (0, Aw.jsxs)("div", {
              className: "StoreTileActions",
              children: [Vw && (0, Aw.jsx)(nw.d, {
                onOfferedChange: Iw
              }), (0, pw.f)(Rw.product.tierId, xw) && (0, Aw.jsx)(hw.f, {
                state: Uw,
                item: "superRank",
                price: Rw.price,
                busy: qw,
                highlight: Mw,
                quiet: Vw && rw,
                onAct: fw,
                onNeedRecipient: Bw
              }), "needsRecipient" === Uw && (0, Aw.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: kw("store:pickRecipientFirst")
              }), "recharge" === Uw && Dw && (0, Aw.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === jw ? kw("store:endsInOneDay") : kw("store:endsInDays", {
                  days: jw
                })
              })]
            })]
          })]
        })
      })
    }
  },
  38852: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(1428);

    function Dw(ww) {
      let {
        title: Pw
      } = ww;
      return (0, Fw.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, Fw.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: Pw
        })
      })
    }
  },
  38889: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => aw
    });
    var Fw = Uw(76),
      Dw = Uw(756),
      uw = Uw(2078),
      jw = Uw(1527),
      pw = Uw(4248),
      ow = Uw(1943),
      Lw = Uw(3331),
      Kw = Uw(5198),
      tw = Uw(38809),
      ew = Uw(38813),
      Qw = Uw(38363),
      hw = Uw(2725),
      Ew = Uw(5263),
      Zw = Uw(38352),
      gw = Uw(4232),
      Ww = Uw(2758),
      nw = Uw(1428);

    function sw(ww) {
      let {
        giftName: Pw,
        onChooseRecipient: Uw
      } = ww;
      const {
        t: Fw
      } = (0, jw.F)();
      return Pw ? (0, nw.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Fw("store:giftFor", {
          name: Pw
        }),
        children: [Lw.c, " ", Fw("store:giftFor", {
          name: Pw
        })]
      }) : (0, nw.jsxs)("div", {
        ...(0, ow.ib)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Uw,
        children: [Lw.c, " ", Fw("store:chooseRecipient")]
      })
    }

    function aw(ww) {
      return (0, Ww.c)(Date.now()) ? (0, nw.jsx)(lw, {
        ...ww
      }) : (0, nw.jsx)(Aw, {
        ...ww
      })
    }

    function Aw(ww) {
      let {
        state: Pw,
        wearer: Uw,
        mode: Fw,
        giftName: uw,
        busy: ow,
        highlight: Lw,
        purchaseError: tw,
        onBack: hw,
        onChooseRecipient: Ew,
        onAct: Zw
      } = ww;
      const {
        t: Ww
      } = (0, jw.F)(), aw = (0, Qw.b)("gift" !== Fw);
      return (0, nw.jsx)(ew.d, {
        tierId: Dw.o.id,
        wearer: Uw,
        onBack: hw,
        recipient: "gift" === Fw && (0, nw.jsx)(sw, {
          giftName: uw,
          onChooseRecipient: Ew
        }),
        cta: (0, nw.jsx)(Kw.f, {
          state: Pw,
          item: "superRank",
          price: (0, gw.q)(Date.now()).price,
          busy: ow,
          highlight: Lw,
          onAct: Zw,
          onNeedRecipient: Ew
        }),
        afterCta: (0, nw.jsxs)(nw.Fragment, {
          children: [aw && (0, nw.jsx)("span", {
            className: "StoreTileNote",
            children: aw.text
          }), (null === aw || void 0 === aw ? void 0 : aw.manageUrl) && (0, nw.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: aw.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: ww => {
              (0, pw.g)(ww, aw.manageUrl)
            },
            children: Ww("payments:manageSubscription")
          }), tw && (0, nw.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Ww(tw)
          })]
        })
      })
    }

    function lw(ww) {
      let {
        state: Pw,
        daysLeft: Uw,
        wearer: pw,
        mode: ow,
        giftName: Lw,
        busy: Qw,
        highlight: Ww,
        purchaseError: aw,
        onBack: Aw,
        onChooseRecipient: lw,
        onAct: dw
      } = ww;
      const {
        t: Hw
      } = (0, jw.F)(), qw = Date.now(), Mw = "gift" !== ow, mw = Mw && "subscribed" === Pw, fw = Mw && !mw && "pending" !== Pw && (0, hw.subscriptionsSold)(), [Bw, zw] = (0, Fw.useState)(!0);
      return (0, nw.jsx)(ew.d, {
        tierId: Dw.e.id,
        wearer: pw,
        onBack: Aw,
        recipient: !Mw && (0, nw.jsx)(sw, {
          giftName: Lw,
          onChooseRecipient: lw
        }),
        cta: (0, nw.jsxs)(nw.Fragment, {
          children: ["recharge" === Pw && Uw > 0 && (0, nw.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: (0, tw.e)(Hw, Uw)
          }), fw && (0, nw.jsx)(Ew.d, {
            onOfferedChange: zw
          }), Mw && (0, nw.jsx)(Zw.b, {}), !mw && (0, uw.f)(Dw.e.id, qw) && (0, nw.jsx)(Kw.f, {
            state: Pw,
            item: "superRank",
            price: (0, gw.q)(qw).price,
            busy: Qw,
            highlight: Ww,
            quiet: fw && Bw,
            onAct: dw,
            onNeedRecipient: lw
          })]
        }),
        afterCta: aw && (0, nw.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Hw(aw)
        })
      })
    }
  },
  38813: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Aw,
      f: () => sw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(1527),
      pw = Uw(1538),
      ow = Uw(6515),
      Lw = Uw(1943),
      Kw = Uw(3002),
      tw = Uw(1853),
      ew = Uw(5990),
      Qw = Uw(4232),
      hw = Uw(5588),
      Ew = Uw(1428);

    function Zw(ww) {
      let {
        wearer: Pw
      } = ww;
      return (0, Ew.jsx)(hw.b, {
        className: "HyperRankShowcase",
        wearer: Pw,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var gw = Uw(5181),
      Ww = Uw(3264);
    const nw = Uw.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function sw() {
      (0, Ww.j)(nw, {
        lowPriority: !1
      })
    }

    function aw() {
      const {
        t: ww
      } = (0, jw.F)(), [Pw, Uw] = (0, uw.useState)("starting"), Fw = (0, uw.useRef)(null), Dw = (0, Kw.b)(), ew = (0, uw.useRef)(null), Qw = (0, uw.useCallback)((() => {
        const ww = Fw.current;
        null !== ww.error && ww.load();
        const Pw = ww.play();
        ew.current = Pw, Pw.catch((ww => {
          (0, ow.c)("Failed to play Super Rank video", ww), Dw.current && ew.current === Pw && Uw("failed")
        }))
      }), [Dw]);
      return (0, uw.useEffect)((() => {
        const ww = Fw.current;
        let Pw;

        function Uw() {
          clearTimeout(Pw), Pw = setTimeout(Qw, 3e3)
        }
        return Qw(), ww.addEventListener("ended", Uw), () => {
          clearTimeout(Pw), ww.removeEventListener("ended", Uw)
        }
      }), [Qw]), (0, Ew.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Ew.jsx)("video", {
          ref: Fw,
          src: `${pw.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: nw,
          muted: !0,
          playsInline: !0,
          controls: "playing" === Pw,
          onPlaying: () => {
            Uw("playing")
          },
          onError: () => {
            Uw("failed")
          }
        }), ("failed" === Pw || "loading" === Pw) && (0, Ew.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Ew.jsx)(Lw.g, {
            ariaLabel: ww("general:play"),
            loading: "loading" === Pw,
            onClick: () => {
              Uw("loading"), Qw()
            },
            touchPressOn: "pointerup",
            children: (0, Ew.jsx)(tw.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function Aw(ww) {
      let {
        tierId: Pw,
        wearer: Uw,
        onBack: Fw,
        cta: uw,
        recipient: pw,
        afterCta: ow
      } = ww;
      const {
        t: Kw
      } = (0, jw.F)(), tw = "hyper" === (0, Qw.l)(Pw).look;
      return (0, Ew.jsxs)("div", {
        className: Dw()("StoreSuperRankDetail", {
          StoreHyperRankDetail: tw
        }),
        children: [(0, Ew.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Ew.jsx)(Lw.e, {
            className: "StoreDetailBackButton",
            onClick: Fw,
            padBack: !0,
            showPress: !0,
            children: Kw("general:back")
          }), (0, Ew.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Ew.jsx)(Qw.g, {
              tierId: Pw
            })
          }), pw]
        }), (0, Ew.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [tw && (0, Ew.jsx)(Zw, {
            wearer: Uw
          }), !tw && (0, Ew.jsx)(aw, {}), (0, Ew.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [tw && (0, Ew.jsx)(gw.b, {}), !tw && (0, Ew.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Ew.jsx)(ew.d, {
                tierId: Pw
              })
            }), (0, Ew.jsxs)("div", {
              className: "StoreTileActions",
              children: [uw, ow]
            })]
          })]
        })]
      })
    }
  },
  38823: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw
    });
    const Fw = (0, Uw(76).createContext)(!1)
  },
  38797: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(7245),
      uw = Uw(978),
      jw = Uw(3135),
      pw = Uw(4753),
      ow = Uw(1869);
    const Lw = 2e3,
      Kw = 5e3,
      tw = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function ew(ww, Pw) {
      const [ew] = (0, Fw.useState)(jw.j), [Qw, hw] = (0, Fw.useState)(!1);
      ew && Pw && !Qw && hw(!0);
      const Ew = (0, ow.u)(),
        Zw = ew && Qw && ww && !Ew;
      (0, Fw.useEffect)((() => {
        if (!Zw) return;
        let ww = null,
          Pw = null,
          Fw = null;
        const jw = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, pw.getBillingClient)().purchaseUnderWay,
          ow = () => {
            var Uw;
            null === (Uw = Fw) || void 0 === Uw || Uw(), Fw = null, null !== ww && (clearTimeout(ww), ww = null), null !== Pw && (clearTimeout(Pw), Pw = null)
          },
          ew = () => {
            (0, Dw.p)(!1), (0, Dw.l)(!1), ow(), ww = setTimeout((() => {
              ww = null, Fw = (0, uw.d)((() => {
                Fw = null, jw() ? ew() : ((0, Dw.p)(!0), Pw = setTimeout((() => {
                  Pw = null, Fw = (0, uw.d)((() => {
                    Fw = null, jw() ? ew() : (0, Dw.l)(!0)
                  }))
                }), Kw - Lw), Promise.resolve().then((() => Uw(7234))).then((ww => {
                  ww.startBackgroundGameSetup()
                }), (ww => {
                  console.warn("Background game setup: its chunk failed to load", ww)
                })))
              }))
            }), Lw)
          };
        for (const Uw of tw) window.addEventListener(Uw, ew, {
          capture: !0,
          passive: !0
        });
        return ew(), () => {
          for (const ww of tw) window.removeEventListener(ww, ew, {
            capture: !0
          });
          ow(), (0, Dw.p)(!1), (0, Dw.l)(!1)
        }
      }), [Zw])
    }
  },
  38350: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(1020),
      Dw = Uw(4860),
      uw = Uw(6729),
      jw = Uw(6733);

    function pw() {
      var ww;
      return (0, Dw.c)(Fw.U, (null !== (ww = (0, jw.d)()) && void 0 !== ww ? ww : uw.j).settingsLine)
    }
  },
  38783: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(1428);

    function Dw() {
      return (0, Fw.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
  },
  38744: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1428);

    function jw(ww) {
      let {
        owned: Pw,
        total: Uw
      } = ww;
      return Uw <= 1 ? null : (0, uw.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Uw
        }, ((ww, Uw) => (0, uw.jsx)("span", {
          className: Dw()("TierPip", {
            Filled: Uw < Pw
          })
        }, Uw)))
      })
    }
  },
  38843: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(6345);

    function uw() {
      const [ww, Pw] = (0, Fw.useState)(!1);
      return (0, Fw.useLayoutEffect)((() => {
        let ww = !0;
        return (0, Dw.c)().then((() => {
          ww && Pw(!0)
        })), () => {
          ww = !1
        }
      }), []), ww
    }
  },
  38984: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      e: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(978);
    const uw = 2e3,
      jw = {
        display: "none"
      };

    function pw(ww) {
      const [Pw, Uw] = (0, Fw.useState)({
        show: ww,
        key: 0,
        hiddenKeys: []
      });
      Pw.show !== ww && Uw(ww ? {
        ...Pw,
        show: ww
      } : {
        show: ww,
        key: Pw.key + 1,
        hiddenKeys: [...Pw.hiddenKeys, Pw.key]
      });
      const jw = Pw.hiddenKeys.length > 0;
      return (0, Fw.useEffect)((() => {
        if (jw) return (0, Dw.d)((() => {
          Uw((ww => ({
            ...ww,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: uw
        })
      }), [jw]), ww ? {
        keys: [...Pw.hiddenKeys, Pw.key],
        shownKey: Pw.key
      } : {
        keys: Pw.hiddenKeys,
        shownKey: null
      }
    }
  },
  38757: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      h: () => jw,
      j: () => pw
    });
    var Fw = Uw(76);
    const Dw = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let uw = !1;

    function jw() {
      return !uw
    }

    function pw(ww, Pw) {
      const Uw = (0, Fw.useRef)(ww);
      Uw.current = ww, (0, Fw.useEffect)((() => {
        const ww = () => {
          uw = Uw.current, Pw(null)
        };
        return window.addEventListener("pointerdown", ww, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ww, {
            capture: !0
          }), uw = !1
        }
      }), [Pw])
    }
  },
  38543: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => hw
    });
    var Fw = Uw(1527),
      Dw = Uw(9697),
      uw = Uw(12418),
      jw = Uw(38552),
      pw = Uw(1428);
    const ow = {
        color: 16777215,
        name: "white"
      },
      Lw = {
        color: 0,
        name: "black"
      },
      Kw = [ow, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, Lw],
      tw = [Lw, ow];

    function ew(ww) {
      return `${ww} px`
    }

    function Qw(ww) {
      return `${ww}%`
    }

    function hw(ww) {
      let {
        settings: Pw,
        onChange: Uw
      } = ww;
      const {
        t: ow
      } = (0, Fw.F)(), Lw = (ww, Fw) => {
        Uw((0, jw.w)(Pw, ww, Fw))
      }, hw = function(ww, Uw) {
        let Fw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ew;
        const {
          min: uw,
          max: ow,
          step: Kw
        } = jw.d[ww];
        return (0, pw.jsx)(Dw.j, {
          name: Uw,
          min: uw,
          max: ow,
          step: Kw,
          initValue: Pw[ww],
          format: Fw,
          onChange: Pw => {
            Lw(ww, Pw)
          }
        }, ww)
      }, Ew = (ww, Uw, Fw) => (0, pw.jsx)(uw.e, {
        label: ww,
        value: (0, jw.m)(Pw[Uw]),
        swatches: Fw.map((ww => {
          let {
            color: Pw,
            name: Uw
          } = ww;
          return {
            colour: (0, jw.m)(Pw),
            label: ow(`crosshairSettings:color_${Uw}`)
          }
        })),
        customLabel: ow("crosshairSettings:customColor"),
        onChange: ww => {
          const Pw = (0, jw.r)(ww);
          null !== Pw && Lw(Uw, Pw)
        }
      }), Zw = ["lines", "dot", "circle"].filter((ww => Pw[ww])), gw = (ww, Uw, Fw) => (0, pw.jsx)(Dw.e, {
        label: Uw,
        checked: Pw[ww],
        disabled: 1 === Zw.length && Zw[0] === ww,
        circleInfoText: Fw,
        onClick: Pw => {
          Lw(ww, Pw)
        }
      }, ww), Ww = "shapes" === Pw.style;
      return (0, pw.jsxs)(pw.Fragment, {
        children: [(0, pw.jsx)(Dw.f, {
          label: ow("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: ow("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: ow("crosshairSettings:styleShapes")
          }],
          value: Pw.style,
          onChange: ww => {
            Lw("style", ww)
          }
        }), Ew(ow("crosshairSettings:color"), "color", Kw), hw("opacity", ow("crosshairSettings:opacity"), Qw), !Ww && hw("size", ow("crosshairSettings:size"), Qw), Ww && (0, pw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [gw("lines", ow("crosshairSettings:lines")), Pw.lines && hw("lineLength", ow("crosshairSettings:lineLength")), Pw.lines && hw("lineThickness", ow("crosshairSettings:lineThickness")), Pw.lines && hw("gap", ow("crosshairSettings:gap")), Pw.lines && gw("tStyle", ow("crosshairSettings:tStyle"))]
        }), Ww && (0, pw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [gw("dot", ow("crosshairSettings:dot")), Pw.dot && hw("dotSize", ow("crosshairSettings:dotSize"))]
        }), Ww && (0, pw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [gw("circle", ow("crosshairSettings:circle")), Pw.circle && hw("circleRadius", ow("crosshairSettings:circleRadius")), Pw.circle && hw("circleThickness", ow("crosshairSettings:circleThickness"))]
        }), (0, pw.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [hw("outline", ow("crosshairSettings:outline"), (ww => ww > 0 ? ew(ww) : ow("crosshairSettings:off"))), Pw.outline > 0 && Ew(ow("crosshairSettings:outlineColor"), "outlineColor", tw)]
        }), gw("growOnClick", ow("crosshairSettings:growOnClick")), Ww && gw("forGuns", ow("crosshairSettings:forGuns"), ow("crosshairSettings:forGunsInfo"))]
      })
    }
  },
  38558: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => sw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(97),
      pw = Uw(18),
      ow = Uw(1612),
      Lw = Uw(1527),
      Kw = Uw(1597),
      tw = Uw(1943),
      ew = Uw(1853),
      Qw = Uw(38565),
      hw = Uw(38569),
      Ew = Uw(38543),
      Zw = Uw(38586),
      gw = Uw(38574),
      Ww = Uw(1428);
    const nw = "crosshairFullScreen";

    function sw(ww) {
      let {
        settings: Pw,
        touch: Uw,
        backdrop: Fw,
        onBackdrop: sw,
        inGame: aw,
        onChange: Aw,
        onClose: lw
      } = ww;
      const {
        t: dw
      } = (0, Lw.F)(), Hw = (0, uw.useRef)(null);
      (0, ow.r)("popup", Hw, lw),
      function(ww) {
        const Pw = (0, uw.useRef)(ww);
        Pw.current = ww, (0, uw.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [nw]: !0
          }, "");
          let ww = !1;
          const Uw = () => {
            ww = !0, Pw.current()
          };
          return window.addEventListener("popstate", Uw), () => {
            var Pw;
            window.removeEventListener("popstate", Uw), !ww && null !== (Pw = window.history.state) && void 0 !== Pw && Pw[nw] && window.history.back()
          }
        }), [])
      }(lw);
      const qw = (0, uw.useRef)(lw);
      qw.current = lw, (0, uw.useEffect)((() => {
        function ww(ww) {
          "Escape" === ww.key && (ww.stopPropagation(), qw.current())
        }
        return window.addEventListener("keydown", ww, !0), () => {
          window.removeEventListener("keydown", ww, !0)
        }
      }), []);
      const Mw = (0, Zw.h)(Pw, ".CrosshairFullScreenPanel"),
        [mw, fw] = (0, uw.useState)(!0),
        Bw = mw && aw;
      (0, uw.useEffect)((() => {
        if (Bw) return pw.d.set({
          crosshairGameView: !0
        }), () => {
          pw.d.set({
            crosshairGameView: !1
          })
        }
      }), [Bw]);
      const [zw, Yw] = (0, uw.useState)(!0);
      return (0, jw.createPortal)((0, Ww.jsxs)("div", {
        ref: Hw,
        className: "CrosshairFullScreen",
        style: Bw ? void 0 : (0, Qw.g)(Fw),
        ...Mw.handlers,
        children: [(0, Ww.jsx)(gw.b, {
          settings: Pw,
          touch: Uw,
          inEditor: !0,
          ...Mw.view
        }), (0, Ww.jsxs)(Kw.d, {
          level: 2,
          className: Dw()("CrosshairFullScreenPanel", {
            Collapsed: !zw
          }),
          children: [(0, Ww.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Ww.jsx)(hw.b, {
              backdrop: Fw,
              onChange: ww => {
                fw(!1), sw(ww)
              },
              game: aw ? {
                selected: Bw,
                onSelect: () => {
                  fw(!0)
                }
              } : void 0
            }), (0, Ww.jsx)(tw.W, {
              className: "CrosshairPanelToggle",
              ariaLabel: dw(zw ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Yw(!zw)
              },
              children: (0, Ww.jsx)(ew.b, {
                name: zw ? "caret-up" : "pen"
              })
            }), (0, Ww.jsx)(tw.g, {
              className: "CrosshairFullScreenDone",
              onClick: lw,
              padDefaultFocus: !0,
              children: dw("crosshairSettings:done")
            })]
          }), zw && (0, Ww.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Ww.jsx)(hw.e, {
              settings: Pw,
              touch: Uw,
              backdrop: Fw,
              onChange: Aw
            }), (0, Ww.jsx)(Ew.e, {
              settings: Pw,
              onChange: Aw
            })]
          })]
        })]
      }), document.body)
    }
  },
  38569: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ew,
      e: () => Zw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(1853),
      pw = Uw(38565),
      ow = Uw(38552);

    function Lw(ww) {
      return Object.freeze({
        ...ow.h,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ww
      })
    }
    const Kw = [{
        id: "default",
        settings: ow.h
      }, {
        id: "cross",
        settings: Lw({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Lw({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: Lw({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Lw({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Lw({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Lw({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Lw({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      tw = ["growOnClick", "forGuns"];
    var ew = Uw(38574),
      Qw = Uw(1428);

    function hw(ww) {
      let {
        label: Pw,
        selected: Uw,
        onClick: Fw,
        className: uw,
        style: jw,
        children: pw
      } = ww;
      return (0, Qw.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Uw,
        title: Pw,
        "aria-label": Pw,
        "data-pad-focusable": !0,
        className: Dw()("CrosshairBackdropSwatch", uw, {
          Selected: Uw
        }),
        style: jw,
        onClick: Fw,
        children: pw
      })
    }

    function Ew(ww) {
      let {
        backdrop: Pw,
        onChange: Uw,
        game: Fw
      } = ww;
      const {
        t: Dw
      } = (0, uw.F)();
      return (0, Qw.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Dw("crosshairSettings:background"),
        children: [Fw && (0, Qw.jsx)(hw, {
          label: Dw("crosshairSettings:bg_game"),
          selected: Fw.selected,
          onClick: Fw.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Qw.jsx)(jw.b, {
            name: "cube"
          })
        }), pw.d.map((ww => (0, Qw.jsx)(hw, {
          label: Dw(`crosshairSettings:bg_${ww}`),
          selected: !(null !== Fw && void 0 !== Fw && Fw.selected) && ww === Pw,
          style: (0, pw.g)(ww),
          onClick: () => {
            Uw(ww)
          }
        }, ww)))]
      })
    }

    function Zw(ww) {
      let {
        settings: Pw,
        touch: Uw,
        backdrop: Fw,
        onChange: jw
      } = ww;
      const {
        t: Lw
      } = (0, uw.F)(), hw = function(ww) {
        var Pw;
        return null !== (Pw = Kw.find((Pw => (0, ow.t)(Pw.settings, ww, tw)))) && void 0 !== Pw ? Pw : null
      }(Pw);
      return (0, Qw.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Lw("crosshairSettings:presets"),
        children: Kw.map((ww => {
          const uw = (null === hw || void 0 === hw ? void 0 : hw.id) === ww.id;
          return (0, Qw.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": uw,
            "data-pad-focusable": !0,
            className: Dw()("CrosshairPreset", {
              Selected: uw
            }),
            onClick: () => {
              jw(function(ww, Pw) {
                return {
                  ...Pw.settings,
                  growOnClick: ww.growOnClick,
                  forGuns: ww.forGuns
                }
              }(Pw, ww))
            },
            children: [(0, Qw.jsx)("div", {
              className: "CrosshairPresetStage",
              style: (0, pw.g)(Fw),
              children: (0, Qw.jsx)(ew.b, {
                settings: ww.settings,
                touch: Uw,
                inPreview: !0
              })
            }), (0, Qw.jsx)("div", {
              className: "CrosshairPresetName",
              children: Lw(`crosshairSettings:preset_${ww.id}`)
            })]
          }, ww.id)
        }))
      })
    }
  },
  38591: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Qw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(1527),
      pw = Uw(5399),
      ow = Uw(1853),
      Lw = Uw(1943),
      Kw = Uw(2289),
      tw = Uw(38599),
      ew = Uw(1428);

    function Qw(ww) {
      let {
        settings: Pw,
        onChange: Uw
      } = ww;
      const {
        t: Fw
      } = (0, jw.F)(), Qw = (0, tw.d)(Pw), [hw, Ew] = (0, pw.h)(), [Zw, gw] = (0, uw.useState)(!1), Ww = (0, uw.useRef)(null), [nw, sw] = (0, pw.h)(), [aw, Aw] = (0, uw.useState)(!1);
      return (0, ew.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, ew.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, ew.jsxs)(Lw.W, {
            className: Dw()("CrosshairCopy", {
              ActiveSecondaryButton: hw
            }),
            onClick: () => {
              (0, pw.e)(Qw, {
                useShareSheet: !1,
                onOutcome: ww => {
                  gw("failed" === ww), "copied" === ww && Ew()
                }
              })
            },
            children: [(0, ew.jsx)(ow.b, {
              name: hw ? "check" : "copy"
            }), " ", Fw(hw ? "general:copied" : "crosshairSettings:copy")]
          }), (0, ew.jsx)(Kw.e, {
            className: "CrosshairPaste",
            domRef: Ww,
            ariaLabel: Fw("crosshairSettings:paste"),
            placeholderText: Fw("crosshairSettings:paste"),
            onValueChange: ww => {
              const Pw = (0, tw.c)(ww);
              Aw(!Pw && ww.trim().length >= tw.b), Pw && (Uw(Pw), Ww.current.value = "", sw())
            }
          })]
        }), Zw && (0, ew.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: Qw,
          "aria-label": Fw("crosshairSettings:copy"),
          onFocus: ww => {
            ww.currentTarget.select()
          }
        }), (0, ew.jsxs)("div", {
          "aria-live": "polite",
          children: [aw && (0, ew.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Fw("crosshairSettings:pasteInvalid")
          }), nw && !aw && (0, ew.jsx)("div", {
            className: "CrosshairShareNote",
            children: Fw("crosshairSettings:applied")
          })]
        })]
      })
    }
  },
  38586: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => hw,
      h: () => Qw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(2279),
      pw = Uw(1597),
      ow = Uw(38565),
      Lw = Uw(38574),
      Kw = Uw(1428);
    const tw = 6,
      ew = 600;

    function Qw(ww, Pw) {
      const [Uw, Fw] = (0, uw.useState)(!1), Dw = () => {
        Fw(!1)
      }, [pw, ow] = (0, uw.useState)(!1), Lw = (0, uw.useRef)({
        growOnClick: ww.growOnClick,
        forGuns: ww.forGuns
      });
      (0, uw.useEffect)((() => {
        const Pw = Lw.current;
        Lw.current = {
          growOnClick: ww.growOnClick,
          forGuns: ww.forGuns
        }, (ww.growOnClick && !Pw.growOnClick || ww.forGuns && !Pw.forGuns) && ow(!0)
      }), [ww.growOnClick, ww.forGuns]), (0, uw.useEffect)((() => {
        if (!pw) return;
        const ww = setTimeout((() => {
          ow(!1)
        }), ew);
        return () => {
          clearTimeout(ww)
        }
      }), [pw]);
      const Kw = Uw || pw;
      return {
        view: {
          pressed: Kw,
          spread: Kw && ww.forGuns && !ww.growOnClick ? tw : 0
        },
        handlers: {
          onPointerDown: ww => {
            !ww.target.closest(Pw) && (0, jw.b)(ww.currentTarget, ww.pointerId) && Fw(!0)
          },
          onPointerUp: Dw,
          onPointerCancel: Dw,
          onLostPointerCapture: Dw
        }
      }
    }

    function hw(ww) {
      let {
        settings: Pw,
        touch: Uw,
        backdrop: Fw,
        className: uw,
        children: jw,
        label: tw
      } = ww;
      const ew = Qw(Pw, ".CrosshairStageControls");
      return (0, Kw.jsxs)(pw.d, {
        level: 2,
        className: Dw()("CrosshairStage", uw),
        style: (0, ow.g)(Fw),
        ...ew.handlers,
        children: [(0, Kw.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": tw,
          children: (0, Kw.jsx)(Lw.b, {
            settings: Pw,
            touch: Uw,
            inPreview: !0,
            ...ew.view
          })
        }), jw]
      })
    }
  },
  38565: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      g: () => Kw
    });
    var Fw = Uw(7362),
      Dw = Uw(7477),
      uw = Uw(7517),
      jw = Uw(7531);
    const pw = ["sky", "grass", "stone", "sand", "snow", "night"],
      ow = "4rem";

    function Lw(ww) {
      return {
        backgroundImage: `url(${ww})`,
        backgroundSize: `${ow} ${ow}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Kw(ww) {
      return {
        ...(() => {
          switch (ww) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Lw(Fw);
            case "stone":
              return Lw(Dw);
            case "sand":
              return Lw(uw);
            case "snow":
              return Lw(jw);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }
  },
  38718: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = (0, Uw(76).createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }))
  },
  38454: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow
    });
    var Fw = Uw(2683),
      Dw = Uw(1527),
      uw = Uw(12337),
      jw = Uw(38459),
      pw = Uw(1428);

    function ow() {
      const {
        t: ww
      } = (0, Dw.F)();
      return (0, Fw.i)("localPlayerAlive") ? (0, pw.jsx)(uw.e, {
        icon: "camera-alt",
        title: ww("screenshotMode:title"),
        sub: ww("screenshotMode:entrySub"),
        onClick: jw.f
      }) : null
    }
  },
  38361: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(4765),
      Dw = Uw(756),
      uw = Uw(166);

    function jw(ww, Pw, Uw) {
      const jw = Dw.l[(0, Dw.j)(Dw.l, Pw)],
        pw = void 0 === jw ? void 0 : (0, uw.e)(ww.entitlements, jw.entitlementId);
      return void 0 === pw || null === pw.expiresAt || (0, Fw.c)(pw) <= Uw ? null : pw.willRenew && null === pw.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(pw.expiresAt, Uw)
      } : {
        renews: !1,
        at: (0, Fw.c)(pw)
      }
    }
  },
  38358: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => tw,
      h: () => Kw,
      k: () => Lw,
      m: () => pw
    });
    var Fw = Uw(4765),
      Dw = Uw(2743),
      uw = Uw(1161),
      jw = Uw(4753);
    const pw = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function ow(ww, Pw) {
      return null !== Pw && void 0 !== Pw ? Pw : Fw.g[ww]
    }

    function Lw(ww, Pw) {
      const Uw = Object.values(ww.subscriptions).find((ww => ww.store === Pw && !(0, Fw.f)(ww.status)));
      return void 0 === Uw ? null : ow(Pw, Uw.managementUrl)
    }

    function Kw(ww, Pw) {
      let {
        store: Uw,
        managementUrl: uw
      } = ww;
      if (!(0, Fw.d)(Uw)) return null;
      return {
        store: Uw,
        url: Uw === Pw || !(0, Dw.e)(Pw) ? ow(Uw, uw) : null
      }
    }
    async function tw() {
      try {
        return function(ww) {
          const Pw = new Map;
          for (const {
              store: Uw,
              status: Dw,
              autoRenewStatus: uw,
              managementUrl: jw
            }
            of Object.values(ww.subscriptions)) !(0, Fw.d)(Uw) || (0, Fw.f)(Dw) || "willNotRenew" === uw || Pw.has(Uw) || Pw.set(Uw, ow(Uw, jw));
          return Array.from(Pw, (ww => {
            let [Pw, Uw] = ww;
            return {
              store: Pw,
              managementUrl: Uw
            }
          }))
        }(await (0, uw.n)((0, jw.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (ww) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", ww), null
      }
    }
  },
  38363: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => hw
    });
    var Fw = Uw(76),
      Dw = Uw(4765),
      uw = Uw(472),
      jw = Uw(1455),
      pw = Uw(4672),
      ow = Uw(2180),
      Lw = Uw(1527),
      Kw = Uw(2725),
      tw = Uw(4832),
      ew = Uw(38361),
      Qw = Uw(38358);

    function hw(ww) {
      const {
        t: Pw,
        selectedLanguage: Uw
      } = (0, Lw.F)(), {
        userContext: hw
      } = (0, jw.b)(), {
        superRankInfo: Ew
      } = hw, Zw = (0, Kw.usePurchasesAllowed)(), gw = ww && ((0, uw.Cc)(Ew) || hw.ranksMayChange) && Zw, {
        accountId: Ww,
        data: nw
      } = (0, pw.i)(tw.d, gw);
      if ((0, Fw.useEffect)((() => {
          if (gw) return tw.d.watchAccount(), ow.d.addRefetchListener("billing", ((ww, Pw) => {
            "reconnected" === ww ? tw.d.refreshAfterReconnect(Pw) : tw.d.refresh()
          }))
        }), [gw]), !gw || !(0, uw.Cc)(Ew) || null === nw || Ww !== hw.whamm) return null;
      const sw = (0, ew.d)(nw, Ew.tier, Date.now());
      if (null === sw) return null;
      const aw = sw.renews ? "store:renewsOn" : "store:endsOn",
        Aw = (0, Lw.g)(Uw.code, aw, sw.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        lw = (0, Kw.getBillingStore)(),
        dw = null !== lw && (0, Dw.d)(lw) ? (0, Qw.k)(nw, lw) : null;
      return {
        text: Pw(aw, {
          date: Aw
        }),
        manageUrl: dw
      }
    }
  },
  38765: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = (0, Uw(1885).i)((ww => ww.PadLobbyShortcuts))
  },
  38262: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => oP,
      e: () => uw,
      g: () => jw,
      h: () => Dw,
      i: () => KP,
      l: () => ow,
      p: () => pP,
      s: () => EP
    });
    const Fw = "/index/player-report/submit",
      Dw = ["bug", "feedback"],
      uw = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      jw = ["idea", "balance", "like", "dislike", "other"],
      pw = {
        bug: uw,
        feedback: jw
      },
      ow = ["minor", "moderate", "urgent"];
    const Lw = 10,
      Kw = 1e3,
      tw = ["image/png", "image/jpeg", "image/webp"],
      ew = [...tw, "video/mp4", "video/webm"],
      Qw = 10485760,
      hw = 5,
      Ew = 2;
    const Zw = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      gw = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Ww = Uw(38271),
      nw = Uw(776),
      sw = Uw(1555),
      aw = Uw(1538),
      Aw = Uw(1462);
    const lw = 1024 * Number.parseInt("32KB", 10),
      dw = 4096,
      Hw = 512,
      qw = ["recentErrors", "deviceLines"];

    function Mw(ww) {
      var Pw;
      return (new TextEncoder).encode(null !== (Pw = JSON.stringify(ww)) && void 0 !== Pw ? Pw : "").length
    }

    function mw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ww, Pw;
          const Uw = null !== (ww = null === (Pw = Aw.userContextManager.peekCurrentUserContext()) || void 0 === Pw ? void 0 : Pw.getMetricsCookies()) && void 0 !== ww ? ww : null;
          return lw - (null === Uw ? dw : Mw(Uw) + Hw)
        }(),
        Uw = ww;
      for (const Fw of qw) {
        if (Mw(Uw) <= Pw) break;
        const ww = {
          ...Uw.context
        };
        delete ww[Fw], Uw = {
          ...Uw,
          context: ww
        }
      }
      return Uw
    }
    var fw = Uw(802),
      Bw = Uw(448),
      zw = Uw(1980),
      Yw = Uw(2308),
      Sw = Uw(5975),
      iw = Uw(2464),
      kw = Uw(1784),
      xw = Uw(1248),
      Gw = Uw(868),
      vw = Uw(1577);
    async function Cw(ww, Pw) {
      let Uw;
      const Fw = new Promise((ww => {
        Uw = setTimeout((() => {
          ww(!1)
        }), Pw)
      }));
      try {
        return await Promise.race([ww.then((() => !0)), Fw])
      } finally {
        clearTimeout(Uw)
      }
    }
    var yw = Uw(1235),
      Rw = Uw(1790),
      Ow = Uw(38264),
      Tw = Uw(2432);
    const Jw = 1500,
      Vw = 300,
      rw = "private";
    async function Iw(ww) {
      const Pw = Zw,
        Fw = (0, xw.g)(),
        Dw = {
          build: "" === Fw ? String(fw.d) : `${fw.d}+${Fw}`,
          client: iw.m.client,
          site: Gw.siteUsed,
          userAgent: navigator.userAgent.slice(0, Pw.userAgentLength),
          language: vw.i.get().getCurrentLanguageCode()
        },
        uw = (0, yw.peekVisitSessionId)();
      null !== uw && (Dw.visitSessionId = uw);
      const jw = (0, zw.e)().route.slice(0, Pw.routeLength);
      "" !== jw && (Dw.route = jw), Dw.viewport = (0, Ow.c)().slice(0, Pw.stringLength);
      const pw = (0, Sw.h)();
      null !== pw && (Dw.replayRecordingId = pw);
      const ow = Yw.appBridge.appHello;
      if (ow) {
        Dw.app = {
          platform: ow.platform
        };
        const ww = [ow.appVersion, "" === ow.build ? "" : `(${ow.build})`].filter(Boolean).join(" ");
        "" !== ww && (Dw.app.version = ww.slice(0, Pw.stringLength))
      }
      const Lw = (0, Rw.l)();
      null !== Lw.renderBackend && (Dw.renderBackend = Lw.renderBackend.slice(0, Pw.stringLength));
      const Kw = (0, kw.e)();
      if (null !== Kw.gameNameWithVariation) {
        Dw.game = Kw.gameNameWithVariation, null !== Kw.lobbyName && (Dw.lobby = (0, Bw.I)(Kw.lobbyName) ? String(Kw.lobbyName) : rw);
        const ww = function(ww) {
          if (null !== ww) try {
            return new URL(ww).host || void 0
          } catch {
            return
          }
        }(Kw.websocketUrl);
        void 0 !== ww && (Dw.serverId = ww.slice(0, Pw.stringLength)), null !== Lw.fps && (Dw.fps = Math.round(10 * Lw.fps) / 10), null !== Lw.pingMs && (Dw.pingMs = Math.round(Lw.pingMs))
      } else void 0 !== ww && "" !== ww && (Dw.game = ww.slice(0, Pw.stringLength));
      const tw = function() {
        const ww = Zw.recentErrorFieldLength;
        return (0, Tw.p)().slice(-Zw.recentErrors).map((Pw => {
          let {
            atMs: Uw,
            kind: Fw,
            code: Dw,
            message: uw,
            fingerprint: jw
          } = Pw;
          const pw = {
            atMs: Math.round(Uw),
            kind: Fw.slice(0, ww),
            code: Dw.slice(0, ww),
            message: uw
          };
          return null !== jw && (pw.fingerprint = jw), pw
        }))
      }();
      tw.length > 0 && (Dw.recentErrors = tw);
      const ew = await async function() {
        let ww;
        return await Cw((async () => {
          const Pw = await Uw.e(39).then((() => Uw(9742)));
          await Cw(Pw.clientHintsRead, Vw), ww = Pw.debugDeviceLines().slice(0, Zw.deviceLines).map((ww => ww.slice(0, Zw.deviceLineLength)))
        })().catch((ww => {
          console.warn("The player report's device lines didn't load", ww)
        })), Jw), ww
      }();
      return void 0 !== ew && (Dw.deviceLines = ew), Dw
    }
    var Xw = Uw(1020),
      Nw = Uw(1739);
    let bw = null,
      wP = !1,
      PP = null,
      UP = 0;
    const FP = 6e4,
      DP = new Set;

    function uP() {
      return !0 === bw && !wP
    }

    function jP() {
      for (const Pw of [...DP]) try {
        Pw()
      } catch (ww) {
        console.warn("A player report listener threw", ww)
      }
    }

    function pP() {
      return null !== PP || null !== bw || performance.now() < UP || (PP = (0, Nw.f)(Xw.D).catch((ww => (console.warn("The player reports flag couldn't be read", ww), null))).then((ww => {
        if (PP = null, null === ww) return void(UP = performance.now() + FP);
        const Pw = uP();
        bw = ww, uP() !== Pw && jP()
      }))), uP()
    }

    function oP(ww) {
      return DP.add(ww), () => {
        DP.delete(ww)
      }
    }

    function LP(ww) {
      const {
        maxAttachments: Pw,
        contentTypes: Uw
      } = function(ww) {
        return ww ? {
          maxAttachments: Ew,
          contentTypes: tw
        } : {
          maxAttachments: hw,
          contentTypes: ew
        }
      }(ww);
      return {
        maxFiles: Pw,
        contentTypes: Uw,
        maxFileBytes: Qw,
        minTextLength: Lw,
        maxTextLength: Kw
      }
    }

    function KP() {
      return LP(function() {
        var ww;
        const Pw = null === (ww = Aw.userContextManager.peekCurrentUserContext()) || void 0 === ww ? void 0 : ww.signedInAccountId();
        return void 0 === Pw || null === Pw
      }())
    }

    function tP(ww, Pw) {
      let {
        kind: Uw,
        category: Fw,
        severity: Dw,
        text: uw,
        files: jw
      } = ww;
      if (!(Uw in pw)) return "invalid";
      if (!pw[Uw].includes(Fw)) return "badCategory";
      if (! function(ww, Pw) {
          return void 0 === Pw || null === Pw ? "bug" !== ww : ow.includes(Pw)
        }(Uw, Dw)) return "badSeverity";
      if (uw.length < Pw.minTextLength) return "textTooShort";
      if (uw.length > Pw.maxTextLength) return "textTooLong";
      if (jw.length > Pw.maxFiles) return "tooManyAttachments";
      for (const pw of jw) {
        if (!Pw.contentTypes.includes(pw.type)) return "attachmentTypeNotAllowed";
        if (pw.size < 1) return "invalid";
        if (pw.size > Pw.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function eP(ww, Pw) {
      const Uw = new Set,
        Fw = new Set;
      return await Promise.all(ww.map((async ww => {
        const Dw = Pw[ww.index];
        void 0 === Dw || Fw.has(ww.index) || (Fw.add(ww.index), await async function(ww, Pw) {
          try {
            const Uw = await fetch(ww.uploadUrl, {
                method: "PUT",
                headers: ww.headers,
                body: Pw,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, sw.t)(Ww.t + (0, Ww.w)(Pw.size))
              }),
              Fw = Uw.ok || 412 === Uw.status;
            return Fw || console.warn(`A player report attachment's upload was answered ${Uw.status}`), Fw
          } catch (Uw) {
            return console.warn("A player report attachment didn't upload", Uw instanceof Error ? Uw.name : ""), !1
          }
        }(ww, Dw) && Uw.add(ww.index))
      }))), Pw.flatMap(((ww, Pw) => Uw.has(Pw) ? [] : [Pw]))
    }

    function QP(ww) {
      if (!(ww instanceof nw.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ww.httpCode) {
        const Pw = ww.responseBody,
          Uw = function(ww) {
            return "string" === typeof ww && gw.includes(ww)
          }(null === Pw || void 0 === Pw ? void 0 : Pw.reason) ? Pw.reason : "invalid";
        return "disabled" === Uw ? (function() {
          const ww = uP();
          wP = !0, ww && jP()
        }(), {
          ok: !1,
          reason: Uw
        }) : "rateLimited" === Uw ? {
          ok: !1,
          reason: Uw
        } : {
          ok: !1,
          reason: "refused",
          refusal: Uw
        }
      }
      return 429 === ww.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === ww.httpCode || 400 === ww.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function hP(ww) {
      return (0, Aw.postJsonWithMetricsCookiesAndJsonResponse)(`${aw.clientSideServerUrls.indexUrl}${Fw}`, ww, {
        retries: 0
      })
    }
    async function EP(ww) {
      try {
        if (!1 === bw || wP) return {
          ok: !1,
          reason: "disabled"
        };
        const Uw = {
            ...ww,
            text: ww.text.trim(),
            files: [...ww.files]
          },
          Fw = tP(Uw, KP());
        if (null !== Fw) return {
          ok: !1,
          reason: "refused",
          refusal: Fw
        };
        const Dw = Uw.files.map((ww => ({
            contentType: ww.type,
            byteLength: ww.size
          }))),
          uw = await Iw(Uw.game).catch((ww => (console.warn("A player report's context couldn't be read", ww), {}))),
          jw = {
            kind: Uw.kind,
            category: Uw.category,
            text: Uw.text,
            attachments: Dw,
            context: uw
          };
        let pw;
        void 0 !== Uw.severity && (jw.severity = Uw.severity);
        try {
          pw = await async function(ww) {
            const Pw = mw(ww);
            try {
              return await hP(Pw)
            } catch (Uw) {
              const Fw = mw(ww, 0);
              if (!(Uw instanceof nw.d) || 413 !== Uw.httpCode || JSON.stringify(Fw) === JSON.stringify(Pw)) throw Uw;
              return await hP(Fw)
            }
          }(jw)
        } catch (Pw) {
          return QP(Pw)
        }
        const ow = !0 === pw.attachmentsRefused,
          Lw = ow ? [] : await eP(Array.isArray(pw.uploads) ? pw.uploads : [], Uw.files);
        return {
          ok: !0,
          reportId: String(pw.reportId),
          attachmentsFailed: Lw.length,
          attachmentsRefused: ow
        }
      } catch (Uw) {
        return console.warn("A player report couldn't be sent", Uw instanceof Error ? Uw.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
  },
  38264: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Lw,
      c: () => Kw
    });
    var Fw = Uw(1927);

    function Dw(ww, Pw) {
      const Uw = 10 ** Pw;
      return Math.round(ww * Uw) / Uw
    }

    function uw(ww, Pw) {
      return `${Dw(ww,1)}x${Dw(Pw,1)}`
    }

    function jw(ww, Pw, Uw, Fw) {
      return `${uw(ww,Pw)}+${Dw(Uw,1)}+${Dw(Fw,1)}`
    }

    function pw() {
      var ww, Pw;
      const Uw = [`inner ${uw(window.innerWidth,window.innerHeight)}`, `screen ${uw(window.screen.width,window.screen.height)}`],
        pw = window.visualViewport;
      pw && Uw.push(`visual ${jw(pw.width,pw.height,pw.offsetLeft,pw.offsetTop)}@${Dw(pw.scale,2)}`), Uw.push(`dpr ${Dw(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Fw.s)() ? "yes" : "no"));
      const ow = null === (ww = window.screen.orientation) || void 0 === ww ? void 0 : ww.type;
      ow && Uw.push(`orientation ${ow}`);
      const Lw = null !== (Pw = document.getElementById("wasm-game-canvas")) && void 0 !== Pw ? Pw : document.getElementById("noa-canvas");
      if (Lw) {
        const ww = Lw.getBoundingClientRect(),
          Pw = "hidden" === getComputedStyle(Lw).visibility ? " hidden" : "";
        Uw.push(`canvas ${jw(ww.width,ww.height,ww.left,ww.top)}${Pw}`)
      } else Uw.push("canvas none");
      return Uw.join(" ")
    }
    let ow = null;

    function Lw() {
      try {
        ow = pw()
      } catch (ww) {
        ow = null, console.warn("The player report's viewport wasn't read", ww)
      }
    }

    function Kw() {
      var ww;
      return null !== (ww = ow) && void 0 !== ww ? ww : pw()
    }
  },
  38751: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => Qw,
      C: () => ew,
      D: () => ow,
      F: () => Kw,
      G: () => Ww,
      b: () => uw,
      f: () => Dw,
      i: () => pw,
      j: () => tw,
      l: () => Lw,
      o: () => jw,
      p: () => Ew,
      t: () => Zw,
      x: () => nw
    });
    var Fw = Uw(472);
    const Dw = "bedwarsHud:",
      uw = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function jw(ww) {
      if ("" !== ww) return {
        "--team": (0, Fw.U)(ww),
        "--teamText": (0, Fw.Y)(ww)
      }
    }

    function pw(ww) {
      return `${(0,Fw.Q)(ww)} Bed`
    }

    function ow(ww) {
      const Pw = /^_?(\w+) Bed$/.exec(ww);
      return Pw ? (0, Fw.G)(Pw[1]) : null
    }

    function Lw(ww, Pw) {
      return ww(`${Dw}team_${Pw}`)
    }

    function Kw(ww, Pw) {
      return [...ww.filter((ww => {
        let [Uw] = ww;
        return Uw === Pw
      })), ...ww.filter((ww => {
        let [Uw] = ww;
        return Uw !== Pw
      }))]
    }

    function tw(ww, Pw) {
      return ww(`${Dw}phase_${Pw}`)
    }

    function ew(ww) {
      switch (ww) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function Qw(ww) {
      return "slowerRespawns" === ww ? "hourglass" : "shield-halved"
    }
    const hw = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Ew(ww, Pw, Uw) {
      return hw.has(Pw) ? ww(`${Dw}upgrade_${Pw}`, {
        level: (0, Fw.I)(Uw)
      }) : ww("alarm" === Pw && Uw >= 2 ? `${Dw}upgrade_recallAlarm` : `${Dw}upgrade_${Pw}`)
    }

    function Zw(ww) {
      return ww.chest ? null : uw.map((Pw => {
        let Uw = 0;
        for (const Dw of ww.player) {
          var Fw;
          if ((null === Dw || void 0 === Dw ? void 0 : Dw.name) === Pw) Uw += null !== (Fw = Dw.amount) && void 0 !== Fw ? Fw : 1
        }
        return Uw
      })).join(",")
    }

    function gw(ww) {
      return ww.split(",").map(Number)
    }

    function Ww(ww, Pw) {
      const Uw = null === Pw ? void 0 : gw(Pw);
      return Object.fromEntries(uw.map(((Pw, Fw) => {
        var Dw;
        const uw = ww[Pw],
          jw = null !== (Dw = null === uw || void 0 === uw ? void 0 : uw.amount) && void 0 !== Dw ? Dw : 0,
          pw = null === uw || void 0 === uw ? void 0 : uw.inventoryAmount;
        return [Pw, Uw && void 0 !== pw ? Math.max(0, jw + Uw[Fw] - pw) : jw]
      })))
    }

    function nw(ww, Pw) {
      const Uw = gw(Pw);
      return uw.every(((Pw, Fw) => {
        var Dw;
        return (null === (Dw = ww[Pw]) || void 0 === Dw ? void 0 : Dw.inventoryAmount) === Uw[Fw]
      }))
    }
  },
  38503: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return ww && !Pw
    }
    Uw.d(Pw, {
      c: () => Fw
    })
  },
  38339: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ww,
      i: () => Lw,
      m: () => Ew,
      p: () => hw
    });
    var Fw = Uw(776),
      Dw = Uw(1591),
      uw = Uw(1538),
      jw = Uw(1462),
      pw = Uw(2355);
    const ow = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Lw(ww) {
      return ow[ww]
    }

    function Kw(ww) {
      return (0, pw.d)(ww) ? "outdated" : ww instanceof Fw.d ? 429 === ww.httpCode ? "busy" : "server" : "offline"
    }

    function tw(ww, Pw, Uw) {
      return (0, jw.postJsonWithMetricsCookiesAndJsonResponse)(`${uw.clientSideServerUrls.indexUrl}${Pw}`, Uw, {
        retries: 3
      }, ww.getMetricsCookies()).catch((ww => (console.error("Bad response from the server when trying to change name:", Pw, ww), {
        outcome: "failed",
        failure: Kw(ww)
      })))
    }

    function ew(ww) {
      return "outcome" in ww && "failed" === ww.outcome
    }

    function Qw(ww) {
      return console.error("Error when trying to get with new name from DB", ww), {
        outcome: "refused",
        message: ww
      }
    }
    async function hw(ww) {
      const Pw = await tw(ww, "/index/name/random", {});
      return ew(Pw) ? Pw : "err" in Pw ? Qw(Pw.err) : (ww.setPlayerName(Pw.name), {
        outcome: "changed",
        name: Pw.name
      })
    }
    async function Ew(ww, Pw) {
      const Uw = await tw(ww, "/index/name/update", {
        name: Pw
      });
      return ew(Uw) ? Uw : "err" in Uw ? Qw(Uw.err) : Uw.nameExists ? {
        outcome: "taken"
      } : (ww.setPlayerName(Pw), {
        outcome: "changed",
        name: Pw
      })
    }

    function Zw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Fw = 1 === Pw ? 1 : 10 ** (Pw - 1),
        uw = String(Fw + Math.floor(Uw() * (10 ** Pw - Fw)));
      return `${ww.slice(0,Dw.h-Pw)}${uw}`
    }
    const gw = [1, 2, 3, 4];
    async function Ww(ww, Pw) {
      const Uw = await Ew(ww, Pw);
      if ("taken" !== Uw.outcome) return Uw;
      for (const Fw of gw) {
        const Uw = Zw(Pw, Fw),
          Dw = await Ew(ww, Uw);
        if ("taken" !== Dw.outcome) return Dw
      }
      return {
        outcome: "taken"
      }
    }
  },
  38934: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow
    });
    var Fw = Uw(2081),
      Dw = Uw(5299),
      uw = Uw(5144);
    let jw = null,
      pw = 0;

    function ow(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const ow = (0, uw.A)(Uw),
        Lw = (0, Fw.i)(ow);
      if (null === Lw) return null;
      if ((null === (Pw = jw) || void 0 === Pw ? void 0 : Pw.config) !== Lw || jw.state.hasHyperRank !== ww || pw !== (0, uw.e)()) {
        pw = (0, uw.e)();
        const Pw = {
          seasonId: Lw.seasonId,
          seasonNumber: Lw.seasonNumber,
          xp: 0,
          endsInMs: Lw.endsAtMs - ow,
          claimEndsInMs: Lw.endsAtMs + Lw.claimGraceMs - ow,
          hasHyperRank: ww,
          claimedFree: [],
          claimedHyper: [],
          xpBoost: null
        };
        jw = {
          ...(0, Dw.i)(Lw, Pw, Uw),
          claimable: [],
          placeholder: !0
        }
      }
      return jw
    }
  },
  38527: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      e: () => uw,
      g: () => jw
    });
    var Fw = Uw(38255);
    let Dw = null;

    function uw(ww) {
      Dw = null === ww ? null : {
        ...ww
      }
    }

    function jw(ww) {
      return null === Dw ? ww : {
        horizontal: Math.min(ww.horizontal, Dw.horizontal),
        vertical: Math.min(ww.vertical, Dw.vertical)
      }
    }

    function pw(ww) {
      const [Pw, Uw] = (0, Fw.c)(ww);
      return null === Dw ? [Pw, Uw] : [Math.max(ww[0], Math.min(Pw, Dw.horizontal)), Math.max(ww[1], Math.min(Uw, Dw.vertical))]
    }
  },
  38521: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      f: () => ow
    });
    var Fw = Uw(18);
    const Dw = 24,
      uw = "farNametags",
      jw = 1e5;

    function pw() {
      var ww;
      return null === (ww = Fw.d.get("showDistantNametags")) || void 0 === ww || ww
    }

    function ow() {
      var ww;
      return null !== (ww = function() {
        const ww = new URLSearchParams(window.location.search).get(uw),
          Pw = null === ww || "" === ww ? NaN : Number(ww);
        return Number.isFinite(Pw) && Pw >= 0 ? Math.min(Pw, jw) : null
      }()) && void 0 !== ww ? ww : pw() ? 0 : Dw
    }
  },
  38533: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      d: () => Kw,
      g: () => Lw
    });
    var Fw = Uw(997),
      Dw = Uw(127),
      uw = Uw(838),
      jw = Uw(1083);
    const pw = new Set;

    function ow() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pw;
      if (jw.g) return;
      const Pw = (0, Dw.pageOperatingSystem)();
      if ("android" !== Pw && "windows" !== Pw) return;
      if ("windows" === Pw) {
        if ((0, jw.c)("webgl_default")) return;
        return ww => "qualcomm" === (0, Dw.normaliseGpuVendor)((0, uw.d)(ww).vendor)
      }
      const Uw = (0, Fw.o)();
      return null !== Uw && ww.has(Uw) ? ww => (0, Fw.k)((0, uw.d)(ww).vendor, Uw) : void 0
    }

    function Lw(ww, Pw) {
      return "override" === ww ? () => !0 : Pw()
    }
    async function Kw() {
      try {
        const ww = ow(),
          Pw = navigator.gpu;
        if (void 0 === ww || void 0 === Pw) return !1;
        const Uw = await (0, uw.q)(Pw, {
          seed: !1,
          compatibility: ww
        });
        return "string" !== typeof Uw && Uw.compatibility && !(0, uw.j)(Uw.adapter)
      } catch (ww) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ww), !1
      }
    }
  },
  38754: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      h: () => jw
    });
    const Fw = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function Dw(ww) {
      let Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ww) {
        if (!Number.isFinite(ww)) return "0";
        if (Math.abs(ww) < 100) {
          const Pw = ww < 0 ? "-" : "",
            Uw = Math.abs(ww);
          return Uw >= 10 ? `${Pw}${Uw.toFixed(1).replace(/\.0$/,"")}` : `${Pw}${Uw.toFixed(2).replace(/\.?0+$/,"")}`
        }
        Pw = BigInt(Math.floor(ww))
      } else Pw = ww;
      const Dw = Pw < 0n ? -Pw : Pw,
        uw = Pw < 0n ? "-" : "",
        jw = Dw.toString();
      if (jw.length <= Uw) return `${uw}${jw}`;
      const pw = 3 * Math.floor((jw.length - 1) / 3);
      if (pw < 3) return `${uw}${jw}`;
      if (pw > 3 * Fw.length) {
        const ww = jw[0],
          Pw = jw.slice(1, 3).replace(/0+$/, "");
        return `${uw}${Pw?`${ww}.${Pw}`:ww}e${jw.length-1}`
      }
      const {
        threshold: ow,
        suffix: Lw
      } = Fw[Fw.length - pw / 3], Kw = Dw / ow, tw = Number(1000n * (Dw % ow) / ow), ew = Number(Kw) + tw / 1e3;
      let Qw;
      return Qw = ew >= 100 ? Math.floor(ew).toString() : ew >= 10 ? ew.toFixed(1).replace(/\.0$/, "") : ew.toFixed(2).replace(/\.?0+$/, ""), `${uw}${Qw}${Lw}`
    }
    const uw = Fw.map((ww => {
      let {
        threshold: Pw,
        suffix: Uw
      } = ww;
      return {
        threshold: Number(Pw),
        suffix: Uw
      }
    })).filter((ww => {
      let {
        threshold: Pw
      } = ww;
      return Number.isFinite(Pw)
    }));

    function jw(ww) {
      const Pw = Math.abs(ww),
        Uw = ww < 0 ? "-" : "";
      for (const {
          threshold: Fw,
          suffix: Dw
        }
        of uw)
        if (Pw >= Fw) {
          const ww = Pw / Fw;
          if (ww >= 1e3) return `${Uw}${Pw.toExponential(2).replace("e+","e")}`;
          let uw;
          return uw = ww >= 100 ? Math.floor(ww).toString() : ww >= 10 ? ww.toFixed(1).replace(/\.0$/, "") : ww.toFixed(2).replace(/\.?0+$/, ""), `${Uw}${uw}${Dw}`
        } return `${Uw}${Pw}`
    }
  },
  38255: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(958);

    function Dw(ww) {
      return [Math.max(Fw.h.maxChunkHorizAddDistance, ww[0]), Math.max(Fw.h.maxChunkVertAddDistance, ww[1])]
    }
  },
  38945: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = 10
  },
  38277: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      i: () => Dw,
      m: () => pw,
      n: () => uw,
      q: () => jw
    });
    const Fw = 4194304,
      Dw = 16777216,
      uw = 25,
      jw = 4096,
      pw = 8192
  },
  38271: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => ow,
      j: () => Dw,
      l: () => pw,
      o: () => jw,
      r: () => Kw,
      t: () => Lw,
      w: () => tw
    });
    var Fw = Uw(38277);
    const Dw = "/v1/part",
      uw = "/v1/finish",
      jw = "/v1/release",
      pw = "/v1/relay",
      ow = Fw.e,
      Lw = 6e4,
      Kw = 15e3;

    function tw(ww) {
      return Math.ceil(ww / 16384 * 1e3)
    }
  },
  38662: () => {},
  38624: () => {},
  38916: () => {},
  38323: () => {},
  38420: () => {},
  38431: () => {},
  38790: () => {},
  38535: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);