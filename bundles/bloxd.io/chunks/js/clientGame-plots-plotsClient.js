export const id = 29;
export const ids = [29];
export const modules = {
  38232: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => dw,
      h: () => Aw,
      j: () => lw,
      k: () => hw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(97),
      pw = Uw(1831),
      ow = Uw(1943),
      Lw = Uw(1825),
      Kw = Uw(1612),
      tw = Uw(1527),
      ew = Uw(38238),
      Qw = Uw(1428);

    function hw(ww) {
      const [Pw, Uw] = (0, uw.useState)((() => (0, ew.m)(ww)));
      return (0, uw.useEffect)((() => (Uw((0, ew.m)(ww)), (0, ew.L)((() => {
        Uw((0, ew.m)(ww))
      })))), [ww]), Pw
    }

    function Ew(ww, Pw) {
      "function" === typeof ww ? ww(Pw) : ww && (ww.current = Pw)
    }

    function Zw(ww) {
      let {
        tutorial: Pw,
        step: Uw,
        enabled: Fw = !0
      } = ww;
      const Dw = hw(Pw);
      return Fw && Dw === Uw
    }

    function gw(ww, Pw) {
      const Uw = (0, ew.p)(ww),
        Fw = Uw.indexOf(Pw);
      return !Uw.slice(Fw + 1).some((Pw => (0, ew.x)(ww, Pw)))
    }

    function Ww(ww, Pw, Uw, Fw) {
      let {
        tutorial: Dw,
        step: uw,
        waitForClick: jw = !1,
        onPrevious: pw
      } = ww;
      const ow = Pw && (0, ew.u)(Dw, uw),
        Lw = Pw && !gw(Dw, uw),
        tw = jw ? Fw : Uw;
      let Qw = null;
      ow ? Qw = () => {
        null === pw || void 0 === pw || pw(), (0, ew.r)(Dw, uw)
      } : Lw && (Qw = () => {
        (0, ew.k)(Dw)
      }), (0, Kw.r)("popup", null !== tw && void 0 !== tw ? tw : Uw, Qw, Pw && null !== tw, null, ow ? void 0 : "controller:menusSkipTutorial")
    }

    function nw(ww) {
      let {
        tutorial: Pw,
        step: Uw,
        text: Fw,
        waitForClick: Dw = !1,
        onPrevious: uw
      } = ww;
      const {
        t: jw
      } = (0, tw.F)(), pw = gw(Pw, Uw);
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, Qw.jsx)("div", {
          className: "TutorialStepText",
          children: Fw
        }), (0, Qw.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ew.u)(Pw, Uw) && (0, Qw.jsx)(ow.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === uw || void 0 === uw || uw(), (0, ew.r)(Pw, Uw)
            },
            children: jw("tutorial:back")
          }), !Dw && (0, Qw.jsx)(ow.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ew.f)(Uw)
            },
            padDefaultFocus: !0,
            children: jw(pw ? "tutorial:done" : "tutorial:next")
          }), !pw && (0, Qw.jsx)(ow.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ew.k)(Pw)
            },
            children: jw("tutorial:skip")
          })]
        })]
      })
    }
    const sw = 6;

    function aw(ww) {
      let {
        rect: Pw,
        margin: Uw
      } = ww;
      const Fw = Math.max(0, Pw.top - Uw),
        Dw = Pw.bottom + Uw,
        uw = Math.max(0, Pw.left - Uw),
        jw = Pw.right + Uw;
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Fw
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Dw,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Fw,
            left: 0,
            width: uw,
            height: Dw - Fw
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Fw,
            left: jw,
            right: 0,
            height: Dw - Fw
          }
        })]
      })
    }

    function Aw(ww) {
      let {
        target: Pw,
        placement: Uw,
        boxRef: Fw,
        className: ow,
        spotlight: Kw = !0,
        spotlightMargin: tw = sw,
        children: ew
      } = ww;
      const {
        getArrowProps: hw,
        getTooltipProps: Ew,
        setTooltipRef: Zw,
        setTriggerRef: gw,
        update: Ww
      } = (0, pw.d)({
        placement: Uw,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, tw]
      });
      (0, uw.useLayoutEffect)((() => {
        gw(Pw)
      }), [Pw, gw]);
      const nw = function(ww, Pw) {
        const [Uw, Fw] = (0, uw.useState)(null);
        return (0, uw.useEffect)((() => {
          if (!Pw || !ww) return void Fw(null);
          let Uw = 0,
            Dw = null;
          const uw = () => {
            const Pw = ww.getBoundingClientRect();
            Dw && Pw.left === Dw.left && Pw.top === Dw.top && Pw.width === Dw.width && Pw.height === Dw.height || (Dw = Pw, Fw(Pw)), Uw = requestAnimationFrame(uw)
          };
          return uw(), () => {
            cancelAnimationFrame(Uw)
          }
        }), [ww, Pw]), Uw
      }(Pw, Kw);
      (0, uw.useEffect)((() => {
        null === Ww || void 0 === Ww || Ww()
      }), [nw, Ww]), (0, uw.useEffect)((() => {
        if (Kw || !Pw || !Ww) return;
        const ww = new ResizeObserver((() => {
          Ww()
        }));
        return ww.observe(Pw), Pw.parentElement && ww.observe(Pw.parentElement), () => {
          ww.disconnect()
        }
      }), [Pw, Kw, Ww]), (0, uw.useEffect)((() => {
        Kw && (null === Pw || void 0 === Pw || Pw.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Pw, Kw]);
      const Aw = (0, uw.useCallback)((ww => {
        Zw(ww), Fw && (Fw.current = ww)
      }), [Zw, Fw]);
      return (0, jw.createPortal)((0, Qw.jsxs)(Qw.Fragment, {
        children: [nw && (0, Qw.jsx)(aw, {
          rect: nw,
          margin: tw
        }), (0, Qw.jsxs)("div", {
          ref: Aw,
          ...Ew({
            className: Dw()("tooltip-container SmallTextLight TutorialStep", ow)
          }),
          children: [ew, (0, Qw.jsx)("div", {
            ...hw({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Lw.l)())
    }
    const lw = (0, uw.forwardRef)((function(ww, Pw) {
      let {
        placement: Uw = "right",
        children: Fw,
        ...Dw
      } = ww;
      const jw = Zw(Dw),
        pw = (0, uw.useRef)(null),
        ow = (0, uw.useRef)(null);
      Ww(Dw, jw, pw, ow);
      const [Lw, Kw] = (0, uw.useState)(null), tw = Fw.ref, ew = (0, uw.useCallback)((ww => {
        ow.current = ww, Kw(ww), Ew(Pw, ww), Ew(tw, ww)
      }), [Pw, tw]);
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, uw.cloneElement)(Fw, {
          ref: ew
        }), jw && (0, Qw.jsx)(Aw, {
          target: Lw,
          placement: Uw,
          boxRef: pw,
          children: (0, Qw.jsx)(nw, {
            ...Dw
          })
        })]
      })
    }));

    function dw(ww) {
      const Pw = Zw(ww),
        Uw = (0, uw.useRef)(null);
      return Ww(ww, Pw, Uw, null), Pw ? (0, jw.createPortal)((0, Qw.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Qw.jsx)("div", {
          ref: Uw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Qw.jsx)(nw, {
            ...ww
          })
        })
      }), (0, Lw.l)()) : null
    }
  },
  66775: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      h: () => ow,
      j: () => jw,
      k: () => Lw,
      m: () => Kw
    });
    var Fw = Uw(66783),
      Dw = Uw(66223);
    const uw = .35,
      jw = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      pw = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      ow = [.95, .2, .15];
    class Lw {
      constructor() {
        this.groups = []
      }
      add(ww, Pw, Uw, Dw, uw) {
        let jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Fw.d;
        for (const Fw of this.groups)
          if (ew(Fw, Dw, uw)) return Fw.cells.push(ww, Pw, Uw), void Fw.boxes.push(jw);
        this.groups.push({
          rgb: Dw,
          look: uw,
          cells: [ww, Pw, Uw],
          boxes: [jw]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Kw {
      constructor(ww) {
        this.api = ww, this.shown = []
      }
      show(ww) {
        const Pw = [];
        for (const Uw of ww) {
          const ww = this.shown.findIndex((ww => {
            let {
              group: Pw
            } = ww;
            return ew(Pw, Uw.rgb, Uw.look) && Qw(Pw, Uw)
          })); - 1 === ww ? Pw.push(this.build(Uw)) : (Pw.push(this.shown[ww]), this.shown.splice(ww, 1))
        }
        this.dispose(), this.shown = Pw
      }
      dispose() {
        for (const {
            meshes: ww
          }
          of this.shown)
          for (const Pw of ww) this.api.disposeGameMesh(Pw);
        this.shown = []
      }
      build(ww) {
        const {
          rgb: Pw,
          look: Uw,
          boxes: Fw
        } = ww, jw = [Pw[0] + (1 - Pw[0]) * uw, Pw[1] + (1 - Pw[1]) * uw, Pw[2] + (1 - Pw[2]) * uw], pw = [this.buildMesh(ww.cells, Pw, Uw.alpha, ((ww, Pw, Dw, uw) => {
          tw(ww, Pw, Dw, Fw[uw], Uw.size, !1)
        })), this.buildMesh(ww.cells, jw, Uw.alpha, ((ww, Pw, Dw, uw) => {
          tw(ww, Pw, Dw, Fw[uw], Uw.size, !0)
        }))];
        return Uw.crossed && pw.push(this.buildMesh(ww.cells, Pw, .9, ((ww, Pw, Fw) => {
          (0, Dw.j)(ww, Pw, Fw, Uw.size + .01, .12)
        }))), {
          group: ww,
          meshes: pw
        }
      }
      buildMesh(ww, Pw, Uw, Fw) {
        const Dw = [ww[0], ww[1], ww[2]],
          uw = [],
          jw = [];
        for (let pw = 0; pw < ww.length; pw += 3) Fw(uw, jw, [ww[pw] - Dw[0] + .5, ww[pw + 1] - Dw[1] + .5, ww[pw + 2] - Dw[2] + .5], pw / 3);
        return this.api.createGameMesh({
          positions: uw,
          indices: jw
        }, {
          rgb: [Pw[0], Pw[1], Pw[2]],
          alpha: Uw
        }, Dw)
      }
    }

    function tw(ww, Pw, Uw, Fw, uw, jw) {
      for (let pw = 0; pw < Fw.length; pw += 6) {
        const ow = [0, 0, 0],
          Lw = [0, 0, 0];
        for (let ww = 0; ww < 3; ww++) ow[ww] = Uw[ww] + ((Fw[pw + ww] + Fw[pw + ww + 3]) / 2 - .5) * uw, Lw[ww] = (Fw[pw + ww + 3] - Fw[pw + ww]) * uw;
        (0, Dw.e)(ww, Pw, ow, Lw, jw)
      }
    }

    function ew(ww, Pw, Uw) {
      return ww.rgb[0] === Pw[0] && ww.rgb[1] === Pw[1] && ww.rgb[2] === Pw[2] && ww.look === Uw
    }

    function Qw(ww, Pw) {
      if (ww.cells.length !== Pw.cells.length) return !1;
      for (let Uw = 0; Uw < ww.cells.length; Uw++)
        if (ww.cells[Uw] !== Pw.cells[Uw]) return !1;
      return ww.boxes.every(((ww, Uw) => ww === Pw.boxes[Uw]))
    }
  },
  66789: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => gF
    });
    const Fw = [0, 90, 180, 270],
      Dw = "plotsBlueprintRequest";
    var uw = Uw(76),
      jw = Uw(4349),
      pw = Uw(18),
      ow = Uw(1938),
      Lw = Uw(2597),
      Kw = Uw(1527),
      tw = Uw(1390),
      ew = Uw.n(tw),
      Qw = Uw(2162),
      hw = Uw(42462),
      Ew = Uw(41992),
      Zw = Uw(1853),
      gw = Uw(2780),
      Ww = Uw(2590),
      nw = Uw(6319),
      sw = Uw(2360);

    function aw() {}
    const Aw = (0, uw.createContext)({
      hint: null,
      journalRef: aw,
      placementCardRef: aw,
      buildRef: aw
    });
    var lw = Uw(25);
    const dw = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Hw = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      qw = ["small", "medium", "large"].flatMap((ww => dw.flat().filter((Pw => Hw[Pw].tier === ww))));

    function Mw(ww) {
      return Hw[ww]
    }
    const mw = new Map(dw.flatMap((ww => ww.slice(1).map(((Pw, Uw) => [Pw, ww[Uw]])))));

    function fw(ww) {
      var Pw;
      return null !== (Pw = mw.get(ww)) && void 0 !== Pw ? Pw : null
    }
    const Bw = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function zw(ww, Pw) {
      const Uw = new Set(ww),
        Fw = function(ww) {
          const Pw = new Set(ww);
          return new Set(qw.filter((ww => {
            const Uw = fw(ww);
            return null === Uw || Pw.has(Uw)
          })))
        }(Uw);
      return qw.map((ww => {
        const Dw = ww === Pw;
        if (Uw.has(ww)) return {
          id: ww,
          active: Dw,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const uw = Bw[ww],
          jw = void 0 === uw || uw.firstBuild && Uw.size > 0 ? null : uw.key;
        return Fw.has(ww) ? {
          id: ww,
          active: Dw,
          note: jw,
          state: "open",
          unlockedBy: null
        } : {
          id: ww,
          active: Dw,
          note: jw,
          state: "locked",
          unlockedBy: fw(ww)
        }
      }))
    }
    const Yw = "plotsJournalChanged";
    class Sw {
      constructor(ww, Pw) {
        this.api = ww, this.placement = Pw, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Wt(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ww => {
          this.placement.start(ww), (0, jw.o)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Dw, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Gt(ww) {
        let [, Pw, Uw] = ww;
        this.pages = zw(Pw, Uw), lw.l.Kt(Yw, this.pages, !0)
      }
      openFromServer(ww) {
        let [, Pw] = ww;
        this.openRequested = Pw, this.yt()
      }
      yt() {
        const ww = this.openRequested;
        null === ww || pw.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Qw.q)() || (0, sw.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ww, (0, jw.K)()))
      }
      Wt(ww) {
        this.reported.has(ww) || (this.reported.add(ww), this.api.sendMessageToServer(Dw, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ww
        }))
      }
    }
    var iw = Uw(1428);
    const kw = "KeyJ";

    function xw(ww) {
      let {
        journal: Pw
      } = ww;
      const Uw = (0, ow.m)(Yw, Pw.getPages()),
        {
          isTouchScreen: Fw
        } = (0, pw.p)(["isTouchScreen"]),
        {
          t: Dw
        } = (0, Kw.F)(),
        Lw = (0, uw.useContext)(Aw),
        tw = null !== Uw;
      return (0, uw.useEffect)((() => tw ? (0, hw.b)(kw) : void 0), [tw]), (0, nw.c)((ww => tw && ww.code === kw && !ww.repeat && !(0, sw.isTypingInInput)()), (ww => {
        (0, Qw.U)(ww, !0, jw.K)
      })), null === Uw ? null : (0, iw.jsx)(Ew.f, {
        placement: "topRight",
        children: (0, iw.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, iw.jsxs)("button", {
            ref: Lw.journalRef,
            type: "button",
            className: ew()("PlotsJournalButton SmallTextBold", {
              Touch: Fw
            }),
            onClick: jw.K,
            children: [(0, iw.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, iw.jsx)(gw.e, {
                itemName: "Book",
                amount: 0
              })
            }), Dw("plotsGame:journalButton"), !Fw && (0, iw.jsx)(Ww.e, {
              className: "PlotsJournalButtonKey",
              keyCode: kw
            }), "openJournal" === Lw.hint && (0, iw.jsx)(Zw.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Gw = Uw(12813);
    const vw = [0, 90, 180, 270],
      Cw = /^(meta\|rot\d)\|([lrud]+)$/,
      yw = "nesw",
      Rw = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Ow = function(ww) {
        const Pw = new WeakMap;
        return (Uw, Fw) => {
          let Dw = Pw.get(Uw);
          return void 0 === Dw && (Dw = ww(Uw, Fw), Pw.set(Uw, Dw)), Dw
        }
      }((ww => new Tw(ww)));
    class Tw {
      constructor(ww) {
        this.blockMetadata = ww, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Pw = new Set(Object.keys(ww).map((Pw => ww[Pw].id)));
        Pw.add(0), this.maxBlockId = Math.max(...Pw)
      }
      static
      for (ww) {
        return Ow(ww)
      }
      getBlockIdMapping(ww, Pw) {
        const Uw = this.getBlockIdMappingKey(ww, Pw);
        let Fw = this.blockIdMappings.get(Uw);
        return void 0 === Fw && vw.includes(ww) && (Fw = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ww, Pw), this.blockIdMappings.set(Uw, Fw)), Fw
      }
      turnBlockId(ww, Pw, Uw) {
        return this.mapBlockId(this.blockMetadata[ww], Pw, this.getRotationMapping(Pw, Uw), Uw)
      }
      getBlockIdMappingKey(ww, Pw) {
        return `r${ww}|m${Number(Pw)}`
      }
      createBlockIdMapping(ww, Pw, Uw, Fw) {
        const Dw = new Uint16Array(Pw + 1),
          uw = this.getRotationMapping(Uw, Fw);
        for (const jw in ww) {
          const Pw = ww[jw];
          Dw[Pw.id] = this.mapBlockId(Pw, Uw, uw, Fw)
        }
        return Dw
      }
      getRotationMapping(ww, Pw) {
        const Uw = Math.round(ww / 90),
          Fw = new Uint8Array(4);
        for (let Dw = 0; Dw < 4; Dw++) Fw[Dw] = (4 + Dw - Uw) % 4;
        if (Pw) {
          let ww = Fw[0];
          Fw[0] = Fw[1], Fw[1] = ww, ww = Fw[2], Fw[2] = Fw[3], Fw[3] = ww
        }
        return Fw
      }
      mapBlockId(ww, Pw, Uw, Fw) {
        var Dw;
        const {
          blockMetadata: uw
        } = this, jw = Math.round(Pw / 90), {
          id: pw,
          meta: ow
        } = ww, {
          rot: Lw,
          rootName: Kw,
          metaStr: tw
        } = ow;
        let ew;
        const [, Qw, hw] = null !== (Dw = Rw.exec(tw)) && void 0 !== Dw ? Dw : [];
        if (void 0 !== Qw) {
          var Ew, Zw;
          ew = null !== (Ew = null === (Zw = uw[`${Kw}|meta|${[yw.split("").filter(((ww,Pw)=>Qw.split("").some((ww=>{const Uw=yw.indexOf(ww);return((Fw?3-Uw:Uw)+jw)%4===Pw})))).join(""),hw].filter(Boolean).join("|")}`]) || void 0 === Zw ? void 0 : Zw.id) && void 0 !== Ew ? Ew : pw
        } else if (null === Lw) ew = pw;
        else {
          var gw, Ww, nw;
          const ww = Uw[Lw - 1] + 1;
          let Pw = tw.replace(`rot${Lw}`, `rot${ww}`);
          Fw && ow.stairsCorner && (Pw = Pw.replace(/(Left|Right)$/, (ww => "Left" === ww ? "Right" : "Left"))), Fw && "Chest" === Kw && (Pw = Pw.replace(/\|(left|right)$/, ((ww, Pw) => "left" === Pw ? "|right" : "|left"))), Fw && "door" === (null === (gw = uw[Kw]) || void 0 === gw ? void 0 : gw.model) && (Pw = Pw.endsWith("|right") ? Pw.slice(0, -6) : `${Pw}|right`);
          const Dw = Cw.exec(Pw);
          if (Fw && null !== Dw) {
            const ww = "lrud".split("").filter((ww => Dw[2].includes("l" === ww ? "r" : "r" === ww ? "l" : ww)));
            Pw = `${Dw[1]}|${ww.join("")}`
          }
          const jw = `${Kw}|${Pw}`;
          if (ew = null !== (Ww = null === (nw = uw[jw]) || void 0 === nw ? void 0 : nw.id) && void 0 !== Ww ? Ww : null, null === ew) {
            const ww = uw[Kw];
            ew = ww.rootMetaDesc === jw ? ww.id : pw
          }
        }
        return ew
      }
    }

    function Jw(ww, Pw, Uw) {
      let {
        xRotationMappedOrigin: Fw,
        shouldSwapXZ: Dw
      } = Uw;
      const uw = Dw ? Pw : ww;
      return null === Fw ? uw : Fw - uw
    }

    function Vw(ww, Pw, Uw) {
      let {
        zRotationMappedOrigin: Fw,
        shouldSwapXZ: Dw
      } = Uw;
      const uw = Dw ? ww : Pw;
      return null === Fw ? uw : Fw - uw
    }
    const rw = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      Iw = new Map;

    function Xw(ww, Pw) {
      const Uw = `${ww}|${Pw}`;
      let Fw = Iw.get(Uw);
      if (void 0 === Fw) {
        const {
          size: Dw,
          palette: uw,
          layers: jw
        } = rw[ww], pw = 90 === Pw || 270 === Pw, [ow, Lw] = pw ? [Dw[2], Dw[0]] : [Dw[0], Dw[2]], Kw = function(ww, Pw, Uw) {
          let Fw = null,
            Dw = null,
            uw = !1;
          switch (ww) {
            case 0:
              break;
            case 90:
              Fw = Pw - 1, uw = !0;
              break;
            case 180:
              Fw = Pw - 1, Dw = Uw - 1;
              break;
            case 270:
              Dw = Uw - 1, uw = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ww}`)
          }
          return {
            xRotationMappedOrigin: Fw,
            zRotationMappedOrigin: Dw,
            shouldSwapXZ: uw
          }
        }(Pw, ow, Lw), tw = Tw.for(Gw.h), ew = uw.map((ww => (0, Gw.e)(tw.turnBlockId((0, Gw.k)(ww), Pw, !1)))), Qw = [];
        jw.forEach(((ww, Pw) => {
          ww.split(" ").forEach(((ww, Uw) => {
            for (let Fw = 0; Fw < ww.length; Fw++)
              if ("." !== ww[Fw]) {
                const Dw = [Jw(Fw, Uw, Kw), Pw, Vw(Fw, Uw, Kw)];
                Qw.push({
                  offset: Dw,
                  block: ew[ww.charCodeAt(Fw) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Fw = {
          size: [ow, Dw[1], Lw],
          cells: Qw
        }, Iw.set(Uw, Fw)
      }
      return Fw
    }
    const Nw = "plotsBuildProgressChanged",
      bw = new Map;

    function wP(ww, Pw, Uw) {
      let Fw = 0,
        Dw = 0;
      return function(ww) {
        let Pw = bw.get(ww);
        if (void 0 === Pw) {
          const Fw = [];
          for (const {
              offset: Pw
            }
            of Xw(ww, 0).cells) {
            var Uw;
            Fw[Pw[1]] = (null !== (Uw = Fw[Pw[1]]) && void 0 !== Uw ? Uw : 0) + 1
          }
          Pw = Fw, bw.set(ww, Pw)
        }
        return Pw
      }(ww).forEach(((ww, Uw) => {
        Fw += ww, Uw > Pw && (Dw += ww)
      })), {
        id: ww,
        filled: Fw - Dw - Uw,
        total: Fw
      }
    }
    class PP {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ww) {
        this.shown = ww, this.topOpen = 0, null === ww && this.Kt(null)
      }
      update(ww, Pw, Uw) {
        const Fw = this.shown;
        null !== Fw && (ww >= Pw && (this.topOpen = Uw), this.Kt(wP(Fw.id, Pw - Fw.y, ww >= Pw ? Uw : this.topOpen + Uw)))
      }
      Kt(ww) {
        const Pw = this.progress;
        (null === ww || void 0 === ww ? void 0 : ww.id) === (null === Pw || void 0 === Pw ? void 0 : Pw.id) && (null === ww || void 0 === ww ? void 0 : ww.filled) === (null === Pw || void 0 === Pw ? void 0 : Pw.filled) && (null === ww || void 0 === ww ? void 0 : ww.total) === (null === Pw || void 0 === Pw ? void 0 : Pw.total) || (this.progress = ww, lw.l.Kt(Nw, ww, !0))
      }
    }
    const UP = "plotsPlotChanged",
      FP = "plotsGuideChanged",
      DP = "plotsGuideDone";
    class uP {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ww) {
        this.plot = ww, lw.l.Kt(UP, ww, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ww) {
        this.guide = ww, lw.l.Kt(FP, ww, !0)
      }
      receiveGuideDone() {
        lw.l.Kt(DP, void 0, !0)
      }
    }
    var jP = Uw(1612),
      pP = Uw(66721),
      oP = Uw(38232),
      LP = Uw(1966);

    function KP(ww) {
      let {
        onSkip: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Kw.F)();
      return (0, iw.jsx)("button", {
        type: "button",
        className: ew()("PlotsGuideSkipButton", Uw),
        ...(0, LP.f)(Pw, "pointerup"),
        children: Fw("tutorial:skip")
      })
    }

    function tP(ww) {
      let {
        target: Pw,
        placement: Uw,
        spotlight: Fw = null,
        children: Dw
      } = ww;
      const {
        t: jw
      } = (0, Kw.F)(), pw = (0, uw.useRef)(Pw);
      return pw.current = Pw, (0, jP.r)("popup", pw, null === Fw ? null : Fw.onSkip, null !== Fw, null, "controller:menusSkipTutorial"), (0, iw.jsxs)(oP.h, {
        target: Pw,
        placement: Uw,
        className: ew()("PlotsGuideBubble", {
          Passive: null === Fw
        }),
        spotlight: null !== Fw,
        spotlightMargin: 30,
        children: [(0, iw.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, iw.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: pP,
            alt: "",
            draggable: !1
          }), (0, iw.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: jw("plotsGame:maverickName")
          }), null !== Fw && (0, iw.jsx)(KP, {
            onSkip: Fw.onSkip
          })]
        }), (0, iw.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Dw
        })]
      })
    }

    function eP(ww) {
      let {
        className: Pw,
        icon: Uw,
        title: Fw,
        children: Dw
      } = ww;
      return (0, iw.jsxs)("div", {
        className: ew()("PlotsCard", Pw),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, iw.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, iw.jsx)(Zw.b, {
            name: Uw
          })
        }), (0, iw.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, iw.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Fw
          }), Dw]
        })]
      })
    }

    function QP(ww) {
      let {
        progress: Pw,
        goal: Uw
      } = ww;
      const Fw = Math.min(Pw, Uw);
      return (0, iw.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, iw.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Uw,
          "aria-valuenow": Fw,
          children: (0, iw.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Fw/Uw})`
            }
          })
        }), (0, iw.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Fw, "/", Uw]
        })]
      })
    }

    function hP(ww) {
      let {
        progress: Pw,
        guide: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Kw.F)(), {
        isTouchScreen: Dw
      } = (0, pw.p)(["isTouchScreen"]), uw = Pw.filled < 5;
      return (0, iw.jsxs)(iw.Fragment, {
        children: [(uw || Pw.total - Pw.filled <= 5) && (0, iw.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, iw.jsx)("div", {
            ref: Uw.bindHand,
            className: "PlotsGuideHand",
            children: (0, iw.jsx)(Zw.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, iw.jsx)(Ew.f, {
          placement: "bottom",
          children: (0, iw.jsxs)(eP, {
            icon: "hammer",
            title: Fw(Mw(Pw.id).displayName.translationKey),
            children: [uw && (0, iw.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Dw ? Fw("plotsGame:guideBuildTouch") : EP(Fw)
            }), (0, iw.jsx)(QP, {
              progress: Pw.filled,
              goal: Pw.total
            })]
          })
        })]
      })
    }

    function EP(ww) {
      const Pw = Lw.A["alt-fire"][0];
      return "Mouse3" === Pw ? ww("plotsGame:guideBuildRightClick") : ww("plotsGame:guideBuildKeys", {
        key: (0, Lw.o)(Pw)
      })
    }

    function ZP() {
      return (0, iw.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, iw.jsx)(Zw.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var gP = Uw(1392),
      WP = Uw(1409),
      nP = Uw(1632),
      sP = Uw(5328),
      aP = Uw(46428),
      AP = Uw(45518),
      lP = Uw(45324),
      dP = Uw(42284),
      HP = Uw(12847),
      qP = Uw(12859),
      MP = Uw(472),
      mP = Uw(45234);
    const fP = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      BP = [...dP.e.blockRemoveActionRoots, ...lP.e, ...HP.j, "Board", "Code Block", "Custom Lobby Block"],
      zP = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let YP = null;

    function SP() {
      return YP ??= function() {
        const ww = iP(),
          Pw = Math.max(...ww.map((ww => Gw.h[ww].id))) + 1,
          Uw = new Int32Array(Pw),
          Fw = new Int32Array(Pw),
          Dw = new Uint8Array(Pw).fill(1),
          uw = new Uint8Array(Pw),
          jw = new Uint8Array(Pw),
          pw = new Array(Pw).fill("Air"),
          ow = new Map,
          Lw = ww => {
            let Pw = ow.get(ww);
            return void 0 === Pw && (Pw = ow.size + 1, ow.set(ww, Pw)), Pw
          },
          Kw = new Set(BP);
        for (const ew of ww) {
          var tw;
          const {
            id: ww,
            meta: Pw,
            altActionable: ow,
            canBePlacedOver: Qw
          } = Gw.h[ew];
          Uw[ww] = Lw(kP(ew));
          const hw = Pw.stairsCorner;
          if (null === hw) Fw[ww] = Uw[ww];
          else {
            const Uw = hw.endsWith("Right");
            Fw[ww] = Lw(`${Pw.rootName}|rot${Uw?Pw.rot%4+1:Pw.rot}|${Pw.halfblockPlacement}|${hw.replace("Right","Left")}`)
          }
          Dw[ww] = Qw ? 1 : 0, uw[ww] = ow || null !== Pw.open || ew in mP.d || Kw.has(Pw.rootName) || void 0 !== (0, lP.i)(Pw.rootName) ? 1 : 0;
          const {
            rootName: Ew
          } = Pw;
          jw[ww] = null !== Pw.open || lP.e.includes(Ew) || Ew.includes("Bookshelf") || Ew.includes("Mailbox") ? 1 : 0, pw[ww] = null !== (tw = (0, AP.h)(ww)) && void 0 !== tw ? tw : Ew
        }
        return {
          kinds: Uw,
          shapes: Fw,
          empty: Dw,
          inUse: uw,
          ownAltActionMessage: jw,
          placingItems: pw
        }
      }(), YP
    }

    function iP() {
      return Object.keys(Gw.h).filter((ww => Gw.h[ww].name === ww))
    }

    function kP(ww) {
      var Pw;
      const Uw = Gw.h[ww],
        {
          rootName: Fw,
          rot: Dw
        } = Uw.meta,
        [, ...uw] = (null !== (Pw = Uw.rootMetaDesc) && void 0 !== Pw ? Pw : ww).split("|"),
        jw = uw.filter((ww => !("meta" === ww || zP.test(ww) || (0, qP.A)(Uw) && /^[nesw]+$/.test(ww) || "single" === ww && !0 === Gw.h[Fw].connectedTexture || HP.j.includes(Fw) && /^[lrud]+$/.test(ww) || MP.v.includes(Fw) && /^(left|right)$/.test(ww))));
      return [Fw, ...jw].map((ww => "fenceGate" === Uw.model && ww === `rot${Dw}` ? "rot" + ((Dw - 1) % 2 + 1) : ww)).join("|")
    }

    function xP(ww, Pw) {
      const {
        kinds: Uw,
        shapes: Fw
      } = SP();
      return Uw[ww] === Uw[Pw] || Fw[ww] === Fw[Pw]
    }

    function GP(ww) {
      return 1 === SP().empty[ww]
    }

    function vP(ww) {
      return SP().placingItems[ww]
    }

    function CP(ww) {
      return fP.get(Gw.h[ww].meta.rootName)
    }
    var yP = Uw(66783),
      RP = Uw(958);
    class OP {
      constructor(ww) {
        this.api = ww, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ww) {
        const Pw = RP.h.ft;
        this.chunks = [];
        for (let Uw = 0; Uw < ww.length; Uw += 3) {
          const Fw = Math.floor(ww[Uw] / Pw),
            Dw = Math.floor(ww[Uw + 1] / Pw),
            uw = Math.floor(ww[Uw + 2] / Pw);
          this.watches(Fw, Dw, uw) || this.chunks.push(Fw, Dw, uw)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ww = performance.now();
        if (ww - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ww;
        let Pw = !1;
        for (let Uw = 0; Uw < this.chunks.length; Uw += 3) {
          const ww = this.api.getChunkVersion(this.chunks[Uw], this.chunks[Uw + 1], this.chunks[Uw + 2]);
          this.versions[Uw / 3] !== ww && (this.versions[Uw / 3] = ww, Pw = !0)
        }
        return Pw
      }
      watches(ww, Pw, Uw) {
        for (let Fw = 0; Fw < this.chunks.length; Fw += 3)
          if (this.chunks[Fw] === ww && this.chunks[Fw + 1] === Pw && this.chunks[Fw + 2] === Uw) return !0;
        return !1
      }
    }
    var cP = Uw(66775);

    function TP(ww, Pw, Uw, Fw, Dw) {
      if (!ww.isBlockInLoadedChunk(Pw, Fw - 6, Uw) || !ww.isBlockInLoadedChunk(Pw, Fw + 6 + Dw, Uw) || !ww.canModifyBlockAt(Pw, Fw, Uw)) return NaN;
      let uw = Fw - 1;
      if (0 !== ww.getBlockId(Pw, uw, Uw)) {
        for (; uw < Fw + 6 && 0 !== ww.getBlockId(Pw, uw + 1, Uw);) uw++;
        return uw
      }
      for (; uw > Fw - 6;)
        if (uw--, 0 !== ww.getBlockId(Pw, uw, Uw)) return uw;
      return NaN
    }

    function JP(ww, Pw, Uw, Fw, Dw) {
      let uw = 0;
      for (let jw = Fw + 1; jw <= Fw + Dw; jw++) 0 !== ww.getBlockId(Pw, jw, Uw) && uw++;
      return uw
    }

    function VP(ww) {
      const Pw = new Map;
      for (const jw of ww) {
        var Uw;
        if (Number.isNaN(jw)) return null;
        Pw.set(jw, (null !== (Uw = Pw.get(jw)) && void 0 !== Uw ? Uw : 0) + 1)
      }
      let Fw = NaN,
        Dw = 0;
      for (const [jw, pw] of Pw)(pw > Dw || pw === Dw && jw < Fw) && (Fw = jw, Dw = pw);
      let uw = 0;
      for (const jw of ww) uw += Math.abs(jw - Fw);
      return uw
    }

    function rP(ww, Pw, Uw, Fw) {
      const {
        eye: Dw,
        forward: uw,
        tanHalfFovX: jw,
        tanHalfFovY: pw
      } = ww, [ow, Lw] = function(ww) {
        let [Pw, Uw, Fw] = ww;
        const Dw = Math.hypot(Pw, Fw),
          [uw, jw] = [Fw / Dw, -Pw / Dw];
        return [
          [uw, 0, jw],
          [Uw * jw, Fw * uw - Pw * jw, -Uw * uw]
        ]
      }(uw), [Kw, tw] = [Pw * jw, Uw * pw], ew = uw[0] + Kw * ow[0] + tw * Lw[0], Qw = uw[1] + tw * Lw[1], hw = uw[2] + Kw * ow[2] + tw * Lw[2], Ew = (Fw - Dw[1]) / Qw;
      return Ew > 0 && Ew < 1 / 0 ? [Dw[0] + Ew * ew, Dw[2] + Ew * hw] : null
    }
    const IP = "plotsBlueprintPlacementChanged",
      XP = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class NP {
      constructor(ww, Pw) {
        this.api = ww, this.localPlayerId = Pw, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ww => {
          var Pw, Uw, Fw, uw;
          const jw = null !== (Pw = null === (Uw = this.placing) || void 0 === Uw ? void 0 : Uw.rotation) && void 0 !== Pw ? Pw : 0,
            {
              size: pw
            } = Xw(ww, jw),
            ow = this.api.pH(this.localPlayerId),
            [Lw, Kw] = null !== (Fw = null !== (uw = function(ww, Pw, Uw, Fw) {
              const [Dw, uw, jw] = Pw, [pw, ow, Lw] = [Math.floor(Uw[0]), Math.floor(Uw[1]), Math.floor(Uw[2])], Kw = 6 + Math.max(Dw, jw) / 2, [tw, ew] = [Math.ceil(Kw + Dw / 2), Math.ceil(Kw + jw / 2)], [Qw, hw] = [pw - tw, Lw - ew], [Ew, Zw] = [2 * tw + 1, 2 * ew + 1], gw = new Float64Array(Ew * Zw), Ww = new Uint16Array(Ew * Zw);
              for (let lw = 0; lw < Ew; lw++)
                for (let Pw = 0; Pw < Zw; Pw++) {
                  const Uw = TP(ww, Qw + lw, hw + Pw, ow, uw);
                  gw[lw * Zw + Pw] = Uw, Number.isNaN(Uw) || (Ww[lw * Zw + Pw] = JP(ww, Qw + lw, hw + Pw, Uw, uw))
                }
              const nw = Math.hypot(Fw[0], Fw[2]),
                sw = [];
              let aw = null,
                Aw = 1 / 0;
              for (let lw = 0; lw + Dw <= Ew; lw++)
                for (let ww = 0; ww + jw <= Zw; ww++) {
                  const [Pw, uw] = [Qw + lw, hw + ww], [ow, tw] = [Pw + Dw / 2 - Uw[0], uw + jw / 2 - Uw[2]], ew = Math.hypot(ow, tw);
                  if (ew > Kw || pw >= Pw - 2 && pw < Pw + Dw + 2 && Lw >= uw - 2 && Lw < uw + jw + 2) continue;
                  sw.length = 0;
                  let Ew = 0;
                  for (let Uw = 0; Uw < Dw; Uw++)
                    for (let Pw = 0; Pw < jw; Pw++) sw.push(gw[(lw + Uw) * Zw + ww + Pw]), Ew += Ww[(lw + Uw) * Zw + ww + Pw];
                  const dw = VP(sw);
                  if (null === dw) continue;
                  const Hw = ew + 3 * (dw + Ew) + (1 - (0 === nw ? 1 : (ow * Fw[0] + tw * Fw[2]) / (ew * nw))) / 2 * 6;
                  Hw < Aw && (Aw = Hw, aw = [Pw, uw])
                }
              return aw
            }(this.api, pw, ow, this.camera.forward)) && void 0 !== uw ? uw : this.cornerOnTarget(pw)) && void 0 !== Fw ? Fw : [Math.floor(ow[0]) + 2, Math.floor(ow[2])];
          this.placing = {
            id: ww,
            rotation: jw,
            corner: [Lw, this.playerLevel(), Kw],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Dw, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ww,
            rotation: Pw,
            corner: Uw
          } = this.placing, Dw = Fw[(Fw.indexOf(Pw) + 1) % Fw.length], [uw, , jw] = Xw(ww, Pw).size, [pw, , ow] = Xw(ww, Dw).size;
          this.moveTo(Uw[0] + Math.floor(uw / 2) - Math.floor(pw / 2), Uw[2] + Math.floor(jw / 2) - Math.floor(ow / 2), Dw)
        }, this.hoverAt = (ww, Pw) => {
          this.placing.hover = [ww, Pw], this.moveCentreTo(this.camera, ww, Pw)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ww, Pw) => {
          const Uw = this.placing,
            {
              eye: Fw,
              forward: Dw,
              tanHalfFovX: uw,
              tanHalfFovY: jw
            } = this.camera,
            pw = {
              eye: [Fw[0], Fw[1], Fw[2]],
              forward: [Dw[0], Dw[1], Dw[2]],
              tanHalfFovX: uw,
              tanHalfFovY: jw
            },
            ow = Uw.corner[1],
            Lw = rP(pw, ww, Pw, ow);
          Uw.hover = null, Uw.drag = Lw && {
            view: pw,
            ground: Lw,
            corner: [Uw.corner[0], Uw.corner[2]],
            level: ow
          }
        }, this.dragTo = (ww, Pw) => {
          const Uw = this.placing.drag,
            Fw = Uw && rP(Uw.view, ww, Pw, Uw.level);
          null !== Uw && null !== Fw && this.moveTo(Uw.corner[0] + Math.round(Fw[0] - Uw.ground[0]), Uw.corner[1] + Math.round(Fw[1] - Uw.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ww = this.view;
          ww.waiting || (ww.blocked ? this.Kt({
            ...ww,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ww = this.placing,
            {
              id: Pw,
              rotation: Uw,
              corner: Fw
            } = ww;
          this.api.sendMessageToServer(Dw, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Pw,
            plotsCornerX: Fw[0],
            plotsCornerY: Fw[1],
            plotsCornerZ: Fw[2],
            plotsRotation: Uw
          }), ww.sent = {
            atMs: performance.now(),
            corner: [...Fw],
            rotation: Uw,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Dw, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new OP(ww), this.meshes = new cP.m(ww)
      }
      getView() {
        return this.view
      }
      yt() {
        const ww = this.placing;
        null !== ww && (null !== ww.sent && !ww.sent.timedOut && performance.now() - ww.sent.atMs > aP.b ? (ww.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ww) || this.chunkWatch.changed() || this.view.settled !== bP(ww, this.view.blocked)) && this.update())
      }
      afterRender(ww) {
        ! function(ww, Pw) {
          for (let Uw = 0; Uw < 3; Uw++) Pw.eye[Uw] = ww.cameraPosition[Uw], Pw.forward[Uw] = ww.cameraDirection[Uw];
          Pw.tanHalfFovX = ww.tanHalfFovX, Pw.tanHalfFovY = ww.tanHalfFovY
        }(ww, this.camera);
        const Pw = this.placing;
        null !== Pw && null !== Pw.hover && this.moveCentreTo(this.camera, Pw.hover[0], Pw.hover[1])
      }
      Gt(ww) {
        const Pw = this.placing;
        if (null === Pw || null === Pw.sent || "active" !== ww[0]) return;
        const {
          sent: Uw
        } = Pw, [, Fw, Dw, uw, jw, pw, ow] = ww;
        Dw && Fw === Pw.id && ow === Uw.rotation && uw === Uw.corner[0] && jw === Uw.corner[1] && pw === Uw.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ww) {
        let [Pw, , Uw] = ww;
        const Fw = this.api.getTargetedBlock();
        if (null === Fw) return null;
        const [Dw, , uw] = Fw.position;
        return [Dw - Math.floor(Pw / 2), uw - Math.floor(Uw / 2)]
      }
      playerLevel() {
        var ww;
        const [Pw, Uw, Fw] = this.api.pH(this.localPlayerId);
        if (null !== (ww = this.api.getLocalPlayerMovement()) && void 0 !== ww && ww.onGround) return Math.ceil(Uw - .01);
        const [Dw, uw, jw] = [Math.floor(Pw), Math.floor(Uw), Math.floor(Fw)];
        for (let pw = uw; pw >= uw - 2; pw--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Dw, pw, jw))) return pw + 1;
        return uw
      }
      followPlayerLevel(ww) {
        if (wU(ww)) return !1;
        const Pw = this.playerLevel();
        return Pw !== ww.corner[1] && (ww.corner[1] = Pw, !0)
      }
      moveCentreTo(ww, Pw, Uw) {
        const Fw = this.placing,
          Dw = rP(ww, Pw, Uw, Fw.corner[1]);
        if (null !== Dw) {
          const [ww, , Pw] = Xw(Fw.id, Fw.rotation).size;
          this.moveTo(Math.round(Dw[0] - ww / 2), Math.round(Dw[1] - Pw / 2))
        }
      }
      moveTo(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Fw = this.placing;
        if (wU(Fw)) return;
        const [Dw, uw, jw] = Fw.corner;
        if (this.centreOnPlot(Dw, jw) && !this.centreOnPlot(ww, Pw, Uw))
          if (this.centreOnPlot(ww, jw, Uw)) Pw = jw;
          else {
            if (!this.centreOnPlot(Dw, Pw, Uw)) return;
            ww = Dw
          } ww === Dw && Pw === jw && Uw === Fw.rotation || (Fw.rotation = Uw, Fw.corner = [ww, uw, Pw], Fw.moved = !0, Fw.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Fw,
          corner: Dw
        } = this.placing, [uw, , jw] = Xw(Fw, Uw).size;
        return this.api.canModifyBlockAt(ww + Math.floor(uw / 2), Dw[1], Pw + Math.floor(jw / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Kt(null)
      }
      update() {
        const {
          id: ww,
          rotation: Pw,
          corner: Uw,
          refusals: Fw
        } = this.placing, Dw = new cP.k, uw = [];
        let jw = !1,
          pw = 0;
        for (const {
            offset: tw,
            block: ew
          }
          of Xw(ww, Pw).cells) {
          const [ww, Pw, Fw] = [Uw[0] + tw[0], Uw[1] + tw[1], Uw[2] + tw[2]];
          uw.push(ww, Pw, Fw);
          const ow = !this.api.canModifyBlockAt(ww, Pw, Fw),
            Lw = this.api.getBlockId(ww, Pw, Fw),
            Kw = !GP(Lw) && !xP(this.api.blockNameToBlockId(ew), Lw);
          jw ||= ow, pw += Kw ? 1 : 0, ow || Kw ? Dw.add(ww, Pw, Fw, cP.h, cP.e) : Dw.add(ww, Pw, Fw, CP(ew), XP, (0, yP.g)(ew))
        }
        this.chunkWatch.watch(uw), this.meshes.show(Dw.toArray());
        const ow = this.view,
          Lw = wU(this.placing),
          Kw = bP(this.placing, jw);
        (null === ow || void 0 === ow ? void 0 : ow.id) === ww && ow.blocked === jw && ow.toClear === pw && ow.waiting === Lw && ow.refusals === Fw && ow.settled === Kw || this.Kt({
          id: ww,
          blocked: jw,
          toClear: pw,
          waiting: Lw,
          refusals: Fw,
          settled: Kw
        })
      }
      Kt(ww) {
        this.view = ww, lw.l.Kt(IP, ww, !0)
      }
    }

    function bP(ww, Pw) {
      let {
        moved: Uw,
        stillSinceMs: Fw
      } = ww;
      return !Pw && performance.now() - Fw >= (Uw ? 1500 : 6e3)
    }

    function wU(ww) {
      let {
        sent: Pw
      } = ww;
      return null !== Pw && !Pw.timedOut
    }
    var PU = Uw(6968);
    class UU {
      constructor(ww) {
        this.placement = ww, this.press = null
      }
      down(ww) {
        if (null !== this.press) return !1;
        const {
          id: Pw,
          mouse: Uw,
          x: Fw,
          y: Dw,
          atMs: uw
        } = ww;
        return this.press = {
          id: Pw,
          mouse: Uw,
          x: Fw,
          y: Dw,
          atMs: uw,
          moved: !1
        }, Uw || this.placement.beginDrag(ww.ndcX, ww.ndcY), !0
      }
      move(ww) {
        const Pw = this.press;
        null !== Pw && Pw.id === ww.id && (Pw.moved ||= Math.hypot(ww.x - Pw.x, ww.y - Pw.y) > 8), ww.mouse ? this.placement.hoverAt(ww.ndcX, ww.ndcY) : (null === Pw || void 0 === Pw ? void 0 : Pw.id) === ww.id && this.placement.dragTo(ww.ndcX, ww.ndcY)
      }
      up(ww) {
        const Pw = this.press;
        (null === Pw || void 0 === Pw ? void 0 : Pw.id) === ww.id && (this.move(ww), this.end(), !Pw.moved && (Pw.mouse || ww.atMs - Pw.atMs <= 250) && this.placement.tap())
      }
      cancel(ww) {
        var Pw;
        (null === (Pw = this.press) || void 0 === Pw ? void 0 : Pw.id) === ww && this.end()
      }
      leave(ww) {
        let {
          id: Pw,
          mouse: Uw
        } = ww;
        Uw && this.placement.endHover(), this.cancel(Pw)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const FU = "PlotsPlacementLayer";

    function DU(ww) {
      let {
        placement: Pw
      } = ww;
      return null === (0, ow.m)(IP, Pw.getView()) ? null : (0, iw.jsx)(uU, {
        placement: Pw
      })
    }

    function uU(ww) {
      let {
        placement: Pw
      } = ww;
      (0, PU.d)(!0, !0, FU);
      const Uw = (0, uw.useMemo)((() => new UU(Pw)), [Pw]);
      return (0, iw.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ww => {
          "mouse" === ww.pointerType && 0 !== ww.button || !Uw.down(jU(ww)) || ww.currentTarget.setPointerCapture(ww.pointerId)
        },
        onPointerMove: ww => {
          Uw.move(jU(ww))
        },
        onPointerUp: ww => {
          Uw.up(jU(ww))
        },
        onPointerCancel: ww => {
          Uw.cancel(ww.pointerId)
        },
        onLostPointerCapture: ww => {
          Uw.cancel(ww.pointerId)
        },
        onPointerLeave: ww => {
          Uw.leave(jU(ww))
        },
        "aria-hidden": !0
      })
    }

    function jU(ww) {
      const {
        left: Pw,
        top: Uw,
        width: Fw,
        height: Dw
      } = ww.currentTarget.getBoundingClientRect();
      return {
        id: ww.pointerId,
        mouse: "mouse" === ww.pointerType,
        x: ww.clientX,
        y: ww.clientY,
        ndcX: (ww.clientX - Pw) / Fw * 2 - 1,
        ndcY: 1 - (ww.clientY - Uw) / Dw * 2,
        atMs: ww.timeStamp
      }
    }

    function pU() {
      return (0, nP.s)().some((ww => ww !== nP.f && ww !== FU))
    }
    const oU = 2500;

    function LU(ww) {
      let {
        hud: Pw,
        guide: Uw,
        tracker: Fw,
        placement: Dw,
        children: jw
      } = ww;
      const {
        t: tw
      } = (0, Kw.F)(), {
        isTouchScreen: ew
      } = (0, pw.p)(["isTouchScreen"]), Qw = (0, ow.m)(FP, Pw.getGuide()), hw = (0, ow.m)(UP, Pw.getPlot()), Ew = (0, ow.m)(Nw, Fw.get()), Zw = function(ww) {
        const {
          loadingOverlayVisible: Pw
        } = (0, pw.p)(["loadingOverlayVisible"]), Uw = (0, gP.i)(), Fw = (0, sP.d)(), [Dw, jw] = (0, uw.useState)(pU);
        (0, uw.useEffect)((() => {
          const ww = () => {
            jw(pU())
          };
          ww();
          const Pw = (0, nP.o)(ww),
            Uw = (0, nP.n)(ww);
          return () => {
            Pw(), Uw()
          }
        }), []);
        const Lw = (0, ow.m)(IP, ww.getView()),
          Kw = "clientGame" === (0, WP.n)(Uw);
        return {
          hudHidden: Fw || Pw,
          journalOpen: Kw,
          covered: Dw || Uw.length > 0 && !Kw,
          placing: null === Lw ? null : Lw.settled ? "placeBuild" : "placeSpot"
        }
      }(Dw), gw = function(ww, Pw, Uw) {
        return "none" === ww[0] || Uw.hudHidden || Uw.journalOpen || Uw.covered ? null : null !== Uw.placing ? Uw.placing : null !== Pw ? "build" : "choose" === ww[1] ? "openJournal" : null
      }(Qw, null === Ew ? null : Ew.id, Zw), Ww = function() {
        const [ww, Pw] = (0, uw.useState)(null), [Uw, Fw] = (0, uw.useState)(!1);
        return (0, ow.i)(DP, (() => {
          Pw(performance.now())
        })), (0, uw.useEffect)((() => {
          if (null === ww) return;
          const Pw = window.setTimeout((() => {
              Fw(!0)
            }), oU),
            Uw = window.setTimeout((() => {
              Fw(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Pw), window.clearTimeout(Uw)
          }
        }), [ww]), Uw
      }() && !Zw.hudHidden && !Zw.covered && !Zw.journalOpen && null === Zw.placing, [nw, sw] = (0, uw.useState)(!1);
      (0, uw.useEffect)((() => {
        Zw.journalOpen && sw(!0)
      }), [Zw.journalOpen]);
      const [aw, lw] = (0, uw.useState)(null), [dw, Hw] = (0, uw.useState)(null), [qw, Mw] = (0, uw.useState)(null), mw = (0, uw.useMemo)((() => ({
        hint: gw,
        journalRef: lw,
        placementCardRef: Hw,
        buildRef: Mw
      })), [gw]), fw = "plot" === hw[0] && "own" === hw[5], Bw = ew && !nw && fw ? {
        onSkip: Uw.skip
      } : null;
      return (0, iw.jsxs)(Aw.Provider, {
        value: mw,
        children: [jw, "openJournal" === gw && null !== aw && (0, iw.jsx)(tP, {
          target: aw,
          placement: "left",
          spotlight: Bw,
          children: ew ? tw("plotsGame:guideOpenJournal") : tw("plotsGame:guideOpenJournalKeys", {
            key: (0, Lw.o)(kw)
          })
        }), "placeSpot" === gw && null !== dw && (0, iw.jsxs)(iw.Fragment, {
          children: [ew && (0, iw.jsx)(ZP, {}), (0, iw.jsx)(tP, {
            target: dw,
            placement: "top",
            children: tw(ew ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === gw && null !== qw && null !== dw && (0, iw.jsx)(tP, {
          target: ew ? qw : dw,
          placement: "top",
          children: tw(ew ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === gw && null !== Ew && (0, iw.jsx)(hP, {
          progress: Ew,
          guide: Uw
        }), Ww && null !== aw && (0, iw.jsx)(tP, {
          target: aw,
          placement: "left",
          children: tw("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var KU = Uw(66406),
      tU = Uw(66415);
    class eU {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.localPlayerId = Pw, this.nextCell = Uw, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ww => {
          this.hand = ww
        }
      }
      afterRender(ww) {
        const Pw = this.hand;
        if (null === Pw) return;
        const Uw = this.nextCell.get();
        if (null === Uw) return void(0, KU.f)(Pw, !0);
        const Fw = (0, tU.b)(Pw, ww, this.api.getPositionView(this.localPlayerId), Uw, 1, 40);
        null !== Fw && (0, KU.e)(Pw, Math.round(100 * Fw.x) / 100, Math.round(100 * Fw.y) / 100)
      }
    }
    var QU = Uw(1943),
      hU = Uw(6985),
      EU = Uw(1182);
    const ZU = {
        farm_hut: Uw.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Uw.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Uw.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Uw.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Uw.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Uw.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Uw.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Uw.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Uw.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Uw.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Uw.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Uw.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      gU = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      WU = ["market_stand", "rusticHome_tent", "farm_hut"].map((ww => ({
        id: ww,
        blocks: Xw(ww, 0).cells.length
      }))).sort(((ww, Pw) => ww.blocks - Pw.blocks)).map(((ww, Pw) => ({
        ...ww,
        effortKey: gU[Pw]
      })));

    function nU(ww) {
      let {
        onBuild: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Kw.F)();
      return (0, iw.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, iw.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, iw.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Uw("plotsGame:guidePickTitle")
          }), (0, iw.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, iw.jsx)("img", {
              src: pP,
              alt: "",
              draggable: !1
            }), Uw("plotsGame:guidePickNote")]
          }), (0, iw.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: WU.map((ww => {
              let {
                id: Fw,
                blocks: Dw,
                effortKey: uw
              } = ww;
              return (0, iw.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, iw.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Pw(Fw)
                  },
                  children: (0, iw.jsx)("img", {
                    src: ZU[Fw],
                    alt: "",
                    draggable: !1
                  })
                }), (0, iw.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, iw.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, iw.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Uw(Mw(Fw).displayName.translationKey)
                    }), (0, iw.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Uw(uw)
                    }), (0, iw.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Uw("plotsGame:journalBlocks", {
                        blocks: String(Dw)
                      })
                    })]
                  }), (0, iw.jsx)(QU.n, {
                    onClick: () => {
                      Pw(Fw)
                    },
                    children: Uw("plotsGame:placementBuild")
                  })]
                })]
              }, Fw)
            }))
          })]
        })
      })
    }

    function sU(ww) {
      let {
        direction: Pw,
        disabled: Uw,
        onTurn: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Kw.F)();
      return (0, iw.jsx)("div", {
        className: ew()("PlotsJournalArrow", Pw),
        children: (0, iw.jsx)(QU.g, {
          disabled: Uw,
          ariaLabel: Dw("Forward" === Pw ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Fw(Pw)
          },
          children: (0, iw.jsx)(Zw.b, {
            name: "angle-up"
          })
        })
      })
    }
    var aU = Uw(5650);
    const AU = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function lU(ww) {
      let {
        page: Pw,
        building: Uw,
        onBuild: Fw,
        onPutAway: Dw
      } = ww;
      const {
        t: uw
      } = (0, Kw.F)(), {
        displayName: jw,
        tier: pw
      } = Mw(Pw.id), ow = Xw(Pw.id, 0).cells.length, Lw = "locked" === Pw.state, tw = Uw ? QU.g : QU.n;
      return (0, iw.jsxs)("article", {
        className: ew()("PlotsJournalPage", {
          Locked: Lw
        }),
        children: [(0, iw.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: uw(jw.translationKey)
        }), (0, iw.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [uw(AU[pw]), " \xb7 ", uw("plotsGame:journalBlocks", {
            blocks: String(ow)
          })]
        }), (0, iw.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [qw.map((ww => (0, iw.jsx)("img", {
            className: ew()({
              Shown: ww === Pw.id
            }),
            src: ZU[ww],
            alt: "",
            draggable: !1
          }, ww))), "completed" === Pw.state && (0, iw.jsx)("span", {
            className: "PlotsJournalStamp",
            children: uw("plotsGame:journalBuilt")
          }), Lw && (0, iw.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, iw.jsx)(Zw.b, {
              name: "lock"
            })
          })]
        }), null !== Pw.note && (0, iw.jsx)("p", {
          className: "PlotsJournalNote",
          children: uw(Pw.note)
        }), (0, iw.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Pw.state && (0, iw.jsx)("p", {
            className: "PlotsJournalHint",
            children: uw("plotsGame:journalLocked", {
              name: uw(Mw(Pw.unlockedBy).displayName.translationKey)
            })
          }), Pw.active && (0, iw.jsxs)(iw.Fragment, {
            children: [(0, iw.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: uw("plotsGame:journalBuilding")
            }), (0, iw.jsx)(QU.k, {
              onClick: Dw,
              children: uw("plotsGame:journalPutAway")
            })]
          }), !Lw && !Pw.active && (0, iw.jsx)(tw, {
            onClick: () => {
              Fw(Pw.id)
            },
            children: uw("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function dU(ww) {
      let {
        className: Pw,
        page: Uw,
        hidden: Fw,
        building: Dw,
        journal: jw
      } = ww;
      const pw = (0, uw.useRef)(null);
      return (0, aU.d)(pw, Fw), (0, iw.jsxs)("div", {
        ref: pw,
        className: ew()("PlotsJournalSide", Pw),
        children: [void 0 !== Uw && (0, iw.jsx)(lU, {
          page: Uw,
          building: Dw,
          onBuild: jw.build,
          onPutAway: jw.putAway
        }), void 0 === Uw && (0, iw.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var HU = Uw(2577);

    function qU(ww) {
      return Math.cos((0, HU.j)(ww))
    }

    function MU(ww) {
      return (0, HU.v)(Math.acos(MP.c.clamp(ww, -1, 1)))
    }

    function mU(ww, Pw, Uw, Fw, Dw) {
      const uw = Math.abs(Pw - ww),
        jw = (0, HU.v)(Dw / (Uw * Math.abs(Math.sin((0, HU.j)(ww))))),
        pw = 450 * Math.min(1, uw / Fw),
        ow = jw > 0 ? 3 * uw / jw : 1 / 0;
      return Math.round(Math.max(120, Math.min(pw, ow)))
    }
    class fU {
      constructor() {
        this.samples = []
      }
      add(ww, Pw) {
        for (this.samples.push({
            x: ww,
            at: Pw
          }); Pw - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ww = this.samples[0],
          Pw = this.samples[this.samples.length - 1];
        return Pw.at > ww.at ? (Pw.x - ww.x) / (Pw.at - ww.at) : 0
      }
    }
    var BU = Uw(4822);

    function zU(ww) {
      return MU(new DOMMatrixReadOnly(getComputedStyle(ww).transform).m11)
    }

    function YU(ww, Pw) {
      ww.style.transform = `rotateY(${-Pw}deg)`, ww.classList.add("Turning")
    }

    function SU(ww, Pw, Uw) {
      const [Fw, Dw] = (0, uw.useState)(Uw), jw = (0, uw.useRef)(null), pw = (0, uw.useRef)(null), ow = (0, uw.useRef)({
        Forward: null,
        Back: null
      }), Lw = Pw ? 2 : 1, Kw = Pw ? 180 : 90, tw = Fw - Fw % Lw, ew = tw > 0, Qw = tw + Lw < ww, hw = (0, uw.useCallback)((() => {
        const ww = pw.current;
        return null === ww ? tw : (pw.current = null, ww.animation.cancel(), (Pw = ow.current[ww.direction]).style.transform = "", Pw.classList.remove("Turning"), null === ww.next ? tw : (Dw(ww.next), ww.next));
        var Pw
      }), [tw]), Ew = (0, uw.useCallback)(((ww, Pw, Uw, Fw) => {
        const Dw = ow.current[ww],
          uw = zU(Dw),
          jw = Pw === ("Forward" === ww) ? Kw : 0;
        YU(Dw, jw);
        const tw = Dw.animate([{
          transform: `rotateY(${-uw}deg)`
        }, {
          transform: `rotateY(${-jw}deg)`
        }], {
          duration: (0, BU.d)() ? 0 : mU(uw, jw, Dw.offsetWidth, Kw, jw > uw ? -Uw : Uw),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        pw.current = {
          direction: ww,
          animation: tw,
          next: Pw ? Fw + ("Forward" === ww ? Lw : -Lw) : null
        }, tw.onfinish = () => {
          var ww;
          (null === (ww = pw.current) || void 0 === ww ? void 0 : ww.animation) === tw && hw()
        }
      }), [Lw, Kw, hw]), Zw = (0, uw.useCallback)((Pw => {
        if (null !== jw.current) return;
        const Uw = hw();
        ("Forward" === Pw ? Uw + Lw < ww : Uw > 0) && Ew(Pw, !0, 0, Uw)
      }), [hw, Ew, Lw, ww]);
      (0, uw.useEffect)((() => () => {
        var ww;
        null === (ww = pw.current) || void 0 === ww || ww.animation.cancel()
      }), []), (0, uw.useEffect)((() => {
        const ww = ww => {
          var Pw;
          ww.pointerId !== (null === (Pw = jw.current) || void 0 === Pw ? void 0 : Pw.pointerId) || jw.current.following || (jw.current = null)
        };
        return window.addEventListener("pointerup", ww), () => {
          window.removeEventListener("pointerup", ww)
        }
      }), []);
      const gw = (ww, Pw, Uw) => {
          const Fw = function(ww, Pw, Uw, Fw) {
            return (ww < 0 ? Uw : Fw) ? MP.c.clampAbs(ww, Pw) : Math.sign(ww) * Pw * (1 - 1 / (.55 * Math.abs(ww) / Pw + 1))
          }(ww.base + Uw, Lw * ww.width, Qw, ew);
          return "Forward" === Pw ? Math.min(Fw, 0) : Math.max(Fw, 0)
        },
        Ww = (ww, Pw) => {
          const Uw = jw.current;
          if (jw.current = null, null === Uw.direction) return;
          Uw.speed.add(ww, Pw);
          const Fw = Uw.speed.get(),
            Dw = gw(Uw, Uw.direction, ww - Uw.x);
          Ew(Uw.direction, null !== function(ww, Pw, Uw, Fw, Dw) {
            if (Math.abs(Pw) >= .3 ? Math.sign(Pw) !== Math.sign(ww) : Math.abs(ww) < .5 * Uw) return null;
            const uw = ww < 0 ? "Forward" : "Back";
            return ("Forward" === uw ? Fw : Dw) ? uw : null
          }(Dw, Fw, Lw * Uw.width, Qw, ew), Fw, tw)
        },
        nw = {
          onPointerDown: ww => {
            var Pw;
            if (!ww.isPrimary || 0 !== ww.button || null !== pw.current && null !== ww.target.closest("button")) return;
            const Uw = new fU;
            Uw.add(ww.clientX, ww.timeStamp);
            const Fw = ow.current.Forward.offsetWidth,
              Dw = pw.current;
            pw.current = null;
            let uw = 0;
            if (null !== Dw) {
              const Pw = ow.current[Dw.direction],
                Uw = zU(Pw);
              Dw.animation.cancel(), YU(Pw, Uw), uw = function(ww, Pw, Uw, Fw) {
                return (ww < 0 ? Uw : Fw) ? ww : Math.sign(ww) * Pw * (1 / (1 - Math.min(Math.abs(ww) / Pw, .99)) - 1) / .55
              }(function(ww, Pw, Uw, Fw) {
                return Uw * (qU(Pw) - qU("Forward" === ww ? 0 : Fw))
              }(Dw.direction, Uw, Fw, Kw), Lw * Fw, Qw, ew), ww.currentTarget.setPointerCapture(ww.pointerId)
            }
            jw.current = {
              pointerId: ww.pointerId,
              x: ww.clientX,
              y: ww.clientY,
              base: uw,
              width: Fw,
              following: null !== Dw,
              direction: null !== (Pw = null === Dw || void 0 === Dw ? void 0 : Dw.direction) && void 0 !== Pw ? Pw : null,
              speed: Uw
            }
          },
          onPointerMove: ww => {
            const Pw = jw.current;
            if (null === Pw || ww.pointerId !== Pw.pointerId) return;
            if (0 === ww.buttons) return void Ww(ww.clientX, ww.timeStamp);
            const Uw = ww.clientX - Pw.x;
            !Pw.following && function(ww, Pw) {
              return Math.abs(ww) > 8 && Math.abs(ww) > Math.abs(Pw)
            }(Uw, ww.clientY - Pw.y) && (Pw.following = !0, Pw.direction = Uw < 0 ? "Forward" : "Back", ww.currentTarget.setPointerCapture(ww.pointerId)), null !== Pw.direction && (Pw.speed.add(ww.clientX, ww.timeStamp), YU(ow.current[Pw.direction], function(ww, Pw, Uw, Fw) {
              const Dw = Uw * qU("Forward" === ww ? 0 : Fw) + Pw;
              return MP.c.clamp(MU(Dw / Uw), 0, Fw)
            }(Pw.direction, gw(Pw, Pw.direction, Uw), Pw.width, Kw)))
          },
          onPointerUp: ww => {
            var Pw;
            ww.pointerId === (null === (Pw = jw.current) || void 0 === Pw ? void 0 : Pw.pointerId) && Ww(ww.clientX, ww.timeStamp)
          },
          onPointerCancel: ww => {
            const Pw = jw.current;
            ww.pointerId === (null === Pw || void 0 === Pw ? void 0 : Pw.pointerId) && (jw.current = null, null !== Pw.direction && Ew(Pw.direction, !1, 0, tw))
          }
        };
      return {
        first: tw,
        step: Lw,
        canGoBack: ew,
        canGoForward: Qw,
        turnPage: Zw,
        leaves: ow,
        pagesHandlers: nw
      }
    }

    function iU(ww, Pw) {
      return ww > Pw && ww >= 600
    }

    function kU(ww) {
      let {
        journal: Pw,
        hud: Uw,
        guide: Fw
      } = ww;
      const {
        t: Dw
      } = (0, Kw.F)(), pw = (0, ow.m)(Yw, Pw.getPages()), Lw = (0, ow.m)(FP, Uw.getGuide()), tw = pw.find((ww => ww.active)), Qw = (hw = Lw, Ew = void 0 === tw ? null : tw.id, "active" === hw[0] && null === Ew);
      var hw, Ew;
      const Zw = (0, EU.k)(iU),
        {
          first: gw,
          step: Ww,
          canGoBack: aw,
          canGoForward: Aw,
          turnPage: lw,
          leaves: dw,
          pagesHandlers: Hw
        } = SU(pw.length, Zw, (() => function(ww) {
          const Pw = ww.findIndex((ww => ww.active));
          return -1 !== Pw ? Pw : Math.max(0, ww.findIndex((ww => "open" === ww.state)))
        }(pw)));
      (0, uw.useEffect)((() => {
        Pw.onOpened()
      }), [Pw]), (0, nw.c)((ww => !Qw && ("ArrowLeft" === ww.code || "ArrowRight" === ww.code) && !(0, sw.isTypingInInput)()), (ww => {
        ww.stopPropagation(), lw("ArrowLeft" === ww.code ? "Back" : "Forward")
      }));
      const qw = void 0 !== tw,
        Mw = (ww, Uw, Fw) => (0, iw.jsx)(dU, {
          className: ww,
          page: Uw >= 0 && Uw < pw.length ? pw[Uw] : void 0,
          hidden: Fw,
          building: qw,
          journal: Pw
        });
      return (0, iw.jsx)(hU.e, {
        close: jw.s,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, iw.jsxs)("section", {
          className: ew()("PlotsJournal", {
            Spread: Zw
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Dw("plotsGame:journalTitle"),
          children: [(0, iw.jsx)(QU.l, {
            className: "PlotsJournalClose",
            onClick: jw.s
          }), "active" === Lw[0] && (0, iw.jsx)(KP, {
            className: "PlotsJournalGuideSkip",
            onSkip: Fw.skip
          }), Qw && (0, iw.jsx)(nU, {
            onBuild: Pw.build
          }), !Qw && (0, iw.jsx)(sU, {
            direction: "Back",
            disabled: !aw,
            onTurn: lw
          }), (0, iw.jsx)("div", {
            hidden: Qw,
            className: "PlotsJournalBookPages",
            ...Hw,
            children: (0, iw.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Zw && Mw("Left", gw - 2, !0), Mw("Right", gw + 2 * Ww - 1, !0), (0, iw.jsxs)("div", {
                ref: ww => {
                  dw.current.Back = ww
                },
                className: "PlotsJournalLeaf Back",
                children: [Mw("Recto", gw - 1, !0), Zw && Mw("Verso", gw, !1)]
              }), (0, iw.jsxs)("div", {
                ref: ww => {
                  dw.current.Forward = ww
                },
                className: "PlotsJournalLeaf Forward",
                children: [Mw("Recto", gw + Ww - 1, !1), Zw && Mw("Verso", gw + Ww, !0)]
              })]
            })
          }), !Qw && (0, iw.jsx)(sU, {
            direction: "Forward",
            disabled: !Aw,
            onTurn: lw
          })]
        })
      })
    }

    function xU(ww, Pw, Uw, Fw, Dw) {
      const uw = Math.hypot(...Pw.dir);
      if (!Number.isFinite(uw) || 0 === uw) return -1;
      const {
        from: jw,
        reach: pw,
        solid: ow
      } = Pw, Lw = [Pw.dir[0] / uw, Pw.dir[1] / uw, Pw.dir[2] / uw], Kw = null === ow ? pw : Math.min(pw, function(ww, Pw, Uw) {
        const Fw = GU(ww, Pw, Uw);
        if (Fw !== 1 / 0) return Fw;
        return (Uw[0] + .5 - ww[0]) * Pw[0] + (Uw[1] + .5 - ww[1]) * Pw[1] + (Uw[2] + .5 - ww[2]) * Pw[2]
      }(jw, Lw, ow) + .75);
      let tw = -1,
        ew = 1 / 0,
        Qw = 1 / 0;
      for (let hw = 0; hw < ww.length; hw += 4) {
        const Pw = [ww[hw], ww[hw + 1], ww[hw + 2]],
          uw = Dw(hw) ? pw : Kw;
        let ow = -1,
          Ew = GU(jw, Lw, Pw);
        if (Ew > uw) {
          const ww = [Pw[0] + .5 - jw[0], Pw[1] + .5 - jw[1], Pw[2] + .5 - jw[2]];
          if (Ew = ww[0] * Lw[0] + ww[1] * Lw[1] + ww[2] * Lw[2], Ew <= 0 || Ew > uw) continue;
          if (ow = Math.hypot(ww[0] - Ew * Lw[0], ww[1] - Ew * Lw[1], ww[2] - Ew * Lw[2]), ow > .7 || !Fw(hw)) continue
        }(ow < ew || ow === ew && Ew < Qw) && Uw(hw) && (tw = hw, ew = ow, Qw = Ew)
      }
      return tw
    }

    function GU(ww, Pw, Uw) {
      let Fw = 0,
        Dw = 1 / 0;
      for (let uw = 0; uw < 3; uw++) {
        const jw = Uw[uw] - ww[uw];
        if (0 === Pw[uw]) {
          if (jw > 0 || jw + 1 < 0) return 1 / 0;
          continue
        }
        const pw = jw / Pw[uw],
          ow = (jw + 1) / Pw[uw];
        Fw = Math.max(Fw, Math.min(pw, ow)), Dw = Math.min(Dw, Math.max(pw, ow))
      }
      return Fw <= Dw ? Fw : 1 / 0
    }
    var vU = Uw(42225),
      CU = Uw(45500),
      yU = Uw(66223);
    const RU = [1, 1, 1];
    class OU {
      constructor(ww) {
        this.api = ww, this.meshes = null, this.shown = null
      }
      show(ww) {
        if (!(0, vU.i)(ww, this.shown))
          if (this.shown = null === ww ? null : [ww[0], ww[1], ww[2]], null !== this.meshes)
            for (const Pw of this.meshes) this.api.setGameMesh(Pw, null === ww ? {
              visible: !1
            } : {
              anchor: ww,
              visible: !0
            });
          else if (null !== ww) {
          const Pw = [CU.e, CU.e, CU.e, 0, 0, 0];
          this.meshes = [this.build([Pw], CU.h, ww), this.build((0, CU.d)(), CU.m, ww)]
        }
      }
      dispose() {
        for (const Pw of null !== (ww = this.meshes) && void 0 !== ww ? ww : []) {
          var ww;
          this.api.disposeGameMesh(Pw)
        }
        this.meshes = null, this.shown = null
      }
      build(ww, Pw, Uw) {
        return (0, yU.q)(this.api, ww, {
          rgb: RU,
          alpha: Pw,
          onTop: !0
        }, Uw)
      }
    }

    function cU(ww, Pw) {
      const Uw = RP.h.UQ / 2;
      return ww[0] < Pw[0] + Uw && ww[0] + 1 > Pw[0] - Uw && ww[1] < Pw[1] + RP.h.FQ && ww[1] + 1 > Pw[1] && ww[2] < Pw[2] + Uw && ww[2] + 1 > Pw[2] - Uw
    }

    function TU(ww, Pw) {
      return ww.getClientOption(Pw, "blockReach") + 1
    }
    class JU {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.localPlayerId = Pw, this.foreseen = Uw, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ww) {
        this.cells = ww
      }
      playerMoved() {
        return VU(this.api.getPositionView(this.localPlayerId)).some(((ww, Pw) => ww !== this.playerCells[Pw]))
      }
      LQ(ww) {
        const Pw = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...VU(Pw)), this.next = this.pickFrom(null === ww ? [Pw[0], Pw[1] + 1, Pw[2]] : (0, vU.e)(ww), (() => !1)), this.next
      }
      pickFrom(ww, Pw) {
        const Uw = this.api.getPositionView(this.localPlayerId),
          Fw = [Uw[0], Uw[1] + RP.h.FQ * RP.h.playerEyeToHeightRatio, Uw[2]],
          Dw = TU(this.api, this.localPlayerId),
          {
            cells: uw
          } = this,
          jw = ww => [uw[ww], uw[ww + 1], uw[ww + 2]],
          pw = function(ww, Pw, Uw, Fw, Dw, uw) {
            let jw = -1,
              pw = -1,
              ow = 1 / 0;
            for (let Lw = 0; Lw < ww.length; Lw += Pw) {
              const Pw = (uw(Lw) ? 2 : 0) + (Fw(Lw) ? 1 : 0);
              if (Pw < pw || Dw(Lw)) continue;
              const Kw = (ww[Lw] + .5 - Uw[0]) ** 2 + (ww[Lw + 1] + .5 - Uw[1]) ** 2 + (ww[Lw + 2] + .5 - Uw[2]) ** 2;
              (Pw > pw || Kw < ow) && (jw = Lw, pw = Pw, ow = Kw)
            }
            return jw
          }(uw, 4, ww, (ww => 1 === uw[ww + 3]), (ww => {
            const Fw = jw(ww);
            return cU(Fw, Uw) || this.foreseen.has(Fw.join()) || Pw(Fw)
          }), (ww => function(ww, Pw, Uw) {
            return (Pw[0] + .5 - ww[0]) ** 2 + (Pw[1] + .5 - ww[1]) ** 2 + (Pw[2] + .5 - ww[2]) ** 2 <= Uw ** 2
          }(Fw, jw(ww), Dw)));
        return -1 === pw ? null : jw(pw)
      }
    }

    function VU(ww) {
      let [Pw, Uw, Fw] = ww;
      const Dw = RP.h.UQ / 2;
      return [Math.floor(Pw), Math.floor(Uw), Math.floor(Fw), Math.floor(Pw - Dw), Math.floor(Pw + Dw), Math.floor(Uw + RP.h.FQ), Math.floor(Fw - Dw), Math.floor(Fw + Dw)]
    }
    class rU {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.localPlayerId = Pw, this.pickNext = Uw, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ww) {
        const [Pw, , Uw] = ww.cameraDirection, Fw = Math.hypot(Pw, Uw);
        Fw > .001 && (this.heading = [Pw / Fw, Uw / Fw])
      }
      tapped(ww, Pw, Uw) {
        const Fw = TU(this.api, this.localPlayerId),
          {
            origin: Dw,
            direction: uw
          } = this.api.getActionRay(),
          jw = [...Dw],
          pw = [
            [jw, [jw[0] + uw[0] * Fw, jw[1] + uw[1] * Fw, jw[2] + uw[2] * Fw]]
          ];
        null !== ww && pw.push([jw, (0, vU.e)(ww)]), this.tap = {
          lines: pw,
          next: Pw,
          ms: Uw
        }
      }
      filled(ww, Pw) {
        this.tap = null, this.turnFrom(ww, Pw), this.retry(Pw)
      }
      arrived(ww, Pw) {
        const {
          tap: Uw
        } = this;
        if (null === Uw || Pw - Uw.ms > 1500) return null;
        const Fw = (0, vU.e)(ww);
        return (0, vU.i)(Uw.next, ww) || Uw.lines.some((ww => {
          let [Pw, Uw] = ww;
          return function(ww, Pw, Uw) {
            const Fw = [Uw[0] - Pw[0], Uw[1] - Pw[1], Uw[2] - Pw[2]],
              Dw = [ww[0] - Pw[0], ww[1] - Pw[1], ww[2] - Pw[2]],
              uw = Fw[0] ** 2 + Fw[1] ** 2 + Fw[2] ** 2,
              jw = 0 === uw ? 0 : Math.min(1, Math.max(0, (Dw[0] * Fw[0] + Dw[1] * Fw[1] + Dw[2] * Fw[2]) / uw));
            return Math.hypot(Dw[0] - Fw[0] * jw, Dw[1] - Fw[1] * jw, Dw[2] - Fw[2] * jw)
          }(Fw, Pw, Uw) <= .9
        })) ? (this.tap = null, this.turnFrom(ww, Pw), Uw.ms) : null
      }
      turnFrom(ww, Pw) {
        this.pending = {
          from: ww,
          ms: Pw,
          turnMs: Math.max(50, Math.min(250, Pw - this.lastFillMs))
        }, this.lastFillMs = Pw
      }
      retry(ww) {
        const {
          pending: Pw
        } = this;
        if (null === Pw) return;
        if (ww - Pw.ms > 1500) return void(this.pending = null);
        const Uw = this.pickNext((0, vU.e)(Pw.from), (ww => (0, vU.i)(ww, Pw.from)));
        if (null === Uw) return;
        this.pending = null;
        const {
          turning: Fw
        } = this;
        if (null !== Fw && ww < Fw.endMs && (0, vU.i)(Fw.to, Uw)) return;
        const Dw = this.api.getActionRay().origin,
          uw = [Uw[0] + .5 - Dw[0], Uw[1] + .5 - Dw[1], Uw[2] + .5 - Dw[2]],
          jw = Math.hypot(uw[0], uw[2]);
        if (jw < .3) {
          const ww = Math.max(jw, .001);
          uw[0] = this.heading[0] * ww, uw[2] = this.heading[1] * ww
        }
        this.api.turnCamera(uw, Pw.turnMs), this.turning = {
          to: Uw,
          endMs: ww + Pw.turnMs
        }
      }
    }
    class IU {
      constructor(ww, Pw, Uw, Fw) {
        this.api = ww, this.localPlayerId = Pw, this.juice = Uw, this.tracker = Fw, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new OP(ww), this.meshes = new cP.m(ww), this.outline = new OU(ww), this.nextCell = new JU(ww, Pw, this.foreseen), this.turn = new rU(ww, Pw, ((ww, Pw) => this.nextCell.pickFrom(ww, Pw)))
      }
      Gt(ww) {
        const Pw = "active" === ww[0] ? `${ww[1]}|${ww[3]}|${ww[4]}|${ww[5]}|${ww[6]}` : "";
        if ("active" !== ww[0]) "built" === ww[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Uw, Fw, Dw, uw] = ww;
          Pw !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Uw) : Uw === this.layerY ? this.burstUnlisted(Fw) : Uw > this.layerY && this.finishLayer(Uw), this.layerY = Uw, this.layerCells.has(Uw) || this.layerCells.set(Uw, Fw.filter(XU)), this.ghostCells = Fw, this.palette = Dw, this.occupiedCells = uw
        }
        Pw !== this.blueprint && (this.tracker.show("active" === ww[0] && ww[2] ? {
          id: ww[1],
          y: ww[4]
        } : null), this.blueprint = Pw, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ww => this.api.blockNameToBlockId(ww))), this.chunkWatch.watch([...this.ghostCells.filter(XU), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ww) {
        this.burstUnlisted([]), ww > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ww)
      }
      yt() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ww = performance.now();
        let Pw = !1;
        for (const [Fw, Dw] of this.foreseen) {
          var Uw;
          if (ww - Dw > 1e3) this.foreseen.delete(Fw), Pw = !0, (null === (Uw = this.lastFilled) || void 0 === Uw ? void 0 : Uw.join()) === Fw && (this.lastFilled = this.lastSeenFilled)
        }(Pw || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ww) {
        const Pw = new Set;
        for (let Dw = 0; Dw < ww.length; Dw += 4) Pw.add(`${ww[Dw]},${ww[Dw+1]},${ww[Dw+2]}`);
        const Uw = [],
          {
            ghostCells: Fw
          } = this;
        for (let Dw = 0; Dw < Fw.length; Dw += 4) {
          const ww = `${Fw[Dw]},${Fw[Dw+1]},${Fw[Dw+2]}`;
          !Pw.has(ww) && this.open.delete(ww) && Uw.push(this.filledCell(Dw))
        }
        this.burst(Uw)
      }
      refresh() {
        const {
          ghostCells: ww,
          palette: Pw,
          occupiedCells: Uw
        } = this, Fw = new cP.k, Dw = new Set, uw = [], jw = [];
        let pw = 0;
        for (let ow = 0; ow < ww.length; ow += 4) {
          const [Uw, Lw, Kw, tw] = [ww[ow], ww[ow + 1], ww[ow + 2], ww[ow + 3]], ew = this.api.getBlockId(Uw, Lw, Kw), Qw = `${Uw},${Lw},${Kw}`, hw = xP(this.blockIds[tw], ew);
          !hw && GP(ew) ? Fw.add(Uw, Lw, Kw, CP(Pw[tw]), cP.j, (0, yP.g)(Pw[tw])) : hw ? this.open.has(Qw) && uw.push(this.filledCell(ow)) : Fw.add(Uw, Lw, Kw, cP.h, cP.e), hw || pw++, !hw && this.api.isBlockInLoadedChunk(Uw, Lw, Kw) && (Dw.add(Qw), jw.push(Uw, Lw, Kw, GP(ew) ? 0 : 1))
        }
        this.open = Dw, this.nextCell.setCells(jw), this.tracker.update(this.layerY, this.topLayerY, pw);
        for (let ow = 0; ow < Uw.length; ow += 3) {
          const [ww, Pw, Dw] = [Uw[ow], Uw[ow + 1], Uw[ow + 2]];
          GP(this.api.getBlockId(ww, Pw, Dw)) || Fw.add(ww, Pw, Dw, cP.h, cP.e)
        }
        this.meshes.show(Fw.toArray()), this.burst(uw), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ww) {
        const Pw = performance.now(),
          Uw = [];
        for (const [Dw, uw, jw] of ww) {
          const ww = [Dw, uw, jw];
          this.lastSeenFilled = ww, this.foreseen.delete(ww.join()) || Uw.push(ww)
        }
        const Fw = this.isHolding(Pw);
        for (const Dw of Uw) {
          if (this.lastFilled = Dw, Fw && this.pressFilled) {
            this.turn.filled(Dw, Pw);
            continue
          }
          const ww = this.turn.arrived(Dw, Pw);
          if (null !== ww) {
            this.pressFilled = Fw;
            for (const [Pw, Uw] of this.foreseen) Uw <= ww && this.foreseen.delete(Pw)
          }
        }
        this.juice.filled(ww)
      }
      showNext() {
        var ww;
        this.outline.show(null !== (ww = this.aimed) && void 0 !== ww ? ww : this.nextCell.LQ(this.lastFilled))
      }
      afterRender(ww) {
        var Pw;
        this.turn.look(ww);
        const Uw = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Uw ? null : Uw.position), this.outline.show(null !== (Pw = this.aimed) && void 0 !== Pw ? Pw : this.nextCell.get())
      }
      isHolding(ww) {
        return null !== this.altMs && ww - this.altMs <= 500
      }
      attemptAltAction(ww) {
        const Pw = performance.now();
        if (this.isHolding(Pw) || (this.pressFilled = !1), this.altMs = Pw, this.pressFilled) return "preventPlacement";
        const Uw = this.findAimed(ww);
        if (null !== Uw) return this.foreseen.set(Uw.join(), Pw), this.lastFilled = Uw, this.aimed = null, this.showNext(), this.turn.filled(Uw, Pw), this.pressFilled = !0, "preventPlacement";
        {
          const Uw = this.nextCell.get();
          null !== Uw && this.turn.tapped(ww, Uw, Pw)
        }
      }
      holdPressOnEntity() {
        const ww = performance.now();
        this.pressFilled && this.isHolding(ww) && (this.altMs = ww)
      }
      findAimed(ww) {
        return function(ww, Pw, Uw, Fw, Dw, uw, jw) {
          const pw = ww.oR(Pw),
            ow = null === pw || null === ww.blockNameToBlockId(pw.name, !0) ? null : pw.name,
            Lw = ww.getPositionView(Pw),
            {
              origin: Kw,
              direction: tw
            } = ww.getActionRay(),
            ew = xU(Fw, {
              from: Kw,
              dir: tw,
              reach: TU(ww, Pw),
              solid: Uw
            }, (Pw => {
              const Uw = [Fw[Pw], Fw[Pw + 1], Fw[Pw + 2]];
              return !xP(Dw[Fw[Pw + 3]], ww.getBlockId(...Uw)) && !jw.has(Uw.join()) && ww.isBlockInLoadedChunk(...Uw) && !cU(Uw, Lw)
            }), (ww => null === ow || ow === vP(Dw[Fw[ww + 3]])), (ww => null !== uw && Fw[ww] === uw[0] && Fw[ww + 1] === uw[1] && Fw[ww + 2] === uw[2]));
          return -1 === ew ? null : [Fw[ew], Fw[ew + 1], Fw[ew + 2]]
        }(this.api, this.localPlayerId, ww, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ww) {
        const {
          ghostCells: Pw
        } = this, [Uw, Fw, Dw] = CP(this.palette[Pw[ww + 3]]);
        return [Pw[ww], Pw[ww + 1], Pw[ww + 2], Uw, Fw, Dw]
      }
    }

    function XU(ww, Pw) {
      return Pw % 4 !== 3
    }
    class NU {
      constructor(ww) {
        this.api = ww, this.sent = !1
      }
      yt() {
        this.sent || pw.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var bU = Uw(4014),
      wF = Uw(66214);

    function PF(ww, Pw, Uw) {
      const Fw = [255 * ww, 255 * Pw, 255 * Uw],
        [Dw, uw, jw] = Fw.map((ww => ww + .4 * (255 - ww)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / wF.b,
        maxLifeTime: .55 / wF.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * wF.b * wF.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Fw, 1],
          maxColor: [Dw, uw, jw, 1]
        }, {
          timeFraction: 1,
          minColor: [...Fw, 0],
          maxColor: [Dw, uw, jw, 0]
        }],
        blendMode: bU.g.Standard
      }
    }
    const UF = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / wF.b,
      maxLifeTime: .9 / wF.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * wF.b * wF.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: bU.g.OneOne
    };
    class FF {
      constructor(ww, Pw) {
        this.api = ww, this.localPlayerId = Pw, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ww) {
        if (this.api.particlesEnabled())
          for (const [Pw, Uw, Fw, Dw, uw, jw] of ww.slice(0, 3)) {
            const ww = `${Dw},${uw},${jw}`;
            let pw = this.chips.get(ww);
            void 0 === pw && (pw = this.api.createParticles(PF(Dw, uw, jw), {
              pos: [Pw + .5, Uw + .5, Fw + .5]
            }), this.chips.set(ww, pw));
            for (let Pw = 0; Pw < 8; Pw++) this.setPoint(Pw, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            pw.emitPoints([Pw + .5, Uw + .5, Fw + .5], this.points, 8)
          }
      }
      layerDone(ww) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Pw = ww.length / 3;
        if (0 === Pw || !this.api.particlesEnabled()) return;
        const Uw = Math.min(Pw, 48),
          [Fw, Dw, uw] = [ww[0] + .5, ww[1] + 1, ww[2] + .5];
        let jw = 0;
        for (let pw = 0; pw < Uw; pw++) {
          const ow = 3 * Math.floor(pw * Pw / Uw);
          for (let Pw = 0; Pw < 2; Pw++) this.setPoint(jw++, ww[ow] + Math.random() - Fw, ww[ow + 1] + 1 - Dw, ww[ow + 2] + Math.random() - uw, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(UF, {
          pos: [Fw, Dw, uw]
        }), this.sparkles.emitPoints([Fw, Dw, uw], this.points, jw)
      }
      dispose() {
        var ww;
        for (const Pw of this.chips.values()) Pw.stop();
        this.chips.clear(), null === (ww = this.sparkles) || void 0 === ww || ww.stop(), this.sparkles = null
      }
      setPoint(ww, Pw, Uw, Fw, Dw) {
        const uw = 4 * ww;
        this.points[uw] = Pw, this.points[uw + 1] = Uw, this.points[uw + 2] = Fw, this.points[uw + 3] = Dw
      }
    }
    const DF = "SpecialAction1",
      uF = "KeyY",
      jF = "KeyX";

    function pF(ww) {
      let {
        placement: Pw
      } = ww;
      const Uw = (0, ow.m)(IP, Pw.getView()),
        {
          t: Fw
        } = (0, Kw.F)(),
        {
          isTouchScreen: Dw
        } = (0, pw.p)(["isTouchScreen"]),
        jw = (0, uw.useContext)(Aw),
        tw = null !== Uw,
        hw = tw && !Uw.blocked && !Uw.waiting;
      if ((0, nw.c)((ww => tw && !ww.repeat && !(0, sw.isTypingInInput)() && !(0, Qw.q)() && !Dw), (ww => {
          const Uw = function(ww, Pw, Uw) {
            if (ww === jF) return Pw.stop;
            if (ww === uF) return Uw ? Pw.build : LF;
            return Lw.A[DF].includes(ww) ? Pw.rotate : null
          }(ww.code, Pw, hw);
          null !== Uw && (ww.stopPropagation(), Uw())
        })), !tw) return null;
      let Zw = Dw ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Uw.blocked ? Zw = "plotsGame:placementOffPlot" : Uw.toClear > 0 ? Zw = "plotsGame:placementClear" : "placeSpot" !== jw.hint && "placeBuild" !== jw.hint || (Zw = null), (0, iw.jsx)(Ew.f, {
        placement: "bottom",
        children: (0, iw.jsxs)("div", {
          ref: jw.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, iw.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Fw(Mw(Uw.id).displayName.translationKey)
          }), null !== Zw && (0, iw.jsx)("div", {
            className: ew()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Uw.refusals > 0
            }),
            children: Fw(Zw)
          }, Uw.refusals), (0, iw.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, iw.jsxs)(QU.g, {
              onClick: Pw.rotate,
              children: [(0, iw.jsx)(oF, {
                noaAction: DF
              }), Fw("plotsGame:placementRotate")]
            }), (0, iw.jsxs)(QU.P, {
              onClick: Pw.stop,
              children: [(0, iw.jsx)(oF, {
                keyCode: jF
              }), Fw("general:cancel")]
            }), (0, iw.jsx)("span", {
              ref: jw.buildRef,
              className: ew()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === jw.hint && hw && Dw
              }),
              children: (0, iw.jsxs)(QU.n, {
                disabled: !hw,
                onClick: Pw.build,
                children: [(0, iw.jsx)(oF, {
                  keyCode: uF
                }), Fw("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function oF(ww) {
      return (0, iw.jsx)(Ww.e, {
        className: "PlotsPlacementKey",
        ...ww
      })
    }

    function LF() {}
    var KF = Uw(4290),
      tF = Uw(42038),
      eF = Uw(2683),
      QF = Uw(1587);
    const hF = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function EF(ww) {
      let {
        hud: Pw
      } = ww;
      const Uw = (0, ow.m)(UP, Pw.getPlot()),
        [Fw, Dw] = (0, uw.useState)(null),
        jw = (0, tF.y)(Fw);
      if ("none" === Uw[0]) return null;
      const [, pw, Lw, Kw, tw, Qw] = Uw;
      return (0, iw.jsx)("div", {
        className: ew()("PlotsPlotBannerContainer", {
          Below: jw
        }),
        children: (0, iw.jsx)(ZF, {
          plotX: pw,
          plotZ: Lw,
          ownerName: Kw,
          ownerId: tw,
          relation: Qw,
          plaqueRef: Dw
        }, `${pw},${Lw}`)
      })
    }

    function ZF(ww) {
      var Pw, Uw;
      let {
        plotX: Fw,
        plotZ: Dw,
        ownerName: uw,
        ownerId: jw,
        relation: pw,
        plaqueRef: ow
      } = ww;
      const {
        t: Lw
      } = (0, Kw.F)(), tw = (0, eF.i)("hiddenPlayerNames"), Qw = (0, eF.i)("players"), hw = null === jw ? null : null !== (Pw = null === (Uw = Qw.byId[jw]) || void 0 === Uw ? void 0 : Uw.cosmetics) && void 0 !== Pw ? Pw : null, Ew = Lw("plotsGame:plotBannerCoords", {
        x: Fw,
        z: Dw
      }), gw = "own" === pw || null !== uw;
      return (0, iw.jsxs)("div", {
        ref: ow,
        className: ew()("PlotsPlotBanner", {
          Own: "own" === pw,
          Shared: "shared" === pw
        }),
        role: "status",
        children: [(0, iw.jsxs)("span", {
          className: ew()("PlotsPlotBannerSeal", {
            Face: null !== hw
          }),
          children: [null !== hw && (0, iw.jsx)(KF.d, {
            cosmetics: hw
          }), null === hw && (0, iw.jsx)(Zw.b, {
            name: hF[pw]
          })]
        }), (0, iw.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, iw.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === pw && Lw("plotsGame:plotBannerYours"), "own" !== pw && null !== uw && Lw("plotsGame:plotBannerOwner", {
              name: (0, QF.g)(uw, tw)
            }), !gw && Ew]
          }), gw && (0, iw.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Ew, "shared" === pw && (0, iw.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Lw("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const gF = function(ww, Pw, Uw, Fw) {
      let {
        localPlayerId: Dw
      } = Fw;
      const pw = new uP;
      let ow = null,
        Lw = null,
        Kw = null,
        tw = null,
        ew = null,
        Qw = null;
      const hw = [];
      return {
        onCreate: ww => {
          ow = new FF(ww, Dw);
          const Pw = new PP;
          Lw = new IU(ww, Dw, ow, Pw), Kw = new NP(ww, Dw), tw = new Sw(ww, Kw), ew = new eU(ww, Dw, Lw.nextCell), Qw = new NU(ww), hw.push((0, jw.W)((0, uw.createElement)(LU, {
            hud: pw,
            guide: ew,
            tracker: Pw,
            placement: Kw
          }, (0, uw.createElement)(EF, {
            hud: pw
          }), (0, uw.createElement)(xw, {
            journal: tw
          }), (0, uw.createElement)(DU, {
            placement: Kw
          }), (0, uw.createElement)(pF, {
            placement: Kw
          })), {
            content: (0, uw.createElement)(kU, {
              journal: tw,
              hud: pw,
              guide: ew
            })
          }))
        },
        yt: () => {
          Qw.yt(), Lw.yt(), Kw.yt(), tw.yt()
        },
        onPlayerAttemptAltAction: (ww, Pw, Uw, Fw, Dw, uw) => {
          if (null !== uw) return void Lw.holdPressOnEntity();
          const jw = void 0 === Pw ? null : [Pw, Uw, Fw];
          return Lw.attemptAltAction(jw)
        },
        onPlayerClickUp: () => {
          Lw.endPress()
        },
        onAfterRender: (ww, Pw) => {
          Kw.afterRender(Pw), Lw.afterRender(Pw), ew.afterRender(Pw)
        },
        onClose: () => {
          for (const ww of hw) ww();
          ow.dispose(), Lw.dispose(), Kw.dispose(), ow = null, Lw = null, Kw = null, tw = null, ew = null, Qw = null
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          if ("plotsPlot" === ww) pw.receivePlot(Pw);
          else if ("plotsBlueprint" === ww) {
            const ww = Pw;
            Lw.Gt(ww), Kw.Gt(ww)
          } else "plotsJournal" === ww ? tw.Gt(Pw) : "plotsJournalOpen" === ww ? tw.openFromServer(Pw) : "plotsPreviewEnd" === ww ? Kw.endFromServer() : "plotsGuide" === ww ? pw.receiveGuide(Pw) : "plotsGuideDone" === ww && pw.receiveGuideDone()
        }
      }
    }
  },
  66214: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      c: () => uw
    });
    const Fw = 1 / .6,
      Dw = {
        kind: "smokePuff"
      };
    class uw {
      constructor(ww, Pw, Uw) {
        this.style = ww, this.capacity = Pw, this.half = Uw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, Pw, Uw) {
        var Fw;
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Uw === this.lastFrame) return !1;
        if (this.lastFrame = Uw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const uw = null !== (Fw = this.particles) && void 0 !== Fw ? Fw : this.make(ww, Pw, Uw);
        return uw && (uw.moveTo(Pw, this.half), uw.emit(Dw)), !0
      }
      make(ww, Pw, Uw) {
        if (Uw - this.failedFrame < this.retryFrames && Uw >= this.failedFrame) return null;
        const uw = ww.createParticles(function(ww, Pw) {
          var Uw;
          const [
            [uw, jw, pw],
            [ow, Lw, Kw]
          ] = ww.colours, [tw, ew] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Qw = {
            minColor: [uw, jw, pw, tw],
            maxColor: [ow, Lw, Kw, ew]
          }, hw = [{
            timeFraction: 0,
            ...Qw
          }];
          return ww.hold && hw.push({
            timeFraction: ww.hold,
            ...Qw
          }), hw.push({
            timeFraction: 1,
            minColor: [uw, jw, pw, 0],
            maxColor: [ow, Lw, Kw, 0]
          }), {
            texture: null !== (Uw = ww.texture) && void 0 !== Uw ? Uw : ww.soft ? Dw : "square_particle",
            capacity: Pw,
            minLifeTime: ww.life[0] / Fw,
            maxLifeTime: ww.life[1] / Fw,
            minEmitPower: ww.power[0] * Fw,
            maxEmitPower: ww.power[1] * Fw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * Fw * Fw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: hw,
            blendMode: ww.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pw,
          half: this.half
        });
        return uw.isLive() ? (this.retryFrames = 0, this.particles = uw, uw) : (uw.dispose(), this.failedFrame = Uw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42462: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      c: () => pw,
      e: () => ow
    });
    const Fw = new Map,
      Dw = [];

    function uw() {
      for (const ww of Dw) ww()
    }

    function jw(ww) {
      var Pw;
      return Fw.set(ww, (null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : 0) + 1), uw(), () => {
        const Pw = Fw.get(ww) - 1;
        0 === Pw ? Fw.delete(ww) : Fw.set(ww, Pw), uw()
      }
    }

    function pw() {
      return [...Fw.keys()]
    }

    function ow(ww) {
      Dw.push(ww)
    }
  },
  38238: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => iw,
      F: () => kw,
      H: () => xw,
      I: () => Sw,
      L: () => Gw,
      b: () => ow,
      f: () => mw,
      i: () => pw,
      k: () => Yw,
      m: () => qw,
      p: () => Aw,
      r: () => zw,
      u: () => Bw,
      x: () => Hw
    });
    var Fw = Uw(36);
    const Dw = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      uw = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      jw = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      pw = uw.filter((ww => "docsButton" !== ww)),
      ow = jw.filter((ww => "aiHelperButton" !== ww)),
      Lw = "codeEditorTutorials",
      Kw = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      tw = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ew = null,
      Qw = null;
    const hw = new Set,
      Ew = new Set;
    let Zw = null;
    const gw = new Set,
      Ww = new Set;

    function nw() {
      Ww.forEach((ww => {
        ww()
      }))
    }

    function sw() {
      if (!ew) {
        const ww = Fw.h.getItem(Lw);
        ew = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ww && null !== ww ? ww : {}
        }
      }
      return ew
    }

    function aw(ww) {
      const Pw = sw();
      Pw[ww] || (ew = {
        ...Pw,
        [ww]: !0
      }, Fw.h.setItem(Lw, ew))
    }

    function Aw(ww) {
      return "docsOverview" === ww ? uw : "aiHelperOverview" === ww ? jw : Qw ? Dw[Qw] : []
    }

    function lw(ww) {
      return ("worldCodeButton" !== ww || !sw().worldCodeIntroShown) && !gw.has(ww)
    }

    function dw(ww) {
      var Pw;
      return (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww ? Zw.stepsDone : hw
    }

    function Hw(ww, Pw) {
      if (! function(ww) {
          return Zw ? Zw.name === ww : "welcome" === ww
        }(ww) || !lw(Pw) || dw(ww).has(Pw)) return !1;
      if (Zw) return !0;
      const Uw = Kw[Pw];
      return Uw ? !sw()[Uw] || Ew.has(Pw) : !sw()[tw[ww]]
    }

    function qw(ww) {
      var Pw;
      return null !== (Pw = Aw(ww).find((Pw => Hw(ww, Pw)))) && void 0 !== Pw ? Pw : null
    }

    function Mw(ww) {
      var Pw;
      aw(tw[ww]), (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww && (Zw = null)
    }

    function mw(ww) {
      const Pw = (Zw ? [Zw.name] : ["welcome", "docsOverview"]).find((Pw => qw(Pw) === ww));
      if (!Pw) return;
      dw(Pw).add(ww);
      const Uw = Kw[ww];
      Uw && (aw(Uw), Zw || Ew.add(ww)), null === qw(Pw) && Mw(Pw), nw()
    }

    function fw(ww, Pw) {
      const Uw = Aw(ww),
        Fw = dw(ww);
      for (let Dw = Uw.indexOf(Pw) - 1; Dw >= 0; Dw--)
        if (Fw.has(Uw[Dw]) && lw(Uw[Dw])) return Uw[Dw];
      return null
    }

    function Bw(ww, Pw) {
      return null !== fw(ww, Pw)
    }

    function zw(ww, Pw) {
      const Uw = fw(ww, Pw);
      Uw && (dw(ww).delete(Uw), nw())
    }

    function Yw(ww) {
      Mw(ww), "welcome" === ww && Aw("welcome").forEach((ww => {
        const Pw = Kw[ww];
        Pw && aw(Pw)
      })), nw()
    }

    function Sw(ww) {
      Zw = {
        name: ww,
        stepsDone: new Set
      }, nw()
    }

    function iw() {
      (Zw || 0 !== hw.size || 0 !== Ew.size) && (Zw = null, hw.clear(), Ew.clear(), nw())
    }

    function kw(ww, Pw) {
      const Uw = Pw ? ww : Qw === ww ? null : Qw;
      Uw !== Qw && (Qw = Uw, nw())
    }

    function xw(ww, Pw) {
      gw.has(ww) === Pw && (Pw ? gw.delete(ww) : gw.add(ww), nw())
    }

    function Gw(ww) {
      return Ww.add(ww), () => {
        Ww.delete(ww)
      }
    }
  },
  66783: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      g: () => tw
    });
    var Fw = Uw(12813),
      Dw = Uw(12840),
      uw = Uw(12857);
    const jw = [0, 0, 0, 1, 1, 1],
      pw = (0, Dw.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      ow = (0, Dw.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Lw = (0, Dw.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Kw = [0, 1, 2, 3].map((ww => (0, Dw.d)((0, Dw.o)([
        [3, 2, 0, 5, 7, 3]
      ], ww))));

    function tw(ww) {
      const {
        UZ: Pw,
        model: Uw,
        blockModel: Dw,
        meta: tw
      } = Fw.h[ww];
      return void 0 !== Pw ? Pw : "CentreCross" === Uw ? pw : null !== Dw && void 0 !== Dw && Dw.startsWith("torch") ? tw.halfblockPlacement === uw.e.side ? Kw[tw.rot - 1] : tw.halfblockPlacement === uw.e.top ? Lw : ow : jw
    }
  },
  42225: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return null === ww || null === Pw ? ww === Pw : ww[0] === Pw[0] && ww[1] === Pw[1] && ww[2] === Pw[2]
    }

    function Dw(ww) {
      return [ww[0] + .5, ww[1] + .5, ww[2] + .5]
    }
    Uw.d(Pw, {
      e: () => Dw,
      i: () => Fw
    })
  },
  42286: (ww, Pw, Uw) => {
    function Fw(ww) {
      return ww.includes("Leaf Bed")
    }

    function Dw(ww) {
      return / Bed(?: Head)?(?:\||$)/.test(ww) && !Fw(ww)
    }

    function uw(ww) {
      return ww.includes(" Strongbed")
    }

    function jw(ww) {
      return Fw(ww) || Dw(ww) || uw(ww)
    }
    Uw.d(Pw, {
      d: () => jw,
      f: () => Fw,
      j: () => uw,
      k: () => Dw
    })
  },
  42284: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(42286),
      Dw = Uw(12813);
    let uw = null;

    function jw() {
      if (null !== uw) return uw;
      const ww = [],
        Pw = [],
        Uw = [],
        jw = [];
      for (const uw of Object.keys(Dw.l))(0, Fw.f)(uw) ? ww.push(uw) : (0, Fw.k)(uw) && Pw.push(uw), (0, Fw.j)(uw) && Uw.push(uw), (uw.includes(" Bed Head") || uw.includes(" Strongbed Head")) && jw.push(uw);
      return uw = {
        leafBeds: ww,
        woolBeds: Pw,
        strongBeds: Uw,
        beds: [...ww, ...Pw, ...Uw],
        bedHeads: jw
      }, uw
    }
    const pw = {
      get leafBeds() {
        return jw().leafBeds
      },
      get woolBeds() {
        return jw().woolBeds
      },
      get strongBeds() {
        return jw().strongBeds
      },
      get beds() {
        return jw().beds
      },
      get bedHeads() {
        return jw().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66721: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);