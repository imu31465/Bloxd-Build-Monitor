export const id = 29;
export const ids = [29];
export const modules = {
  40724: (ff, tf, If) => {
    If.d(tf, {
      c: () => Kf,
      d: () => Of,
      f: () => kf,
      h: () => Xf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(88),
      Ef = If(1659),
      af = If(1768),
      df = If(1651),
      sf = If(1460),
      Df = If(1379),
      zf = If(40728),
      uf = If(1474);

    function Xf(ff) {
      const [tf, If] = (0, Lf.useState)((() => (0, zf.m)(ff)));
      return (0, Lf.useEffect)((() => (If((0, zf.m)(ff)), (0, zf.G)((() => {
        If((0, zf.m)(ff))
      })))), [ff]), tf
    }

    function of(ff, tf) {
      "function" === typeof ff ? ff(tf) : ff && (ff.current = tf)
    }

    function Cf(ff) {
      let {
        tutorial: tf,
        step: If,
        enabled: bf = !0
      } = ff;
      const ef = Xf(tf);
      return bf && ef === If
    }

    function wf(ff, tf) {
      const If = (0, zf.o)(ff),
        bf = If.indexOf(tf);
      return !If.slice(bf + 1).some((tf => (0, zf.w)(ff, tf)))
    }

    function Uf(ff, tf, If, bf) {
      let {
        tutorial: ef,
        step: Lf,
        waitForClick: nf = !1,
        onPrevious: Ef
      } = ff;
      const af = tf && (0, zf.v)(ef, Lf),
        df = tf && !wf(ef, Lf),
        Df = nf ? bf : If;
      let uf = null;
      af ? uf = () => {
        null === Ef || void 0 === Ef || Ef(), (0, zf.r)(ef, Lf)
      } : df && (uf = () => {
        (0, zf.i)(ef)
      }), (0, sf.r)("popup", null !== Df && void 0 !== Df ? Df : If, uf, tf && null !== Df, null, af ? void 0 : "controller:menusSkipTutorial")
    }

    function Jf(ff) {
      let {
        tutorial: tf,
        step: If,
        text: bf,
        waitForClick: ef = !1,
        onPrevious: Lf
      } = ff;
      const {
        t: nf
      } = (0, Df.B)(), Ef = wf(tf, If);
      return (0, uf.jsxs)(uf.Fragment, {
        children: [(0, uf.jsx)("div", {
          className: "TutorialStepText",
          children: bf
        }), (0, uf.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, zf.v)(tf, If) && (0, uf.jsx)(af.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Lf || void 0 === Lf || Lf(), (0, zf.r)(tf, If)
            },
            children: nf("tutorial:back")
          }), !ef && (0, uf.jsx)(af.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, zf.g)(If)
            },
            padDefaultFocus: !0,
            children: nf(Ef ? "tutorial:done" : "tutorial:next")
          }), !Ef && (0, uf.jsx)(af.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, zf.i)(tf)
            },
            children: nf("tutorial:skip")
          })]
        })]
      })
    }
    const rf = 6;

    function Tf(ff) {
      let {
        rect: tf,
        margin: If
      } = ff;
      const bf = Math.max(0, tf.top - If),
        ef = tf.bottom + If,
        Lf = Math.max(0, tf.left - If),
        nf = tf.right + If;
      return (0, uf.jsxs)(uf.Fragment, {
        children: [(0, uf.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: bf
          }
        }), (0, uf.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ef,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, uf.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: bf,
            left: 0,
            width: Lf,
            height: ef - bf
          }
        }), (0, uf.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: bf,
            left: nf,
            right: 0,
            height: ef - bf
          }
        })]
      })
    }

    function Of(ff) {
      let {
        target: tf,
        placement: If,
        boxRef: bf,
        className: af,
        spotlight: sf = !0,
        spotlightMargin: Df = rf,
        children: zf
      } = ff;
      const {
        getArrowProps: Xf,
        getTooltipProps: of,
        setTooltipRef: Cf,
        setTriggerRef: wf,
        update: Uf
      } = (0, Ef.d)({
        placement: If,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Df]
      });
      (0, Lf.useLayoutEffect)((() => {
        wf(tf)
      }), [tf, wf]);
      const Jf = function(ff, tf) {
        const [If, bf] = (0, Lf.useState)(null);
        return (0, Lf.useEffect)((() => {
          if (!tf || !ff) return void bf(null);
          let If = 0,
            ef = null;
          const Lf = () => {
            const tf = ff.getBoundingClientRect();
            ef && tf.left === ef.left && tf.top === ef.top && tf.width === ef.width && tf.height === ef.height || (ef = tf, bf(tf)), If = requestAnimationFrame(Lf)
          };
          return Lf(), () => {
            cancelAnimationFrame(If)
          }
        }), [ff, tf]), If
      }(tf, sf);
      (0, Lf.useEffect)((() => {
        null === Uf || void 0 === Uf || Uf()
      }), [Jf, Uf]), (0, Lf.useEffect)((() => {
        if (sf || !tf || !Uf) return;
        const ff = new ResizeObserver((() => {
          Uf()
        }));
        return ff.observe(tf), tf.parentElement && ff.observe(tf.parentElement), () => {
          ff.disconnect()
        }
      }), [tf, sf, Uf]), (0, Lf.useEffect)((() => {
        sf && (null === tf || void 0 === tf || tf.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [tf, sf]);
      const Of = (0, Lf.useCallback)((ff => {
        Cf(ff), bf && (bf.current = ff)
      }), [Cf, bf]);
      return (0, nf.createPortal)((0, uf.jsxs)(uf.Fragment, {
        children: [Jf && (0, uf.jsx)(Tf, {
          rect: Jf,
          margin: Df
        }), (0, uf.jsxs)("div", {
          ref: Of,
          ...of({
            className: ef()("tooltip-container SmallTextLight TutorialStep", af)
          }),
          children: [zf, (0, uf.jsx)("div", {
            ...Xf({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, df.g)())
    }
    const kf = (0, Lf.forwardRef)((function(ff, tf) {
      let {
        placement: If = "right",
        children: bf,
        ...ef
      } = ff;
      const nf = Cf(ef),
        Ef = (0, Lf.useRef)(null),
        af = (0, Lf.useRef)(null);
      Uf(ef, nf, Ef, af);
      const [df, sf] = (0, Lf.useState)(null), Df = bf.ref, zf = (0, Lf.useCallback)((ff => {
        af.current = ff, sf(ff), of(tf, ff), of(Df, ff)
      }), [tf, Df]);
      return (0, uf.jsxs)(uf.Fragment, {
        children: [(0, Lf.cloneElement)(bf, {
          ref: zf
        }), nf && (0, uf.jsx)(Of, {
          target: df,
          placement: If,
          boxRef: Ef,
          children: (0, uf.jsx)(Jf, {
            ...ef
          })
        })]
      })
    }));

    function Kf(ff) {
      const tf = Cf(ff),
        If = (0, Lf.useRef)(null);
      return Uf(ff, tf, If, null), tf ? (0, nf.createPortal)((0, uf.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, uf.jsx)("div", {
          ref: If,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, uf.jsx)(Jf, {
            ...ff
          })
        })
      }), (0, df.g)()) : null
    }
  },
  64636: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      f: () => af,
      h: () => nf,
      k: () => df,
      l: () => sf
    });
    var bf = If(64640),
      ef = If(64107);
    const Lf = .35,
      nf = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Ef = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      af = [.95, .2, .15];
    class df {
      constructor() {
        this.groups = []
      }
      add(ff, tf, If, ef, Lf) {
        let nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bf.e;
        for (const bf of this.groups)
          if (zf(bf, ef, Lf)) return bf.cells.push(ff, tf, If), void bf.boxes.push(nf);
        this.groups.push({
          rgb: ef,
          look: Lf,
          cells: [ff, tf, If],
          boxes: [nf]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class sf {
      constructor(ff) {
        this.api = ff, this.shown = []
      }
      show(ff) {
        const tf = [];
        for (const If of ff) {
          const ff = this.shown.findIndex((ff => {
            let {
              group: tf
            } = ff;
            return zf(tf, If.rgb, If.look) && uf(tf, If)
          })); - 1 === ff ? tf.push(this.build(If)) : (tf.push(this.shown[ff]), this.shown.splice(ff, 1))
        }
        this.dispose(), this.shown = tf
      }
      dispose() {
        for (const {
            meshes: ff
          }
          of this.shown)
          for (const tf of ff) this.api.disposeGameMesh(tf);
        this.shown = []
      }
      build(ff) {
        const {
          rgb: tf,
          look: If,
          boxes: bf
        } = ff, nf = [tf[0] + (1 - tf[0]) * Lf, tf[1] + (1 - tf[1]) * Lf, tf[2] + (1 - tf[2]) * Lf], Ef = [this.buildMesh(ff.cells, tf, If.alpha, ((ff, tf, ef, Lf) => {
          Df(ff, tf, ef, bf[Lf], If.size, !1)
        })), this.buildMesh(ff.cells, nf, If.alpha, ((ff, tf, ef, Lf) => {
          Df(ff, tf, ef, bf[Lf], If.size, !0)
        }))];
        return If.crossed && Ef.push(this.buildMesh(ff.cells, tf, .9, ((ff, tf, bf) => {
          (0, ef.k)(ff, tf, bf, If.size + .01, .12)
        }))), {
          group: ff,
          meshes: Ef
        }
      }
      buildMesh(ff, tf, If, bf) {
        const ef = [ff[0], ff[1], ff[2]],
          Lf = [],
          nf = [];
        for (let Ef = 0; Ef < ff.length; Ef += 3) bf(Lf, nf, [ff[Ef] - ef[0] + .5, ff[Ef + 1] - ef[1] + .5, ff[Ef + 2] - ef[2] + .5], Ef / 3);
        return this.api.createGameMesh({
          positions: Lf,
          indices: nf
        }, {
          rgb: [tf[0], tf[1], tf[2]],
          alpha: If
        }, ef)
      }
    }

    function Df(ff, tf, If, bf, Lf, nf) {
      for (let Ef = 0; Ef < bf.length; Ef += 6) {
        const af = [0, 0, 0],
          df = [0, 0, 0];
        for (let ff = 0; ff < 3; ff++) af[ff] = If[ff] + ((bf[Ef + ff] + bf[Ef + ff + 3]) / 2 - .5) * Lf, df[ff] = (bf[Ef + ff + 3] - bf[Ef + ff]) * Lf;
        (0, ef.f)(ff, tf, af, df, nf)
      }
    }

    function zf(ff, tf, If) {
      return ff.rgb[0] === tf[0] && ff.rgb[1] === tf[1] && ff.rgb[2] === tf[2] && ff.look === If
    }

    function uf(ff, tf) {
      if (ff.cells.length !== tf.cells.length) return !1;
      for (let If = 0; If < ff.cells.length; If++)
        if (ff.cells[If] !== tf.cells[If]) return !1;
      return ff.boxes.every(((ff, If) => ff === tf.boxes[If]))
    }
  },
  64646: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Cb
    });
    const bf = [0, 90, 180, 270],
      ef = "plotsBlueprintRequest";
    var Lf = If(77),
      nf = If(3982),
      Ef = If(22),
      af = If(1761),
      df = If(2387),
      sf = If(1379),
      Df = If(1293),
      zf = If.n(Df),
      uf = If(1975),
      Xf = If(40920),
      of = If(40495),
      Cf = If(1686),
      wf = If(2535),
      Uf = If(2375),
      Jf = If(5719),
      rf = If(2142);

    function Tf() {}
    const Of = (0, Lf.createContext)({
      hint: null,
      journalRef: Tf,
      placementCardRef: Tf,
      buildRef: Tf
    });
    var kf = If(28);
    const Kf = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      lf = {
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
      Bf = ["small", "medium", "large"].flatMap((ff => Kf.flat().filter((tf => lf[tf].tier === ff))));

    function Qf(ff) {
      return lf[ff]
    }
    const Yf = new Map(Kf.flatMap((ff => ff.slice(1).map(((tf, If) => [tf, ff[If]])))));

    function Af(ff) {
      var tf;
      return null !== (tf = Yf.get(ff)) && void 0 !== tf ? tf : null
    }
    const Sf = {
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

    function Vf(ff, tf) {
      const If = new Set(ff),
        bf = function(ff) {
          const tf = new Set(ff);
          return new Set(Bf.filter((ff => {
            const If = Af(ff);
            return null === If || tf.has(If)
          })))
        }(If);
      return Bf.map((ff => {
        const ef = ff === tf;
        if (If.has(ff)) return {
          id: ff,
          active: ef,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Lf = Sf[ff],
          nf = void 0 === Lf || Lf.firstBuild && If.size > 0 ? null : Lf.key;
        return bf.has(ff) ? {
          id: ff,
          active: ef,
          note: nf,
          state: "open",
          unlockedBy: null
        } : {
          id: ff,
          active: ef,
          note: nf,
          state: "locked",
          unlockedBy: Af(ff)
        }
      }))
    }
    const jf = "plotsJournalChanged";
    class Rf {
      constructor(ff, tf) {
        this.api = ff, this.placement = tf, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Vs(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ff => {
          this.placement.start(ff), (0, nf.o)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(ef, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Fs(ff) {
        let [, tf, If] = ff;
        this.pages = Vf(tf, If), kf.f.Os(jf, this.pages, !0)
      }
      openFromServer(ff) {
        let [, tf] = ff;
        this.openRequested = tf, this.tD()
      }
      tD() {
        const ff = this.openRequested;
        null === ff || Ef.c.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, uf.l)() || (0, rf.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ff, (0, nf.F)()))
      }
      Vs(ff) {
        this.reported.has(ff) || (this.reported.add(ff), this.api.sendMessageToServer(ef, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ff
        }))
      }
    }
    var Pf = If(1474);
    const yf = "KeyJ";

    function mf(ff) {
      let {
        journal: tf
      } = ff;
      const If = (0, af.f)(jf, tf.getPages()),
        {
          isTouchScreen: bf
        } = (0, Ef.m)(["isTouchScreen"]),
        {
          t: ef
        } = (0, sf.B)(),
        df = (0, Lf.useContext)(Of),
        Df = null !== If;
      return (0, Lf.useEffect)((() => Df ? (0, Xf.c)(yf) : void 0), [Df]), (0, Jf.d)((ff => Df && ff.code === yf && !ff.repeat && !(0, rf.isTypingInInput)()), (ff => {
        (0, uf.S)(ff, !0, nf.F)
      })), null === If ? null : (0, Pf.jsx)(of.i, {
        placement: "topRight",
        children: (0, Pf.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Pf.jsxs)("button", {
            ref: df.journalRef,
            type: "button",
            className: zf()("PlotsJournalButton SmallTextBold", {
              Touch: bf
            }),
            onClick: nf.F,
            children: [(0, Pf.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Pf.jsx)(wf.c, {
                itemName: "Book",
                amount: 0
              })
            }), ef("plotsGame:journalButton"), !bf && (0, Pf.jsx)(Uf.b, {
              className: "PlotsJournalButtonKey",
              keyCode: yf
            }), "openJournal" === df.hint && (0, Pf.jsx)(Cf.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var hf = If(11847);
    const vf = [0, 90, 180, 270],
      Nf = /^(meta\|rot\d)\|([lrud]+)$/,
      Gf = "nesw",
      Zf = /^meta\|([nesw]*)\|?(Stacked)?$/,
      xf = function(ff) {
        const tf = new WeakMap;
        return (If, bf) => {
          let ef = tf.get(If);
          return void 0 === ef && (ef = ff(If, bf), tf.set(If, ef)), ef
        }
      }((ff => new Mf(ff)));
    class Mf {
      constructor(ff) {
        this.blockMetadata = ff, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const tf = new Set(Object.keys(ff).map((tf => ff[tf].id)));
        tf.add(0), this.maxBlockId = Math.max(...tf)
      }
      static
      for (ff) {
        return xf(ff)
      }
      getBlockIdMapping(ff, tf) {
        const If = this.getBlockIdMappingKey(ff, tf);
        let bf = this.blockIdMappings.get(If);
        return void 0 === bf && vf.includes(ff) && (bf = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ff, tf), this.blockIdMappings.set(If, bf)), bf
      }
      turnBlockId(ff, tf, If) {
        return this.mapBlockId(this.blockMetadata[ff], tf, this.getRotationMapping(tf, If), If)
      }
      getBlockIdMappingKey(ff, tf) {
        return `r${ff}|m${Number(tf)}`
      }
      createBlockIdMapping(ff, tf, If, bf) {
        const ef = new Uint16Array(tf + 1),
          Lf = this.getRotationMapping(If, bf);
        for (const nf in ff) {
          const tf = ff[nf];
          ef[tf.id] = this.mapBlockId(tf, If, Lf, bf)
        }
        return ef
      }
      getRotationMapping(ff, tf) {
        const If = Math.round(ff / 90),
          bf = new Uint8Array(4);
        for (let ef = 0; ef < 4; ef++) bf[ef] = (4 + ef - If) % 4;
        if (tf) {
          let ff = bf[0];
          bf[0] = bf[1], bf[1] = ff, ff = bf[2], bf[2] = bf[3], bf[3] = ff
        }
        return bf
      }
      mapBlockId(ff, tf, If, bf) {
        var ef;
        const {
          blockMetadata: Lf
        } = this, nf = Math.round(tf / 90), {
          id: Ef,
          meta: af
        } = ff, {
          rot: df,
          rootName: sf,
          metaStr: Df
        } = af;
        let zf;
        const [, uf, Xf] = null !== (ef = Zf.exec(Df)) && void 0 !== ef ? ef : [];
        if (void 0 !== uf) {
          var of, Cf;
          zf = null !== (of = null === (Cf = Lf[`${sf}|meta|${[Gf.split("").filter(((ff,tf)=>uf.split("").some((ff=>{const If=Gf.indexOf(ff);return((bf?3-If:If)+nf)%4===tf})))).join(""),Xf].filter(Boolean).join("|")}`]) || void 0 === Cf ? void 0 : Cf.id) && void 0 !== of ? of : Ef
        } else if (null === df) zf = Ef;
        else {
          var wf, Uf;
          const ff = If[df - 1] + 1;
          let tf = Df.replace(`rot${df}`, `rot${ff}`);
          bf && af.stairsCorner && (tf = tf.replace(/(Left|Right)$/, (ff => "Left" === ff ? "Right" : "Left"))), bf && "Chest" === sf && (tf = tf.replace(/\|(left|right)$/, ((ff, tf) => "left" === tf ? "|right" : "|left")));
          const ef = Nf.exec(tf);
          if (bf && null !== ef) {
            const ff = "lrud".split("").filter((ff => ef[2].includes("l" === ff ? "r" : "r" === ff ? "l" : ff)));
            tf = `${ef[1]}|${ff.join("")}`
          }
          const nf = `${sf}|${tf}`;
          if (zf = null !== (wf = null === (Uf = Lf[nf]) || void 0 === Uf ? void 0 : Uf.id) && void 0 !== wf ? wf : null, null === zf) {
            const ff = Lf[sf];
            zf = ff.rootMetaDesc === nf ? ff.id : Ef
          }
        }
        return zf
      }
    }

    function Wf(ff, tf, If) {
      let {
        xRotationMappedOrigin: bf,
        shouldSwapXZ: ef
      } = If;
      const Lf = ef ? tf : ff;
      return null === bf ? Lf : bf - Lf
    }

    function qf(ff, tf, If) {
      let {
        zRotationMappedOrigin: bf,
        shouldSwapXZ: ef
      } = If;
      const Lf = ef ? ff : tf;
      return null === bf ? Lf : bf - Lf
    }
    const gf = {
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
      pf = new Map;

    function Ff(ff, tf) {
      const If = `${ff}|${tf}`;
      let bf = pf.get(If);
      if (void 0 === bf) {
        const {
          size: ef,
          palette: Lf,
          layers: nf
        } = gf[ff], Ef = 90 === tf || 270 === tf, [af, df] = Ef ? [ef[2], ef[0]] : [ef[0], ef[2]], sf = function(ff, tf, If) {
          let bf = null,
            ef = null,
            Lf = !1;
          switch (ff) {
            case 0:
              break;
            case 90:
              bf = tf - 1, Lf = !0;
              break;
            case 180:
              bf = tf - 1, ef = If - 1;
              break;
            case 270:
              ef = If - 1, Lf = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ff}`)
          }
          return {
            xRotationMappedOrigin: bf,
            zRotationMappedOrigin: ef,
            shouldSwapXZ: Lf
          }
        }(tf, af, df), Df = Mf.for(hf.i), zf = Lf.map((ff => (0, hf.f)(Df.turnBlockId((0, hf.l)(ff), tf, !1)))), uf = [];
        nf.forEach(((ff, tf) => {
          ff.split(" ").forEach(((ff, If) => {
            for (let bf = 0; bf < ff.length; bf++)
              if ("." !== ff[bf]) {
                const ef = [Wf(bf, If, sf), tf, qf(bf, If, sf)];
                uf.push({
                  offset: ef,
                  block: zf[ff.charCodeAt(bf) - "a".charCodeAt(0)]
                })
              }
          }))
        })), bf = {
          size: [af, ef[1], df],
          cells: uf
        }, pf.set(If, bf)
      }
      return bf
    }
    const Hf = "plotsBuildProgressChanged",
      ft = new Map;

    function tt(ff, tf, If) {
      let bf = 0,
        ef = 0;
      return function(ff) {
        let tf = ft.get(ff);
        if (void 0 === tf) {
          const bf = [];
          for (const {
              offset: tf
            }
            of Ff(ff, 0).cells) {
            var If;
            bf[tf[1]] = (null !== (If = bf[tf[1]]) && void 0 !== If ? If : 0) + 1
          }
          tf = bf, ft.set(ff, tf)
        }
        return tf
      }(ff).forEach(((ff, If) => {
        bf += ff, If > tf && (ef += ff)
      })), {
        id: ff,
        filled: bf - ef - If,
        total: bf
      }
    }
    class It {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ff) {
        this.shown = ff, this.topOpen = 0, null === ff && this.Os(null)
      }
      update(ff, tf, If) {
        const bf = this.shown;
        null !== bf && (ff >= tf && (this.topOpen = If), this.Os(tt(bf.id, tf - bf.y, ff >= tf ? If : this.topOpen + If)))
      }
      Os(ff) {
        const tf = this.progress;
        (null === ff || void 0 === ff ? void 0 : ff.id) === (null === tf || void 0 === tf ? void 0 : tf.id) && (null === ff || void 0 === ff ? void 0 : ff.filled) === (null === tf || void 0 === tf ? void 0 : tf.filled) && (null === ff || void 0 === ff ? void 0 : ff.total) === (null === tf || void 0 === tf ? void 0 : tf.total) || (this.progress = ff, kf.f.Os(Hf, ff, !0))
      }
    }
    const bt = "plotsPlotChanged",
      et = "plotsGuideChanged",
      Lt = "plotsGuideDone";
    class nt {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ff) {
        this.plot = ff, kf.f.Os(bt, ff, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ff) {
        this.guide = ff, kf.f.Os(et, ff, !0)
      }
      receiveGuideDone() {
        kf.f.Os(Lt, void 0, !0)
      }
    }
    var Et = If(1460),
      dt = If(64586),
      ct = If(40724),
      st = If(1794);

    function Dt(ff) {
      let {
        onSkip: tf,
        className: If
      } = ff;
      const {
        t: bf
      } = (0, sf.B)();
      return (0, Pf.jsx)("button", {
        type: "button",
        className: zf()("PlotsGuideSkipButton", If),
        ...(0, st.d)(tf, "pointerup"),
        children: bf("tutorial:skip")
      })
    }

    function zt(ff) {
      let {
        target: tf,
        placement: If,
        spotlight: bf = null,
        children: ef
      } = ff;
      const {
        t: nf
      } = (0, sf.B)(), Ef = (0, Lf.useRef)(tf);
      return Ef.current = tf, (0, Et.r)("popup", Ef, null === bf ? null : bf.onSkip, null !== bf, null, "controller:menusSkipTutorial"), (0, Pf.jsxs)(ct.d, {
        target: tf,
        placement: If,
        className: zf()("PlotsGuideBubble", {
          Passive: null === bf
        }),
        spotlight: null !== bf,
        spotlightMargin: 30,
        children: [(0, Pf.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Pf.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: dt,
            alt: "",
            draggable: !1
          }), (0, Pf.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: nf("plotsGame:maverickName")
          }), null !== bf && (0, Pf.jsx)(Dt, {
            onSkip: bf.onSkip
          })]
        }), (0, Pf.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: ef
        })]
      })
    }

    function ut(ff) {
      let {
        className: tf,
        icon: If,
        title: bf,
        children: ef
      } = ff;
      return (0, Pf.jsxs)("div", {
        className: zf()("PlotsCard", tf),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Pf.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Pf.jsx)(Cf.b, {
            name: If
          })
        }), (0, Pf.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Pf.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: bf
          }), ef]
        })]
      })
    }

    function Xt(ff) {
      let {
        progress: tf,
        goal: If
      } = ff;
      const bf = Math.min(tf, If);
      return (0, Pf.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Pf.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": If,
          "aria-valuenow": bf,
          children: (0, Pf.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${bf/If})`
            }
          })
        }), (0, Pf.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [bf, "/", If]
        })]
      })
    }

    function ot(ff) {
      let {
        progress: tf,
        guide: If
      } = ff;
      const {
        t: bf
      } = (0, sf.B)(), {
        isTouchScreen: ef
      } = (0, Ef.m)(["isTouchScreen"]), Lf = tf.filled < 5;
      return (0, Pf.jsxs)(Pf.Fragment, {
        children: [(Lf || tf.total - tf.filled <= 5) && (0, Pf.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Pf.jsx)("div", {
            ref: If.bindHand,
            className: "PlotsGuideHand",
            children: (0, Pf.jsx)(Cf.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Pf.jsx)(of.i, {
          placement: "bottom",
          children: (0, Pf.jsxs)(ut, {
            icon: "hammer",
            title: bf(Qf(tf.id).displayName.translationKey),
            children: [Lf && (0, Pf.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: ef ? bf("plotsGame:guideBuildTouch") : Ct(bf)
            }), (0, Pf.jsx)(Xt, {
              progress: tf.filled,
              goal: tf.total
            })]
          })
        })]
      })
    }

    function Ct(ff) {
      const tf = df.v["alt-fire"][0];
      return "Mouse3" === tf ? ff("plotsGame:guideBuildRightClick") : ff("plotsGame:guideBuildKeys", {
        key: (0, df.o)(tf)
      })
    }

    function wt() {
      return (0, Pf.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Pf.jsx)(Cf.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Ut = If(1480),
      Jt = If(4828),
      rt = If(44205),
      Tt = If(43316),
      Ot = If(43089),
      kt = If(40761),
      Kt = If(11869),
      lt = If(11888),
      Bt = If(452),
      Qt = If(42988);
    const Yt = new Map([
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
      At = [...kt.b.blockRemoveActionRoots, ...Ot.c, ...Kt.h, "Board", "Code Block", "Custom Lobby Block"],
      St = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let Vt = null;

    function jt() {
      return Vt ??= function() {
        const ff = Rt(),
          tf = Math.max(...ff.map((ff => hf.i[ff].id))) + 1,
          If = new Int32Array(tf),
          bf = new Int32Array(tf),
          ef = new Uint8Array(tf).fill(1),
          Lf = new Uint8Array(tf),
          nf = new Uint8Array(tf),
          Ef = new Array(tf).fill("Air"),
          af = new Map,
          df = ff => {
            let tf = af.get(ff);
            return void 0 === tf && (tf = af.size + 1, af.set(ff, tf)), tf
          },
          sf = new Set(At);
        for (const zf of ff) {
          var Df;
          const {
            id: ff,
            meta: tf,
            altActionable: af,
            canBePlacedOver: uf
          } = hf.i[zf];
          If[ff] = df(Pt(zf));
          const Xf = tf.stairsCorner;
          if (null === Xf) bf[ff] = If[ff];
          else {
            const If = Xf.endsWith("Right");
            bf[ff] = df(`${tf.rootName}|rot${If?tf.rot%4+1:tf.rot}|${tf.halfblockPlacement}|${Xf.replace("Right","Left")}`)
          }
          ef[ff] = uf ? 1 : 0, Lf[ff] = af || null !== tf.open || zf in Qt.b || sf.has(tf.rootName) || void 0 !== (0, Ot.e)(tf.rootName) ? 1 : 0;
          const {
            rootName: of
          } = tf;
          nf[ff] = null !== tf.open || Ot.c.includes(of) || of.includes("Bookshelf") || of.includes("Mailbox") ? 1 : 0, Ef[ff] = null !== (Df = (0, Tt.d)(ff)) && void 0 !== Df ? Df : of
        }
        return {
          kinds: If,
          shapes: bf,
          empty: ef,
          inUse: Lf,
          ownAltActionMessage: nf,
          placingItems: Ef
        }
      }(), Vt
    }

    function Rt() {
      return Object.keys(hf.i).filter((ff => hf.i[ff].name === ff))
    }

    function Pt(ff) {
      var tf;
      const If = hf.i[ff],
        {
          rootName: bf,
          rot: ef
        } = If.meta,
        [, ...Lf] = (null !== (tf = If.rootMetaDesc) && void 0 !== tf ? tf : ff).split("|"),
        nf = Lf.filter((ff => !("meta" === ff || St.test(ff) || (0, lt.y)(If) && /^[nesw]+$/.test(ff) || "single" === ff && !0 === hf.i[bf].connectedTexture || Kt.h.includes(bf) && /^[lrud]+$/.test(ff) || Bt.y.includes(bf) && /^(left|right)$/.test(ff))));
      return [bf, ...nf].map((ff => "fenceGate" === If.model && ff === `rot${ef}` ? "rot" + ((ef - 1) % 2 + 1) : ff)).join("|")
    }

    function yt(ff, tf) {
      const {
        kinds: If,
        shapes: bf
      } = jt();
      return If[ff] === If[tf] || bf[ff] === bf[tf]
    }

    function mt(ff) {
      return 1 === jt().empty[ff]
    }

    function ht(ff) {
      return jt().placingItems[ff]
    }

    function vt(ff) {
      return Yt.get(hf.i[ff].meta.rootName)
    }
    var Nt = If(64640),
      Gt = If(876);
    class Zt {
      constructor(ff) {
        this.api = ff, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ff) {
        const tf = Gt.d.Gs;
        this.chunks = [];
        for (let If = 0; If < ff.length; If += 3) {
          const bf = Math.floor(ff[If] / tf),
            ef = Math.floor(ff[If + 1] / tf),
            Lf = Math.floor(ff[If + 2] / tf);
          this.watches(bf, ef, Lf) || this.chunks.push(bf, ef, Lf)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ff = performance.now();
        if (ff - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ff;
        let tf = !1;
        for (let If = 0; If < this.chunks.length; If += 3) {
          const ff = this.api.getChunkVersion(this.chunks[If], this.chunks[If + 1], this.chunks[If + 2]);
          this.versions[If / 3] !== ff && (this.versions[If / 3] = ff, tf = !0)
        }
        return tf
      }
      watches(ff, tf, If) {
        for (let bf = 0; bf < this.chunks.length; bf += 3)
          if (this.chunks[bf] === ff && this.chunks[bf + 1] === tf && this.chunks[bf + 2] === If) return !0;
        return !1
      }
    }
    var xt = If(64636);

    function it(ff, tf, If, bf, ef) {
      if (!ff.isBlockInLoadedChunk(tf, bf - 6, If) || !ff.isBlockInLoadedChunk(tf, bf + 6 + ef, If) || !ff.canModifyBlockAt(tf, bf, If)) return NaN;
      let Lf = bf - 1;
      if (0 !== ff.getBlockId(tf, Lf, If)) {
        for (; Lf < bf + 6 && 0 !== ff.getBlockId(tf, Lf + 1, If);) Lf++;
        return Lf
      }
      for (; Lf > bf - 6;)
        if (Lf--, 0 !== ff.getBlockId(tf, Lf, If)) return Lf;
      return NaN
    }

    function Mt(ff, tf, If, bf, ef) {
      let Lf = 0;
      for (let nf = bf + 1; nf <= bf + ef; nf++) 0 !== ff.getBlockId(tf, nf, If) && Lf++;
      return Lf
    }

    function Wt(ff) {
      const tf = new Map;
      for (const nf of ff) {
        var If;
        if (Number.isNaN(nf)) return null;
        tf.set(nf, (null !== (If = tf.get(nf)) && void 0 !== If ? If : 0) + 1)
      }
      let bf = NaN,
        ef = 0;
      for (const [nf, Ef] of tf)(Ef > ef || Ef === ef && nf < bf) && (bf = nf, ef = Ef);
      let Lf = 0;
      for (const nf of ff) Lf += Math.abs(nf - bf);
      return Lf
    }

    function qt(ff, tf, If, bf) {
      const {
        eye: ef,
        forward: Lf,
        tanHalfFovX: nf,
        tanHalfFovY: Ef
      } = ff, [af, df] = function(ff) {
        let [tf, If, bf] = ff;
        const ef = Math.hypot(tf, bf),
          [Lf, nf] = [bf / ef, -tf / ef];
        return [
          [Lf, 0, nf],
          [If * nf, bf * Lf - tf * nf, -If * Lf]
        ]
      }(Lf), [sf, Df] = [tf * nf, If * Ef], zf = Lf[0] + sf * af[0] + Df * df[0], uf = Lf[1] + Df * df[1], Xf = Lf[2] + sf * af[2] + Df * df[2], of = (bf - ef[1]) / uf;
      return of > 0 && of < 1 / 0 ? [ef[0] + of * zf, ef[2] + of * Xf] : null
    }
    const gt = "plotsBlueprintPlacementChanged",
      pt = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class Ft {
      constructor(ff, tf) {
        this.api = ff, this.localPlayerId = tf, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ff => {
          var tf, If, bf, Lf;
          const nf = null !== (tf = null === (If = this.placing) || void 0 === If ? void 0 : If.rotation) && void 0 !== tf ? tf : 0,
            {
              size: Ef
            } = Ff(ff, nf),
            af = this.api.PU(this.localPlayerId),
            [df, sf] = null !== (bf = null !== (Lf = function(ff, tf, If, bf) {
              const [ef, Lf, nf] = tf, [Ef, af, df] = [Math.floor(If[0]), Math.floor(If[1]), Math.floor(If[2])], sf = 6 + Math.max(ef, nf) / 2, [Df, zf] = [Math.ceil(sf + ef / 2), Math.ceil(sf + nf / 2)], [uf, Xf] = [Ef - Df, df - zf], [of, Cf] = [2 * Df + 1, 2 * zf + 1], wf = new Float64Array(of * Cf), Uf = new Uint16Array(of * Cf);
              for (let kf = 0; kf < of; kf++)
                for (let tf = 0; tf < Cf; tf++) {
                  const If = it(ff, uf + kf, Xf + tf, af, Lf);
                  wf[kf * Cf + tf] = If, Number.isNaN(If) || (Uf[kf * Cf + tf] = Mt(ff, uf + kf, Xf + tf, If, Lf))
                }
              const Jf = Math.hypot(bf[0], bf[2]),
                rf = [];
              let Tf = null,
                Of = 1 / 0;
              for (let kf = 0; kf + ef <= of; kf++)
                for (let ff = 0; ff + nf <= Cf; ff++) {
                  const [tf, Lf] = [uf + kf, Xf + ff], [af, Df] = [tf + ef / 2 - If[0], Lf + nf / 2 - If[2]], zf = Math.hypot(af, Df);
                  if (zf > sf || Ef >= tf - 2 && Ef < tf + ef + 2 && df >= Lf - 2 && df < Lf + nf + 2) continue;
                  rf.length = 0;
                  let of = 0;
                  for (let If = 0; If < ef; If++)
                    for (let tf = 0; tf < nf; tf++) rf.push(wf[(kf + If) * Cf + ff + tf]), of += Uf[(kf + If) * Cf + ff + tf];
                  const Kf = Wt(rf);
                  if (null === Kf) continue;
                  const lf = zf + 3 * (Kf + of) + (1 - (0 === Jf ? 1 : (af * bf[0] + Df * bf[2]) / (zf * Jf))) / 2 * 6;
                  lf < Of && (Of = lf, Tf = [tf, Lf])
                }
              return Tf
            }(this.api, Ef, af, this.camera.forward)) && void 0 !== Lf ? Lf : this.cornerOnTarget(Ef)) && void 0 !== bf ? bf : [Math.floor(af[0]) + 2, Math.floor(af[2])];
          this.placing = {
            id: ff,
            rotation: nf,
            corner: [df, this.playerLevel(), sf],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(ef, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ff,
            rotation: tf,
            corner: If
          } = this.placing, ef = bf[(bf.indexOf(tf) + 1) % bf.length], [Lf, , nf] = Ff(ff, tf).size, [Ef, , af] = Ff(ff, ef).size;
          this.moveTo(If[0] + Math.floor(Lf / 2) - Math.floor(Ef / 2), If[2] + Math.floor(nf / 2) - Math.floor(af / 2), ef)
        }, this.hoverAt = (ff, tf) => {
          this.placing.hover = [ff, tf], this.moveCentreTo(this.camera, ff, tf)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ff, tf) => {
          const If = this.placing,
            {
              eye: bf,
              forward: ef,
              tanHalfFovX: Lf,
              tanHalfFovY: nf
            } = this.camera,
            Ef = {
              eye: [bf[0], bf[1], bf[2]],
              forward: [ef[0], ef[1], ef[2]],
              tanHalfFovX: Lf,
              tanHalfFovY: nf
            },
            af = If.corner[1],
            df = qt(Ef, ff, tf, af);
          If.hover = null, If.drag = df && {
            view: Ef,
            ground: df,
            corner: [If.corner[0], If.corner[2]],
            level: af
          }
        }, this.dragTo = (ff, tf) => {
          const If = this.placing.drag,
            bf = If && qt(If.view, ff, tf, If.level);
          null !== If && null !== bf && this.moveTo(If.corner[0] + Math.round(bf[0] - If.ground[0]), If.corner[1] + Math.round(bf[1] - If.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ff = this.view;
          ff.waiting || (ff.blocked ? this.Os({
            ...ff,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ff = this.placing,
            {
              id: tf,
              rotation: If,
              corner: bf
            } = ff;
          this.api.sendMessageToServer(ef, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: tf,
            plotsCornerX: bf[0],
            plotsCornerY: bf[1],
            plotsCornerZ: bf[2],
            plotsRotation: If
          }), ff.sent = {
            atMs: performance.now(),
            corner: [...bf],
            rotation: If,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(ef, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Zt(ff), this.meshes = new xt.l(ff)
      }
      getView() {
        return this.view
      }
      tD() {
        const ff = this.placing;
        null !== ff && (null !== ff.sent && !ff.sent.timedOut && performance.now() - ff.sent.atMs > rt.e ? (ff.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ff) || this.chunkWatch.changed() || this.view.settled !== Ht(ff, this.view.blocked)) && this.update())
      }
      afterRender(ff) {
        ! function(ff, tf) {
          for (let If = 0; If < 3; If++) tf.eye[If] = ff.cameraPosition[If], tf.forward[If] = ff.cameraDirection[If];
          tf.tanHalfFovX = ff.tanHalfFovX, tf.tanHalfFovY = ff.tanHalfFovY
        }(ff, this.camera);
        const tf = this.placing;
        null !== tf && null !== tf.hover && this.moveCentreTo(this.camera, tf.hover[0], tf.hover[1])
      }
      Fs(ff) {
        const tf = this.placing;
        if (null === tf || null === tf.sent || "active" !== ff[0]) return;
        const {
          sent: If
        } = tf, [, bf, ef, Lf, nf, Ef, af] = ff;
        ef && bf === tf.id && af === If.rotation && Lf === If.corner[0] && nf === If.corner[1] && Ef === If.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ff) {
        let [tf, , If] = ff;
        const bf = this.api.getTargetedBlock();
        if (null === bf) return null;
        const [ef, , Lf] = bf.position;
        return [ef - Math.floor(tf / 2), Lf - Math.floor(If / 2)]
      }
      playerLevel() {
        var ff;
        const [tf, If, bf] = this.api.PU(this.localPlayerId);
        if (null !== (ff = this.api.getLocalPlayerMovement()) && void 0 !== ff && ff.onGround) return Math.ceil(If - .01);
        const [ef, Lf, nf] = [Math.floor(tf), Math.floor(If), Math.floor(bf)];
        for (let Ef = Lf; Ef >= Lf - 2; Ef--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(ef, Ef, nf))) return Ef + 1;
        return Lf
      }
      followPlayerLevel(ff) {
        if (fI(ff)) return !1;
        const tf = this.playerLevel();
        return tf !== ff.corner[1] && (ff.corner[1] = tf, !0)
      }
      moveCentreTo(ff, tf, If) {
        const bf = this.placing,
          ef = qt(ff, tf, If, bf.corner[1]);
        if (null !== ef) {
          const [ff, , tf] = Ff(bf.id, bf.rotation).size;
          this.moveTo(Math.round(ef[0] - ff / 2), Math.round(ef[1] - tf / 2))
        }
      }
      moveTo(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const bf = this.placing;
        if (fI(bf)) return;
        const [ef, Lf, nf] = bf.corner;
        if (this.centreOnPlot(ef, nf) && !this.centreOnPlot(ff, tf, If))
          if (this.centreOnPlot(ff, nf, If)) tf = nf;
          else {
            if (!this.centreOnPlot(ef, tf, If)) return;
            ff = ef
          } ff === ef && tf === nf && If === bf.rotation || (bf.rotation = If, bf.corner = [ff, Lf, tf], bf.moved = !0, bf.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: bf,
          corner: ef
        } = this.placing, [Lf, , nf] = Ff(bf, If).size;
        return this.api.canModifyBlockAt(ff + Math.floor(Lf / 2), ef[1], tf + Math.floor(nf / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Os(null)
      }
      update() {
        const {
          id: ff,
          rotation: tf,
          corner: If,
          refusals: bf
        } = this.placing, ef = new xt.k, Lf = [];
        let nf = !1,
          Ef = 0;
        for (const {
            offset: Df,
            block: zf
          }
          of Ff(ff, tf).cells) {
          const [ff, tf, bf] = [If[0] + Df[0], If[1] + Df[1], If[2] + Df[2]];
          Lf.push(ff, tf, bf);
          const af = !this.api.canModifyBlockAt(ff, tf, bf),
            df = this.api.getBlockId(ff, tf, bf),
            sf = !mt(df) && !yt(this.api.blockNameToBlockId(zf), df);
          nf ||= af, Ef += sf ? 1 : 0, af || sf ? ef.add(ff, tf, bf, xt.f, xt.e) : ef.add(ff, tf, bf, vt(zf), pt, (0, Nt.h)(zf))
        }
        this.chunkWatch.watch(Lf), this.meshes.show(ef.toArray());
        const af = this.view,
          df = fI(this.placing),
          sf = Ht(this.placing, nf);
        (null === af || void 0 === af ? void 0 : af.id) === ff && af.blocked === nf && af.toClear === Ef && af.waiting === df && af.refusals === bf && af.settled === sf || this.Os({
          id: ff,
          blocked: nf,
          toClear: Ef,
          waiting: df,
          refusals: bf,
          settled: sf
        })
      }
      Os(ff) {
        this.view = ff, kf.f.Os(gt, ff, !0)
      }
    }

    function Ht(ff, tf) {
      let {
        moved: If,
        stillSinceMs: bf
      } = ff;
      return !tf && performance.now() - bf >= (If ? 1500 : 6e3)
    }

    function fI(ff) {
      let {
        sent: tf
      } = ff;
      return null !== tf && !tf.timedOut
    }
    var tI = If(6282);
    class II {
      constructor(ff) {
        this.placement = ff, this.press = null
      }
      down(ff) {
        if (null !== this.press) return !1;
        const {
          id: tf,
          mouse: If,
          x: bf,
          y: ef,
          atMs: Lf
        } = ff;
        return this.press = {
          id: tf,
          mouse: If,
          x: bf,
          y: ef,
          atMs: Lf,
          moved: !1
        }, If || this.placement.beginDrag(ff.ndcX, ff.ndcY), !0
      }
      move(ff) {
        const tf = this.press;
        null !== tf && tf.id === ff.id && (tf.moved ||= Math.hypot(ff.x - tf.x, ff.y - tf.y) > 8), ff.mouse ? this.placement.hoverAt(ff.ndcX, ff.ndcY) : (null === tf || void 0 === tf ? void 0 : tf.id) === ff.id && this.placement.dragTo(ff.ndcX, ff.ndcY)
      }
      up(ff) {
        const tf = this.press;
        (null === tf || void 0 === tf ? void 0 : tf.id) === ff.id && (this.move(ff), this.end(), !tf.moved && (tf.mouse || ff.atMs - tf.atMs <= 250) && this.placement.tap())
      }
      cancel(ff) {
        var tf;
        (null === (tf = this.press) || void 0 === tf ? void 0 : tf.id) === ff && this.end()
      }
      leave(ff) {
        let {
          id: tf,
          mouse: If
        } = ff;
        If && this.placement.endHover(), this.cancel(tf)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const bI = "PlotsPlacementLayer";

    function eI(ff) {
      let {
        placement: tf
      } = ff;
      return null === (0, af.f)(gt, tf.getView()) ? null : (0, Pf.jsx)(LI, {
        placement: tf
      })
    }

    function LI(ff) {
      let {
        placement: tf
      } = ff;
      (0, tI.d)(!0, !0, bI);
      const If = (0, Lf.useMemo)((() => new II(tf)), [tf]);
      return (0, Pf.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ff => {
          "mouse" === ff.pointerType && 0 !== ff.button || !If.down(nI(ff)) || ff.currentTarget.setPointerCapture(ff.pointerId)
        },
        onPointerMove: ff => {
          If.move(nI(ff))
        },
        onPointerUp: ff => {
          If.up(nI(ff))
        },
        onPointerCancel: ff => {
          If.cancel(ff.pointerId)
        },
        onLostPointerCapture: ff => {
          If.cancel(ff.pointerId)
        },
        onPointerLeave: ff => {
          If.leave(nI(ff))
        },
        "aria-hidden": !0
      })
    }

    function nI(ff) {
      const {
        left: tf,
        top: If,
        width: bf,
        height: ef
      } = ff.currentTarget.getBoundingClientRect();
      return {
        id: ff.pointerId,
        mouse: "mouse" === ff.pointerType,
        x: ff.clientX,
        y: ff.clientY,
        ndcX: (ff.clientX - tf) / bf * 2 - 1,
        ndcY: 1 - (ff.clientY - If) / ef * 2,
        atMs: ff.timeStamp
      }
    }

    function EI() {
      return (0, Ut.n)().some((ff => ff !== Ut.e && ff !== bI))
    }
    const aI = 2500;

    function dI(ff) {
      let {
        hud: tf,
        guide: If,
        tracker: bf,
        placement: ef,
        children: nf
      } = ff;
      const {
        t: Df
      } = (0, sf.B)(), {
        isTouchScreen: zf
      } = (0, Ef.m)(["isTouchScreen"]), uf = (0, af.f)(et, tf.getGuide()), Xf = (0, af.f)(bt, tf.getPlot()), of = (0, af.f)(Hf, bf.get()), Cf = function(ff) {
        const {
          openInGameMenuName: tf,
          openEverythingMenuName: If,
          loadingOverlayVisible: bf
        } = (0, Ef.m)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), ef = (0, Jt.e)(), [nf, df] = (0, Lf.useState)(EI);
        (0, Lf.useEffect)((() => {
          const ff = () => {
            df(EI())
          };
          ff();
          const tf = (0, Ut.l)(ff),
            If = (0, Ut.k)(ff);
          return () => {
            tf(), If()
          }
        }), []);
        const sf = (0, af.f)(gt, ff.getView()),
          Df = "clientGame" === tf;
        return {
          hudHidden: ef || bf,
          journalOpen: Df,
          covered: nf || null !== If || null !== tf && !Df,
          placing: null === sf ? null : sf.settled ? "placeBuild" : "placeSpot"
        }
      }(ef), wf = function(ff, tf, If) {
        return "none" === ff[0] || If.hudHidden || If.journalOpen || If.covered ? null : null !== If.placing ? If.placing : null !== tf ? "build" : "choose" === ff[1] ? "openJournal" : null
      }(uf, null === of ? null : of.id, Cf), Uf = function() {
        const [ff, tf] = (0, Lf.useState)(null), [If, bf] = (0, Lf.useState)(!1);
        return (0, af.e)(Lt, (() => {
          tf(performance.now())
        })), (0, Lf.useEffect)((() => {
          if (null === ff) return;
          const tf = window.setTimeout((() => {
              bf(!0)
            }), aI),
            If = window.setTimeout((() => {
              bf(!1)
            }), 7500);
          return () => {
            window.clearTimeout(tf), window.clearTimeout(If)
          }
        }), [ff]), If
      }() && !Cf.hudHidden && !Cf.covered && !Cf.journalOpen && null === Cf.placing, [Jf, rf] = (0, Lf.useState)(!1);
      (0, Lf.useEffect)((() => {
        Cf.journalOpen && rf(!0)
      }), [Cf.journalOpen]);
      const [Tf, kf] = (0, Lf.useState)(null), [Kf, lf] = (0, Lf.useState)(null), [Bf, Qf] = (0, Lf.useState)(null), Yf = (0, Lf.useMemo)((() => ({
        hint: wf,
        journalRef: kf,
        placementCardRef: lf,
        buildRef: Qf
      })), [wf]), Af = "plot" === Xf[0] && "own" === Xf[5], Sf = zf && !Jf && Af ? {
        onSkip: If.skip
      } : null;
      return (0, Pf.jsxs)(Of.Provider, {
        value: Yf,
        children: [nf, "openJournal" === wf && null !== Tf && (0, Pf.jsx)(zt, {
          target: Tf,
          placement: "left",
          spotlight: Sf,
          children: zf ? Df("plotsGame:guideOpenJournal") : Df("plotsGame:guideOpenJournalKeys", {
            key: (0, df.o)(yf)
          })
        }), "placeSpot" === wf && null !== Kf && (0, Pf.jsxs)(Pf.Fragment, {
          children: [zf && (0, Pf.jsx)(wt, {}), (0, Pf.jsx)(zt, {
            target: Kf,
            placement: "top",
            children: Df(zf ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === wf && null !== Bf && null !== Kf && (0, Pf.jsx)(zt, {
          target: zf ? Bf : Kf,
          placement: "top",
          children: Df(zf ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === wf && null !== of && (0, Pf.jsx)(ot, {
          progress: of,
          guide: If
        }), Uf && null !== Tf && (0, Pf.jsx)(zt, {
          target: Tf,
          placement: "left",
          children: Df("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var cI = If(64294),
      sI = If(64300);
    class DI {
      constructor(ff, tf, If) {
        this.api = ff, this.localPlayerId = tf, this.nextCell = If, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ff => {
          this.hand = ff
        }
      }
      afterRender(ff) {
        const tf = this.hand;
        if (null === tf) return;
        const If = this.nextCell.get();
        if (null === If) return void(0, cI.d)(tf, !0);
        const bf = (0, sI.c)(tf, ff, this.api.getPositionView(this.localPlayerId), If, 1, 40);
        null !== bf && (0, cI.b)(tf, Math.round(100 * bf.x) / 100, Math.round(100 * bf.y) / 100)
      }
    }
    var zI = If(1768),
      uI = If(6271),
      XI = If(1153);
    const oI = {
        farm_hut: If.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: If.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: If.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: If.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: If.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: If.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: If.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: If.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: If.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: If.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: If.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: If.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      CI = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      wI = ["market_stand", "rusticHome_tent", "farm_hut"].map((ff => ({
        id: ff,
        blocks: Ff(ff, 0).cells.length
      }))).sort(((ff, tf) => ff.blocks - tf.blocks)).map(((ff, tf) => ({
        ...ff,
        effortKey: CI[tf]
      })));

    function UI(ff) {
      let {
        onBuild: tf
      } = ff;
      const {
        t: If
      } = (0, sf.B)();
      return (0, Pf.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Pf.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Pf.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: If("plotsGame:guidePickTitle")
          }), (0, Pf.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Pf.jsx)("img", {
              src: dt,
              alt: "",
              draggable: !1
            }), If("plotsGame:guidePickNote")]
          }), (0, Pf.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: wI.map((ff => {
              let {
                id: bf,
                blocks: ef,
                effortKey: Lf
              } = ff;
              return (0, Pf.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Pf.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    tf(bf)
                  },
                  children: (0, Pf.jsx)("img", {
                    src: oI[bf],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Pf.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Pf.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Pf.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: If(Qf(bf).displayName.translationKey)
                    }), (0, Pf.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: If(Lf)
                    }), (0, Pf.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: If("plotsGame:journalBlocks", {
                        blocks: String(ef)
                      })
                    })]
                  }), (0, Pf.jsx)(zI.q, {
                    onClick: () => {
                      tf(bf)
                    },
                    children: If("plotsGame:placementBuild")
                  })]
                })]
              }, bf)
            }))
          })]
        })
      })
    }

    function JI(ff) {
      let {
        direction: tf,
        disabled: If,
        onTurn: bf
      } = ff;
      const {
        t: ef
      } = (0, sf.B)();
      return (0, Pf.jsx)("div", {
        className: zf()("PlotsJournalArrow", tf),
        children: (0, Pf.jsx)(zI.i, {
          disabled: If,
          ariaLabel: ef("Forward" === tf ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            bf(tf)
          },
          children: (0, Pf.jsx)(Cf.b, {
            name: "angle-up"
          })
        })
      })
    }
    var rI = If(5135);
    const TI = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function OI(ff) {
      let {
        page: tf,
        building: If,
        onBuild: bf,
        onPutAway: ef
      } = ff;
      const {
        t: Lf
      } = (0, sf.B)(), {
        displayName: nf,
        tier: Ef
      } = Qf(tf.id), af = Ff(tf.id, 0).cells.length, df = "locked" === tf.state, Df = If ? zI.i : zI.q;
      return (0, Pf.jsxs)("article", {
        className: zf()("PlotsJournalPage", {
          Locked: df
        }),
        children: [(0, Pf.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Lf(nf.translationKey)
        }), (0, Pf.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Lf(TI[Ef]), " \xb7 ", Lf("plotsGame:journalBlocks", {
            blocks: String(af)
          })]
        }), (0, Pf.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Bf.map((ff => (0, Pf.jsx)("img", {
            className: zf()({
              Shown: ff === tf.id
            }),
            src: oI[ff],
            alt: "",
            draggable: !1
          }, ff))), "completed" === tf.state && (0, Pf.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Lf("plotsGame:journalBuilt")
          }), df && (0, Pf.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Pf.jsx)(Cf.b, {
              name: "lock"
            })
          })]
        }), null !== tf.note && (0, Pf.jsx)("p", {
          className: "PlotsJournalNote",
          children: Lf(tf.note)
        }), (0, Pf.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === tf.state && (0, Pf.jsx)("p", {
            className: "PlotsJournalHint",
            children: Lf("plotsGame:journalLocked", {
              name: Lf(Qf(tf.unlockedBy).displayName.translationKey)
            })
          }), tf.active && (0, Pf.jsxs)(Pf.Fragment, {
            children: [(0, Pf.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Lf("plotsGame:journalBuilding")
            }), (0, Pf.jsx)(zI.k, {
              onClick: ef,
              children: Lf("plotsGame:journalPutAway")
            })]
          }), !df && !tf.active && (0, Pf.jsx)(Df, {
            onClick: () => {
              bf(tf.id)
            },
            children: Lf("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function kI(ff) {
      let {
        className: tf,
        page: If,
        hidden: bf,
        building: ef,
        journal: nf
      } = ff;
      const Ef = (0, Lf.useRef)(null);
      return (0, rI.d)(Ef, bf), (0, Pf.jsxs)("div", {
        ref: Ef,
        className: zf()("PlotsJournalSide", tf),
        children: [void 0 !== If && (0, Pf.jsx)(OI, {
          page: If,
          building: ef,
          onBuild: nf.build,
          onPutAway: nf.putAway
        }), void 0 === If && (0, Pf.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var KI = If(2364);

    function lI(ff) {
      return Math.cos((0, KI.i)(ff))
    }

    function BI(ff) {
      return (0, KI.u)(Math.acos(Bt.d.clamp(ff, -1, 1)))
    }

    function QI(ff, tf, If, bf, ef) {
      const Lf = Math.abs(tf - ff),
        nf = (0, KI.u)(ef / (If * Math.abs(Math.sin((0, KI.i)(ff))))),
        Ef = 450 * Math.min(1, Lf / bf),
        af = nf > 0 ? 3 * Lf / nf : 1 / 0;
      return Math.round(Math.max(120, Math.min(Ef, af)))
    }
    class YI {
      constructor() {
        this.samples = []
      }
      add(ff, tf) {
        for (this.samples.push({
            x: ff,
            at: tf
          }); tf - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ff = this.samples[0],
          tf = this.samples[this.samples.length - 1];
        return tf.at > ff.at ? (tf.x - ff.x) / (tf.at - ff.at) : 0
      }
    }
    var AI = If(4534);

    function SI(ff) {
      return BI(new DOMMatrixReadOnly(getComputedStyle(ff).transform).m11)
    }

    function VI(ff, tf) {
      ff.style.transform = `rotateY(${-tf}deg)`, ff.classList.add("Turning")
    }

    function jI(ff, tf, If) {
      const [bf, ef] = (0, Lf.useState)(If), nf = (0, Lf.useRef)(null), Ef = (0, Lf.useRef)(null), af = (0, Lf.useRef)({
        Forward: null,
        Back: null
      }), df = tf ? 2 : 1, sf = tf ? 180 : 90, Df = bf - bf % df, zf = Df > 0, uf = Df + df < ff, Xf = (0, Lf.useCallback)((() => {
        const ff = Ef.current;
        return null === ff ? Df : (Ef.current = null, ff.animation.cancel(), (tf = af.current[ff.direction]).style.transform = "", tf.classList.remove("Turning"), null === ff.next ? Df : (ef(ff.next), ff.next));
        var tf
      }), [Df]), of = (0, Lf.useCallback)(((ff, tf, If, bf) => {
        const ef = af.current[ff],
          Lf = SI(ef),
          nf = tf === ("Forward" === ff) ? sf : 0;
        VI(ef, nf);
        const Df = ef.animate([{
          transform: `rotateY(${-Lf}deg)`
        }, {
          transform: `rotateY(${-nf}deg)`
        }], {
          duration: (0, AI.d)() ? 0 : QI(Lf, nf, ef.offsetWidth, sf, nf > Lf ? -If : If),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Ef.current = {
          direction: ff,
          animation: Df,
          next: tf ? bf + ("Forward" === ff ? df : -df) : null
        }, Df.onfinish = () => {
          var ff;
          (null === (ff = Ef.current) || void 0 === ff ? void 0 : ff.animation) === Df && Xf()
        }
      }), [df, sf, Xf]), Cf = (0, Lf.useCallback)((tf => {
        if (null !== nf.current) return;
        const If = Xf();
        ("Forward" === tf ? If + df < ff : If > 0) && of(tf, !0, 0, If)
      }), [Xf, of, df, ff]);
      (0, Lf.useEffect)((() => () => {
        var ff;
        null === (ff = Ef.current) || void 0 === ff || ff.animation.cancel()
      }), []), (0, Lf.useEffect)((() => {
        const ff = ff => {
          var tf;
          ff.pointerId !== (null === (tf = nf.current) || void 0 === tf ? void 0 : tf.pointerId) || nf.current.following || (nf.current = null)
        };
        return window.addEventListener("pointerup", ff), () => {
          window.removeEventListener("pointerup", ff)
        }
      }), []);
      const wf = (ff, tf, If) => {
          const bf = function(ff, tf, If, bf) {
            return (ff < 0 ? If : bf) ? Bt.d.clampAbs(ff, tf) : Math.sign(ff) * tf * (1 - 1 / (.55 * Math.abs(ff) / tf + 1))
          }(ff.base + If, df * ff.width, uf, zf);
          return "Forward" === tf ? Math.min(bf, 0) : Math.max(bf, 0)
        },
        Uf = (ff, tf) => {
          const If = nf.current;
          if (nf.current = null, null === If.direction) return;
          If.speed.add(ff, tf);
          const bf = If.speed.get(),
            ef = wf(If, If.direction, ff - If.x);
          of(If.direction, null !== function(ff, tf, If, bf, ef) {
            if (Math.abs(tf) >= .3 ? Math.sign(tf) !== Math.sign(ff) : Math.abs(ff) < .5 * If) return null;
            const Lf = ff < 0 ? "Forward" : "Back";
            return ("Forward" === Lf ? bf : ef) ? Lf : null
          }(ef, bf, df * If.width, uf, zf), bf, Df)
        },
        Jf = {
          onPointerDown: ff => {
            var tf;
            if (!ff.isPrimary || 0 !== ff.button || null !== Ef.current && null !== ff.target.closest("button")) return;
            const If = new YI;
            If.add(ff.clientX, ff.timeStamp);
            const bf = af.current.Forward.offsetWidth,
              ef = Ef.current;
            Ef.current = null;
            let Lf = 0;
            if (null !== ef) {
              const tf = af.current[ef.direction],
                If = SI(tf);
              ef.animation.cancel(), VI(tf, If), Lf = function(ff, tf, If, bf) {
                return (ff < 0 ? If : bf) ? ff : Math.sign(ff) * tf * (1 / (1 - Math.min(Math.abs(ff) / tf, .99)) - 1) / .55
              }(function(ff, tf, If, bf) {
                return If * (lI(tf) - lI("Forward" === ff ? 0 : bf))
              }(ef.direction, If, bf, sf), df * bf, uf, zf), ff.currentTarget.setPointerCapture(ff.pointerId)
            }
            nf.current = {
              pointerId: ff.pointerId,
              x: ff.clientX,
              y: ff.clientY,
              base: Lf,
              width: bf,
              following: null !== ef,
              direction: null !== (tf = null === ef || void 0 === ef ? void 0 : ef.direction) && void 0 !== tf ? tf : null,
              speed: If
            }
          },
          onPointerMove: ff => {
            const tf = nf.current;
            if (null === tf || ff.pointerId !== tf.pointerId) return;
            if (0 === ff.buttons) return void Uf(ff.clientX, ff.timeStamp);
            const If = ff.clientX - tf.x;
            !tf.following && function(ff, tf) {
              return Math.abs(ff) > 8 && Math.abs(ff) > Math.abs(tf)
            }(If, ff.clientY - tf.y) && (tf.following = !0, tf.direction = If < 0 ? "Forward" : "Back", ff.currentTarget.setPointerCapture(ff.pointerId)), null !== tf.direction && (tf.speed.add(ff.clientX, ff.timeStamp), VI(af.current[tf.direction], function(ff, tf, If, bf) {
              const ef = If * lI("Forward" === ff ? 0 : bf) + tf;
              return Bt.d.clamp(BI(ef / If), 0, bf)
            }(tf.direction, wf(tf, tf.direction, If), tf.width, sf)))
          },
          onPointerUp: ff => {
            var tf;
            ff.pointerId === (null === (tf = nf.current) || void 0 === tf ? void 0 : tf.pointerId) && Uf(ff.clientX, ff.timeStamp)
          },
          onPointerCancel: ff => {
            const tf = nf.current;
            ff.pointerId === (null === tf || void 0 === tf ? void 0 : tf.pointerId) && (nf.current = null, null !== tf.direction && of(tf.direction, !1, 0, Df))
          }
        };
      return {
        first: Df,
        step: df,
        canGoBack: zf,
        canGoForward: uf,
        turnPage: Cf,
        leaves: af,
        pagesHandlers: Jf
      }
    }

    function RI(ff, tf) {
      return ff > tf && ff >= 600
    }

    function PI(ff) {
      let {
        journal: tf,
        hud: If,
        guide: bf
      } = ff;
      const {
        t: ef
      } = (0, sf.B)(), Ef = (0, af.f)(jf, tf.getPages()), df = (0, af.f)(et, If.getGuide()), Df = Ef.find((ff => ff.active)), uf = (Xf = df, of = void 0 === Df ? null : Df.id, "active" === Xf[0] && null === of);
      var Xf, of;
      const Cf = (0, XI.k)(RI),
        {
          first: wf,
          step: Uf,
          canGoBack: Tf,
          canGoForward: Of,
          turnPage: kf,
          leaves: Kf,
          pagesHandlers: lf
        } = jI(Ef.length, Cf, (() => function(ff) {
          const tf = ff.findIndex((ff => ff.active));
          return -1 !== tf ? tf : Math.max(0, ff.findIndex((ff => "open" === ff.state)))
        }(Ef)));
      (0, Lf.useEffect)((() => {
        tf.onOpened()
      }), [tf]), (0, Jf.d)((ff => !uf && ("ArrowLeft" === ff.code || "ArrowRight" === ff.code) && !(0, rf.isTypingInInput)()), (ff => {
        ff.stopPropagation(), kf("ArrowLeft" === ff.code ? "Back" : "Forward")
      }));
      const Bf = void 0 !== Df,
        Qf = (ff, If, bf) => (0, Pf.jsx)(kI, {
          className: ff,
          page: If >= 0 && If < Ef.length ? Ef[If] : void 0,
          hidden: bf,
          building: Bf,
          journal: tf
        });
      return (0, Pf.jsx)(uI.e, {
        close: nf.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Pf.jsxs)("section", {
          className: zf()("PlotsJournal", {
            Spread: Cf
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": ef("plotsGame:journalTitle"),
          children: [(0, Pf.jsx)(zI.o, {
            className: "PlotsJournalClose",
            onClick: nf.r
          }), "active" === df[0] && (0, Pf.jsx)(Dt, {
            className: "PlotsJournalGuideSkip",
            onSkip: bf.skip
          }), uf && (0, Pf.jsx)(UI, {
            onBuild: tf.build
          }), !uf && (0, Pf.jsx)(JI, {
            direction: "Back",
            disabled: !Tf,
            onTurn: kf
          }), (0, Pf.jsx)("div", {
            hidden: uf,
            className: "PlotsJournalBookPages",
            ...lf,
            children: (0, Pf.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Cf && Qf("Left", wf - 2, !0), Qf("Right", wf + 2 * Uf - 1, !0), (0, Pf.jsxs)("div", {
                ref: ff => {
                  Kf.current.Back = ff
                },
                className: "PlotsJournalLeaf Back",
                children: [Qf("Recto", wf - 1, !0), Cf && Qf("Verso", wf, !1)]
              }), (0, Pf.jsxs)("div", {
                ref: ff => {
                  Kf.current.Forward = ff
                },
                className: "PlotsJournalLeaf Forward",
                children: [Qf("Recto", wf + Uf - 1, !1), Cf && Qf("Verso", wf + Uf, !0)]
              })]
            })
          }), !uf && (0, Pf.jsx)(JI, {
            direction: "Forward",
            disabled: !Of,
            onTurn: kf
          })]
        })
      })
    }

    function yI(ff, tf, If, bf, ef) {
      const Lf = Math.hypot(...tf.dir);
      if (!Number.isFinite(Lf) || 0 === Lf) return -1;
      const {
        from: nf,
        reach: Ef,
        solid: af
      } = tf, df = [tf.dir[0] / Lf, tf.dir[1] / Lf, tf.dir[2] / Lf], sf = null === af ? Ef : Math.min(Ef, function(ff, tf, If) {
        const bf = mI(ff, tf, If);
        if (bf !== 1 / 0) return bf;
        return (If[0] + .5 - ff[0]) * tf[0] + (If[1] + .5 - ff[1]) * tf[1] + (If[2] + .5 - ff[2]) * tf[2]
      }(nf, df, af) + .75);
      let Df = -1,
        zf = 1 / 0,
        uf = 1 / 0;
      for (let Xf = 0; Xf < ff.length; Xf += 4) {
        const tf = [ff[Xf], ff[Xf + 1], ff[Xf + 2]],
          Lf = ef(Xf) ? Ef : sf;
        let af = -1,
          of = mI(nf, df, tf);
        if (of > Lf) {
          const ff = [tf[0] + .5 - nf[0], tf[1] + .5 - nf[1], tf[2] + .5 - nf[2]];
          if (of = ff[0] * df[0] + ff[1] * df[1] + ff[2] * df[2], of <= 0 || of > Lf) continue;
          if (af = Math.hypot(ff[0] - of * df[0], ff[1] - of * df[1], ff[2] - of * df[2]), af > .7 || !bf(Xf)) continue
        }(af < zf || af === zf && of < uf) && If(Xf) && (Df = Xf, zf = af, uf = of)
      }
      return Df
    }

    function mI(ff, tf, If) {
      let bf = 0,
        ef = 1 / 0;
      for (let Lf = 0; Lf < 3; Lf++) {
        const nf = If[Lf] - ff[Lf];
        if (0 === tf[Lf]) {
          if (nf > 0 || nf + 1 < 0) return 1 / 0;
          continue
        }
        const Ef = nf / tf[Lf],
          af = (nf + 1) / tf[Lf];
        bf = Math.max(bf, Math.min(Ef, af)), ef = Math.min(ef, Math.max(Ef, af))
      }
      return bf <= ef ? bf : 1 / 0
    }
    var hI = If(40730),
      vI = If(43275),
      NI = If(64107);
    const GI = [1, 1, 1];
    class ZI {
      constructor(ff) {
        this.api = ff, this.meshes = null, this.shown = null
      }
      show(ff) {
        if (!(0, hI.d)(ff, this.shown))
          if (this.shown = null === ff ? null : [ff[0], ff[1], ff[2]], null !== this.meshes)
            for (const tf of this.meshes) this.api.setGameMesh(tf, null === ff ? {
              visible: !1
            } : {
              anchor: ff,
              visible: !0
            });
          else if (null !== ff) {
          const tf = [vI.e, vI.e, vI.e, 0, 0, 0];
          this.meshes = [this.build([tf], vI.f, ff), this.build((0, vI.b)(), vI.m, ff)]
        }
      }
      dispose() {
        for (const tf of null !== (ff = this.meshes) && void 0 !== ff ? ff : []) {
          var ff;
          this.api.disposeGameMesh(tf)
        }
        this.meshes = null, this.shown = null
      }
      build(ff, tf, If) {
        return (0, NI.q)(this.api, ff, {
          rgb: GI,
          alpha: tf,
          onTop: !0
        }, If)
      }
    }

    function xI(ff, tf) {
      const If = Gt.d.sz / 2;
      return ff[0] < tf[0] + If && ff[0] + 1 > tf[0] - If && ff[1] < tf[1] + Gt.d.Dz && ff[1] + 1 > tf[1] && ff[2] < tf[2] + If && ff[2] + 1 > tf[2] - If
    }

    function iI(ff, tf) {
      return ff.getClientOption(tf, "blockReach") + 1
    }
    class MI {
      constructor(ff, tf, If) {
        this.api = ff, this.localPlayerId = tf, this.foreseen = If, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ff) {
        this.cells = ff
      }
      playerMoved() {
        return WI(this.api.getPositionView(this.localPlayerId)).some(((ff, tf) => ff !== this.playerCells[tf]))
      }
      wz(ff) {
        const tf = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...WI(tf)), this.next = this.pickFrom(null === ff ? [tf[0], tf[1] + 1, tf[2]] : (0, hI.c)(ff), (() => !1)), this.next
      }
      pickFrom(ff, tf) {
        const If = this.api.getPositionView(this.localPlayerId),
          bf = [If[0], If[1] + Gt.d.Dz * Gt.d.playerEyeToHeightRatio, If[2]],
          ef = iI(this.api, this.localPlayerId),
          {
            cells: Lf
          } = this,
          nf = ff => [Lf[ff], Lf[ff + 1], Lf[ff + 2]],
          Ef = function(ff, tf, If, bf, ef, Lf) {
            let nf = -1,
              Ef = -1,
              af = 1 / 0;
            for (let df = 0; df < ff.length; df += tf) {
              const tf = (Lf(df) ? 2 : 0) + (bf(df) ? 1 : 0);
              if (tf < Ef || ef(df)) continue;
              const sf = (ff[df] + .5 - If[0]) ** 2 + (ff[df + 1] + .5 - If[1]) ** 2 + (ff[df + 2] + .5 - If[2]) ** 2;
              (tf > Ef || sf < af) && (nf = df, Ef = tf, af = sf)
            }
            return nf
          }(Lf, 4, ff, (ff => 1 === Lf[ff + 3]), (ff => {
            const bf = nf(ff);
            return xI(bf, If) || this.foreseen.has(bf.join()) || tf(bf)
          }), (ff => function(ff, tf, If) {
            return (tf[0] + .5 - ff[0]) ** 2 + (tf[1] + .5 - ff[1]) ** 2 + (tf[2] + .5 - ff[2]) ** 2 <= If ** 2
          }(bf, nf(ff), ef)));
        return -1 === Ef ? null : nf(Ef)
      }
    }

    function WI(ff) {
      let [tf, If, bf] = ff;
      const ef = Gt.d.sz / 2;
      return [Math.floor(tf), Math.floor(If), Math.floor(bf), Math.floor(tf - ef), Math.floor(tf + ef), Math.floor(If + Gt.d.Dz), Math.floor(bf - ef), Math.floor(bf + ef)]
    }
    class qI {
      constructor(ff, tf, If) {
        this.api = ff, this.localPlayerId = tf, this.pickNext = If, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ff) {
        const [tf, , If] = ff.cameraDirection, bf = Math.hypot(tf, If);
        bf > .001 && (this.heading = [tf / bf, If / bf])
      }
      tapped(ff, tf, If) {
        const bf = iI(this.api, this.localPlayerId),
          {
            origin: ef,
            direction: Lf
          } = this.api.getActionRay(),
          nf = [...ef],
          Ef = [
            [nf, [nf[0] + Lf[0] * bf, nf[1] + Lf[1] * bf, nf[2] + Lf[2] * bf]]
          ];
        null !== ff && Ef.push([nf, (0, hI.c)(ff)]), this.tap = {
          lines: Ef,
          next: tf,
          ms: If
        }
      }
      filled(ff, tf) {
        this.tap = null, this.turnFrom(ff, tf), this.retry(tf)
      }
      arrived(ff, tf) {
        const {
          tap: If
        } = this;
        if (null === If || tf - If.ms > 1500) return null;
        const bf = (0, hI.c)(ff);
        return (0, hI.d)(If.next, ff) || If.lines.some((ff => {
          let [tf, If] = ff;
          return function(ff, tf, If) {
            const bf = [If[0] - tf[0], If[1] - tf[1], If[2] - tf[2]],
              ef = [ff[0] - tf[0], ff[1] - tf[1], ff[2] - tf[2]],
              Lf = bf[0] ** 2 + bf[1] ** 2 + bf[2] ** 2,
              nf = 0 === Lf ? 0 : Math.min(1, Math.max(0, (ef[0] * bf[0] + ef[1] * bf[1] + ef[2] * bf[2]) / Lf));
            return Math.hypot(ef[0] - bf[0] * nf, ef[1] - bf[1] * nf, ef[2] - bf[2] * nf)
          }(bf, tf, If) <= .9
        })) ? (this.tap = null, this.turnFrom(ff, tf), If.ms) : null
      }
      turnFrom(ff, tf) {
        this.pending = {
          from: ff,
          ms: tf,
          turnMs: Math.max(50, Math.min(250, tf - this.lastFillMs))
        }, this.lastFillMs = tf
      }
      retry(ff) {
        const {
          pending: tf
        } = this;
        if (null === tf) return;
        if (ff - tf.ms > 1500) return void(this.pending = null);
        const If = this.pickNext((0, hI.c)(tf.from), (ff => (0, hI.d)(ff, tf.from)));
        if (null === If) return;
        this.pending = null;
        const {
          turning: bf
        } = this;
        if (null !== bf && ff < bf.endMs && (0, hI.d)(bf.to, If)) return;
        const ef = this.api.getActionRay().origin,
          Lf = [If[0] + .5 - ef[0], If[1] + .5 - ef[1], If[2] + .5 - ef[2]],
          nf = Math.hypot(Lf[0], Lf[2]);
        if (nf < .3) {
          const ff = Math.max(nf, .001);
          Lf[0] = this.heading[0] * ff, Lf[2] = this.heading[1] * ff
        }
        this.api.turnCamera(Lf, tf.turnMs), this.turning = {
          to: If,
          endMs: ff + tf.turnMs
        }
      }
    }
    class gI {
      constructor(ff, tf, If, bf) {
        this.api = ff, this.localPlayerId = tf, this.juice = If, this.tracker = bf, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Zt(ff), this.meshes = new xt.l(ff), this.outline = new ZI(ff), this.nextCell = new MI(ff, tf, this.foreseen), this.turn = new qI(ff, tf, ((ff, tf) => this.nextCell.pickFrom(ff, tf)))
      }
      Fs(ff) {
        const tf = "active" === ff[0] ? `${ff[1]}|${ff[3]}|${ff[4]}|${ff[5]}|${ff[6]}` : "";
        if ("active" !== ff[0]) "built" === ff[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , If, bf, ef, Lf] = ff;
          tf !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = If) : If === this.layerY ? this.burstUnlisted(bf) : If > this.layerY && this.finishLayer(If), this.layerY = If, this.layerCells.has(If) || this.layerCells.set(If, bf.filter(pI)), this.ghostCells = bf, this.palette = ef, this.occupiedCells = Lf
        }
        tf !== this.blueprint && (this.tracker.show("active" === ff[0] && ff[2] ? {
          id: ff[1],
          y: ff[4]
        } : null), this.blueprint = tf, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ff => this.api.blockNameToBlockId(ff))), this.chunkWatch.watch([...this.ghostCells.filter(pI), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ff) {
        this.burstUnlisted([]), ff > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ff)
      }
      tD() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ff = performance.now();
        let tf = !1;
        for (const [bf, ef] of this.foreseen) {
          var If;
          if (ff - ef > 1e3) this.foreseen.delete(bf), tf = !0, (null === (If = this.lastFilled) || void 0 === If ? void 0 : If.join()) === bf && (this.lastFilled = this.lastSeenFilled)
        }(tf || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ff) {
        const tf = new Set;
        for (let ef = 0; ef < ff.length; ef += 4) tf.add(`${ff[ef]},${ff[ef+1]},${ff[ef+2]}`);
        const If = [],
          {
            ghostCells: bf
          } = this;
        for (let ef = 0; ef < bf.length; ef += 4) {
          const ff = `${bf[ef]},${bf[ef+1]},${bf[ef+2]}`;
          !tf.has(ff) && this.open.delete(ff) && If.push(this.filledCell(ef))
        }
        this.burst(If)
      }
      refresh() {
        const {
          ghostCells: ff,
          palette: tf,
          occupiedCells: If
        } = this, bf = new xt.k, ef = new Set, Lf = [], nf = [];
        let Ef = 0;
        for (let af = 0; af < ff.length; af += 4) {
          const [If, df, sf, Df] = [ff[af], ff[af + 1], ff[af + 2], ff[af + 3]], zf = this.api.getBlockId(If, df, sf), uf = `${If},${df},${sf}`, Xf = yt(this.blockIds[Df], zf);
          !Xf && mt(zf) ? bf.add(If, df, sf, vt(tf[Df]), xt.h, (0, Nt.h)(tf[Df])) : Xf ? this.open.has(uf) && Lf.push(this.filledCell(af)) : bf.add(If, df, sf, xt.f, xt.e), Xf || Ef++, !Xf && this.api.isBlockInLoadedChunk(If, df, sf) && (ef.add(uf), nf.push(If, df, sf, mt(zf) ? 0 : 1))
        }
        this.open = ef, this.nextCell.setCells(nf), this.tracker.update(this.layerY, this.topLayerY, Ef);
        for (let af = 0; af < If.length; af += 3) {
          const [ff, tf, ef] = [If[af], If[af + 1], If[af + 2]];
          mt(this.api.getBlockId(ff, tf, ef)) || bf.add(ff, tf, ef, xt.f, xt.e)
        }
        this.meshes.show(bf.toArray()), this.burst(Lf), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ff) {
        const tf = performance.now(),
          If = [];
        for (const [ef, Lf, nf] of ff) {
          const ff = [ef, Lf, nf];
          this.lastSeenFilled = ff, this.foreseen.delete(ff.join()) || If.push(ff)
        }
        const bf = this.isHolding(tf);
        for (const ef of If) {
          if (this.lastFilled = ef, bf && this.pressFilled) {
            this.turn.filled(ef, tf);
            continue
          }
          const ff = this.turn.arrived(ef, tf);
          if (null !== ff) {
            this.pressFilled = bf;
            for (const [tf, If] of this.foreseen) If <= ff && this.foreseen.delete(tf)
          }
        }
        this.juice.filled(ff)
      }
      showNext() {
        var ff;
        this.outline.show(null !== (ff = this.aimed) && void 0 !== ff ? ff : this.nextCell.wz(this.lastFilled))
      }
      afterRender(ff) {
        var tf;
        this.turn.look(ff);
        const If = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === If ? null : If.position), this.outline.show(null !== (tf = this.aimed) && void 0 !== tf ? tf : this.nextCell.get())
      }
      isHolding(ff) {
        return null !== this.altMs && ff - this.altMs <= 500
      }
      attemptAltAction(ff) {
        const tf = performance.now();
        if (this.isHolding(tf) || (this.pressFilled = !1), this.altMs = tf, this.pressFilled) return "preventPlacement";
        const If = this.findAimed(ff);
        if (null !== If) return this.foreseen.set(If.join(), tf), this.lastFilled = If, this.aimed = null, this.showNext(), this.turn.filled(If, tf), this.pressFilled = !0, "preventPlacement";
        {
          const If = this.nextCell.get();
          null !== If && this.turn.tapped(ff, If, tf)
        }
      }
      holdPressOnEntity() {
        const ff = performance.now();
        this.pressFilled && this.isHolding(ff) && (this.altMs = ff)
      }
      findAimed(ff) {
        return function(ff, tf, If, bf, ef, Lf, nf) {
          const Ef = ff.Tm(tf),
            af = null === Ef || null === ff.blockNameToBlockId(Ef.name, !0) ? null : Ef.name,
            df = ff.getPositionView(tf),
            {
              origin: sf,
              direction: Df
            } = ff.getActionRay(),
            zf = yI(bf, {
              from: sf,
              dir: Df,
              reach: iI(ff, tf),
              solid: If
            }, (tf => {
              const If = [bf[tf], bf[tf + 1], bf[tf + 2]];
              return !yt(ef[bf[tf + 3]], ff.getBlockId(...If)) && !nf.has(If.join()) && ff.isBlockInLoadedChunk(...If) && !xI(If, df)
            }), (ff => null === af || af === ht(ef[bf[ff + 3]])), (ff => null !== Lf && bf[ff] === Lf[0] && bf[ff + 1] === Lf[1] && bf[ff + 2] === Lf[2]));
          return -1 === zf ? null : [bf[zf], bf[zf + 1], bf[zf + 2]]
        }(this.api, this.localPlayerId, ff, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ff) {
        const {
          ghostCells: tf
        } = this, [If, bf, ef] = vt(this.palette[tf[ff + 3]]);
        return [tf[ff], tf[ff + 1], tf[ff + 2], If, bf, ef]
      }
    }

    function pI(ff, tf) {
      return tf % 4 !== 3
    }
    class FI {
      constructor(ff) {
        this.api = ff, this.sent = !1
      }
      tD() {
        this.sent || Ef.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var HI = If(3658),
      fb = If(64095);

    function tb(ff, tf, If) {
      const bf = [255 * ff, 255 * tf, 255 * If],
        [ef, Lf, nf] = bf.map((ff => ff + .4 * (255 - ff)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / fb.d,
        maxLifeTime: .55 / fb.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * fb.d * fb.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...bf, 1],
          maxColor: [ef, Lf, nf, 1]
        }, {
          timeFraction: 1,
          minColor: [...bf, 0],
          maxColor: [ef, Lf, nf, 0]
        }],
        blendMode: HI.f.Standard
      }
    }
    const Ib = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / fb.d,
      maxLifeTime: .9 / fb.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * fb.d * fb.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: HI.f.OneOne
    };
    class bb {
      constructor(ff, tf) {
        this.api = ff, this.localPlayerId = tf, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ff) {
        if (this.api.particlesEnabled())
          for (const [tf, If, bf, ef, Lf, nf] of ff.slice(0, 3)) {
            const ff = `${ef},${Lf},${nf}`;
            let Ef = this.chips.get(ff);
            void 0 === Ef && (Ef = this.api.createParticles(tb(ef, Lf, nf), {
              pos: [tf + .5, If + .5, bf + .5]
            }), this.chips.set(ff, Ef));
            for (let tf = 0; tf < 8; tf++) this.setPoint(tf, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Ef.emitPoints([tf + .5, If + .5, bf + .5], this.points, 8)
          }
      }
      layerDone(ff) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const tf = ff.length / 3;
        if (0 === tf || !this.api.particlesEnabled()) return;
        const If = Math.min(tf, 48),
          [bf, ef, Lf] = [ff[0] + .5, ff[1] + 1, ff[2] + .5];
        let nf = 0;
        for (let Ef = 0; Ef < If; Ef++) {
          const af = 3 * Math.floor(Ef * tf / If);
          for (let tf = 0; tf < 2; tf++) this.setPoint(nf++, ff[af] + Math.random() - bf, ff[af + 1] + 1 - ef, ff[af + 2] + Math.random() - Lf, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Ib, {
          pos: [bf, ef, Lf]
        }), this.sparkles.emitPoints([bf, ef, Lf], this.points, nf)
      }
      dispose() {
        var ff;
        for (const tf of this.chips.values()) tf.stop();
        this.chips.clear(), null === (ff = this.sparkles) || void 0 === ff || ff.stop(), this.sparkles = null
      }
      setPoint(ff, tf, If, bf, ef) {
        const Lf = 4 * ff;
        this.points[Lf] = tf, this.points[Lf + 1] = If, this.points[Lf + 2] = bf, this.points[Lf + 3] = ef
      }
    }
    const eb = "SpecialAction1",
      Lb = "KeyY",
      nb = "KeyX";

    function Eb(ff) {
      let {
        placement: tf
      } = ff;
      const If = (0, af.f)(gt, tf.getView()),
        {
          t: bf
        } = (0, sf.B)(),
        {
          isTouchScreen: ef
        } = (0, Ef.m)(["isTouchScreen"]),
        nf = (0, Lf.useContext)(Of),
        Df = null !== If,
        Xf = Df && !If.blocked && !If.waiting;
      if ((0, Jf.d)((ff => Df && !ff.repeat && !(0, rf.isTypingInInput)() && !(0, uf.l)() && !ef), (ff => {
          const If = function(ff, tf, If) {
            if (ff === nb) return tf.stop;
            if (ff === Lb) return If ? tf.build : db;
            return df.v[eb].includes(ff) ? tf.rotate : null
          }(ff.code, tf, Xf);
          null !== If && (ff.stopPropagation(), If())
        })), !Df) return null;
      let Cf = ef ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return If.blocked ? Cf = "plotsGame:placementOffPlot" : If.toClear > 0 ? Cf = "plotsGame:placementClear" : "placeSpot" !== nf.hint && "placeBuild" !== nf.hint || (Cf = null), (0, Pf.jsx)(of.i, {
        placement: "bottom",
        children: (0, Pf.jsxs)("div", {
          ref: nf.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Pf.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: bf(Qf(If.id).displayName.translationKey)
          }), null !== Cf && (0, Pf.jsx)("div", {
            className: zf()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: If.refusals > 0
            }),
            children: bf(Cf)
          }, If.refusals), (0, Pf.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Pf.jsxs)(zI.i, {
              onClick: tf.rotate,
              children: [(0, Pf.jsx)(ab, {
                noaAction: eb
              }), bf("plotsGame:placementRotate")]
            }), (0, Pf.jsxs)(zI.V, {
              onClick: tf.stop,
              children: [(0, Pf.jsx)(ab, {
                keyCode: nb
              }), bf("general:cancel")]
            }), (0, Pf.jsx)("span", {
              ref: nf.buildRef,
              className: zf()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === nf.hint && Xf && ef
              }),
              children: (0, Pf.jsxs)(zI.q, {
                disabled: !Xf,
                onClick: tf.build,
                children: [(0, Pf.jsx)(ab, {
                  keyCode: Lb
                }), bf("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function ab(ff) {
      return (0, Pf.jsx)(Uf.b, {
        className: "PlotsPlacementKey",
        ...ff
      })
    }

    function db() {}
    var cb = If(3914),
      sb = If(37571),
      Db = If(2455),
      zb = If(1440);
    const ub = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Xb(ff) {
      let {
        hud: tf
      } = ff;
      const If = (0, af.f)(bt, tf.getPlot()),
        [bf, ef] = (0, Lf.useState)(null),
        nf = (0, sb.D)(bf);
      if ("none" === If[0]) return null;
      const [, Ef, df, sf, Df, uf] = If;
      return (0, Pf.jsx)("div", {
        className: zf()("PlotsPlotBannerContainer", {
          Below: nf
        }),
        children: (0, Pf.jsx)(ob, {
          plotX: Ef,
          plotZ: df,
          ownerName: sf,
          ownerId: Df,
          relation: uf,
          plaqueRef: ef
        }, `${Ef},${df}`)
      })
    }

    function ob(ff) {
      var tf, If;
      let {
        plotX: bf,
        plotZ: ef,
        ownerName: Lf,
        ownerId: nf,
        relation: Ef,
        plaqueRef: af
      } = ff;
      const {
        t: df
      } = (0, sf.B)(), Df = (0, Db.i)("hiddenPlayerNames"), uf = (0, Db.i)("players"), Xf = null === nf ? null : null !== (tf = null === (If = uf.byId[nf]) || void 0 === If ? void 0 : If.cosmetics) && void 0 !== tf ? tf : null, of = df("plotsGame:plotBannerCoords", {
        x: bf,
        z: ef
      }), wf = "own" === Ef || null !== Lf;
      return (0, Pf.jsxs)("div", {
        ref: af,
        className: zf()("PlotsPlotBanner", {
          Own: "own" === Ef,
          Shared: "shared" === Ef
        }),
        role: "status",
        children: [(0, Pf.jsxs)("span", {
          className: zf()("PlotsPlotBannerSeal", {
            Face: null !== Xf
          }),
          children: [null !== Xf && (0, Pf.jsx)(cb.b, {
            cosmetics: Xf
          }), null === Xf && (0, Pf.jsx)(Cf.b, {
            name: ub[Ef]
          })]
        }), (0, Pf.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Pf.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Ef && df("plotsGame:plotBannerYours"), "own" !== Ef && null !== Lf && df("plotsGame:plotBannerOwner", {
              name: (0, zb.f)(Lf, Df)
            }), !wf && of]
          }), wf && (0, Pf.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [of, "shared" === Ef && (0, Pf.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: df("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Cb = function(ff, tf, If, bf) {
      let {
        localPlayerId: ef
      } = bf;
      const Ef = new nt;
      let af = null,
        df = null,
        sf = null,
        Df = null,
        zf = null,
        uf = null;
      const Xf = [];
      return {
        onCreate: ff => {
          af = new bb(ff, ef);
          const tf = new It;
          df = new gI(ff, ef, af, tf), sf = new Ft(ff, ef), Df = new Rf(ff, sf), zf = new DI(ff, ef, df.nextCell), uf = new FI(ff), Xf.push((0, nf.R)((0, Lf.createElement)(dI, {
            hud: Ef,
            guide: zf,
            tracker: tf,
            placement: sf
          }, (0, Lf.createElement)(Xb, {
            hud: Ef
          }), (0, Lf.createElement)(mf, {
            journal: Df
          }), (0, Lf.createElement)(eI, {
            placement: sf
          }), (0, Lf.createElement)(Eb, {
            placement: sf
          })), {
            content: (0, Lf.createElement)(PI, {
              journal: Df,
              hud: Ef,
              guide: zf
            })
          }))
        },
        tD: () => {
          uf.tD(), df.tD(), sf.tD(), Df.tD()
        },
        onPlayerAttemptAltAction: (ff, tf, If, bf, ef, Lf) => {
          if (null !== Lf) return void df.holdPressOnEntity();
          const nf = void 0 === tf ? null : [tf, If, bf];
          return df.attemptAltAction(nf)
        },
        onPlayerClickUp: () => {
          df.endPress()
        },
        onAfterRender: (ff, tf) => {
          sf.afterRender(tf), df.afterRender(tf), zf.afterRender(tf)
        },
        onClose: () => {
          for (const ff of Xf) ff();
          af.dispose(), df.dispose(), sf.dispose(), af = null, df = null, sf = null, Df = null, zf = null, uf = null
        },
        onReceivedMessageFromServer: (ff, tf) => {
          if ("plotsPlot" === ff) Ef.receivePlot(tf);
          else if ("plotsBlueprint" === ff) {
            const ff = tf;
            df.Fs(ff), sf.Fs(ff)
          } else "plotsJournal" === ff ? Df.Fs(tf) : "plotsJournalOpen" === ff ? Df.openFromServer(tf) : "plotsPreviewEnd" === ff ? sf.endFromServer() : "plotsGuide" === ff ? Ef.receiveGuide(tf) : "plotsGuideDone" === ff && Ef.receiveGuideDone()
        }
      }
    }
  },
  64095: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf,
      h: () => Lf
    });
    const bf = 1 / .6,
      ef = {
        kind: "smokePuff"
      };
    class Lf {
      constructor(ff, tf, If) {
        this.style = ff, this.capacity = tf, this.half = If, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ff, tf, If) {
        var bf;
        let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (If === this.lastFrame) return !1;
        if (this.lastFrame = If, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Lf = null !== (bf = this.particles) && void 0 !== bf ? bf : this.make(ff, tf, If);
        return Lf && (Lf.moveTo(tf, this.half), Lf.emit(ef)), !0
      }
      make(ff, tf, If) {
        if (If - this.failedFrame < this.retryFrames && If >= this.failedFrame) return null;
        const Lf = ff.createParticles(function(ff, tf) {
          var If;
          const [
            [Lf, nf, Ef],
            [af, df, sf]
          ] = ff.colours, [Df, zf] = "number" === typeof ff.alpha ? [ff.alpha, ff.alpha] : ff.alpha;
          return {
            texture: null !== (If = ff.texture) && void 0 !== If ? If : ff.soft ? ef : "square_particle",
            capacity: tf,
            minLifeTime: ff.life[0] / bf,
            maxLifeTime: ff.life[1] / bf,
            minEmitPower: ff.power[0] * bf,
            maxEmitPower: ff.power[1] * bf,
            minSize: ff.size[0],
            maxSize: ff.size[1],
            emitRate: 0,
            gravity: [0, ff.lift * bf * bf, 0],
            dir1: [-ff.spread, 1, -ff.spread],
            dir2: [ff.spread, 1, ff.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Lf, nf, Ef, Df],
              maxColor: [af, df, sf, zf]
            }, {
              timeFraction: 1,
              minColor: [Lf, nf, Ef, 0],
              maxColor: [af, df, sf, 0]
            }],
            blendMode: ff.blendMode
          }
        }(this.style, this.capacity), {
          pos: tf,
          half: this.half
        });
        return Lf.isLive() ? (this.retryFrames = 0, this.particles = Lf, Lf) : (Lf.dispose(), this.failedFrame = If, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ff;
        null === (ff = this.particles) || void 0 === ff || ff.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  40920: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      e: () => Ef,
      h: () => af
    });
    const bf = new Map,
      ef = [];

    function Lf() {
      for (const ff of ef) ff()
    }

    function nf(ff) {
      var tf;
      return bf.set(ff, (null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : 0) + 1), Lf(), () => {
        const tf = bf.get(ff) - 1;
        0 === tf ? bf.delete(ff) : bf.set(ff, tf), Lf()
      }
    }

    function Ef() {
      return [...bf.keys()]
    }

    function af(ff) {
      ef.push(ff)
    }
  },
  40728: (ff, tf, If) => {
    If.d(tf, {
      B: () => mf,
      F: () => Rf,
      G: () => hf,
      d: () => af,
      g: () => Yf,
      h: () => Ef,
      i: () => jf,
      m: () => Bf,
      o: () => Of,
      r: () => Vf,
      v: () => Sf,
      w: () => lf,
      x: () => Pf,
      y: () => yf
    });
    var bf = If(36);
    const ef = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Lf = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nf = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Ef = Lf.filter((ff => "docsButton" !== ff)),
      af = nf.filter((ff => "aiHelperButton" !== ff)),
      df = "codeEditorTutorials",
      sf = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Df = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let zf = null,
      uf = null;
    const Xf = new Set,
      of = new Set;
    let Cf = null;
    const wf = new Set,
      Uf = new Set;

    function Jf() {
      Uf.forEach((ff => {
        ff()
      }))
    }

    function rf() {
      if (!zf) {
        const ff = bf.l.getItem(df);
        zf = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ff && null !== ff ? ff : {}
        }
      }
      return zf
    }

    function Tf(ff) {
      const tf = rf();
      tf[ff] || (zf = {
        ...tf,
        [ff]: !0
      }, bf.l.setItem(df, zf))
    }

    function Of(ff) {
      return "docsOverview" === ff ? Lf : "aiHelperOverview" === ff ? nf : uf ? ef[uf] : []
    }

    function kf(ff) {
      return ("worldCodeButton" !== ff || !rf().worldCodeIntroShown) && !wf.has(ff)
    }

    function Kf(ff) {
      var tf;
      return (null === (tf = Cf) || void 0 === tf ? void 0 : tf.name) === ff ? Cf.stepsDone : Xf
    }

    function lf(ff, tf) {
      if (! function(ff) {
          return Cf ? Cf.name === ff : "welcome" === ff
        }(ff) || !kf(tf) || Kf(ff).has(tf)) return !1;
      if (Cf) return !0;
      const If = sf[tf];
      return If ? !rf()[If] || of.has(tf) : !rf()[Df[ff]]
    }

    function Bf(ff) {
      var tf;
      return null !== (tf = Of(ff).find((tf => lf(ff, tf)))) && void 0 !== tf ? tf : null
    }

    function Qf(ff) {
      var tf;
      Tf(Df[ff]), (null === (tf = Cf) || void 0 === tf ? void 0 : tf.name) === ff && (Cf = null)
    }

    function Yf(ff) {
      const tf = (Cf ? [Cf.name] : ["welcome", "docsOverview"]).find((tf => Bf(tf) === ff));
      if (!tf) return;
      Kf(tf).add(ff);
      const If = sf[ff];
      If && (Tf(If), Cf || of.add(ff)), null === Bf(tf) && Qf(tf), Jf()
    }

    function Af(ff, tf) {
      const If = Of(ff),
        bf = Kf(ff);
      for (let ef = If.indexOf(tf) - 1; ef >= 0; ef--)
        if (bf.has(If[ef]) && kf(If[ef])) return If[ef];
      return null
    }

    function Sf(ff, tf) {
      return null !== Af(ff, tf)
    }

    function Vf(ff, tf) {
      const If = Af(ff, tf);
      If && (Kf(ff).delete(If), Jf())
    }

    function jf(ff) {
      Qf(ff), "welcome" === ff && Of("welcome").forEach((ff => {
        const tf = sf[ff];
        tf && Tf(tf)
      })), Jf()
    }

    function Rf(ff) {
      Cf = {
        name: ff,
        stepsDone: new Set
      }, Jf()
    }

    function Pf() {
      (Cf || 0 !== Xf.size || 0 !== of.size) && (Cf = null, Xf.clear(), of.clear(), Jf())
    }

    function yf(ff, tf) {
      const If = tf ? ff : uf === ff ? null : uf;
      If !== uf && (uf = If, Jf())
    }

    function mf(ff, tf) {
      wf.has(ff) === tf && (tf ? wf.delete(ff) : wf.add(ff), Jf())
    }

    function hf(ff) {
      return Uf.add(ff), () => {
        Uf.delete(ff)
      }
    }
  },
  64640: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      h: () => Df
    });
    var bf = If(11847),
      ef = If(11866),
      Lf = If(11880);
    const nf = [0, 0, 0, 1, 1, 1],
      Ef = (0, ef.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      af = (0, ef.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      df = (0, ef.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      sf = [0, 1, 2, 3].map((ff => (0, ef.c)((0, ef.n)([
        [3, 2, 0, 5, 7, 3]
      ], ff))));

    function Df(ff) {
      const {
        Lo: tf,
        model: If,
        blockModel: ef,
        meta: Df
      } = bf.i[ff];
      return void 0 !== tf ? tf : "CentreCross" === If ? Ef : null !== ef && void 0 !== ef && ef.startsWith("torch") ? Df.halfblockPlacement === Lf.b.side ? sf[Df.rot - 1] : Df.halfblockPlacement === Lf.b.top ? df : af : nf
    }
  },
  40730: (ff, tf, If) => {
    function bf(ff, tf) {
      return null === ff || null === tf ? ff === tf : ff[0] === tf[0] && ff[1] === tf[1] && ff[2] === tf[2]
    }

    function ef(ff) {
      return [ff[0] + .5, ff[1] + .5, ff[2] + .5]
    }
    If.d(tf, {
      c: () => ef,
      d: () => bf
    })
  },
  40763: (ff, tf, If) => {
    function bf(ff) {
      return ff.includes("Leaf Bed")
    }

    function ef(ff) {
      return / Bed(?: Head)?(?:\||$)/.test(ff) && !bf(ff)
    }

    function Lf(ff) {
      return ff.includes(" Strongbed")
    }

    function nf(ff) {
      return bf(ff) || ef(ff) || Lf(ff)
    }
    If.d(tf, {
      c: () => nf,
      e: () => bf,
      i: () => Lf,
      j: () => ef
    })
  },
  40761: (ff, tf, If) => {
    If.d(tf, {
      b: () => df
    });
    var bf = If(40763),
      ef = If(11847);
    const Lf = [],
      nf = [],
      Ef = [],
      af = [];
    for (const sf of Object.keys(ef.m))(0, bf.e)(sf) ? Lf.push(sf) : (0, bf.j)(sf) && nf.push(sf), (0, bf.i)(sf) && Ef.push(sf), (sf.includes(" Bed Head") || sf.includes(" Strongbed Head")) && af.push(sf);
    const df = {
      leafBeds: Lf,
      woolBeds: nf,
      strongBeds: Ef,
      beds: [...Lf, ...nf, ...Ef],
      bedHeads: af,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  64586: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);