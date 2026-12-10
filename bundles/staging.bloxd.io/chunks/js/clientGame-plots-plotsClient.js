export const id = 29;
export const ids = [29];
export const modules = {
  40720: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Fr,
      d: () => lr,
      g: () => Qr,
      j: () => Br
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(79),
      dr = or(1625),
      Rr = or(1733),
      gr = or(1618),
      Xr = or(1407),
      nr = or(1329),
      Sr = or(40722),
      Er = or(1425);

    function Br(rr) {
      const [Wr, or] = (0, Vr.useState)((() => (0, Sr.s)(rr)));
      return (0, Vr.useEffect)((() => (or((0, Sr.s)(rr)), (0, Sr.I)((() => {
        or((0, Sr.s)(rr))
      })))), [rr]), Wr
    }

    function Nr(rr, Wr) {
      "function" === typeof rr ? rr(Wr) : rr && (rr.current = Wr)
    }

    function Ur(rr) {
      let {
        tutorial: Wr,
        step: or,
        enabled: mr = !0
      } = rr;
      const xr = Br(Wr);
      return mr && xr === or
    }

    function zr(rr, Wr) {
      const or = (0, Sr.u)(rr),
        mr = or.indexOf(Wr);
      return !or.slice(mr + 1).some((Wr => (0, Sr.y)(rr, Wr)))
    }

    function Dr(rr, Wr, or, mr) {
      let {
        tutorial: xr,
        step: Vr,
        waitForClick: Zr = !1,
        onPrevious: dr
      } = rr;
      const Rr = Wr && (0, Sr.x)(xr, Vr),
        gr = Wr && !zr(xr, Vr),
        nr = Zr ? mr : or;
      let Er = null;
      Rr ? Er = () => {
        null === dr || void 0 === dr || dr(), (0, Sr.w)(xr, Vr)
      } : gr && (Er = () => {
        (0, Sr.o)(xr)
      }), (0, Xr.s)("popup", null !== nr && void 0 !== nr ? nr : or, Er, Wr && null !== nr, null, Rr ? void 0 : "controller:menusSkipTutorial")
    }

    function pr(rr) {
      let {
        tutorial: Wr,
        step: or,
        text: mr,
        waitForClick: xr = !1,
        onPrevious: Vr
      } = rr;
      const {
        t: Zr
      } = (0, nr.v)(), dr = zr(Wr, or);
      return (0, Er.jsxs)(Er.Fragment, {
        children: [(0, Er.jsx)("div", {
          className: "TutorialStepText",
          children: mr
        }), (0, Er.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Sr.x)(Wr, or) && (0, Er.jsx)(Rr.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Vr || void 0 === Vr || Vr(), (0, Sr.w)(Wr, or)
            },
            children: Zr("tutorial:back")
          }), !xr && (0, Er.jsx)(Rr.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Sr.g)(or)
            },
            padDefaultFocus: !0,
            children: Zr(dr ? "tutorial:done" : "tutorial:next")
          }), !dr && (0, Er.jsx)(Rr.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Sr.o)(Wr)
            },
            children: Zr("tutorial:skip")
          })]
        })]
      })
    }
    const Kr = 6;

    function Lr(rr) {
      let {
        rect: Wr,
        margin: or
      } = rr;
      const mr = Math.max(0, Wr.top - or),
        xr = Wr.bottom + or,
        Vr = Math.max(0, Wr.left - or),
        Zr = Wr.right + or;
      return (0, Er.jsxs)(Er.Fragment, {
        children: [(0, Er.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: mr
          }
        }), (0, Er.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xr,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Er.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: mr,
            left: 0,
            width: Vr,
            height: xr - mr
          }
        }), (0, Er.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: mr,
            left: Zr,
            right: 0,
            height: xr - mr
          }
        })]
      })
    }

    function lr(rr) {
      let {
        target: Wr,
        placement: or,
        boxRef: mr,
        className: Rr,
        spotlight: Xr = !0,
        spotlightMargin: nr = Kr,
        children: Sr
      } = rr;
      const {
        getArrowProps: Br,
        getTooltipProps: Nr,
        setTooltipRef: Ur,
        setTriggerRef: zr,
        update: Dr
      } = (0, dr.e)({
        placement: or,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, nr]
      });
      (0, Vr.useLayoutEffect)((() => {
        zr(Wr)
      }), [Wr, zr]);
      const pr = function(rr, Wr) {
        const [or, mr] = (0, Vr.useState)(null);
        return (0, Vr.useEffect)((() => {
          if (!Wr || !rr) return void mr(null);
          let or = 0,
            xr = null;
          const Vr = () => {
            const Wr = rr.getBoundingClientRect();
            xr && Wr.left === xr.left && Wr.top === xr.top && Wr.width === xr.width && Wr.height === xr.height || (xr = Wr, mr(Wr)), or = requestAnimationFrame(Vr)
          };
          return Vr(), () => {
            cancelAnimationFrame(or)
          }
        }), [rr, Wr]), or
      }(Wr, Xr);
      (0, Vr.useEffect)((() => {
        null === Dr || void 0 === Dr || Dr()
      }), [pr, Dr]), (0, Vr.useEffect)((() => {
        if (Xr || !Wr || !Dr) return;
        const rr = new ResizeObserver((() => {
          Dr()
        }));
        return rr.observe(Wr), Wr.parentElement && rr.observe(Wr.parentElement), () => {
          rr.disconnect()
        }
      }), [Wr, Xr, Dr]), (0, Vr.useEffect)((() => {
        Xr && (null === Wr || void 0 === Wr || Wr.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Wr, Xr]);
      const lr = (0, Vr.useCallback)((rr => {
        Ur(rr), mr && (mr.current = rr)
      }), [Ur, mr]);
      return (0, Zr.createPortal)((0, Er.jsxs)(Er.Fragment, {
        children: [pr && (0, Er.jsx)(Lr, {
          rect: pr,
          margin: nr
        }), (0, Er.jsxs)("div", {
          ref: lr,
          ...Nr({
            className: xr()("tooltip-container SmallTextLight TutorialStep", Rr)
          }),
          children: [Sr, (0, Er.jsx)("div", {
            ...Br({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, gr.k)())
    }
    const Qr = (0, Vr.forwardRef)((function(rr, Wr) {
      let {
        placement: or = "right",
        children: mr,
        ...xr
      } = rr;
      const Zr = Ur(xr),
        dr = (0, Vr.useRef)(null),
        Rr = (0, Vr.useRef)(null);
      Dr(xr, Zr, dr, Rr);
      const [gr, Xr] = (0, Vr.useState)(null), nr = mr.ref, Sr = (0, Vr.useCallback)((rr => {
        Rr.current = rr, Xr(rr), Nr(Wr, rr), Nr(nr, rr)
      }), [Wr, nr]);
      return (0, Er.jsxs)(Er.Fragment, {
        children: [(0, Vr.cloneElement)(mr, {
          ref: Sr
        }), Zr && (0, Er.jsx)(lr, {
          target: gr,
          placement: or,
          boxRef: dr,
          children: (0, Er.jsx)(pr, {
            ...xr
          })
        })]
      })
    }));

    function Fr(rr) {
      const Wr = Ur(rr),
        or = (0, Vr.useRef)(null);
      return Dr(rr, Wr, or, null), Wr ? (0, Zr.createPortal)((0, Er.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Er.jsx)("div", {
          ref: or,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Er.jsx)(pr, {
            ...rr
          })
        })
      }), (0, gr.k)()) : null
    }
  },
  64437: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      e: () => Rr,
      h: () => Zr,
      k: () => gr,
      l: () => Xr
    });
    var mr = or(64441),
      xr = or(63902);
    const Vr = .35,
      Zr = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      dr = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Rr = [.95, .2, .15];
    class gr {
      constructor() {
        this.groups = []
      }
      add(rr, Wr, or, xr, Vr) {
        let Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : mr.e;
        for (const mr of this.groups)
          if (Sr(mr, xr, Vr)) return mr.cells.push(rr, Wr, or), void mr.boxes.push(Zr);
        this.groups.push({
          rgb: xr,
          look: Vr,
          cells: [rr, Wr, or],
          boxes: [Zr]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Xr {
      constructor(rr) {
        this.api = rr, this.shown = []
      }
      show(rr) {
        const Wr = [];
        for (const or of rr) {
          const rr = this.shown.findIndex((rr => {
            let {
              group: Wr
            } = rr;
            return Sr(Wr, or.rgb, or.look) && Er(Wr, or)
          })); - 1 === rr ? Wr.push(this.build(or)) : (Wr.push(this.shown[rr]), this.shown.splice(rr, 1))
        }
        this.dispose(), this.shown = Wr
      }
      dispose() {
        for (const {
            meshes: rr
          }
          of this.shown)
          for (const Wr of rr) this.api.disposeGameMesh(Wr);
        this.shown = []
      }
      build(rr) {
        const {
          rgb: Wr,
          look: or,
          boxes: mr
        } = rr, Zr = [Wr[0] + (1 - Wr[0]) * Vr, Wr[1] + (1 - Wr[1]) * Vr, Wr[2] + (1 - Wr[2]) * Vr], dr = [this.buildMesh(rr.cells, Wr, or.alpha, ((rr, Wr, xr, Vr) => {
          nr(rr, Wr, xr, mr[Vr], or.size, !1)
        })), this.buildMesh(rr.cells, Zr, or.alpha, ((rr, Wr, xr, Vr) => {
          nr(rr, Wr, xr, mr[Vr], or.size, !0)
        }))];
        return or.crossed && dr.push(this.buildMesh(rr.cells, Wr, .9, ((rr, Wr, mr) => {
          (0, xr.f)(rr, Wr, mr, or.size + .01, .12)
        }))), {
          group: rr,
          meshes: dr
        }
      }
      buildMesh(rr, Wr, or, mr) {
        const xr = [rr[0], rr[1], rr[2]],
          Vr = [],
          Zr = [];
        for (let dr = 0; dr < rr.length; dr += 3) mr(Vr, Zr, [rr[dr] - xr[0] + .5, rr[dr + 1] - xr[1] + .5, rr[dr + 2] - xr[2] + .5], dr / 3);
        return this.api.createGameMesh({
          positions: Vr,
          indices: Zr
        }, {
          rgb: [Wr[0], Wr[1], Wr[2]],
          alpha: or
        }, xr)
      }
    }

    function nr(rr, Wr, or, mr, Vr, Zr) {
      for (let dr = 0; dr < mr.length; dr += 6) {
        const Rr = [0, 0, 0],
          gr = [0, 0, 0];
        for (let rr = 0; rr < 3; rr++) Rr[rr] = or[rr] + ((mr[dr + rr] + mr[dr + rr + 3]) / 2 - .5) * Vr, gr[rr] = (mr[dr + rr + 3] - mr[dr + rr]) * Vr;
        (0, xr.d)(rr, Wr, Rr, gr, Zr)
      }
    }

    function Sr(rr, Wr, or) {
      return rr.rgb[0] === Wr[0] && rr.rgb[1] === Wr[1] && rr.rgb[2] === Wr[2] && rr.look === or
    }

    function Er(rr, Wr) {
      if (rr.cells.length !== Wr.cells.length) return !1;
      for (let or = 0; or < rr.cells.length; or++)
        if (rr.cells[or] !== Wr.cells[or]) return !1;
      return rr.boxes.every(((rr, or) => rr === Wr.boxes[or]))
    }
  },
  64446: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Um
    });
    const mr = [0, 90, 180, 270],
      xr = "plotsBlueprintRequest";
    var Vr = or(68),
      Zr = or(3976),
      dr = or(20),
      Rr = or(1725),
      gr = or(2298),
      Xr = or(1329),
      nr = or(1247),
      Sr = or.n(nr),
      Er = or(1920),
      Br = or(40933),
      Nr = or(40486),
      Ur = or(1644),
      zr = or(2439),
      Dr = or(2289),
      pr = or(5732),
      Kr = or(2083);

    function Lr() {}
    const lr = (0, Vr.createContext)({
      hint: null,
      journalRef: Lr,
      placementCardRef: Lr,
      buildRef: Lr
    });
    var Qr = or(25);
    const Fr = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      ar = {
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
      Cr = ["small", "medium", "large"].flatMap((rr => Fr.flat().filter((Wr => ar[Wr].tier === rr))));

    function Ar(rr) {
      return ar[rr]
    }
    const fr = new Map(Fr.flatMap((rr => rr.slice(1).map(((Wr, or) => [Wr, rr[or]])))));

    function wr(rr) {
      var Wr;
      return null !== (Wr = fr.get(rr)) && void 0 !== Wr ? Wr : null
    }
    const Or = {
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

    function kr(rr, Wr) {
      const or = new Set(rr),
        mr = function(rr) {
          const Wr = new Set(rr);
          return new Set(Cr.filter((rr => {
            const or = wr(rr);
            return null === or || Wr.has(or)
          })))
        }(or);
      return Cr.map((rr => {
        const xr = rr === Wr;
        if (or.has(rr)) return {
          id: rr,
          active: xr,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Vr = Or[rr],
          Zr = void 0 === Vr || Vr.firstBuild && or.size > 0 ? null : Vr.key;
        return mr.has(rr) ? {
          id: rr,
          active: xr,
          note: Zr,
          state: "open",
          unlockedBy: null
        } : {
          id: rr,
          active: xr,
          note: Zr,
          state: "locked",
          unlockedBy: wr(rr)
        }
      }))
    }
    const hr = "plotsJournalChanged";
    class cr {
      constructor(rr, Wr) {
        this.api = rr, this.placement = Wr, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Cn(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = rr => {
          this.placement.start(rr), (0, Zr.l)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(xr, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Tn(rr) {
        let [, Wr, or] = rr;
        this.pages = kr(Wr, or), Qr.l.Un(hr, this.pages, !0)
      }
      openFromServer(rr) {
        let [, Wr] = rr;
        this.openRequested = Wr, this.yn()
      }
      yn() {
        const rr = this.openRequested;
        null === rr || dr.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Er.p)() || (0, Kr.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = rr, (0, Zr.C)()))
      }
      Cn(rr) {
        this.reported.has(rr) || (this.reported.add(rr), this.api.sendMessageToServer(xr, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: rr
        }))
      }
    }
    var br = or(1425);
    const Gr = "KeyJ";

    function tr(rr) {
      let {
        journal: Wr
      } = rr;
      const or = (0, Rr.i)(hr, Wr.getPages()),
        {
          isTouchScreen: mr
        } = (0, dr.s)(["isTouchScreen"]),
        {
          t: xr
        } = (0, Xr.v)(),
        gr = (0, Vr.useContext)(lr),
        nr = null !== or;
      return (0, Vr.useEffect)((() => nr ? (0, Br.c)(Gr) : void 0), [nr]), (0, pr.c)((rr => nr && rr.code === Gr && !rr.repeat && !(0, Kr.isTypingInInput)()), (rr => {
        (0, Er.S)(rr, !0, Zr.C)
      })), null === or ? null : (0, br.jsx)(Nr.d, {
        placement: "topRight",
        children: (0, br.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, br.jsxs)("button", {
            ref: gr.journalRef,
            type: "button",
            className: Sr()("PlotsJournalButton SmallTextBold", {
              Touch: mr
            }),
            onClick: Zr.C,
            children: [(0, br.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, br.jsx)(zr.b, {
                itemName: "Book",
                amount: 0
              })
            }), xr("plotsGame:journalButton"), !mr && (0, br.jsx)(Dr.e, {
              className: "PlotsJournalButtonKey",
              keyCode: Gr
            }), "openJournal" === gr.hint && (0, br.jsx)(Ur.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var er = or(11845);
    const Ir = [0, 90, 180, 270],
      vr = /^(meta\|rot\d)\|([lrud]+)$/,
      Mr = "nesw",
      Jr = /^meta\|([nesw]*)\|?(Stacked)?$/,
      qr = function(rr) {
        const Wr = new WeakMap;
        return (or, mr) => {
          let xr = Wr.get(or);
          return void 0 === xr && (xr = rr(or, mr), Wr.set(or, xr)), xr
        }
      }((rr => new Hr(rr)));
    class Hr {
      constructor(rr) {
        this.blockMetadata = rr, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Wr = new Set(Object.keys(rr).map((Wr => rr[Wr].id)));
        Wr.add(0), this.maxBlockId = Math.max(...Wr)
      }
      static
      for (rr) {
        return qr(rr)
      }
      getBlockIdMapping(rr, Wr) {
        const or = this.getBlockIdMappingKey(rr, Wr);
        let mr = this.blockIdMappings.get(or);
        return void 0 === mr && Ir.includes(rr) && (mr = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, rr, Wr), this.blockIdMappings.set(or, mr)), mr
      }
      turnBlockId(rr, Wr, or) {
        return this.mapBlockId(this.blockMetadata[rr], Wr, this.getRotationMapping(Wr, or), or)
      }
      getBlockIdMappingKey(rr, Wr) {
        return `r${rr}|m${Number(Wr)}`
      }
      createBlockIdMapping(rr, Wr, or, mr) {
        const xr = new Uint16Array(Wr + 1),
          Vr = this.getRotationMapping(or, mr);
        for (const Zr in rr) {
          const Wr = rr[Zr];
          xr[Wr.id] = this.mapBlockId(Wr, or, Vr, mr)
        }
        return xr
      }
      getRotationMapping(rr, Wr) {
        const or = Math.round(rr / 90),
          mr = new Uint8Array(4);
        for (let xr = 0; xr < 4; xr++) mr[xr] = (4 + xr - or) % 4;
        if (Wr) {
          let rr = mr[0];
          mr[0] = mr[1], mr[1] = rr, rr = mr[2], mr[2] = mr[3], mr[3] = rr
        }
        return mr
      }
      mapBlockId(rr, Wr, or, mr) {
        var xr;
        const {
          blockMetadata: Vr
        } = this, Zr = Math.round(Wr / 90), {
          id: dr,
          meta: Rr
        } = rr, {
          rot: gr,
          rootName: Xr,
          metaStr: nr
        } = Rr;
        let Sr;
        const [, Er, Br] = null !== (xr = Jr.exec(nr)) && void 0 !== xr ? xr : [];
        if (void 0 !== Er) {
          var Nr, Ur;
          Sr = null !== (Nr = null === (Ur = Vr[`${Xr}|meta|${[Mr.split("").filter(((rr,Wr)=>Er.split("").some((rr=>{const or=Mr.indexOf(rr);return((mr?3-or:or)+Zr)%4===Wr})))).join(""),Br].filter(Boolean).join("|")}`]) || void 0 === Ur ? void 0 : Ur.id) && void 0 !== Nr ? Nr : dr
        } else if (null === gr) Sr = dr;
        else {
          var zr, Dr;
          const rr = or[gr - 1] + 1;
          let Wr = nr.replace(`rot${gr}`, `rot${rr}`);
          mr && Rr.stairsCorner && (Wr = Wr.replace(/(Left|Right)$/, (rr => "Left" === rr ? "Right" : "Left"))), mr && "Chest" === Xr && (Wr = Wr.replace(/\|(left|right)$/, ((rr, Wr) => "left" === Wr ? "|right" : "|left")));
          const xr = vr.exec(Wr);
          if (mr && null !== xr) {
            const rr = "lrud".split("").filter((rr => xr[2].includes("l" === rr ? "r" : "r" === rr ? "l" : rr)));
            Wr = `${xr[1]}|${rr.join("")}`
          }
          const Zr = `${Xr}|${Wr}`;
          if (Sr = null !== (zr = null === (Dr = Vr[Zr]) || void 0 === Dr ? void 0 : Dr.id) && void 0 !== zr ? zr : null, null === Sr) {
            const rr = Vr[Xr];
            Sr = rr.rootMetaDesc === Zr ? rr.id : dr
          }
        }
        return Sr
      }
    }

    function ur(rr, Wr, or) {
      let {
        xRotationMappedOrigin: mr,
        shouldSwapXZ: xr
      } = or;
      const Vr = xr ? Wr : rr;
      return null === mr ? Vr : mr - Vr
    }

    function Tr(rr, Wr, or) {
      let {
        zRotationMappedOrigin: mr,
        shouldSwapXZ: xr
      } = or;
      const Vr = xr ? rr : Wr;
      return null === mr ? Vr : mr - Vr
    }
    const Yr = {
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
      sr = new Map;

    function yr(rr, Wr) {
      const or = `${rr}|${Wr}`;
      let mr = sr.get(or);
      if (void 0 === mr) {
        const {
          size: xr,
          palette: Vr,
          layers: Zr
        } = Yr[rr], dr = 90 === Wr || 270 === Wr, [Rr, gr] = dr ? [xr[2], xr[0]] : [xr[0], xr[2]], Xr = function(rr, Wr, or) {
          let mr = null,
            xr = null,
            Vr = !1;
          switch (rr) {
            case 0:
              break;
            case 90:
              mr = Wr - 1, Vr = !0;
              break;
            case 180:
              mr = Wr - 1, xr = or - 1;
              break;
            case 270:
              xr = or - 1, Vr = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${rr}`)
          }
          return {
            xRotationMappedOrigin: mr,
            zRotationMappedOrigin: xr,
            shouldSwapXZ: Vr
          }
        }(Wr, Rr, gr), nr = Hr.for(er.g), Sr = Vr.map((rr => (0, er.e)(nr.turnBlockId((0, er.i)(rr), Wr, !1)))), Er = [];
        Zr.forEach(((rr, Wr) => {
          rr.split(" ").forEach(((rr, or) => {
            for (let mr = 0; mr < rr.length; mr++)
              if ("." !== rr[mr]) {
                const xr = [ur(mr, or, Xr), Wr, Tr(mr, or, Xr)];
                Er.push({
                  offset: xr,
                  block: Sr[rr.charCodeAt(mr) - "a".charCodeAt(0)]
                })
              }
          }))
        })), mr = {
          size: [Rr, xr[1], gr],
          cells: Er
        }, sr.set(or, mr)
      }
      return mr
    }
    const ir = "plotsBuildProgressChanged",
      Pr = new Map;

    function jr(rr, Wr, or) {
      let mr = 0,
        xr = 0;
      return function(rr) {
        let Wr = Pr.get(rr);
        if (void 0 === Wr) {
          const mr = [];
          for (const {
              offset: Wr
            }
            of yr(rr, 0).cells) {
            var or;
            mr[Wr[1]] = (null !== (or = mr[Wr[1]]) && void 0 !== or ? or : 0) + 1
          }
          Wr = mr, Pr.set(rr, Wr)
        }
        return Wr
      }(rr).forEach(((rr, or) => {
        mr += rr, or > Wr && (xr += rr)
      })), {
        id: rr,
        filled: mr - xr - or,
        total: mr
      }
    }
    class rW {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(rr) {
        this.shown = rr, this.topOpen = 0, null === rr && this.Un(null)
      }
      update(rr, Wr, or) {
        const mr = this.shown;
        null !== mr && (rr >= Wr && (this.topOpen = or), this.Un(jr(mr.id, Wr - mr.y, rr >= Wr ? or : this.topOpen + or)))
      }
      Un(rr) {
        const Wr = this.progress;
        (null === rr || void 0 === rr ? void 0 : rr.id) === (null === Wr || void 0 === Wr ? void 0 : Wr.id) && (null === rr || void 0 === rr ? void 0 : rr.filled) === (null === Wr || void 0 === Wr ? void 0 : Wr.filled) && (null === rr || void 0 === rr ? void 0 : rr.total) === (null === Wr || void 0 === Wr ? void 0 : Wr.total) || (this.progress = rr, Qr.l.Un(ir, rr, !0))
      }
    }
    const WW = "plotsPlotChanged",
      oW = "plotsGuideChanged",
      mW = "plotsGuideDone";
    class xW {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(rr) {
        this.plot = rr, Qr.l.Un(WW, rr, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(rr) {
        this.guide = rr, Qr.l.Un(oW, rr, !0)
      }
      receiveGuideDone() {
        Qr.l.Un(mW, void 0, !0)
      }
    }
    var VW = or(1407),
      ZW = or(64368),
      dW = or(40720),
      RW = or(1767);

    function gW(rr) {
      let {
        onSkip: Wr,
        className: or
      } = rr;
      const {
        t: mr
      } = (0, Xr.v)();
      return (0, br.jsx)("button", {
        type: "button",
        className: Sr()("PlotsGuideSkipButton", or),
        ...(0, RW.f)(Wr, "pointerup"),
        children: mr("tutorial:skip")
      })
    }

    function XW(rr) {
      let {
        target: Wr,
        placement: or,
        spotlight: mr = null,
        children: xr
      } = rr;
      const {
        t: Zr
      } = (0, Xr.v)(), dr = (0, Vr.useRef)(Wr);
      return dr.current = Wr, (0, VW.s)("popup", dr, null === mr ? null : mr.onSkip, null !== mr, null, "controller:menusSkipTutorial"), (0, br.jsxs)(dW.d, {
        target: Wr,
        placement: or,
        className: Sr()("PlotsGuideBubble", {
          Passive: null === mr
        }),
        spotlight: null !== mr,
        spotlightMargin: 30,
        children: [(0, br.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, br.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: ZW,
            alt: "",
            draggable: !1
          }), (0, br.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Zr("plotsGame:maverickName")
          }), null !== mr && (0, br.jsx)(gW, {
            onSkip: mr.onSkip
          })]
        }), (0, br.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: xr
        })]
      })
    }

    function nW(rr) {
      let {
        className: Wr,
        icon: or,
        title: mr,
        children: xr
      } = rr;
      return (0, br.jsxs)("div", {
        className: Sr()("PlotsCard", Wr),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, br.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, br.jsx)(Ur.e, {
            name: or
          })
        }), (0, br.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, br.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: mr
          }), xr]
        })]
      })
    }

    function SW(rr) {
      let {
        progress: Wr,
        goal: or
      } = rr;
      const mr = Math.min(Wr, or);
      return (0, br.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, br.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": or,
          "aria-valuenow": mr,
          children: (0, br.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${mr/or})`
            }
          })
        }), (0, br.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [mr, "/", or]
        })]
      })
    }

    function EW(rr) {
      let {
        progress: Wr,
        guide: or
      } = rr;
      const {
        t: mr
      } = (0, Xr.v)(), {
        isTouchScreen: xr
      } = (0, dr.s)(["isTouchScreen"]), Vr = Wr.filled < 5;
      return (0, br.jsxs)(br.Fragment, {
        children: [(Vr || Wr.total - Wr.filled <= 5) && (0, br.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, br.jsx)("div", {
            ref: or.bindHand,
            className: "PlotsGuideHand",
            children: (0, br.jsx)(Ur.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, br.jsx)(Nr.d, {
          placement: "bottom",
          children: (0, br.jsxs)(nW, {
            icon: "hammer",
            title: mr(Ar(Wr.id).displayName.translationKey),
            children: [Vr && (0, br.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: xr ? mr("plotsGame:guideBuildTouch") : BW(mr)
            }), (0, br.jsx)(SW, {
              progress: Wr.filled,
              goal: Wr.total
            })]
          })
        })]
      })
    }

    function BW(rr) {
      const Wr = gr.B["alt-fire"][0];
      return "Mouse3" === Wr ? rr("plotsGame:guideBuildRightClick") : rr("plotsGame:guideBuildKeys", {
        key: (0, gr.r)(Wr)
      })
    }

    function NW() {
      return (0, br.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, br.jsx)(Ur.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var UW = or(1432),
      zW = or(4869),
      DW = or(44183),
      pW = or(43296),
      KW = or(43087),
      LW = or(40753),
      lW = or(11879),
      QW = or(11899),
      FW = or(423),
      aW = or(42997);
    const CW = new Map([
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
      AW = [...LW.e.blockRemoveActionRoots, ...KW.e, ...lW.d, "Board", "Code Block", "Custom Lobby Block"],
      fW = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let wW = null;

    function OW() {
      return wW ??= function() {
        const rr = kW(),
          Wr = Math.max(...rr.map((rr => er.g[rr].id))) + 1,
          or = new Int32Array(Wr),
          mr = new Int32Array(Wr),
          xr = new Uint8Array(Wr).fill(1),
          Vr = new Uint8Array(Wr),
          Zr = new Uint8Array(Wr),
          dr = new Array(Wr).fill("Air"),
          Rr = new Map,
          gr = rr => {
            let Wr = Rr.get(rr);
            return void 0 === Wr && (Wr = Rr.size + 1, Rr.set(rr, Wr)), Wr
          },
          Xr = new Set(AW);
        for (const Sr of rr) {
          var nr;
          const {
            id: rr,
            meta: Wr,
            altActionable: Rr,
            canBePlacedOver: Er
          } = er.g[Sr];
          or[rr] = gr(hW(Sr));
          const Br = Wr.stairsCorner;
          if (null === Br) mr[rr] = or[rr];
          else {
            const or = Br.endsWith("Right");
            mr[rr] = gr(`${Wr.rootName}|rot${or?Wr.rot%4+1:Wr.rot}|${Wr.halfblockPlacement}|${Br.replace("Right","Left")}`)
          }
          xr[rr] = Er ? 1 : 0, Vr[rr] = Rr || null !== Wr.open || Sr in aW.b || Xr.has(Wr.rootName) || void 0 !== (0, KW.h)(Wr.rootName) ? 1 : 0;
          const {
            rootName: Nr
          } = Wr;
          Zr[rr] = null !== Wr.open || KW.e.includes(Nr) || Nr.includes("Bookshelf") || Nr.includes("Mailbox") ? 1 : 0, dr[rr] = null !== (nr = (0, pW.c)(rr)) && void 0 !== nr ? nr : Nr
        }
        return {
          kinds: or,
          shapes: mr,
          empty: xr,
          inUse: Vr,
          ownAltActionMessage: Zr,
          placingItems: dr
        }
      }(), wW
    }

    function kW() {
      return Object.keys(er.g).filter((rr => er.g[rr].name === rr))
    }

    function hW(rr) {
      var Wr;
      const or = er.g[rr],
        {
          rootName: mr,
          rot: xr
        } = or.meta,
        [, ...Vr] = (null !== (Wr = or.rootMetaDesc) && void 0 !== Wr ? Wr : rr).split("|"),
        Zr = Vr.filter((rr => !("meta" === rr || fW.test(rr) || (0, QW.t)(or) && /^[nesw]+$/.test(rr) || "single" === rr && !0 === er.g[mr].connectedTexture || lW.d.includes(mr) && /^[lrud]+$/.test(rr) || FW.A.includes(mr) && /^(left|right)$/.test(rr))));
      return [mr, ...Zr].map((rr => "fenceGate" === or.model && rr === `rot${xr}` ? "rot" + ((xr - 1) % 2 + 1) : rr)).join("|")
    }

    function cW(rr, Wr) {
      const {
        kinds: or,
        shapes: mr
      } = OW();
      return or[rr] === or[Wr] || mr[rr] === mr[Wr]
    }

    function bW(rr) {
      return 1 === OW().empty[rr]
    }

    function GW(rr) {
      return OW().placingItems[rr]
    }

    function tW(rr) {
      return CW.get(er.g[rr].meta.rootName)
    }
    var eW = or(64441),
      IW = or(860);
    class vW {
      constructor(rr) {
        this.api = rr, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(rr) {
        const Wr = IW.c.Gn;
        this.chunks = [];
        for (let or = 0; or < rr.length; or += 3) {
          const mr = Math.floor(rr[or] / Wr),
            xr = Math.floor(rr[or + 1] / Wr),
            Vr = Math.floor(rr[or + 2] / Wr);
          this.watches(mr, xr, Vr) || this.chunks.push(mr, xr, Vr)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const rr = performance.now();
        if (rr - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = rr;
        let Wr = !1;
        for (let or = 0; or < this.chunks.length; or += 3) {
          const rr = this.api.getChunkVersion(this.chunks[or], this.chunks[or + 1], this.chunks[or + 2]);
          this.versions[or / 3] !== rr && (this.versions[or / 3] = rr, Wr = !0)
        }
        return Wr
      }
      watches(rr, Wr, or) {
        for (let mr = 0; mr < this.chunks.length; mr += 3)
          if (this.chunks[mr] === rr && this.chunks[mr + 1] === Wr && this.chunks[mr + 2] === or) return !0;
        return !1
      }
    }
    var MW = or(64437);

    function JW(rr, Wr, or, mr, xr) {
      if (!rr.isBlockInLoadedChunk(Wr, mr - 6, or) || !rr.isBlockInLoadedChunk(Wr, mr + 6 + xr, or) || !rr.canModifyBlockAt(Wr, mr, or)) return NaN;
      let Vr = mr - 1;
      if (0 !== rr.getBlockId(Wr, Vr, or)) {
        for (; Vr < mr + 6 && 0 !== rr.getBlockId(Wr, Vr + 1, or);) Vr++;
        return Vr
      }
      for (; Vr > mr - 6;)
        if (Vr--, 0 !== rr.getBlockId(Wr, Vr, or)) return Vr;
      return NaN
    }

    function qW(rr, Wr, or, mr, xr) {
      let Vr = 0;
      for (let Zr = mr + 1; Zr <= mr + xr; Zr++) 0 !== rr.getBlockId(Wr, Zr, or) && Vr++;
      return Vr
    }

    function HW(rr) {
      const Wr = new Map;
      for (const Zr of rr) {
        var or;
        if (Number.isNaN(Zr)) return null;
        Wr.set(Zr, (null !== (or = Wr.get(Zr)) && void 0 !== or ? or : 0) + 1)
      }
      let mr = NaN,
        xr = 0;
      for (const [Zr, dr] of Wr)(dr > xr || dr === xr && Zr < mr) && (mr = Zr, xr = dr);
      let Vr = 0;
      for (const Zr of rr) Vr += Math.abs(Zr - mr);
      return Vr
    }

    function uW(rr, Wr, or, mr) {
      const {
        eye: xr,
        forward: Vr,
        tanHalfFovX: Zr,
        tanHalfFovY: dr
      } = rr, [Rr, gr] = function(rr) {
        let [Wr, or, mr] = rr;
        const xr = Math.hypot(Wr, mr),
          [Vr, Zr] = [mr / xr, -Wr / xr];
        return [
          [Vr, 0, Zr],
          [or * Zr, mr * Vr - Wr * Zr, -or * Vr]
        ]
      }(Vr), [Xr, nr] = [Wr * Zr, or * dr], Sr = Vr[0] + Xr * Rr[0] + nr * gr[0], Er = Vr[1] + nr * gr[1], Br = Vr[2] + Xr * Rr[2] + nr * gr[2], Nr = (mr - xr[1]) / Er;
      return Nr > 0 && Nr < 1 / 0 ? [xr[0] + Nr * Sr, xr[2] + Nr * Br] : null
    }
    const TW = "plotsBlueprintPlacementChanged",
      YW = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class sW {
      constructor(rr, Wr) {
        this.api = rr, this.localPlayerId = Wr, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = rr => {
          var Wr, or, mr, Vr;
          const Zr = null !== (Wr = null === (or = this.placing) || void 0 === or ? void 0 : or.rotation) && void 0 !== Wr ? Wr : 0,
            {
              size: dr
            } = yr(rr, Zr),
            Rr = this.api.GK(this.localPlayerId),
            [gr, Xr] = null !== (mr = null !== (Vr = function(rr, Wr, or, mr) {
              const [xr, Vr, Zr] = Wr, [dr, Rr, gr] = [Math.floor(or[0]), Math.floor(or[1]), Math.floor(or[2])], Xr = 6 + Math.max(xr, Zr) / 2, [nr, Sr] = [Math.ceil(Xr + xr / 2), Math.ceil(Xr + Zr / 2)], [Er, Br] = [dr - nr, gr - Sr], [Nr, Ur] = [2 * nr + 1, 2 * Sr + 1], zr = new Float64Array(Nr * Ur), Dr = new Uint16Array(Nr * Ur);
              for (let Qr = 0; Qr < Nr; Qr++)
                for (let Wr = 0; Wr < Ur; Wr++) {
                  const or = JW(rr, Er + Qr, Br + Wr, Rr, Vr);
                  zr[Qr * Ur + Wr] = or, Number.isNaN(or) || (Dr[Qr * Ur + Wr] = qW(rr, Er + Qr, Br + Wr, or, Vr))
                }
              const pr = Math.hypot(mr[0], mr[2]),
                Kr = [];
              let Lr = null,
                lr = 1 / 0;
              for (let Qr = 0; Qr + xr <= Nr; Qr++)
                for (let rr = 0; rr + Zr <= Ur; rr++) {
                  const [Wr, Vr] = [Er + Qr, Br + rr], [Rr, nr] = [Wr + xr / 2 - or[0], Vr + Zr / 2 - or[2]], Sr = Math.hypot(Rr, nr);
                  if (Sr > Xr || dr >= Wr - 2 && dr < Wr + xr + 2 && gr >= Vr - 2 && gr < Vr + Zr + 2) continue;
                  Kr.length = 0;
                  let Nr = 0;
                  for (let or = 0; or < xr; or++)
                    for (let Wr = 0; Wr < Zr; Wr++) Kr.push(zr[(Qr + or) * Ur + rr + Wr]), Nr += Dr[(Qr + or) * Ur + rr + Wr];
                  const Fr = HW(Kr);
                  if (null === Fr) continue;
                  const ar = Sr + 3 * (Fr + Nr) + (1 - (0 === pr ? 1 : (Rr * mr[0] + nr * mr[2]) / (Sr * pr))) / 2 * 6;
                  ar < lr && (lr = ar, Lr = [Wr, Vr])
                }
              return Lr
            }(this.api, dr, Rr, this.camera.forward)) && void 0 !== Vr ? Vr : this.cornerOnTarget(dr)) && void 0 !== mr ? mr : [Math.floor(Rr[0]) + 2, Math.floor(Rr[2])];
          this.placing = {
            id: rr,
            rotation: Zr,
            corner: [gr, this.playerLevel(), Xr],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(xr, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: rr,
            rotation: Wr,
            corner: or
          } = this.placing, xr = mr[(mr.indexOf(Wr) + 1) % mr.length], [Vr, , Zr] = yr(rr, Wr).size, [dr, , Rr] = yr(rr, xr).size;
          this.moveTo(or[0] + Math.floor(Vr / 2) - Math.floor(dr / 2), or[2] + Math.floor(Zr / 2) - Math.floor(Rr / 2), xr)
        }, this.hoverAt = (rr, Wr) => {
          this.placing.hover = [rr, Wr], this.moveCentreTo(this.camera, rr, Wr)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (rr, Wr) => {
          const or = this.placing,
            {
              eye: mr,
              forward: xr,
              tanHalfFovX: Vr,
              tanHalfFovY: Zr
            } = this.camera,
            dr = {
              eye: [mr[0], mr[1], mr[2]],
              forward: [xr[0], xr[1], xr[2]],
              tanHalfFovX: Vr,
              tanHalfFovY: Zr
            },
            Rr = or.corner[1],
            gr = uW(dr, rr, Wr, Rr);
          or.hover = null, or.drag = gr && {
            view: dr,
            ground: gr,
            corner: [or.corner[0], or.corner[2]],
            level: Rr
          }
        }, this.dragTo = (rr, Wr) => {
          const or = this.placing.drag,
            mr = or && uW(or.view, rr, Wr, or.level);
          null !== or && null !== mr && this.moveTo(or.corner[0] + Math.round(mr[0] - or.ground[0]), or.corner[1] + Math.round(mr[1] - or.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const rr = this.view;
          rr.waiting || (rr.blocked ? this.Un({
            ...rr,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const rr = this.placing,
            {
              id: Wr,
              rotation: or,
              corner: mr
            } = rr;
          this.api.sendMessageToServer(xr, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Wr,
            plotsCornerX: mr[0],
            plotsCornerY: mr[1],
            plotsCornerZ: mr[2],
            plotsRotation: or
          }), rr.sent = {
            atMs: performance.now(),
            corner: [...mr],
            rotation: or,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(xr, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new vW(rr), this.meshes = new MW.l(rr)
      }
      getView() {
        return this.view
      }
      yn() {
        const rr = this.placing;
        null !== rr && (null !== rr.sent && !rr.sent.timedOut && performance.now() - rr.sent.atMs > DW.b ? (rr.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(rr) || this.chunkWatch.changed() || this.view.settled !== yW(rr, this.view.blocked)) && this.update())
      }
      afterRender(rr) {
        ! function(rr, Wr) {
          for (let or = 0; or < 3; or++) Wr.eye[or] = rr.cameraPosition[or], Wr.forward[or] = rr.cameraDirection[or];
          Wr.tanHalfFovX = rr.tanHalfFovX, Wr.tanHalfFovY = rr.tanHalfFovY
        }(rr, this.camera);
        const Wr = this.placing;
        null !== Wr && null !== Wr.hover && this.moveCentreTo(this.camera, Wr.hover[0], Wr.hover[1])
      }
      Tn(rr) {
        const Wr = this.placing;
        if (null === Wr || null === Wr.sent || "active" !== rr[0]) return;
        const {
          sent: or
        } = Wr, [, mr, xr, Vr, Zr, dr, Rr] = rr;
        xr && mr === Wr.id && Rr === or.rotation && Vr === or.corner[0] && Zr === or.corner[1] && dr === or.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(rr) {
        let [Wr, , or] = rr;
        const mr = this.api.getTargetedBlock();
        if (null === mr) return null;
        const [xr, , Vr] = mr.position;
        return [xr - Math.floor(Wr / 2), Vr - Math.floor(or / 2)]
      }
      playerLevel() {
        var rr;
        const [Wr, or, mr] = this.api.GK(this.localPlayerId);
        if (null !== (rr = this.api.getLocalPlayerMovement()) && void 0 !== rr && rr.onGround) return Math.ceil(or - .01);
        const [xr, Vr, Zr] = [Math.floor(Wr), Math.floor(or), Math.floor(mr)];
        for (let dr = Vr; dr >= Vr - 2; dr--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(xr, dr, Zr))) return dr + 1;
        return Vr
      }
      followPlayerLevel(rr) {
        if (iW(rr)) return !1;
        const Wr = this.playerLevel();
        return Wr !== rr.corner[1] && (rr.corner[1] = Wr, !0)
      }
      moveCentreTo(rr, Wr, or) {
        const mr = this.placing,
          xr = uW(rr, Wr, or, mr.corner[1]);
        if (null !== xr) {
          const [rr, , Wr] = yr(mr.id, mr.rotation).size;
          this.moveTo(Math.round(xr[0] - rr / 2), Math.round(xr[1] - Wr / 2))
        }
      }
      moveTo(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const mr = this.placing;
        if (iW(mr)) return;
        const [xr, Vr, Zr] = mr.corner;
        if (this.centreOnPlot(xr, Zr) && !this.centreOnPlot(rr, Wr, or))
          if (this.centreOnPlot(rr, Zr, or)) Wr = Zr;
          else {
            if (!this.centreOnPlot(xr, Wr, or)) return;
            rr = xr
          } rr === xr && Wr === Zr && or === mr.rotation || (mr.rotation = or, mr.corner = [rr, Vr, Wr], mr.moved = !0, mr.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: mr,
          corner: xr
        } = this.placing, [Vr, , Zr] = yr(mr, or).size;
        return this.api.canModifyBlockAt(rr + Math.floor(Vr / 2), xr[1], Wr + Math.floor(Zr / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Un(null)
      }
      update() {
        const {
          id: rr,
          rotation: Wr,
          corner: or,
          refusals: mr
        } = this.placing, xr = new MW.k, Vr = [];
        let Zr = !1,
          dr = 0;
        for (const {
            offset: nr,
            block: Sr
          }
          of yr(rr, Wr).cells) {
          const [rr, Wr, mr] = [or[0] + nr[0], or[1] + nr[1], or[2] + nr[2]];
          Vr.push(rr, Wr, mr);
          const Rr = !this.api.canModifyBlockAt(rr, Wr, mr),
            gr = this.api.getBlockId(rr, Wr, mr),
            Xr = !bW(gr) && !cW(this.api.blockNameToBlockId(Sr), gr);
          Zr ||= Rr, dr += Xr ? 1 : 0, Rr || Xr ? xr.add(rr, Wr, mr, MW.e, MW.d) : xr.add(rr, Wr, mr, tW(Sr), YW, (0, eW.i)(Sr))
        }
        this.chunkWatch.watch(Vr), this.meshes.show(xr.toArray());
        const Rr = this.view,
          gr = iW(this.placing),
          Xr = yW(this.placing, Zr);
        (null === Rr || void 0 === Rr ? void 0 : Rr.id) === rr && Rr.blocked === Zr && Rr.toClear === dr && Rr.waiting === gr && Rr.refusals === mr && Rr.settled === Xr || this.Un({
          id: rr,
          blocked: Zr,
          toClear: dr,
          waiting: gr,
          refusals: mr,
          settled: Xr
        })
      }
      Un(rr) {
        this.view = rr, Qr.l.Un(TW, rr, !0)
      }
    }

    function yW(rr, Wr) {
      let {
        moved: or,
        stillSinceMs: mr
      } = rr;
      return !Wr && performance.now() - mr >= (or ? 1500 : 6e3)
    }

    function iW(rr) {
      let {
        sent: Wr
      } = rr;
      return null !== Wr && !Wr.timedOut
    }
    var PW = or(6278);
    class jW {
      constructor(rr) {
        this.placement = rr, this.press = null
      }
      down(rr) {
        if (null !== this.press) return !1;
        const {
          id: Wr,
          mouse: or,
          x: mr,
          y: xr,
          atMs: Vr
        } = rr;
        return this.press = {
          id: Wr,
          mouse: or,
          x: mr,
          y: xr,
          atMs: Vr,
          moved: !1
        }, or || this.placement.beginDrag(rr.ndcX, rr.ndcY), !0
      }
      move(rr) {
        const Wr = this.press;
        null !== Wr && Wr.id === rr.id && (Wr.moved ||= Math.hypot(rr.x - Wr.x, rr.y - Wr.y) > 8), rr.mouse ? this.placement.hoverAt(rr.ndcX, rr.ndcY) : (null === Wr || void 0 === Wr ? void 0 : Wr.id) === rr.id && this.placement.dragTo(rr.ndcX, rr.ndcY)
      }
      up(rr) {
        const Wr = this.press;
        (null === Wr || void 0 === Wr ? void 0 : Wr.id) === rr.id && (this.move(rr), this.end(), !Wr.moved && (Wr.mouse || rr.atMs - Wr.atMs <= 250) && this.placement.tap())
      }
      cancel(rr) {
        var Wr;
        (null === (Wr = this.press) || void 0 === Wr ? void 0 : Wr.id) === rr && this.end()
      }
      leave(rr) {
        let {
          id: Wr,
          mouse: or
        } = rr;
        or && this.placement.endHover(), this.cancel(Wr)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const ro = "PlotsPlacementLayer";

    function Wo(rr) {
      let {
        placement: Wr
      } = rr;
      return null === (0, Rr.i)(TW, Wr.getView()) ? null : (0, br.jsx)(oo, {
        placement: Wr
      })
    }

    function oo(rr) {
      let {
        placement: Wr
      } = rr;
      (0, PW.b)(!0, !0, ro);
      const or = (0, Vr.useMemo)((() => new jW(Wr)), [Wr]);
      return (0, br.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: rr => {
          "mouse" === rr.pointerType && 0 !== rr.button || !or.down(mo(rr)) || rr.currentTarget.setPointerCapture(rr.pointerId)
        },
        onPointerMove: rr => {
          or.move(mo(rr))
        },
        onPointerUp: rr => {
          or.up(mo(rr))
        },
        onPointerCancel: rr => {
          or.cancel(rr.pointerId)
        },
        onLostPointerCapture: rr => {
          or.cancel(rr.pointerId)
        },
        onPointerLeave: rr => {
          or.leave(mo(rr))
        },
        "aria-hidden": !0
      })
    }

    function mo(rr) {
      const {
        left: Wr,
        top: or,
        width: mr,
        height: xr
      } = rr.currentTarget.getBoundingClientRect();
      return {
        id: rr.pointerId,
        mouse: "mouse" === rr.pointerType,
        x: rr.clientX,
        y: rr.clientY,
        ndcX: (rr.clientX - Wr) / mr * 2 - 1,
        ndcY: 1 - (rr.clientY - or) / xr * 2,
        atMs: rr.timeStamp
      }
    }

    function xo() {
      return (0, UW.p)().some((rr => rr !== UW.e && rr !== ro))
    }
    const Vo = 2500;

    function Zo(rr) {
      let {
        hud: Wr,
        guide: or,
        tracker: mr,
        placement: xr,
        children: Zr
      } = rr;
      const {
        t: nr
      } = (0, Xr.v)(), {
        isTouchScreen: Sr
      } = (0, dr.s)(["isTouchScreen"]), Er = (0, Rr.i)(oW, Wr.getGuide()), Br = (0, Rr.i)(WW, Wr.getPlot()), Nr = (0, Rr.i)(ir, mr.get()), Ur = function(rr) {
        const {
          openInGameMenuName: Wr,
          openEverythingMenuName: or,
          loadingOverlayVisible: mr
        } = (0, dr.s)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), xr = (0, zW.d)(), [Zr, gr] = (0, Vr.useState)(xo);
        (0, Vr.useEffect)((() => {
          const rr = () => {
            gr(xo())
          };
          rr();
          const Wr = (0, UW.n)(rr),
            or = (0, UW.l)(rr);
          return () => {
            Wr(), or()
          }
        }), []);
        const Xr = (0, Rr.i)(TW, rr.getView()),
          nr = "clientGame" === Wr;
        return {
          hudHidden: xr || mr,
          journalOpen: nr,
          covered: Zr || null !== or || null !== Wr && !nr,
          placing: null === Xr ? null : Xr.settled ? "placeBuild" : "placeSpot"
        }
      }(xr), zr = function(rr, Wr, or) {
        return "none" === rr[0] || or.hudHidden || or.journalOpen || or.covered ? null : null !== or.placing ? or.placing : null !== Wr ? "build" : "choose" === rr[1] ? "openJournal" : null
      }(Er, null === Nr ? null : Nr.id, Ur), Dr = function() {
        const [rr, Wr] = (0, Vr.useState)(null), [or, mr] = (0, Vr.useState)(!1);
        return (0, Rr.e)(mW, (() => {
          Wr(performance.now())
        })), (0, Vr.useEffect)((() => {
          if (null === rr) return;
          const Wr = window.setTimeout((() => {
              mr(!0)
            }), Vo),
            or = window.setTimeout((() => {
              mr(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Wr), window.clearTimeout(or)
          }
        }), [rr]), or
      }() && !Ur.hudHidden && !Ur.covered && !Ur.journalOpen && null === Ur.placing, [pr, Kr] = (0, Vr.useState)(!1);
      (0, Vr.useEffect)((() => {
        Ur.journalOpen && Kr(!0)
      }), [Ur.journalOpen]);
      const [Lr, Qr] = (0, Vr.useState)(null), [Fr, ar] = (0, Vr.useState)(null), [Cr, Ar] = (0, Vr.useState)(null), fr = (0, Vr.useMemo)((() => ({
        hint: zr,
        journalRef: Qr,
        placementCardRef: ar,
        buildRef: Ar
      })), [zr]), wr = "plot" === Br[0] && "own" === Br[5], Or = Sr && !pr && wr ? {
        onSkip: or.skip
      } : null;
      return (0, br.jsxs)(lr.Provider, {
        value: fr,
        children: [Zr, "openJournal" === zr && null !== Lr && (0, br.jsx)(XW, {
          target: Lr,
          placement: "left",
          spotlight: Or,
          children: Sr ? nr("plotsGame:guideOpenJournal") : nr("plotsGame:guideOpenJournalKeys", {
            key: (0, gr.r)(Gr)
          })
        }), "placeSpot" === zr && null !== Fr && (0, br.jsxs)(br.Fragment, {
          children: [Sr && (0, br.jsx)(NW, {}), (0, br.jsx)(XW, {
            target: Fr,
            placement: "top",
            children: nr(Sr ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === zr && null !== Cr && null !== Fr && (0, br.jsx)(XW, {
          target: Sr ? Cr : Fr,
          placement: "top",
          children: nr(Sr ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === zr && null !== Nr && (0, br.jsx)(EW, {
          progress: Nr,
          guide: or
        }), Dr && null !== Lr && (0, br.jsx)(XW, {
          target: Lr,
          placement: "left",
          children: nr("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Ro = or(64064),
      go = or(64069);
    class Xo {
      constructor(rr, Wr, or) {
        this.api = rr, this.localPlayerId = Wr, this.nextCell = or, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = rr => {
          this.hand = rr
        }
      }
      afterRender(rr) {
        const Wr = this.hand;
        if (null === Wr) return;
        const or = this.nextCell.get();
        if (null === or) return void(0, Ro.h)(Wr, !0);
        const mr = (0, go.e)(Wr, rr, this.api.getPositionView(this.localPlayerId), or, 1, 40);
        null !== mr && (0, Ro.d)(Wr, Math.round(100 * mr.x) / 100, Math.round(100 * mr.y) / 100)
      }
    }
    var no = or(1733),
      So = or(6268),
      Eo = or(1090);
    const Bo = {
        farm_hut: or.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: or.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: or.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: or.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: or.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: or.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: or.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: or.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: or.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: or.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: or.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: or.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      No = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Uo = ["market_stand", "rusticHome_tent", "farm_hut"].map((rr => ({
        id: rr,
        blocks: yr(rr, 0).cells.length
      }))).sort(((rr, Wr) => rr.blocks - Wr.blocks)).map(((rr, Wr) => ({
        ...rr,
        effortKey: No[Wr]
      })));

    function zo(rr) {
      let {
        onBuild: Wr
      } = rr;
      const {
        t: or
      } = (0, Xr.v)();
      return (0, br.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, br.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, br.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: or("plotsGame:guidePickTitle")
          }), (0, br.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, br.jsx)("img", {
              src: ZW,
              alt: "",
              draggable: !1
            }), or("plotsGame:guidePickNote")]
          }), (0, br.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Uo.map((rr => {
              let {
                id: mr,
                blocks: xr,
                effortKey: Vr
              } = rr;
              return (0, br.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, br.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Wr(mr)
                  },
                  children: (0, br.jsx)("img", {
                    src: Bo[mr],
                    alt: "",
                    draggable: !1
                  })
                }), (0, br.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, br.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, br.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: or(Ar(mr).displayName.translationKey)
                    }), (0, br.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: or(Vr)
                    }), (0, br.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: or("plotsGame:journalBlocks", {
                        blocks: String(xr)
                      })
                    })]
                  }), (0, br.jsx)(no.n, {
                    onClick: () => {
                      Wr(mr)
                    },
                    children: or("plotsGame:placementBuild")
                  })]
                })]
              }, mr)
            }))
          })]
        })
      })
    }

    function Do(rr) {
      let {
        direction: Wr,
        disabled: or,
        onTurn: mr
      } = rr;
      const {
        t: xr
      } = (0, Xr.v)();
      return (0, br.jsx)("div", {
        className: Sr()("PlotsJournalArrow", Wr),
        children: (0, br.jsx)(no.e, {
          disabled: or,
          ariaLabel: xr("Forward" === Wr ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            mr(Wr)
          },
          children: (0, br.jsx)(Ur.e, {
            name: "angle-up"
          })
        })
      })
    }
    var po = or(5170);
    const Ko = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Lo(rr) {
      let {
        page: Wr,
        building: or,
        onBuild: mr,
        onPutAway: xr
      } = rr;
      const {
        t: Vr
      } = (0, Xr.v)(), {
        displayName: Zr,
        tier: dr
      } = Ar(Wr.id), Rr = yr(Wr.id, 0).cells.length, gr = "locked" === Wr.state, nr = or ? no.e : no.n;
      return (0, br.jsxs)("article", {
        className: Sr()("PlotsJournalPage", {
          Locked: gr
        }),
        children: [(0, br.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Vr(Zr.translationKey)
        }), (0, br.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Vr(Ko[dr]), " \xb7 ", Vr("plotsGame:journalBlocks", {
            blocks: String(Rr)
          })]
        }), (0, br.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Cr.map((rr => (0, br.jsx)("img", {
            className: Sr()({
              Shown: rr === Wr.id
            }),
            src: Bo[rr],
            alt: "",
            draggable: !1
          }, rr))), "completed" === Wr.state && (0, br.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Vr("plotsGame:journalBuilt")
          }), gr && (0, br.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, br.jsx)(Ur.e, {
              name: "lock"
            })
          })]
        }), null !== Wr.note && (0, br.jsx)("p", {
          className: "PlotsJournalNote",
          children: Vr(Wr.note)
        }), (0, br.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Wr.state && (0, br.jsx)("p", {
            className: "PlotsJournalHint",
            children: Vr("plotsGame:journalLocked", {
              name: Vr(Ar(Wr.unlockedBy).displayName.translationKey)
            })
          }), Wr.active && (0, br.jsxs)(br.Fragment, {
            children: [(0, br.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Vr("plotsGame:journalBuilding")
            }), (0, br.jsx)(no.g, {
              onClick: xr,
              children: Vr("plotsGame:journalPutAway")
            })]
          }), !gr && !Wr.active && (0, br.jsx)(nr, {
            onClick: () => {
              mr(Wr.id)
            },
            children: Vr("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Qo(rr) {
      let {
        className: Wr,
        page: or,
        hidden: mr,
        building: xr,
        journal: Zr
      } = rr;
      const dr = (0, Vr.useRef)(null);
      return (0, po.b)(dr, mr), (0, br.jsxs)("div", {
        ref: dr,
        className: Sr()("PlotsJournalSide", Wr),
        children: [void 0 !== or && (0, br.jsx)(Lo, {
          page: or,
          building: xr,
          onBuild: Zr.build,
          onPutAway: Zr.putAway
        }), void 0 === or && (0, br.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Fo = or(2280);

    function ao(rr) {
      return Math.cos((0, Fo.n)(rr))
    }

    function Co(rr) {
      return (0, Fo.z)(Math.acos(FW.c.clamp(rr, -1, 1)))
    }

    function Ao(rr, Wr, or, mr, xr) {
      const Vr = Math.abs(Wr - rr),
        Zr = (0, Fo.z)(xr / (or * Math.abs(Math.sin((0, Fo.n)(rr))))),
        dr = 450 * Math.min(1, Vr / mr),
        Rr = Zr > 0 ? 3 * Vr / Zr : 1 / 0;
      return Math.round(Math.max(120, Math.min(dr, Rr)))
    }
    class fo {
      constructor() {
        this.samples = []
      }
      add(rr, Wr) {
        for (this.samples.push({
            x: rr,
            at: Wr
          }); Wr - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const rr = this.samples[0],
          Wr = this.samples[this.samples.length - 1];
        return Wr.at > rr.at ? (Wr.x - rr.x) / (Wr.at - rr.at) : 0
      }
    }
    var wo = or(4575);

    function Oo(rr) {
      return Co(new DOMMatrixReadOnly(getComputedStyle(rr).transform).m11)
    }

    function ko(rr, Wr) {
      rr.style.transform = `rotateY(${-Wr}deg)`, rr.classList.add("Turning")
    }

    function ho(rr, Wr, or) {
      const [mr, xr] = (0, Vr.useState)(or), Zr = (0, Vr.useRef)(null), dr = (0, Vr.useRef)(null), Rr = (0, Vr.useRef)({
        Forward: null,
        Back: null
      }), gr = Wr ? 2 : 1, Xr = Wr ? 180 : 90, nr = mr - mr % gr, Sr = nr > 0, Er = nr + gr < rr, Br = (0, Vr.useCallback)((() => {
        const rr = dr.current;
        return null === rr ? nr : (dr.current = null, rr.animation.cancel(), (Wr = Rr.current[rr.direction]).style.transform = "", Wr.classList.remove("Turning"), null === rr.next ? nr : (xr(rr.next), rr.next));
        var Wr
      }), [nr]), Nr = (0, Vr.useCallback)(((rr, Wr, or, mr) => {
        const xr = Rr.current[rr],
          Vr = Oo(xr),
          Zr = Wr === ("Forward" === rr) ? Xr : 0;
        ko(xr, Zr);
        const nr = xr.animate([{
          transform: `rotateY(${-Vr}deg)`
        }, {
          transform: `rotateY(${-Zr}deg)`
        }], {
          duration: (0, wo.e)() ? 0 : Ao(Vr, Zr, xr.offsetWidth, Xr, Zr > Vr ? -or : or),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        dr.current = {
          direction: rr,
          animation: nr,
          next: Wr ? mr + ("Forward" === rr ? gr : -gr) : null
        }, nr.onfinish = () => {
          var rr;
          (null === (rr = dr.current) || void 0 === rr ? void 0 : rr.animation) === nr && Br()
        }
      }), [gr, Xr, Br]), Ur = (0, Vr.useCallback)((Wr => {
        if (null !== Zr.current) return;
        const or = Br();
        ("Forward" === Wr ? or + gr < rr : or > 0) && Nr(Wr, !0, 0, or)
      }), [Br, Nr, gr, rr]);
      (0, Vr.useEffect)((() => () => {
        var rr;
        null === (rr = dr.current) || void 0 === rr || rr.animation.cancel()
      }), []), (0, Vr.useEffect)((() => {
        const rr = rr => {
          var Wr;
          rr.pointerId !== (null === (Wr = Zr.current) || void 0 === Wr ? void 0 : Wr.pointerId) || Zr.current.following || (Zr.current = null)
        };
        return window.addEventListener("pointerup", rr), () => {
          window.removeEventListener("pointerup", rr)
        }
      }), []);
      const zr = (rr, Wr, or) => {
          const mr = function(rr, Wr, or, mr) {
            return (rr < 0 ? or : mr) ? FW.c.clampAbs(rr, Wr) : Math.sign(rr) * Wr * (1 - 1 / (.55 * Math.abs(rr) / Wr + 1))
          }(rr.base + or, gr * rr.width, Er, Sr);
          return "Forward" === Wr ? Math.min(mr, 0) : Math.max(mr, 0)
        },
        Dr = (rr, Wr) => {
          const or = Zr.current;
          if (Zr.current = null, null === or.direction) return;
          or.speed.add(rr, Wr);
          const mr = or.speed.get(),
            xr = zr(or, or.direction, rr - or.x);
          Nr(or.direction, null !== function(rr, Wr, or, mr, xr) {
            if (Math.abs(Wr) >= .3 ? Math.sign(Wr) !== Math.sign(rr) : Math.abs(rr) < .5 * or) return null;
            const Vr = rr < 0 ? "Forward" : "Back";
            return ("Forward" === Vr ? mr : xr) ? Vr : null
          }(xr, mr, gr * or.width, Er, Sr), mr, nr)
        },
        pr = {
          onPointerDown: rr => {
            var Wr;
            if (!rr.isPrimary || 0 !== rr.button || null !== dr.current && null !== rr.target.closest("button")) return;
            const or = new fo;
            or.add(rr.clientX, rr.timeStamp);
            const mr = Rr.current.Forward.offsetWidth,
              xr = dr.current;
            dr.current = null;
            let Vr = 0;
            if (null !== xr) {
              const Wr = Rr.current[xr.direction],
                or = Oo(Wr);
              xr.animation.cancel(), ko(Wr, or), Vr = function(rr, Wr, or, mr) {
                return (rr < 0 ? or : mr) ? rr : Math.sign(rr) * Wr * (1 / (1 - Math.min(Math.abs(rr) / Wr, .99)) - 1) / .55
              }(function(rr, Wr, or, mr) {
                return or * (ao(Wr) - ao("Forward" === rr ? 0 : mr))
              }(xr.direction, or, mr, Xr), gr * mr, Er, Sr), rr.currentTarget.setPointerCapture(rr.pointerId)
            }
            Zr.current = {
              pointerId: rr.pointerId,
              x: rr.clientX,
              y: rr.clientY,
              base: Vr,
              width: mr,
              following: null !== xr,
              direction: null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.direction) && void 0 !== Wr ? Wr : null,
              speed: or
            }
          },
          onPointerMove: rr => {
            const Wr = Zr.current;
            if (null === Wr || rr.pointerId !== Wr.pointerId) return;
            if (0 === rr.buttons) return void Dr(rr.clientX, rr.timeStamp);
            const or = rr.clientX - Wr.x;
            !Wr.following && function(rr, Wr) {
              return Math.abs(rr) > 8 && Math.abs(rr) > Math.abs(Wr)
            }(or, rr.clientY - Wr.y) && (Wr.following = !0, Wr.direction = or < 0 ? "Forward" : "Back", rr.currentTarget.setPointerCapture(rr.pointerId)), null !== Wr.direction && (Wr.speed.add(rr.clientX, rr.timeStamp), ko(Rr.current[Wr.direction], function(rr, Wr, or, mr) {
              const xr = or * ao("Forward" === rr ? 0 : mr) + Wr;
              return FW.c.clamp(Co(xr / or), 0, mr)
            }(Wr.direction, zr(Wr, Wr.direction, or), Wr.width, Xr)))
          },
          onPointerUp: rr => {
            var Wr;
            rr.pointerId === (null === (Wr = Zr.current) || void 0 === Wr ? void 0 : Wr.pointerId) && Dr(rr.clientX, rr.timeStamp)
          },
          onPointerCancel: rr => {
            const Wr = Zr.current;
            rr.pointerId === (null === Wr || void 0 === Wr ? void 0 : Wr.pointerId) && (Zr.current = null, null !== Wr.direction && Nr(Wr.direction, !1, 0, nr))
          }
        };
      return {
        first: nr,
        step: gr,
        canGoBack: Sr,
        canGoForward: Er,
        turnPage: Ur,
        leaves: Rr,
        pagesHandlers: pr
      }
    }

    function co(rr, Wr) {
      return rr > Wr && rr >= 600
    }

    function bo(rr) {
      let {
        journal: Wr,
        hud: or,
        guide: mr
      } = rr;
      const {
        t: xr
      } = (0, Xr.v)(), dr = (0, Rr.i)(hr, Wr.getPages()), gr = (0, Rr.i)(oW, or.getGuide()), nr = dr.find((rr => rr.active)), Er = (Br = gr, Nr = void 0 === nr ? null : nr.id, "active" === Br[0] && null === Nr);
      var Br, Nr;
      const Ur = (0, Eo.i)(co),
        {
          first: zr,
          step: Dr,
          canGoBack: Lr,
          canGoForward: lr,
          turnPage: Qr,
          leaves: Fr,
          pagesHandlers: ar
        } = ho(dr.length, Ur, (() => function(rr) {
          const Wr = rr.findIndex((rr => rr.active));
          return -1 !== Wr ? Wr : Math.max(0, rr.findIndex((rr => "open" === rr.state)))
        }(dr)));
      (0, Vr.useEffect)((() => {
        Wr.onOpened()
      }), [Wr]), (0, pr.c)((rr => !Er && ("ArrowLeft" === rr.code || "ArrowRight" === rr.code) && !(0, Kr.isTypingInInput)()), (rr => {
        rr.stopPropagation(), Qr("ArrowLeft" === rr.code ? "Back" : "Forward")
      }));
      const Cr = void 0 !== nr,
        Ar = (rr, or, mr) => (0, br.jsx)(Qo, {
          className: rr,
          page: or >= 0 && or < dr.length ? dr[or] : void 0,
          hidden: mr,
          building: Cr,
          journal: Wr
        });
      return (0, br.jsx)(So.c, {
        close: Zr.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, br.jsxs)("section", {
          className: Sr()("PlotsJournal", {
            Spread: Ur
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": xr("plotsGame:journalTitle"),
          children: [(0, br.jsx)(no.k, {
            className: "PlotsJournalClose",
            onClick: Zr.o
          }), "active" === gr[0] && (0, br.jsx)(gW, {
            className: "PlotsJournalGuideSkip",
            onSkip: mr.skip
          }), Er && (0, br.jsx)(zo, {
            onBuild: Wr.build
          }), !Er && (0, br.jsx)(Do, {
            direction: "Back",
            disabled: !Lr,
            onTurn: Qr
          }), (0, br.jsx)("div", {
            hidden: Er,
            className: "PlotsJournalBookPages",
            ...ar,
            children: (0, br.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Ur && Ar("Left", zr - 2, !0), Ar("Right", zr + 2 * Dr - 1, !0), (0, br.jsxs)("div", {
                ref: rr => {
                  Fr.current.Back = rr
                },
                className: "PlotsJournalLeaf Back",
                children: [Ar("Recto", zr - 1, !0), Ur && Ar("Verso", zr, !1)]
              }), (0, br.jsxs)("div", {
                ref: rr => {
                  Fr.current.Forward = rr
                },
                className: "PlotsJournalLeaf Forward",
                children: [Ar("Recto", zr + Dr - 1, !1), Ur && Ar("Verso", zr + Dr, !0)]
              })]
            })
          }), !Er && (0, br.jsx)(Do, {
            direction: "Forward",
            disabled: !lr,
            onTurn: Qr
          })]
        })
      })
    }

    function Go(rr, Wr, or, mr, xr) {
      const Vr = Math.hypot(...Wr.dir);
      if (!Number.isFinite(Vr) || 0 === Vr) return -1;
      const {
        from: Zr,
        reach: dr,
        solid: Rr
      } = Wr, gr = [Wr.dir[0] / Vr, Wr.dir[1] / Vr, Wr.dir[2] / Vr], Xr = null === Rr ? dr : Math.min(dr, function(rr, Wr, or) {
        const mr = to(rr, Wr, or);
        if (mr !== 1 / 0) return mr;
        return (or[0] + .5 - rr[0]) * Wr[0] + (or[1] + .5 - rr[1]) * Wr[1] + (or[2] + .5 - rr[2]) * Wr[2]
      }(Zr, gr, Rr) + .75);
      let nr = -1,
        Sr = 1 / 0,
        Er = 1 / 0;
      for (let Br = 0; Br < rr.length; Br += 4) {
        const Wr = [rr[Br], rr[Br + 1], rr[Br + 2]],
          Vr = xr(Br) ? dr : Xr;
        let Rr = -1,
          Nr = to(Zr, gr, Wr);
        if (Nr > Vr) {
          const rr = [Wr[0] + .5 - Zr[0], Wr[1] + .5 - Zr[1], Wr[2] + .5 - Zr[2]];
          if (Nr = rr[0] * gr[0] + rr[1] * gr[1] + rr[2] * gr[2], Nr <= 0 || Nr > Vr) continue;
          if (Rr = Math.hypot(rr[0] - Nr * gr[0], rr[1] - Nr * gr[1], rr[2] - Nr * gr[2]), Rr > .7 || !mr(Br)) continue
        }(Rr < Sr || Rr === Sr && Nr < Er) && or(Br) && (nr = Br, Sr = Rr, Er = Nr)
      }
      return nr
    }

    function to(rr, Wr, or) {
      let mr = 0,
        xr = 1 / 0;
      for (let Vr = 0; Vr < 3; Vr++) {
        const Zr = or[Vr] - rr[Vr];
        if (0 === Wr[Vr]) {
          if (Zr > 0 || Zr + 1 < 0) return 1 / 0;
          continue
        }
        const dr = Zr / Wr[Vr],
          Rr = (Zr + 1) / Wr[Vr];
        mr = Math.max(mr, Math.min(dr, Rr)), xr = Math.min(xr, Math.max(dr, Rr))
      }
      return mr <= xr ? mr : 1 / 0
    }
    var eo = or(40727),
      Io = or(43270),
      vo = or(63902);
    const Mo = [1, 1, 1];
    class Jo {
      constructor(rr) {
        this.api = rr, this.meshes = null, this.shown = null
      }
      show(rr) {
        if (!(0, eo.g)(rr, this.shown))
          if (this.shown = null === rr ? null : [rr[0], rr[1], rr[2]], null !== this.meshes)
            for (const Wr of this.meshes) this.api.setGameMesh(Wr, null === rr ? {
              visible: !1
            } : {
              anchor: rr,
              visible: !0
            });
          else if (null !== rr) {
          const Wr = [Io.g, Io.g, Io.g, 0, 0, 0];
          this.meshes = [this.build([Wr], Io.h, rr), this.build((0, Io.d)(), Io.m, rr)]
        }
      }
      dispose() {
        for (const Wr of null !== (rr = this.meshes) && void 0 !== rr ? rr : []) {
          var rr;
          this.api.disposeGameMesh(Wr)
        }
        this.meshes = null, this.shown = null
      }
      build(rr, Wr, or) {
        return (0, vo.j)(this.api, rr, {
          rgb: Mo,
          alpha: Wr,
          onTop: !0
        }, or)
      }
    }

    function qo(rr, Wr) {
      const or = IW.c.lE / 2;
      return rr[0] < Wr[0] + or && rr[0] + 1 > Wr[0] - or && rr[1] < Wr[1] + IW.c.QE && rr[1] + 1 > Wr[1] && rr[2] < Wr[2] + or && rr[2] + 1 > Wr[2] - or
    }

    function Ho(rr, Wr) {
      return rr.getClientOption(Wr, "blockReach") + 1
    }
    class uo {
      constructor(rr, Wr, or) {
        this.api = rr, this.localPlayerId = Wr, this.foreseen = or, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(rr) {
        this.cells = rr
      }
      playerMoved() {
        return To(this.api.getPositionView(this.localPlayerId)).some(((rr, Wr) => rr !== this.playerCells[Wr]))
      }
      OE(rr) {
        const Wr = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...To(Wr)), this.next = this.pickFrom(null === rr ? [Wr[0], Wr[1] + 1, Wr[2]] : (0, eo.d)(rr), (() => !1)), this.next
      }
      pickFrom(rr, Wr) {
        const or = this.api.getPositionView(this.localPlayerId),
          mr = [or[0], or[1] + IW.c.QE * IW.c.playerEyeToHeightRatio, or[2]],
          xr = Ho(this.api, this.localPlayerId),
          {
            cells: Vr
          } = this,
          Zr = rr => [Vr[rr], Vr[rr + 1], Vr[rr + 2]],
          dr = function(rr, Wr, or, mr, xr, Vr) {
            let Zr = -1,
              dr = -1,
              Rr = 1 / 0;
            for (let gr = 0; gr < rr.length; gr += Wr) {
              const Wr = (Vr(gr) ? 2 : 0) + (mr(gr) ? 1 : 0);
              if (Wr < dr || xr(gr)) continue;
              const Xr = (rr[gr] + .5 - or[0]) ** 2 + (rr[gr + 1] + .5 - or[1]) ** 2 + (rr[gr + 2] + .5 - or[2]) ** 2;
              (Wr > dr || Xr < Rr) && (Zr = gr, dr = Wr, Rr = Xr)
            }
            return Zr
          }(Vr, 4, rr, (rr => 1 === Vr[rr + 3]), (rr => {
            const mr = Zr(rr);
            return qo(mr, or) || this.foreseen.has(mr.join()) || Wr(mr)
          }), (rr => function(rr, Wr, or) {
            return (Wr[0] + .5 - rr[0]) ** 2 + (Wr[1] + .5 - rr[1]) ** 2 + (Wr[2] + .5 - rr[2]) ** 2 <= or ** 2
          }(mr, Zr(rr), xr)));
        return -1 === dr ? null : Zr(dr)
      }
    }

    function To(rr) {
      let [Wr, or, mr] = rr;
      const xr = IW.c.lE / 2;
      return [Math.floor(Wr), Math.floor(or), Math.floor(mr), Math.floor(Wr - xr), Math.floor(Wr + xr), Math.floor(or + IW.c.QE), Math.floor(mr - xr), Math.floor(mr + xr)]
    }
    class Yo {
      constructor(rr, Wr, or) {
        this.api = rr, this.localPlayerId = Wr, this.pickNext = or, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(rr) {
        const [Wr, , or] = rr.cameraDirection, mr = Math.hypot(Wr, or);
        mr > .001 && (this.heading = [Wr / mr, or / mr])
      }
      tapped(rr, Wr, or) {
        const mr = Ho(this.api, this.localPlayerId),
          {
            origin: xr,
            direction: Vr
          } = this.api.getActionRay(),
          Zr = [...xr],
          dr = [
            [Zr, [Zr[0] + Vr[0] * mr, Zr[1] + Vr[1] * mr, Zr[2] + Vr[2] * mr]]
          ];
        null !== rr && dr.push([Zr, (0, eo.d)(rr)]), this.tap = {
          lines: dr,
          next: Wr,
          ms: or
        }
      }
      filled(rr, Wr) {
        this.tap = null, this.turnFrom(rr, Wr), this.retry(Wr)
      }
      arrived(rr, Wr) {
        const {
          tap: or
        } = this;
        if (null === or || Wr - or.ms > 1500) return null;
        const mr = (0, eo.d)(rr);
        return (0, eo.g)(or.next, rr) || or.lines.some((rr => {
          let [Wr, or] = rr;
          return function(rr, Wr, or) {
            const mr = [or[0] - Wr[0], or[1] - Wr[1], or[2] - Wr[2]],
              xr = [rr[0] - Wr[0], rr[1] - Wr[1], rr[2] - Wr[2]],
              Vr = mr[0] ** 2 + mr[1] ** 2 + mr[2] ** 2,
              Zr = 0 === Vr ? 0 : Math.min(1, Math.max(0, (xr[0] * mr[0] + xr[1] * mr[1] + xr[2] * mr[2]) / Vr));
            return Math.hypot(xr[0] - mr[0] * Zr, xr[1] - mr[1] * Zr, xr[2] - mr[2] * Zr)
          }(mr, Wr, or) <= .9
        })) ? (this.tap = null, this.turnFrom(rr, Wr), or.ms) : null
      }
      turnFrom(rr, Wr) {
        this.pending = {
          from: rr,
          ms: Wr,
          turnMs: Math.max(50, Math.min(250, Wr - this.lastFillMs))
        }, this.lastFillMs = Wr
      }
      retry(rr) {
        const {
          pending: Wr
        } = this;
        if (null === Wr) return;
        if (rr - Wr.ms > 1500) return void(this.pending = null);
        const or = this.pickNext((0, eo.d)(Wr.from), (rr => (0, eo.g)(rr, Wr.from)));
        if (null === or) return;
        this.pending = null;
        const {
          turning: mr
        } = this;
        if (null !== mr && rr < mr.endMs && (0, eo.g)(mr.to, or)) return;
        const xr = this.api.getActionRay().origin,
          Vr = [or[0] + .5 - xr[0], or[1] + .5 - xr[1], or[2] + .5 - xr[2]],
          Zr = Math.hypot(Vr[0], Vr[2]);
        if (Zr < .3) {
          const rr = Math.max(Zr, .001);
          Vr[0] = this.heading[0] * rr, Vr[2] = this.heading[1] * rr
        }
        this.api.turnCamera(Vr, Wr.turnMs), this.turning = {
          to: or,
          endMs: rr + Wr.turnMs
        }
      }
    }
    class so {
      constructor(rr, Wr, or, mr) {
        this.api = rr, this.localPlayerId = Wr, this.juice = or, this.tracker = mr, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new vW(rr), this.meshes = new MW.l(rr), this.outline = new Jo(rr), this.nextCell = new uo(rr, Wr, this.foreseen), this.turn = new Yo(rr, Wr, ((rr, Wr) => this.nextCell.pickFrom(rr, Wr)))
      }
      Tn(rr) {
        const Wr = "active" === rr[0] ? `${rr[1]}|${rr[3]}|${rr[4]}|${rr[5]}|${rr[6]}` : "";
        if ("active" !== rr[0]) "built" === rr[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , or, mr, xr, Vr] = rr;
          Wr !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = or) : or === this.layerY ? this.burstUnlisted(mr) : or > this.layerY && this.finishLayer(or), this.layerY = or, this.layerCells.has(or) || this.layerCells.set(or, mr.filter(yo)), this.ghostCells = mr, this.palette = xr, this.occupiedCells = Vr
        }
        Wr !== this.blueprint && (this.tracker.show("active" === rr[0] && rr[2] ? {
          id: rr[1],
          y: rr[4]
        } : null), this.blueprint = Wr, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((rr => this.api.blockNameToBlockId(rr))), this.chunkWatch.watch([...this.ghostCells.filter(yo), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(rr) {
        this.burstUnlisted([]), rr > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = rr)
      }
      yn() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const rr = performance.now();
        let Wr = !1;
        for (const [mr, xr] of this.foreseen) {
          var or;
          if (rr - xr > 1e3) this.foreseen.delete(mr), Wr = !0, (null === (or = this.lastFilled) || void 0 === or ? void 0 : or.join()) === mr && (this.lastFilled = this.lastSeenFilled)
        }(Wr || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(rr) {
        const Wr = new Set;
        for (let xr = 0; xr < rr.length; xr += 4) Wr.add(`${rr[xr]},${rr[xr+1]},${rr[xr+2]}`);
        const or = [],
          {
            ghostCells: mr
          } = this;
        for (let xr = 0; xr < mr.length; xr += 4) {
          const rr = `${mr[xr]},${mr[xr+1]},${mr[xr+2]}`;
          !Wr.has(rr) && this.open.delete(rr) && or.push(this.filledCell(xr))
        }
        this.burst(or)
      }
      refresh() {
        const {
          ghostCells: rr,
          palette: Wr,
          occupiedCells: or
        } = this, mr = new MW.k, xr = new Set, Vr = [], Zr = [];
        let dr = 0;
        for (let Rr = 0; Rr < rr.length; Rr += 4) {
          const [or, gr, Xr, nr] = [rr[Rr], rr[Rr + 1], rr[Rr + 2], rr[Rr + 3]], Sr = this.api.getBlockId(or, gr, Xr), Er = `${or},${gr},${Xr}`, Br = cW(this.blockIds[nr], Sr);
          !Br && bW(Sr) ? mr.add(or, gr, Xr, tW(Wr[nr]), MW.h, (0, eW.i)(Wr[nr])) : Br ? this.open.has(Er) && Vr.push(this.filledCell(Rr)) : mr.add(or, gr, Xr, MW.e, MW.d), Br || dr++, !Br && this.api.isBlockInLoadedChunk(or, gr, Xr) && (xr.add(Er), Zr.push(or, gr, Xr, bW(Sr) ? 0 : 1))
        }
        this.open = xr, this.nextCell.setCells(Zr), this.tracker.update(this.layerY, this.topLayerY, dr);
        for (let Rr = 0; Rr < or.length; Rr += 3) {
          const [rr, Wr, xr] = [or[Rr], or[Rr + 1], or[Rr + 2]];
          bW(this.api.getBlockId(rr, Wr, xr)) || mr.add(rr, Wr, xr, MW.e, MW.d)
        }
        this.meshes.show(mr.toArray()), this.burst(Vr), this.showNext(), this.turn.retry(performance.now())
      }
      burst(rr) {
        const Wr = performance.now(),
          or = [];
        for (const [xr, Vr, Zr] of rr) {
          const rr = [xr, Vr, Zr];
          this.lastSeenFilled = rr, this.foreseen.delete(rr.join()) || or.push(rr)
        }
        const mr = this.isHolding(Wr);
        for (const xr of or) {
          if (this.lastFilled = xr, mr && this.pressFilled) {
            this.turn.filled(xr, Wr);
            continue
          }
          const rr = this.turn.arrived(xr, Wr);
          if (null !== rr) {
            this.pressFilled = mr;
            for (const [Wr, or] of this.foreseen) or <= rr && this.foreseen.delete(Wr)
          }
        }
        this.juice.filled(rr)
      }
      showNext() {
        var rr;
        this.outline.show(null !== (rr = this.aimed) && void 0 !== rr ? rr : this.nextCell.OE(this.lastFilled))
      }
      afterRender(rr) {
        var Wr;
        this.turn.look(rr);
        const or = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === or ? null : or.position), this.outline.show(null !== (Wr = this.aimed) && void 0 !== Wr ? Wr : this.nextCell.get())
      }
      isHolding(rr) {
        return null !== this.altMs && rr - this.altMs <= 500
      }
      attemptAltAction(rr) {
        const Wr = performance.now();
        if (this.isHolding(Wr) || (this.pressFilled = !1), this.altMs = Wr, this.pressFilled) return "preventPlacement";
        const or = this.findAimed(rr);
        if (null !== or) return this.foreseen.set(or.join(), Wr), this.lastFilled = or, this.aimed = null, this.showNext(), this.turn.filled(or, Wr), this.pressFilled = !0, "preventPlacement";
        {
          const or = this.nextCell.get();
          null !== or && this.turn.tapped(rr, or, Wr)
        }
      }
      holdPressOnEntity() {
        const rr = performance.now();
        this.pressFilled && this.isHolding(rr) && (this.altMs = rr)
      }
      findAimed(rr) {
        return function(rr, Wr, or, mr, xr, Vr, Zr) {
          const dr = rr.iH(Wr),
            Rr = null === dr || null === rr.blockNameToBlockId(dr.name, !0) ? null : dr.name,
            gr = rr.getPositionView(Wr),
            {
              origin: Xr,
              direction: nr
            } = rr.getActionRay(),
            Sr = Go(mr, {
              from: Xr,
              dir: nr,
              reach: Ho(rr, Wr),
              solid: or
            }, (Wr => {
              const or = [mr[Wr], mr[Wr + 1], mr[Wr + 2]];
              return !cW(xr[mr[Wr + 3]], rr.getBlockId(...or)) && !Zr.has(or.join()) && rr.isBlockInLoadedChunk(...or) && !qo(or, gr)
            }), (rr => null === Rr || Rr === GW(xr[mr[rr + 3]])), (rr => null !== Vr && mr[rr] === Vr[0] && mr[rr + 1] === Vr[1] && mr[rr + 2] === Vr[2]));
          return -1 === Sr ? null : [mr[Sr], mr[Sr + 1], mr[Sr + 2]]
        }(this.api, this.localPlayerId, rr, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(rr) {
        const {
          ghostCells: Wr
        } = this, [or, mr, xr] = tW(this.palette[Wr[rr + 3]]);
        return [Wr[rr], Wr[rr + 1], Wr[rr + 2], or, mr, xr]
      }
    }

    function yo(rr, Wr) {
      return Wr % 4 !== 3
    }
    class io {
      constructor(rr) {
        this.api = rr, this.sent = !1
      }
      yn() {
        this.sent || dr.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Po = or(3673),
      jo = or(63884);

    function rm(rr, Wr, or) {
      const mr = [255 * rr, 255 * Wr, 255 * or],
        [xr, Vr, Zr] = mr.map((rr => rr + .4 * (255 - rr)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / jo.b,
        maxLifeTime: .55 / jo.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * jo.b * jo.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...mr, 1],
          maxColor: [xr, Vr, Zr, 1]
        }, {
          timeFraction: 1,
          minColor: [...mr, 0],
          maxColor: [xr, Vr, Zr, 0]
        }],
        blendMode: Po.e.Standard
      }
    }
    const Wm = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / jo.b,
      maxLifeTime: .9 / jo.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * jo.b * jo.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Po.e.OneOne
    };
    class om {
      constructor(rr, Wr) {
        this.api = rr, this.localPlayerId = Wr, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(rr) {
        if (this.api.particlesEnabled())
          for (const [Wr, or, mr, xr, Vr, Zr] of rr.slice(0, 3)) {
            const rr = `${xr},${Vr},${Zr}`;
            let dr = this.chips.get(rr);
            void 0 === dr && (dr = this.api.createParticles(rm(xr, Vr, Zr), {
              pos: [Wr + .5, or + .5, mr + .5]
            }), this.chips.set(rr, dr));
            for (let Wr = 0; Wr < 8; Wr++) this.setPoint(Wr, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            dr.emitPoints([Wr + .5, or + .5, mr + .5], this.points, 8)
          }
      }
      layerDone(rr) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Wr = rr.length / 3;
        if (0 === Wr || !this.api.particlesEnabled()) return;
        const or = Math.min(Wr, 48),
          [mr, xr, Vr] = [rr[0] + .5, rr[1] + 1, rr[2] + .5];
        let Zr = 0;
        for (let dr = 0; dr < or; dr++) {
          const Rr = 3 * Math.floor(dr * Wr / or);
          for (let Wr = 0; Wr < 2; Wr++) this.setPoint(Zr++, rr[Rr] + Math.random() - mr, rr[Rr + 1] + 1 - xr, rr[Rr + 2] + Math.random() - Vr, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Wm, {
          pos: [mr, xr, Vr]
        }), this.sparkles.emitPoints([mr, xr, Vr], this.points, Zr)
      }
      dispose() {
        var rr;
        for (const Wr of this.chips.values()) Wr.stop();
        this.chips.clear(), null === (rr = this.sparkles) || void 0 === rr || rr.stop(), this.sparkles = null
      }
      setPoint(rr, Wr, or, mr, xr) {
        const Vr = 4 * rr;
        this.points[Vr] = Wr, this.points[Vr + 1] = or, this.points[Vr + 2] = mr, this.points[Vr + 3] = xr
      }
    }
    const mm = "SpecialAction1",
      xm = "KeyY",
      Vm = "KeyX";

    function Zm(rr) {
      let {
        placement: Wr
      } = rr;
      const or = (0, Rr.i)(TW, Wr.getView()),
        {
          t: mr
        } = (0, Xr.v)(),
        {
          isTouchScreen: xr
        } = (0, dr.s)(["isTouchScreen"]),
        Zr = (0, Vr.useContext)(lr),
        nr = null !== or,
        Br = nr && !or.blocked && !or.waiting;
      if ((0, pr.c)((rr => nr && !rr.repeat && !(0, Kr.isTypingInInput)() && !(0, Er.p)() && !xr), (rr => {
          const or = function(rr, Wr, or) {
            if (rr === Vm) return Wr.stop;
            if (rr === xm) return or ? Wr.build : Rm;
            return gr.B[mm].includes(rr) ? Wr.rotate : null
          }(rr.code, Wr, Br);
          null !== or && (rr.stopPropagation(), or())
        })), !nr) return null;
      let Ur = xr ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return or.blocked ? Ur = "plotsGame:placementOffPlot" : or.toClear > 0 ? Ur = "plotsGame:placementClear" : "placeSpot" !== Zr.hint && "placeBuild" !== Zr.hint || (Ur = null), (0, br.jsx)(Nr.d, {
        placement: "bottom",
        children: (0, br.jsxs)("div", {
          ref: Zr.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, br.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: mr(Ar(or.id).displayName.translationKey)
          }), null !== Ur && (0, br.jsx)("div", {
            className: Sr()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: or.refusals > 0
            }),
            children: mr(Ur)
          }, or.refusals), (0, br.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, br.jsxs)(no.e, {
              onClick: Wr.rotate,
              children: [(0, br.jsx)(dm, {
                noaAction: mm
              }), mr("plotsGame:placementRotate")]
            }), (0, br.jsxs)(no.T, {
              onClick: Wr.stop,
              children: [(0, br.jsx)(dm, {
                keyCode: Vm
              }), mr("general:cancel")]
            }), (0, br.jsx)("span", {
              ref: Zr.buildRef,
              className: Sr()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Zr.hint && Br && xr
              }),
              children: (0, br.jsxs)(no.n, {
                disabled: !Br,
                onClick: Wr.build,
                children: [(0, br.jsx)(dm, {
                  keyCode: xm
                }), mr("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function dm(rr) {
      return (0, br.jsx)(Dr.e, {
        className: "PlotsPlacementKey",
        ...rr
      })
    }

    function Rm() {}
    var gm = or(3880),
      Xm = or(37595),
      nm = or(2376),
      Sm = or(1392);
    const Em = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Bm(rr) {
      let {
        hud: Wr
      } = rr;
      const or = (0, Rr.i)(WW, Wr.getPlot()),
        [mr, xr] = (0, Vr.useState)(null),
        Zr = (0, Xm.E)(mr);
      if ("none" === or[0]) return null;
      const [, dr, gr, Xr, nr, Er] = or;
      return (0, br.jsx)("div", {
        className: Sr()("PlotsPlotBannerContainer", {
          Below: Zr
        }),
        children: (0, br.jsx)(Nm, {
          plotX: dr,
          plotZ: gr,
          ownerName: Xr,
          ownerId: nr,
          relation: Er,
          plaqueRef: xr
        }, `${dr},${gr}`)
      })
    }

    function Nm(rr) {
      var Wr, or;
      let {
        plotX: mr,
        plotZ: xr,
        ownerName: Vr,
        ownerId: Zr,
        relation: dr,
        plaqueRef: Rr
      } = rr;
      const {
        t: gr
      } = (0, Xr.v)(), nr = (0, nm.j)("hiddenPlayerNames"), Er = (0, nm.j)("players"), Br = null === Zr ? null : null !== (Wr = null === (or = Er.byId[Zr]) || void 0 === or ? void 0 : or.cosmetics) && void 0 !== Wr ? Wr : null, Nr = gr("plotsGame:plotBannerCoords", {
        x: mr,
        z: xr
      }), zr = "own" === dr || null !== Vr;
      return (0, br.jsxs)("div", {
        ref: Rr,
        className: Sr()("PlotsPlotBanner", {
          Own: "own" === dr,
          Shared: "shared" === dr
        }),
        role: "status",
        children: [(0, br.jsxs)("span", {
          className: Sr()("PlotsPlotBannerSeal", {
            Face: null !== Br
          }),
          children: [null !== Br && (0, br.jsx)(gm.e, {
            cosmetics: Br
          }), null === Br && (0, br.jsx)(Ur.e, {
            name: Em[dr]
          })]
        }), (0, br.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, br.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === dr && gr("plotsGame:plotBannerYours"), "own" !== dr && null !== Vr && gr("plotsGame:plotBannerOwner", {
              name: (0, Sm.e)(Vr, nr)
            }), !zr && Nr]
          }), zr && (0, br.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Nr, "shared" === dr && (0, br.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: gr("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Um = function(rr, Wr, or, mr) {
      let {
        localPlayerId: xr
      } = mr;
      const dr = new xW;
      let Rr = null,
        gr = null,
        Xr = null,
        nr = null,
        Sr = null,
        Er = null;
      const Br = [];
      return {
        onCreate: rr => {
          Rr = new om(rr, xr);
          const Wr = new rW;
          gr = new so(rr, xr, Rr, Wr), Xr = new sW(rr, xr), nr = new cr(rr, Xr), Sr = new Xo(rr, xr, gr.nextCell), Er = new io(rr), Br.push((0, Zr.P)((0, Vr.createElement)(Zo, {
            hud: dr,
            guide: Sr,
            tracker: Wr,
            placement: Xr
          }, (0, Vr.createElement)(Bm, {
            hud: dr
          }), (0, Vr.createElement)(tr, {
            journal: nr
          }), (0, Vr.createElement)(Wo, {
            placement: Xr
          }), (0, Vr.createElement)(Zm, {
            placement: Xr
          })), {
            content: (0, Vr.createElement)(bo, {
              journal: nr,
              hud: dr,
              guide: Sr
            })
          }))
        },
        yn: () => {
          Er.yn(), gr.yn(), Xr.yn(), nr.yn()
        },
        onPlayerAttemptAltAction: (rr, Wr, or, mr, xr, Vr) => {
          if (null !== Vr) return void gr.holdPressOnEntity();
          const Zr = void 0 === Wr ? null : [Wr, or, mr];
          return gr.attemptAltAction(Zr)
        },
        onPlayerClickUp: () => {
          gr.endPress()
        },
        onAfterRender: (rr, Wr) => {
          Xr.afterRender(Wr), gr.afterRender(Wr), Sr.afterRender(Wr)
        },
        onClose: () => {
          for (const rr of Br) rr();
          Rr.dispose(), gr.dispose(), Xr.dispose(), Rr = null, gr = null, Xr = null, nr = null, Sr = null, Er = null
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          if ("plotsPlot" === rr) dr.receivePlot(Wr);
          else if ("plotsBlueprint" === rr) {
            const rr = Wr;
            gr.Tn(rr), Xr.Tn(rr)
          } else "plotsJournal" === rr ? nr.Tn(Wr) : "plotsJournalOpen" === rr ? nr.openFromServer(Wr) : "plotsPreviewEnd" === rr ? Xr.endFromServer() : "plotsGuide" === rr ? dr.receiveGuide(Wr) : "plotsGuideDone" === rr && dr.receiveGuideDone()
        }
      }
    }
  },
  63884: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      f: () => Vr
    });
    const mr = 1 / .6,
      xr = {
        kind: "smokePuff"
      };
    class Vr {
      constructor(rr, Wr, or) {
        this.style = rr, this.capacity = Wr, this.half = or, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(rr, Wr, or) {
        var mr;
        let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (or === this.lastFrame) return !1;
        if (this.lastFrame = or, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Vr = null !== (mr = this.particles) && void 0 !== mr ? mr : this.make(rr, Wr, or);
        return Vr && (Vr.moveTo(Wr, this.half), Vr.emit(xr)), !0
      }
      make(rr, Wr, or) {
        if (or - this.failedFrame < this.retryFrames && or >= this.failedFrame) return null;
        const Vr = rr.createParticles(function(rr, Wr) {
          var or;
          const [
            [Vr, Zr, dr],
            [Rr, gr, Xr]
          ] = rr.colours, [nr, Sr] = "number" === typeof rr.alpha ? [rr.alpha, rr.alpha] : rr.alpha;
          return {
            texture: null !== (or = rr.texture) && void 0 !== or ? or : rr.soft ? xr : "square_particle",
            capacity: Wr,
            minLifeTime: rr.life[0] / mr,
            maxLifeTime: rr.life[1] / mr,
            minEmitPower: rr.power[0] * mr,
            maxEmitPower: rr.power[1] * mr,
            minSize: rr.size[0],
            maxSize: rr.size[1],
            emitRate: 0,
            gravity: [0, rr.lift * mr * mr, 0],
            dir1: [-rr.spread, 1, -rr.spread],
            dir2: [rr.spread, 1, rr.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Vr, Zr, dr, nr],
              maxColor: [Rr, gr, Xr, Sr]
            }, {
              timeFraction: 1,
              minColor: [Vr, Zr, dr, 0],
              maxColor: [Rr, gr, Xr, 0]
            }],
            blendMode: rr.blendMode
          }
        }(this.style, this.capacity), {
          pos: Wr,
          half: this.half
        });
        return Vr.isLive() ? (this.retryFrames = 0, this.particles = Vr, Vr) : (Vr.dispose(), this.failedFrame = or, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  40933: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      g: () => dr,
      k: () => Rr
    });
    const mr = new Map,
      xr = [];

    function Vr() {
      for (const rr of xr) rr()
    }

    function Zr(rr) {
      var Wr;
      return mr.set(rr, (null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : 0) + 1), Vr(), () => {
        const Wr = mr.get(rr) - 1;
        0 === Wr ? mr.delete(rr) : mr.set(rr, Wr), Vr()
      }
    }

    function dr() {
      return [...mr.keys()]
    }

    function Rr(rr) {
      xr.push(rr)
    }
  },
  40722: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => br,
      E: () => Gr,
      F: () => tr,
      H: () => cr,
      I: () => er,
      e: () => Rr,
      g: () => fr,
      k: () => dr,
      o: () => hr,
      s: () => Cr,
      u: () => lr,
      w: () => kr,
      x: () => Or,
      y: () => ar
    });
    var mr = or(37);
    const xr = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Vr = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Zr = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dr = Vr.filter((rr => "docsButton" !== rr)),
      Rr = Zr.filter((rr => "aiHelperButton" !== rr)),
      gr = "codeEditorTutorials",
      Xr = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      nr = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Sr = null,
      Er = null;
    const Br = new Set,
      Nr = new Set;
    let Ur = null;
    const zr = new Set,
      Dr = new Set;

    function pr() {
      Dr.forEach((rr => {
        rr()
      }))
    }

    function Kr() {
      if (!Sr) {
        const rr = mr.g.getItem(gr);
        Sr = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof rr && null !== rr ? rr : {}
        }
      }
      return Sr
    }

    function Lr(rr) {
      const Wr = Kr();
      Wr[rr] || (Sr = {
        ...Wr,
        [rr]: !0
      }, mr.g.setItem(gr, Sr))
    }

    function lr(rr) {
      return "docsOverview" === rr ? Vr : "aiHelperOverview" === rr ? Zr : Er ? xr[Er] : []
    }

    function Qr(rr) {
      return ("worldCodeButton" !== rr || !Kr().worldCodeIntroShown) && !zr.has(rr)
    }

    function Fr(rr) {
      var Wr;
      return (null === (Wr = Ur) || void 0 === Wr ? void 0 : Wr.name) === rr ? Ur.stepsDone : Br
    }

    function ar(rr, Wr) {
      if (! function(rr) {
          return Ur ? Ur.name === rr : "welcome" === rr
        }(rr) || !Qr(Wr) || Fr(rr).has(Wr)) return !1;
      if (Ur) return !0;
      const or = Xr[Wr];
      return or ? !Kr()[or] || Nr.has(Wr) : !Kr()[nr[rr]]
    }

    function Cr(rr) {
      var Wr;
      return null !== (Wr = lr(rr).find((Wr => ar(rr, Wr)))) && void 0 !== Wr ? Wr : null
    }

    function Ar(rr) {
      var Wr;
      Lr(nr[rr]), (null === (Wr = Ur) || void 0 === Wr ? void 0 : Wr.name) === rr && (Ur = null)
    }

    function fr(rr) {
      const Wr = (Ur ? [Ur.name] : ["welcome", "docsOverview"]).find((Wr => Cr(Wr) === rr));
      if (!Wr) return;
      Fr(Wr).add(rr);
      const or = Xr[rr];
      or && (Lr(or), Ur || Nr.add(rr)), null === Cr(Wr) && Ar(Wr), pr()
    }

    function wr(rr, Wr) {
      const or = lr(rr),
        mr = Fr(rr);
      for (let xr = or.indexOf(Wr) - 1; xr >= 0; xr--)
        if (mr.has(or[xr]) && Qr(or[xr])) return or[xr];
      return null
    }

    function Or(rr, Wr) {
      return null !== wr(rr, Wr)
    }

    function kr(rr, Wr) {
      const or = wr(rr, Wr);
      or && (Fr(rr).delete(or), pr())
    }

    function hr(rr) {
      Ar(rr), "welcome" === rr && lr("welcome").forEach((rr => {
        const Wr = Xr[rr];
        Wr && Lr(Wr)
      })), pr()
    }

    function cr(rr) {
      Ur = {
        name: rr,
        stepsDone: new Set
      }, pr()
    }

    function br() {
      (Ur || 0 !== Br.size || 0 !== Nr.size) && (Ur = null, Br.clear(), Nr.clear(), pr())
    }

    function Gr(rr, Wr) {
      const or = Wr ? rr : Er === rr ? null : Er;
      or !== Er && (Er = or, pr())
    }

    function tr(rr, Wr) {
      zr.has(rr) === Wr && (Wr ? zr.delete(rr) : zr.add(rr), pr())
    }

    function er(rr) {
      return Dr.add(rr), () => {
        Dr.delete(rr)
      }
    }
  },
  64441: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      i: () => nr
    });
    var mr = or(11845),
      xr = or(11871),
      Vr = or(11896);
    const Zr = [0, 0, 0, 1, 1, 1],
      dr = (0, xr.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Rr = (0, xr.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      gr = (0, xr.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Xr = [0, 1, 2, 3].map((rr => (0, xr.d)((0, xr.i)([
        [3, 2, 0, 5, 7, 3]
      ], rr))));

    function nr(rr) {
      const {
        dU: Wr,
        model: or,
        blockModel: xr,
        meta: nr
      } = mr.g[rr];
      return void 0 !== Wr ? Wr : "CentreCross" === or ? dr : null !== xr && void 0 !== xr && xr.startsWith("torch") ? nr.halfblockPlacement === Vr.b.side ? Xr[nr.rot - 1] : nr.halfblockPlacement === Vr.b.top ? gr : Rr : Zr
    }
  },
  40727: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return null === rr || null === Wr ? rr === Wr : rr[0] === Wr[0] && rr[1] === Wr[1] && rr[2] === Wr[2]
    }

    function xr(rr) {
      return [rr[0] + .5, rr[1] + .5, rr[2] + .5]
    }
    or.d(Wr, {
      d: () => xr,
      g: () => mr
    })
  },
  40756: (rr, Wr, or) => {
    function mr(rr) {
      return rr.includes("Leaf Bed")
    }

    function xr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !mr(rr)
    }

    function Vr(rr) {
      return rr.includes(" Strongbed")
    }

    function Zr(rr) {
      return mr(rr) || xr(rr) || Vr(rr)
    }
    or.d(Wr, {
      e: () => Zr,
      h: () => mr,
      l: () => Vr,
      n: () => xr
    })
  },
  40753: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(40756),
      xr = or(11845);
    const Vr = [],
      Zr = [],
      dr = [],
      Rr = [];
    for (const Xr of Object.keys(xr.k))(0, mr.h)(Xr) ? Vr.push(Xr) : (0, mr.n)(Xr) && Zr.push(Xr), (0, mr.l)(Xr) && dr.push(Xr), (Xr.includes(" Bed Head") || Xr.includes(" Strongbed Head")) && Rr.push(Xr);
    const gr = {
      leafBeds: Vr,
      woolBeds: Zr,
      strongBeds: dr,
      beds: [...Vr, ...Zr, ...dr],
      bedHeads: Rr,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  64368: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);