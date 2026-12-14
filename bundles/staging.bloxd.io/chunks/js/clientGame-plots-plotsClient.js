export const id = 29;
export const ids = [29];
export const modules = {
  37784: (pp, op, gp) => {
    gp.d(op, {
      c: () => Fp,
      e: () => Sp,
      h: () => Rp,
      i: () => qp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(79),
      Dp = gp(1854),
      ap = gp(1954),
      Bp = gp(1847),
      Ip = gp(1631),
      lp = gp(1521),
      bp = gp(37793),
      jp = gp(1620);

    function qp(pp) {
      const [op, gp] = (0, zp.useState)((() => (0, bp.p)(pp)));
      return (0, zp.useEffect)((() => (gp((0, bp.p)(pp)), (0, bp.G)((() => {
        gp((0, bp.p)(pp))
      })))), [pp]), op
    }

    function Cp(pp, op) {
      "function" === typeof pp ? pp(op) : pp && (pp.current = op)
    }

    function ip(pp) {
      let {
        tutorial: op,
        step: gp,
        enabled: Zp = !0
      } = pp;
      const Tp = qp(op);
      return Zp && Tp === gp
    }

    function Up(pp, op) {
      const gp = (0, bp.q)(pp),
        Zp = gp.indexOf(op);
      return !gp.slice(Zp + 1).some((op => (0, bp.u)(pp, op)))
    }

    function rp(pp, op, gp, Zp) {
      let {
        tutorial: Tp,
        step: zp,
        waitForClick: Op = !1,
        onPrevious: Dp
      } = pp;
      const ap = op && (0, bp.t)(Tp, zp),
        Bp = op && !Up(Tp, zp),
        lp = Op ? Zp : gp;
      let jp = null;
      ap ? jp = () => {
        null === Dp || void 0 === Dp || Dp(), (0, bp.s)(Tp, zp)
      } : Bp && (jp = () => {
        (0, bp.l)(Tp)
      }), (0, Ip.p)("popup", null !== lp && void 0 !== lp ? lp : gp, jp, op && null !== lp, null, ap ? void 0 : "controller:menusSkipTutorial")
    }

    function dp(pp) {
      let {
        tutorial: op,
        step: gp,
        text: Zp,
        waitForClick: Tp = !1,
        onPrevious: zp
      } = pp;
      const {
        t: Op
      } = (0, lp.D)(), Dp = Up(op, gp);
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, jp.jsx)("div", {
          className: "TutorialStepText",
          children: Zp
        }), (0, jp.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bp.t)(op, gp) && (0, jp.jsx)(ap.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === zp || void 0 === zp || zp(), (0, bp.s)(op, gp)
            },
            children: Op("tutorial:back")
          }), !Tp && (0, jp.jsx)(ap.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bp.e)(gp)
            },
            padDefaultFocus: !0,
            children: Op(Dp ? "tutorial:done" : "tutorial:next")
          }), !Dp && (0, jp.jsx)(ap.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bp.l)(op)
            },
            children: Op("tutorial:skip")
          })]
        })]
      })
    }
    const Vp = 6;

    function vp(pp) {
      let {
        rect: op,
        margin: gp
      } = pp;
      const Zp = Math.max(0, op.top - gp),
        Tp = op.bottom + gp,
        zp = Math.max(0, op.left - gp),
        Op = op.right + gp;
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Zp
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Tp,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zp,
            left: 0,
            width: zp,
            height: Tp - Zp
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zp,
            left: Op,
            right: 0,
            height: Tp - Zp
          }
        })]
      })
    }

    function Sp(pp) {
      let {
        target: op,
        placement: gp,
        boxRef: Zp,
        className: ap,
        spotlight: Ip = !0,
        spotlightMargin: lp = Vp,
        children: bp
      } = pp;
      const {
        getArrowProps: qp,
        getTooltipProps: Cp,
        setTooltipRef: ip,
        setTriggerRef: Up,
        update: rp
      } = (0, Dp.d)({
        placement: gp,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, lp]
      });
      (0, zp.useLayoutEffect)((() => {
        Up(op)
      }), [op, Up]);
      const dp = function(pp, op) {
        const [gp, Zp] = (0, zp.useState)(null);
        return (0, zp.useEffect)((() => {
          if (!op || !pp) return void Zp(null);
          let gp = 0,
            Tp = null;
          const zp = () => {
            const op = pp.getBoundingClientRect();
            Tp && op.left === Tp.left && op.top === Tp.top && op.width === Tp.width && op.height === Tp.height || (Tp = op, Zp(op)), gp = requestAnimationFrame(zp)
          };
          return zp(), () => {
            cancelAnimationFrame(gp)
          }
        }), [pp, op]), gp
      }(op, Ip);
      (0, zp.useEffect)((() => {
        null === rp || void 0 === rp || rp()
      }), [dp, rp]), (0, zp.useEffect)((() => {
        if (Ip || !op || !rp) return;
        const pp = new ResizeObserver((() => {
          rp()
        }));
        return pp.observe(op), op.parentElement && pp.observe(op.parentElement), () => {
          pp.disconnect()
        }
      }), [op, Ip, rp]), (0, zp.useEffect)((() => {
        Ip && (null === op || void 0 === op || op.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [op, Ip]);
      const Sp = (0, zp.useCallback)((pp => {
        ip(pp), Zp && (Zp.current = pp)
      }), [ip, Zp]);
      return (0, Op.createPortal)((0, jp.jsxs)(jp.Fragment, {
        children: [dp && (0, jp.jsx)(vp, {
          rect: dp,
          margin: lp
        }), (0, jp.jsxs)("div", {
          ref: Sp,
          ...Cp({
            className: Tp()("tooltip-container SmallTextLight TutorialStep", ap)
          }),
          children: [bp, (0, jp.jsx)("div", {
            ...qp({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Bp.i)())
    }
    const Rp = (0, zp.forwardRef)((function(pp, op) {
      let {
        placement: gp = "right",
        children: Zp,
        ...Tp
      } = pp;
      const Op = ip(Tp),
        Dp = (0, zp.useRef)(null),
        ap = (0, zp.useRef)(null);
      rp(Tp, Op, Dp, ap);
      const [Bp, Ip] = (0, zp.useState)(null), lp = Zp.ref, bp = (0, zp.useCallback)((pp => {
        ap.current = pp, Ip(pp), Cp(op, pp), Cp(lp, pp)
      }), [op, lp]);
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, zp.cloneElement)(Zp, {
          ref: bp
        }), Op && (0, jp.jsx)(Sp, {
          target: Bp,
          placement: gp,
          boxRef: Dp,
          children: (0, jp.jsx)(dp, {
            ...Tp
          })
        })]
      })
    }));

    function Fp(pp) {
      const op = ip(pp),
        gp = (0, zp.useRef)(null);
      return rp(pp, op, gp, null), op ? (0, Op.createPortal)((0, jp.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, jp.jsx)("div", {
          ref: gp,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, jp.jsx)(dp, {
            ...pp
          })
        })
      }), (0, Bp.i)()) : null
    }
  },
  65803: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      d: () => ap,
      f: () => Op,
      i: () => Bp,
      j: () => Ip
    });
    var Zp = gp(65810),
      Tp = gp(65295);
    const zp = .35,
      Op = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Dp = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      ap = [.95, .2, .15];
    class Bp {
      constructor() {
        this.groups = []
      }
      add(pp, op, gp, Tp, zp) {
        let Op = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Zp.e;
        for (const Zp of this.groups)
          if (bp(Zp, Tp, zp)) return Zp.cells.push(pp, op, gp), void Zp.boxes.push(Op);
        this.groups.push({
          rgb: Tp,
          look: zp,
          cells: [pp, op, gp],
          boxes: [Op]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Ip {
      constructor(pp) {
        this.api = pp, this.shown = []
      }
      show(pp) {
        const op = [];
        for (const gp of pp) {
          const pp = this.shown.findIndex((pp => {
            let {
              group: op
            } = pp;
            return bp(op, gp.rgb, gp.look) && jp(op, gp)
          })); - 1 === pp ? op.push(this.build(gp)) : (op.push(this.shown[pp]), this.shown.splice(pp, 1))
        }
        this.dispose(), this.shown = op
      }
      dispose() {
        for (const {
            meshes: pp
          }
          of this.shown)
          for (const op of pp) this.api.disposeGameMesh(op);
        this.shown = []
      }
      build(pp) {
        const {
          rgb: op,
          look: gp,
          boxes: Zp
        } = pp, Op = [op[0] + (1 - op[0]) * zp, op[1] + (1 - op[1]) * zp, op[2] + (1 - op[2]) * zp], Dp = [this.buildMesh(pp.cells, op, gp.alpha, ((pp, op, Tp, zp) => {
          lp(pp, op, Tp, Zp[zp], gp.size, !1)
        })), this.buildMesh(pp.cells, Op, gp.alpha, ((pp, op, Tp, zp) => {
          lp(pp, op, Tp, Zp[zp], gp.size, !0)
        }))];
        return gp.crossed && Dp.push(this.buildMesh(pp.cells, op, .9, ((pp, op, Zp) => {
          (0, Tp.m)(pp, op, Zp, gp.size + .01, .12)
        }))), {
          group: pp,
          meshes: Dp
        }
      }
      buildMesh(pp, op, gp, Zp) {
        const Tp = [pp[0], pp[1], pp[2]],
          zp = [],
          Op = [];
        for (let Dp = 0; Dp < pp.length; Dp += 3) Zp(zp, Op, [pp[Dp] - Tp[0] + .5, pp[Dp + 1] - Tp[1] + .5, pp[Dp + 2] - Tp[2] + .5], Dp / 3);
        return this.api.createGameMesh({
          positions: zp,
          indices: Op
        }, {
          rgb: [op[0], op[1], op[2]],
          alpha: gp
        }, Tp)
      }
    }

    function lp(pp, op, gp, Zp, zp, Op) {
      for (let Dp = 0; Dp < Zp.length; Dp += 6) {
        const ap = [0, 0, 0],
          Bp = [0, 0, 0];
        for (let pp = 0; pp < 3; pp++) ap[pp] = gp[pp] + ((Zp[Dp + pp] + Zp[Dp + pp + 3]) / 2 - .5) * zp, Bp[pp] = (Zp[Dp + pp + 3] - Zp[Dp + pp]) * zp;
        (0, Tp.f)(pp, op, ap, Bp, Op)
      }
    }

    function bp(pp, op, gp) {
      return pp.rgb[0] === op[0] && pp.rgb[1] === op[1] && pp.rgb[2] === op[2] && pp.look === gp
    }

    function jp(pp, op) {
      if (pp.cells.length !== op.cells.length) return !1;
      for (let gp = 0; gp < pp.cells.length; gp++)
        if (pp.cells[gp] !== op.cells[gp]) return !1;
      return pp.boxes.every(((pp, gp) => pp === op.boxes[gp]))
    }
  },
  65819: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => dZ
    });
    const Zp = [0, 90, 180, 270],
      Tp = "plotsBlueprintRequest";
    var zp = gp(64),
      Op = gp(4273),
      Dp = gp(18),
      ap = gp(1946),
      Bp = gp(2573),
      Ip = gp(1521),
      lp = gp(1396),
      bp = gp.n(lp),
      jp = gp(2147),
      qp = gp(41879),
      Cp = gp(41491),
      ip = gp(1875),
      Up = gp(2759),
      rp = gp(2561),
      dp = gp(6170),
      Vp = gp(2348);

    function vp() {}
    const Sp = (0, zp.createContext)({
      hint: null,
      journalRef: vp,
      placementCardRef: vp,
      buildRef: vp
    });
    var Rp = gp(20);
    const Fp = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Ap = {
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
      yp = ["small", "medium", "large"].flatMap((pp => Fp.flat().filter((op => Ap[op].tier === pp))));

    function sp(pp) {
      return Ap[pp]
    }
    const Jp = new Map(Fp.flatMap((pp => pp.slice(1).map(((op, gp) => [op, pp[gp]])))));

    function Lp(pp) {
      var op;
      return null !== (op = Jp.get(pp)) && void 0 !== op ? op : null
    }
    const kp = {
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

    function Mp(pp, op) {
      const gp = new Set(pp),
        Zp = function(pp) {
          const op = new Set(pp);
          return new Set(yp.filter((pp => {
            const gp = Lp(pp);
            return null === gp || op.has(gp)
          })))
        }(gp);
      return yp.map((pp => {
        const Tp = pp === op;
        if (gp.has(pp)) return {
          id: pp,
          active: Tp,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const zp = kp[pp],
          Op = void 0 === zp || zp.firstBuild && gp.size > 0 ? null : zp.key;
        return Zp.has(pp) ? {
          id: pp,
          active: Tp,
          note: Op,
          state: "open",
          unlockedBy: null
        } : {
          id: pp,
          active: Tp,
          note: Op,
          state: "locked",
          unlockedBy: Lp(pp)
        }
      }))
    }
    const np = "plotsJournalChanged";
    class Xp {
      constructor(pp, op) {
        this.api = pp, this.placement = op, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.bl(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = pp => {
          this.placement.start(pp), (0, Op.l)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Tp, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      yl(pp) {
        let [, op, gp] = pp;
        this.pages = Mp(op, gp), Rp.e.Zl(np, this.pages, !0)
      }
      openFromServer(pp) {
        let [, op] = pp;
        this.openRequested = op, this.Ll()
      }
      Ll() {
        const pp = this.openRequested;
        null === pp || Dp.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, jp.r)() || (0, Vp.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = pp, (0, Op.E)()))
      }
      bl(pp) {
        this.reported.has(pp) || (this.reported.add(pp), this.api.sendMessageToServer(Tp, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: pp
        }))
      }
    }
    var mp = gp(1620);
    const Wp = "KeyJ";

    function cp(pp) {
      let {
        journal: op
      } = pp;
      const gp = (0, ap.h)(np, op.getPages()),
        {
          isTouchScreen: Zp
        } = (0, Dp.m)(["isTouchScreen"]),
        {
          t: Tp
        } = (0, Ip.D)(),
        Bp = (0, zp.useContext)(Sp),
        lp = null !== gp;
      return (0, zp.useEffect)((() => lp ? (0, qp.c)(Wp) : void 0), [lp]), (0, dp.c)((pp => lp && pp.code === Wp && !pp.repeat && !(0, Vp.isTypingInInput)()), (pp => {
        (0, jp.X)(pp, !0, Op.E)
      })), null === gp ? null : (0, mp.jsx)(Cp.f, {
        placement: "topRight",
        children: (0, mp.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, mp.jsxs)("button", {
            ref: Bp.journalRef,
            type: "button",
            className: bp()("PlotsJournalButton SmallTextBold", {
              Touch: Zp
            }),
            onClick: Op.E,
            children: [(0, mp.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, mp.jsx)(Up.b, {
                itemName: "Book",
                amount: 0
              })
            }), Tp("plotsGame:journalButton"), !Zp && (0, mp.jsx)(rp.c, {
              className: "PlotsJournalButtonKey",
              keyCode: Wp
            }), "openJournal" === Bp.hint && (0, mp.jsx)(ip.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Gp = gp(12357);
    const wp = [0, 90, 180, 270],
      Pp = /^(meta\|rot\d)\|([lrud]+)$/,
      Hp = "nesw",
      Yp = /^meta\|([nesw]*)\|?(Stacked)?$/,
      xp = function(pp) {
        const op = new WeakMap;
        return (gp, Zp) => {
          let Tp = op.get(gp);
          return void 0 === Tp && (Tp = pp(gp, Zp), op.set(gp, Tp)), Tp
        }
      }((pp => new Qp(pp)));
    class Qp {
      constructor(pp) {
        this.blockMetadata = pp, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const op = new Set(Object.keys(pp).map((op => pp[op].id)));
        op.add(0), this.maxBlockId = Math.max(...op)
      }
      static
      for (pp) {
        return xp(pp)
      }
      getBlockIdMapping(pp, op) {
        const gp = this.getBlockIdMappingKey(pp, op);
        let Zp = this.blockIdMappings.get(gp);
        return void 0 === Zp && wp.includes(pp) && (Zp = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, pp, op), this.blockIdMappings.set(gp, Zp)), Zp
      }
      turnBlockId(pp, op, gp) {
        return this.mapBlockId(this.blockMetadata[pp], op, this.getRotationMapping(op, gp), gp)
      }
      getBlockIdMappingKey(pp, op) {
        return `r${pp}|m${Number(op)}`
      }
      createBlockIdMapping(pp, op, gp, Zp) {
        const Tp = new Uint16Array(op + 1),
          zp = this.getRotationMapping(gp, Zp);
        for (const Op in pp) {
          const op = pp[Op];
          Tp[op.id] = this.mapBlockId(op, gp, zp, Zp)
        }
        return Tp
      }
      getRotationMapping(pp, op) {
        const gp = Math.round(pp / 90),
          Zp = new Uint8Array(4);
        for (let Tp = 0; Tp < 4; Tp++) Zp[Tp] = (4 + Tp - gp) % 4;
        if (op) {
          let pp = Zp[0];
          Zp[0] = Zp[1], Zp[1] = pp, pp = Zp[2], Zp[2] = Zp[3], Zp[3] = pp
        }
        return Zp
      }
      mapBlockId(pp, op, gp, Zp) {
        var Tp;
        const {
          blockMetadata: zp
        } = this, Op = Math.round(op / 90), {
          id: Dp,
          meta: ap
        } = pp, {
          rot: Bp,
          rootName: Ip,
          metaStr: lp
        } = ap;
        let bp;
        const [, jp, qp] = null !== (Tp = Yp.exec(lp)) && void 0 !== Tp ? Tp : [];
        if (void 0 !== jp) {
          var Cp, ip;
          bp = null !== (Cp = null === (ip = zp[`${Ip}|meta|${[Hp.split("").filter(((pp,op)=>jp.split("").some((pp=>{const gp=Hp.indexOf(pp);return((Zp?3-gp:gp)+Op)%4===op})))).join(""),qp].filter(Boolean).join("|")}`]) || void 0 === ip ? void 0 : ip.id) && void 0 !== Cp ? Cp : Dp
        } else if (null === Bp) bp = Dp;
        else {
          var Up, rp, dp;
          const pp = gp[Bp - 1] + 1;
          let op = lp.replace(`rot${Bp}`, `rot${pp}`);
          Zp && ap.stairsCorner && (op = op.replace(/(Left|Right)$/, (pp => "Left" === pp ? "Right" : "Left"))), Zp && "Chest" === Ip && (op = op.replace(/\|(left|right)$/, ((pp, op) => "left" === op ? "|right" : "|left"))), Zp && "door" === (null === (Up = zp[Ip]) || void 0 === Up ? void 0 : Up.model) && (op = op.endsWith("|right") ? op.slice(0, -6) : `${op}|right`);
          const Tp = Pp.exec(op);
          if (Zp && null !== Tp) {
            const pp = "lrud".split("").filter((pp => Tp[2].includes("l" === pp ? "r" : "r" === pp ? "l" : pp)));
            op = `${Tp[1]}|${pp.join("")}`
          }
          const Op = `${Ip}|${op}`;
          if (bp = null !== (rp = null === (dp = zp[Op]) || void 0 === dp ? void 0 : dp.id) && void 0 !== rp ? rp : null, null === bp) {
            const pp = zp[Ip];
            bp = pp.rootMetaDesc === Op ? pp.id : Dp
          }
        }
        return bp
      }
    }

    function Ep(pp, op, gp) {
      let {
        xRotationMappedOrigin: Zp,
        shouldSwapXZ: Tp
      } = gp;
      const zp = Tp ? op : pp;
      return null === Zp ? zp : Zp - zp
    }

    function hp(pp, op, gp) {
      let {
        zRotationMappedOrigin: Zp,
        shouldSwapXZ: Tp
      } = gp;
      const zp = Tp ? pp : op;
      return null === Zp ? zp : Zp - zp
    }
    const tp = {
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
      ep = new Map;

    function fp(pp, op) {
      const gp = `${pp}|${op}`;
      let Zp = ep.get(gp);
      if (void 0 === Zp) {
        const {
          size: Tp,
          palette: zp,
          layers: Op
        } = tp[pp], Dp = 90 === op || 270 === op, [ap, Bp] = Dp ? [Tp[2], Tp[0]] : [Tp[0], Tp[2]], Ip = function(pp, op, gp) {
          let Zp = null,
            Tp = null,
            zp = !1;
          switch (pp) {
            case 0:
              break;
            case 90:
              Zp = op - 1, zp = !0;
              break;
            case 180:
              Zp = op - 1, Tp = gp - 1;
              break;
            case 270:
              Tp = gp - 1, zp = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${pp}`)
          }
          return {
            xRotationMappedOrigin: Zp,
            zRotationMappedOrigin: Tp,
            shouldSwapXZ: zp
          }
        }(op, ap, Bp), lp = Qp.for(Gp.k), bp = zp.map((pp => (0, Gp.h)(lp.turnBlockId((0, Gp.m)(pp), op, !1)))), jp = [];
        Op.forEach(((pp, op) => {
          pp.split(" ").forEach(((pp, gp) => {
            for (let Zp = 0; Zp < pp.length; Zp++)
              if ("." !== pp[Zp]) {
                const Tp = [Ep(Zp, gp, Ip), op, hp(Zp, gp, Ip)];
                jp.push({
                  offset: Tp,
                  block: bp[pp.charCodeAt(Zp) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Zp = {
          size: [ap, Tp[1], Bp],
          cells: jp
        }, ep.set(gp, Zp)
      }
      return Zp
    }
    const Kp = "plotsBuildProgressChanged",
      Np = new Map;

    function po(pp, op, gp) {
      let Zp = 0,
        Tp = 0;
      return function(pp) {
        let op = Np.get(pp);
        if (void 0 === op) {
          const Zp = [];
          for (const {
              offset: op
            }
            of fp(pp, 0).cells) {
            var gp;
            Zp[op[1]] = (null !== (gp = Zp[op[1]]) && void 0 !== gp ? gp : 0) + 1
          }
          op = Zp, Np.set(pp, op)
        }
        return op
      }(pp).forEach(((pp, gp) => {
        Zp += pp, gp > op && (Tp += pp)
      })), {
        id: pp,
        filled: Zp - Tp - gp,
        total: Zp
      }
    }
    class oo {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(pp) {
        this.shown = pp, this.topOpen = 0, null === pp && this.Zl(null)
      }
      update(pp, op, gp) {
        const Zp = this.shown;
        null !== Zp && (pp >= op && (this.topOpen = gp), this.Zl(po(Zp.id, op - Zp.y, pp >= op ? gp : this.topOpen + gp)))
      }
      Zl(pp) {
        const op = this.progress;
        (null === pp || void 0 === pp ? void 0 : pp.id) === (null === op || void 0 === op ? void 0 : op.id) && (null === pp || void 0 === pp ? void 0 : pp.filled) === (null === op || void 0 === op ? void 0 : op.filled) && (null === pp || void 0 === pp ? void 0 : pp.total) === (null === op || void 0 === op ? void 0 : op.total) || (this.progress = pp, Rp.e.Zl(Kp, pp, !0))
      }
    }
    const go = "plotsPlotChanged",
      Zo = "plotsGuideChanged",
      To = "plotsGuideDone";
    class zo {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(pp) {
        this.plot = pp, Rp.e.Zl(go, pp, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(pp) {
        this.guide = pp, Rp.e.Zl(Zo, pp, !0)
      }
      receiveGuideDone() {
        Rp.e.Zl(To, void 0, !0)
      }
    }
    var Oo = gp(1631),
      Do = gp(65739),
      ao = gp(37784),
      Bo = gp(1977);

    function Io(pp) {
      let {
        onSkip: op,
        className: gp
      } = pp;
      const {
        t: Zp
      } = (0, Ip.D)();
      return (0, mp.jsx)("button", {
        type: "button",
        className: bp()("PlotsGuideSkipButton", gp),
        ...(0, Bo.h)(op, "pointerup"),
        children: Zp("tutorial:skip")
      })
    }

    function bo(pp) {
      let {
        target: op,
        placement: gp,
        spotlight: Zp = null,
        children: Tp
      } = pp;
      const {
        t: Op
      } = (0, Ip.D)(), Dp = (0, zp.useRef)(op);
      return Dp.current = op, (0, Oo.p)("popup", Dp, null === Zp ? null : Zp.onSkip, null !== Zp, null, "controller:menusSkipTutorial"), (0, mp.jsxs)(ao.e, {
        target: op,
        placement: gp,
        className: bp()("PlotsGuideBubble", {
          Passive: null === Zp
        }),
        spotlight: null !== Zp,
        spotlightMargin: 30,
        children: [(0, mp.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, mp.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Do,
            alt: "",
            draggable: !1
          }), (0, mp.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Op("plotsGame:maverickName")
          }), null !== Zp && (0, mp.jsx)(Io, {
            onSkip: Zp.onSkip
          })]
        }), (0, mp.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Tp
        })]
      })
    }

    function jo(pp) {
      let {
        className: op,
        icon: gp,
        title: Zp,
        children: Tp
      } = pp;
      return (0, mp.jsxs)("div", {
        className: bp()("PlotsCard", op),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, mp.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, mp.jsx)(ip.e, {
            name: gp
          })
        }), (0, mp.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, mp.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Zp
          }), Tp]
        })]
      })
    }

    function qo(pp) {
      let {
        progress: op,
        goal: gp
      } = pp;
      const Zp = Math.min(op, gp);
      return (0, mp.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, mp.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": gp,
          "aria-valuenow": Zp,
          children: (0, mp.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Zp/gp})`
            }
          })
        }), (0, mp.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Zp, "/", gp]
        })]
      })
    }

    function Co(pp) {
      let {
        progress: op,
        guide: gp
      } = pp;
      const {
        t: Zp
      } = (0, Ip.D)(), {
        isTouchScreen: Tp
      } = (0, Dp.m)(["isTouchScreen"]), zp = op.filled < 5;
      return (0, mp.jsxs)(mp.Fragment, {
        children: [(zp || op.total - op.filled <= 5) && (0, mp.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, mp.jsx)("div", {
            ref: gp.bindHand,
            className: "PlotsGuideHand",
            children: (0, mp.jsx)(ip.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, mp.jsx)(Cp.f, {
          placement: "bottom",
          children: (0, mp.jsxs)(jo, {
            icon: "hammer",
            title: Zp(sp(op.id).displayName.translationKey),
            children: [zp && (0, mp.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Tp ? Zp("plotsGame:guideBuildTouch") : io(Zp)
            }), (0, mp.jsx)(qo, {
              progress: op.filled,
              goal: op.total
            })]
          })
        })]
      })
    }

    function io(pp) {
      const op = Bp.x["alt-fire"][0];
      return "Mouse3" === op ? pp("plotsGame:guideBuildRightClick") : pp("plotsGame:guideBuildKeys", {
        key: (0, Bp.k)(op)
      })
    }

    function Uo() {
      return (0, mp.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, mp.jsx)(ip.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var ro = gp(1401),
      Vo = gp(1415),
      vo = gp(1662),
      So = gp(5196),
      Ro = gp(45343),
      Fo = gp(44424),
      Ao = gp(44184),
      yo = gp(41740),
      so = gp(12389),
      Jo = gp(12413),
      Lo = gp(441),
      ko = gp(44092);
    const Mo = new Map([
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
      no = [...yo.e.blockRemoveActionRoots, ...Ao.d, ...so.i, "Board", "Code Block", "Custom Lobby Block"],
      Xo = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let mo = null;

    function Wo() {
      return mo ??= function() {
        const pp = co(),
          op = Math.max(...pp.map((pp => Gp.k[pp].id))) + 1,
          gp = new Int32Array(op),
          Zp = new Int32Array(op),
          Tp = new Uint8Array(op).fill(1),
          zp = new Uint8Array(op),
          Op = new Uint8Array(op),
          Dp = new Array(op).fill("Air"),
          ap = new Map,
          Bp = pp => {
            let op = ap.get(pp);
            return void 0 === op && (op = ap.size + 1, ap.set(pp, op)), op
          },
          Ip = new Set(no);
        for (const bp of pp) {
          var lp;
          const {
            id: pp,
            meta: op,
            altActionable: ap,
            canBePlacedOver: jp
          } = Gp.k[bp];
          gp[pp] = Bp(Go(bp));
          const qp = op.stairsCorner;
          if (null === qp) Zp[pp] = gp[pp];
          else {
            const gp = qp.endsWith("Right");
            Zp[pp] = Bp(`${op.rootName}|rot${gp?op.rot%4+1:op.rot}|${op.halfblockPlacement}|${qp.replace("Right","Left")}`)
          }
          Tp[pp] = jp ? 1 : 0, zp[pp] = ap || null !== op.open || bp in ko.c || Ip.has(op.rootName) || void 0 !== (0, Ao.g)(op.rootName) ? 1 : 0;
          const {
            rootName: Cp
          } = op;
          Op[pp] = null !== op.open || Ao.d.includes(Cp) || Cp.includes("Bookshelf") || Cp.includes("Mailbox") ? 1 : 0, Dp[pp] = null !== (lp = (0, Fo.h)(pp)) && void 0 !== lp ? lp : Cp
        }
        return {
          kinds: gp,
          shapes: Zp,
          empty: Tp,
          inUse: zp,
          ownAltActionMessage: Op,
          placingItems: Dp
        }
      }(), mo
    }

    function co() {
      return Object.keys(Gp.k).filter((pp => Gp.k[pp].name === pp))
    }

    function Go(pp) {
      var op;
      const gp = Gp.k[pp],
        {
          rootName: Zp,
          rot: Tp
        } = gp.meta,
        [, ...zp] = (null !== (op = gp.rootMetaDesc) && void 0 !== op ? op : pp).split("|"),
        Op = zp.filter((pp => !("meta" === pp || Xo.test(pp) || (0, Jo.w)(gp) && /^[nesw]+$/.test(pp) || "single" === pp && !0 === Gp.k[Zp].connectedTexture || so.i.includes(Zp) && /^[lrud]+$/.test(pp) || Lo.B.includes(Zp) && /^(left|right)$/.test(pp))));
      return [Zp, ...Op].map((pp => "fenceGate" === gp.model && pp === `rot${Tp}` ? "rot" + ((Tp - 1) % 2 + 1) : pp)).join("|")
    }

    function wo(pp, op) {
      const {
        kinds: gp,
        shapes: Zp
      } = Wo();
      return gp[pp] === gp[op] || Zp[pp] === Zp[op]
    }

    function Po(pp) {
      return 1 === Wo().empty[pp]
    }

    function Ho(pp) {
      return Wo().placingItems[pp]
    }

    function uo(pp) {
      return Mo.get(Gp.k[pp].meta.rootName)
    }
    var Yo = gp(65810),
      xo = gp(937);
    class Qo {
      constructor(pp) {
        this.api = pp, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(pp) {
        const op = xo.e.dl;
        this.chunks = [];
        for (let gp = 0; gp < pp.length; gp += 3) {
          const Zp = Math.floor(pp[gp] / op),
            Tp = Math.floor(pp[gp + 1] / op),
            zp = Math.floor(pp[gp + 2] / op);
          this.watches(Zp, Tp, zp) || this.chunks.push(Zp, Tp, zp)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const pp = performance.now();
        if (pp - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = pp;
        let op = !1;
        for (let gp = 0; gp < this.chunks.length; gp += 3) {
          const pp = this.api.getChunkVersion(this.chunks[gp], this.chunks[gp + 1], this.chunks[gp + 2]);
          this.versions[gp / 3] !== pp && (this.versions[gp / 3] = pp, op = !0)
        }
        return op
      }
      watches(pp, op, gp) {
        for (let Zp = 0; Zp < this.chunks.length; Zp += 3)
          if (this.chunks[Zp] === pp && this.chunks[Zp + 1] === op && this.chunks[Zp + 2] === gp) return !0;
        return !1
      }
    }
    var Eo = gp(65803);

    function ho(pp, op, gp, Zp, Tp) {
      if (!pp.isBlockInLoadedChunk(op, Zp - 6, gp) || !pp.isBlockInLoadedChunk(op, Zp + 6 + Tp, gp) || !pp.canModifyBlockAt(op, Zp, gp)) return NaN;
      let zp = Zp - 1;
      if (0 !== pp.getBlockId(op, zp, gp)) {
        for (; zp < Zp + 6 && 0 !== pp.getBlockId(op, zp + 1, gp);) zp++;
        return zp
      }
      for (; zp > Zp - 6;)
        if (zp--, 0 !== pp.getBlockId(op, zp, gp)) return zp;
      return NaN
    }

    function to(pp, op, gp, Zp, Tp) {
      let zp = 0;
      for (let Op = Zp + 1; Op <= Zp + Tp; Op++) 0 !== pp.getBlockId(op, Op, gp) && zp++;
      return zp
    }

    function eo(pp) {
      const op = new Map;
      for (const Op of pp) {
        var gp;
        if (Number.isNaN(Op)) return null;
        op.set(Op, (null !== (gp = op.get(Op)) && void 0 !== gp ? gp : 0) + 1)
      }
      let Zp = NaN,
        Tp = 0;
      for (const [Op, Dp] of op)(Dp > Tp || Dp === Tp && Op < Zp) && (Zp = Op, Tp = Dp);
      let zp = 0;
      for (const Op of pp) zp += Math.abs(Op - Zp);
      return zp
    }

    function fo(pp, op, gp, Zp) {
      const {
        eye: Tp,
        forward: zp,
        tanHalfFovX: Op,
        tanHalfFovY: Dp
      } = pp, [ap, Bp] = function(pp) {
        let [op, gp, Zp] = pp;
        const Tp = Math.hypot(op, Zp),
          [zp, Op] = [Zp / Tp, -op / Tp];
        return [
          [zp, 0, Op],
          [gp * Op, Zp * zp - op * Op, -gp * zp]
        ]
      }(zp), [Ip, lp] = [op * Op, gp * Dp], bp = zp[0] + Ip * ap[0] + lp * Bp[0], jp = zp[1] + lp * Bp[1], qp = zp[2] + Ip * ap[2] + lp * Bp[2], Cp = (Zp - Tp[1]) / jp;
      return Cp > 0 && Cp < 1 / 0 ? [Tp[0] + Cp * bp, Tp[2] + Cp * qp] : null
    }
    const Ko = "plotsBlueprintPlacementChanged",
      No = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class pg {
      constructor(pp, op) {
        this.api = pp, this.localPlayerId = op, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = pp => {
          var op, gp, Zp, zp;
          const Op = null !== (op = null === (gp = this.placing) || void 0 === gp ? void 0 : gp.rotation) && void 0 !== op ? op : 0,
            {
              size: Dp
            } = fp(pp, Op),
            ap = this.api.kS(this.localPlayerId),
            [Bp, Ip] = null !== (Zp = null !== (zp = function(pp, op, gp, Zp) {
              const [Tp, zp, Op] = op, [Dp, ap, Bp] = [Math.floor(gp[0]), Math.floor(gp[1]), Math.floor(gp[2])], Ip = 6 + Math.max(Tp, Op) / 2, [lp, bp] = [Math.ceil(Ip + Tp / 2), Math.ceil(Ip + Op / 2)], [jp, qp] = [Dp - lp, Bp - bp], [Cp, ip] = [2 * lp + 1, 2 * bp + 1], Up = new Float64Array(Cp * ip), rp = new Uint16Array(Cp * ip);
              for (let Rp = 0; Rp < Cp; Rp++)
                for (let op = 0; op < ip; op++) {
                  const gp = ho(pp, jp + Rp, qp + op, ap, zp);
                  Up[Rp * ip + op] = gp, Number.isNaN(gp) || (rp[Rp * ip + op] = to(pp, jp + Rp, qp + op, gp, zp))
                }
              const dp = Math.hypot(Zp[0], Zp[2]),
                Vp = [];
              let vp = null,
                Sp = 1 / 0;
              for (let Rp = 0; Rp + Tp <= Cp; Rp++)
                for (let pp = 0; pp + Op <= ip; pp++) {
                  const [op, zp] = [jp + Rp, qp + pp], [ap, lp] = [op + Tp / 2 - gp[0], zp + Op / 2 - gp[2]], bp = Math.hypot(ap, lp);
                  if (bp > Ip || Dp >= op - 2 && Dp < op + Tp + 2 && Bp >= zp - 2 && Bp < zp + Op + 2) continue;
                  Vp.length = 0;
                  let Cp = 0;
                  for (let gp = 0; gp < Tp; gp++)
                    for (let op = 0; op < Op; op++) Vp.push(Up[(Rp + gp) * ip + pp + op]), Cp += rp[(Rp + gp) * ip + pp + op];
                  const Fp = eo(Vp);
                  if (null === Fp) continue;
                  const Ap = bp + 3 * (Fp + Cp) + (1 - (0 === dp ? 1 : (ap * Zp[0] + lp * Zp[2]) / (bp * dp))) / 2 * 6;
                  Ap < Sp && (Sp = Ap, vp = [op, zp])
                }
              return vp
            }(this.api, Dp, ap, this.camera.forward)) && void 0 !== zp ? zp : this.cornerOnTarget(Dp)) && void 0 !== Zp ? Zp : [Math.floor(ap[0]) + 2, Math.floor(ap[2])];
          this.placing = {
            id: pp,
            rotation: Op,
            corner: [Bp, this.playerLevel(), Ip],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Tp, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: pp,
            rotation: op,
            corner: gp
          } = this.placing, Tp = Zp[(Zp.indexOf(op) + 1) % Zp.length], [zp, , Op] = fp(pp, op).size, [Dp, , ap] = fp(pp, Tp).size;
          this.moveTo(gp[0] + Math.floor(zp / 2) - Math.floor(Dp / 2), gp[2] + Math.floor(Op / 2) - Math.floor(ap / 2), Tp)
        }, this.hoverAt = (pp, op) => {
          this.placing.hover = [pp, op], this.moveCentreTo(this.camera, pp, op)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (pp, op) => {
          const gp = this.placing,
            {
              eye: Zp,
              forward: Tp,
              tanHalfFovX: zp,
              tanHalfFovY: Op
            } = this.camera,
            Dp = {
              eye: [Zp[0], Zp[1], Zp[2]],
              forward: [Tp[0], Tp[1], Tp[2]],
              tanHalfFovX: zp,
              tanHalfFovY: Op
            },
            ap = gp.corner[1],
            Bp = fo(Dp, pp, op, ap);
          gp.hover = null, gp.drag = Bp && {
            view: Dp,
            ground: Bp,
            corner: [gp.corner[0], gp.corner[2]],
            level: ap
          }
        }, this.dragTo = (pp, op) => {
          const gp = this.placing.drag,
            Zp = gp && fo(gp.view, pp, op, gp.level);
          null !== gp && null !== Zp && this.moveTo(gp.corner[0] + Math.round(Zp[0] - gp.ground[0]), gp.corner[1] + Math.round(Zp[1] - gp.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const pp = this.view;
          pp.waiting || (pp.blocked ? this.Zl({
            ...pp,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const pp = this.placing,
            {
              id: op,
              rotation: gp,
              corner: Zp
            } = pp;
          this.api.sendMessageToServer(Tp, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: op,
            plotsCornerX: Zp[0],
            plotsCornerY: Zp[1],
            plotsCornerZ: Zp[2],
            plotsRotation: gp
          }), pp.sent = {
            atMs: performance.now(),
            corner: [...Zp],
            rotation: gp,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Tp, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Qo(pp), this.meshes = new Eo.j(pp)
      }
      getView() {
        return this.view
      }
      Ll() {
        const pp = this.placing;
        null !== pp && (null !== pp.sent && !pp.sent.timedOut && performance.now() - pp.sent.atMs > Ro.b ? (pp.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(pp) || this.chunkWatch.changed() || this.view.settled !== og(pp, this.view.blocked)) && this.update())
      }
      afterRender(pp) {
        ! function(pp, op) {
          for (let gp = 0; gp < 3; gp++) op.eye[gp] = pp.cameraPosition[gp], op.forward[gp] = pp.cameraDirection[gp];
          op.tanHalfFovX = pp.tanHalfFovX, op.tanHalfFovY = pp.tanHalfFovY
        }(pp, this.camera);
        const op = this.placing;
        null !== op && null !== op.hover && this.moveCentreTo(this.camera, op.hover[0], op.hover[1])
      }
      yl(pp) {
        const op = this.placing;
        if (null === op || null === op.sent || "active" !== pp[0]) return;
        const {
          sent: gp
        } = op, [, Zp, Tp, zp, Op, Dp, ap] = pp;
        Tp && Zp === op.id && ap === gp.rotation && zp === gp.corner[0] && Op === gp.corner[1] && Dp === gp.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(pp) {
        let [op, , gp] = pp;
        const Zp = this.api.getTargetedBlock();
        if (null === Zp) return null;
        const [Tp, , zp] = Zp.position;
        return [Tp - Math.floor(op / 2), zp - Math.floor(gp / 2)]
      }
      playerLevel() {
        var pp;
        const [op, gp, Zp] = this.api.kS(this.localPlayerId);
        if (null !== (pp = this.api.getLocalPlayerMovement()) && void 0 !== pp && pp.onGround) return Math.ceil(gp - .01);
        const [Tp, zp, Op] = [Math.floor(op), Math.floor(gp), Math.floor(Zp)];
        for (let Dp = zp; Dp >= zp - 2; Dp--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Tp, Dp, Op))) return Dp + 1;
        return zp
      }
      followPlayerLevel(pp) {
        if (gg(pp)) return !1;
        const op = this.playerLevel();
        return op !== pp.corner[1] && (pp.corner[1] = op, !0)
      }
      moveCentreTo(pp, op, gp) {
        const Zp = this.placing,
          Tp = fo(pp, op, gp, Zp.corner[1]);
        if (null !== Tp) {
          const [pp, , op] = fp(Zp.id, Zp.rotation).size;
          this.moveTo(Math.round(Tp[0] - pp / 2), Math.round(Tp[1] - op / 2))
        }
      }
      moveTo(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Zp = this.placing;
        if (gg(Zp)) return;
        const [Tp, zp, Op] = Zp.corner;
        if (this.centreOnPlot(Tp, Op) && !this.centreOnPlot(pp, op, gp))
          if (this.centreOnPlot(pp, Op, gp)) op = Op;
          else {
            if (!this.centreOnPlot(Tp, op, gp)) return;
            pp = Tp
          } pp === Tp && op === Op && gp === Zp.rotation || (Zp.rotation = gp, Zp.corner = [pp, zp, op], Zp.moved = !0, Zp.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Zp,
          corner: Tp
        } = this.placing, [zp, , Op] = fp(Zp, gp).size;
        return this.api.canModifyBlockAt(pp + Math.floor(zp / 2), Tp[1], op + Math.floor(Op / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Zl(null)
      }
      update() {
        const {
          id: pp,
          rotation: op,
          corner: gp,
          refusals: Zp
        } = this.placing, Tp = new Eo.i, zp = [];
        let Op = !1,
          Dp = 0;
        for (const {
            offset: lp,
            block: bp
          }
          of fp(pp, op).cells) {
          const [pp, op, Zp] = [gp[0] + lp[0], gp[1] + lp[1], gp[2] + lp[2]];
          zp.push(pp, op, Zp);
          const ap = !this.api.canModifyBlockAt(pp, op, Zp),
            Bp = this.api.getBlockId(pp, op, Zp),
            Ip = !Po(Bp) && !wo(this.api.blockNameToBlockId(bp), Bp);
          Op ||= ap, Dp += Ip ? 1 : 0, ap || Ip ? Tp.add(pp, op, Zp, Eo.d, Eo.c) : Tp.add(pp, op, Zp, uo(bp), No, (0, Yo.g)(bp))
        }
        this.chunkWatch.watch(zp), this.meshes.show(Tp.toArray());
        const ap = this.view,
          Bp = gg(this.placing),
          Ip = og(this.placing, Op);
        (null === ap || void 0 === ap ? void 0 : ap.id) === pp && ap.blocked === Op && ap.toClear === Dp && ap.waiting === Bp && ap.refusals === Zp && ap.settled === Ip || this.Zl({
          id: pp,
          blocked: Op,
          toClear: Dp,
          waiting: Bp,
          refusals: Zp,
          settled: Ip
        })
      }
      Zl(pp) {
        this.view = pp, Rp.e.Zl(Ko, pp, !0)
      }
    }

    function og(pp, op) {
      let {
        moved: gp,
        stillSinceMs: Zp
      } = pp;
      return !op && performance.now() - Zp >= (gp ? 1500 : 6e3)
    }

    function gg(pp) {
      let {
        sent: op
      } = pp;
      return null !== op && !op.timedOut
    }
    var Zg = gp(6651);
    class Tg {
      constructor(pp) {
        this.placement = pp, this.press = null
      }
      down(pp) {
        if (null !== this.press) return !1;
        const {
          id: op,
          mouse: gp,
          x: Zp,
          y: Tp,
          atMs: zp
        } = pp;
        return this.press = {
          id: op,
          mouse: gp,
          x: Zp,
          y: Tp,
          atMs: zp,
          moved: !1
        }, gp || this.placement.beginDrag(pp.ndcX, pp.ndcY), !0
      }
      move(pp) {
        const op = this.press;
        null !== op && op.id === pp.id && (op.moved ||= Math.hypot(pp.x - op.x, pp.y - op.y) > 8), pp.mouse ? this.placement.hoverAt(pp.ndcX, pp.ndcY) : (null === op || void 0 === op ? void 0 : op.id) === pp.id && this.placement.dragTo(pp.ndcX, pp.ndcY)
      }
      up(pp) {
        const op = this.press;
        (null === op || void 0 === op ? void 0 : op.id) === pp.id && (this.move(pp), this.end(), !op.moved && (op.mouse || pp.atMs - op.atMs <= 250) && this.placement.tap())
      }
      cancel(pp) {
        var op;
        (null === (op = this.press) || void 0 === op ? void 0 : op.id) === pp && this.end()
      }
      leave(pp) {
        let {
          id: op,
          mouse: gp
        } = pp;
        gp && this.placement.endHover(), this.cancel(op)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const zg = "PlotsPlacementLayer";

    function Og(pp) {
      let {
        placement: op
      } = pp;
      return null === (0, ap.h)(Ko, op.getView()) ? null : (0, mp.jsx)(Dg, {
        placement: op
      })
    }

    function Dg(pp) {
      let {
        placement: op
      } = pp;
      (0, Zg.d)(!0, !0, zg);
      const gp = (0, zp.useMemo)((() => new Tg(op)), [op]);
      return (0, mp.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: pp => {
          "mouse" === pp.pointerType && 0 !== pp.button || !gp.down(ag(pp)) || pp.currentTarget.setPointerCapture(pp.pointerId)
        },
        onPointerMove: pp => {
          gp.move(ag(pp))
        },
        onPointerUp: pp => {
          gp.up(ag(pp))
        },
        onPointerCancel: pp => {
          gp.cancel(pp.pointerId)
        },
        onLostPointerCapture: pp => {
          gp.cancel(pp.pointerId)
        },
        onPointerLeave: pp => {
          gp.leave(ag(pp))
        },
        "aria-hidden": !0
      })
    }

    function ag(pp) {
      const {
        left: op,
        top: gp,
        width: Zp,
        height: Tp
      } = pp.currentTarget.getBoundingClientRect();
      return {
        id: pp.pointerId,
        mouse: "mouse" === pp.pointerType,
        x: pp.clientX,
        y: pp.clientY,
        ndcX: (pp.clientX - op) / Zp * 2 - 1,
        ndcY: 1 - (pp.clientY - gp) / Tp * 2,
        atMs: pp.timeStamp
      }
    }

    function Bg() {
      return (0, vo.w)().some((pp => pp !== vo.f && pp !== zg))
    }
    const Ig = 2500;

    function lg(pp) {
      let {
        hud: op,
        guide: gp,
        tracker: Zp,
        placement: Tp,
        children: Op
      } = pp;
      const {
        t: lp
      } = (0, Ip.D)(), {
        isTouchScreen: bp
      } = (0, Dp.m)(["isTouchScreen"]), jp = (0, ap.h)(Zo, op.getGuide()), qp = (0, ap.h)(go, op.getPlot()), Cp = (0, ap.h)(Kp, Zp.get()), ip = function(pp) {
        const {
          loadingOverlayVisible: op
        } = (0, Dp.m)(["loadingOverlayVisible"]), gp = (0, ro.h)(), Zp = (0, So.c)(), [Tp, Op] = (0, zp.useState)(Bg);
        (0, zp.useEffect)((() => {
          const pp = () => {
            Op(Bg())
          };
          pp();
          const op = (0, vo.u)(pp),
            gp = (0, vo.r)(pp);
          return () => {
            op(), gp()
          }
        }), []);
        const Bp = (0, ap.h)(Ko, pp.getView()),
          Ip = "clientGame" === (0, Vo.r)(gp);
        return {
          hudHidden: Zp || op,
          journalOpen: Ip,
          covered: Tp || gp.length > 0 && !Ip,
          placing: null === Bp ? null : Bp.settled ? "placeBuild" : "placeSpot"
        }
      }(Tp), Up = function(pp, op, gp) {
        return "none" === pp[0] || gp.hudHidden || gp.journalOpen || gp.covered ? null : null !== gp.placing ? gp.placing : null !== op ? "build" : "choose" === pp[1] ? "openJournal" : null
      }(jp, null === Cp ? null : Cp.id, ip), rp = function() {
        const [pp, op] = (0, zp.useState)(null), [gp, Zp] = (0, zp.useState)(!1);
        return (0, ap.f)(To, (() => {
          op(performance.now())
        })), (0, zp.useEffect)((() => {
          if (null === pp) return;
          const op = window.setTimeout((() => {
              Zp(!0)
            }), Ig),
            gp = window.setTimeout((() => {
              Zp(!1)
            }), 7500);
          return () => {
            window.clearTimeout(op), window.clearTimeout(gp)
          }
        }), [pp]), gp
      }() && !ip.hudHidden && !ip.covered && !ip.journalOpen && null === ip.placing, [dp, Vp] = (0, zp.useState)(!1);
      (0, zp.useEffect)((() => {
        ip.journalOpen && Vp(!0)
      }), [ip.journalOpen]);
      const [vp, Rp] = (0, zp.useState)(null), [Fp, Ap] = (0, zp.useState)(null), [yp, sp] = (0, zp.useState)(null), Jp = (0, zp.useMemo)((() => ({
        hint: Up,
        journalRef: Rp,
        placementCardRef: Ap,
        buildRef: sp
      })), [Up]), Lp = "plot" === qp[0] && "own" === qp[5], kp = bp && !dp && Lp ? {
        onSkip: gp.skip
      } : null;
      return (0, mp.jsxs)(Sp.Provider, {
        value: Jp,
        children: [Op, "openJournal" === Up && null !== vp && (0, mp.jsx)(bo, {
          target: vp,
          placement: "left",
          spotlight: kp,
          children: bp ? lp("plotsGame:guideOpenJournal") : lp("plotsGame:guideOpenJournalKeys", {
            key: (0, Bp.k)(Wp)
          })
        }), "placeSpot" === Up && null !== Fp && (0, mp.jsxs)(mp.Fragment, {
          children: [bp && (0, mp.jsx)(Uo, {}), (0, mp.jsx)(bo, {
            target: Fp,
            placement: "top",
            children: lp(bp ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Up && null !== yp && null !== Fp && (0, mp.jsx)(bo, {
          target: bp ? yp : Fp,
          placement: "top",
          children: lp(bp ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Up && null !== Cp && (0, mp.jsx)(Co, {
          progress: Cp,
          guide: gp
        }), rp && null !== vp && (0, mp.jsx)(bo, {
          target: vp,
          placement: "left",
          children: lp("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var bg = gp(65455),
      jg = gp(65461);
    class qg {
      constructor(pp, op, gp) {
        this.api = pp, this.localPlayerId = op, this.nextCell = gp, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = pp => {
          this.hand = pp
        }
      }
      afterRender(pp) {
        const op = this.hand;
        if (null === op) return;
        const gp = this.nextCell.get();
        if (null === gp) return void(0, bg.d)(op, !0);
        const Zp = (0, jg.e)(op, pp, this.api.getPositionView(this.localPlayerId), gp, 1, 40);
        null !== Zp && (0, bg.c)(op, Math.round(100 * Zp.x) / 100, Math.round(100 * Zp.y) / 100)
      }
    }
    var Cg = gp(1954),
      ig = gp(6654),
      Ug = gp(1205);
    const rg = {
        farm_hut: gp.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: gp.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: gp.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: gp.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: gp.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: gp.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: gp.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: gp.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: gp.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: gp.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: gp.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: gp.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      dg = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Vg = ["market_stand", "rusticHome_tent", "farm_hut"].map((pp => ({
        id: pp,
        blocks: fp(pp, 0).cells.length
      }))).sort(((pp, op) => pp.blocks - op.blocks)).map(((pp, op) => ({
        ...pp,
        effortKey: dg[op]
      })));

    function vg(pp) {
      let {
        onBuild: op
      } = pp;
      const {
        t: gp
      } = (0, Ip.D)();
      return (0, mp.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, mp.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, mp.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: gp("plotsGame:guidePickTitle")
          }), (0, mp.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, mp.jsx)("img", {
              src: Do,
              alt: "",
              draggable: !1
            }), gp("plotsGame:guidePickNote")]
          }), (0, mp.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Vg.map((pp => {
              let {
                id: Zp,
                blocks: Tp,
                effortKey: zp
              } = pp;
              return (0, mp.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, mp.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    op(Zp)
                  },
                  children: (0, mp.jsx)("img", {
                    src: rg[Zp],
                    alt: "",
                    draggable: !1
                  })
                }), (0, mp.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, mp.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, mp.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: gp(sp(Zp).displayName.translationKey)
                    }), (0, mp.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: gp(zp)
                    }), (0, mp.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: gp("plotsGame:journalBlocks", {
                        blocks: String(Tp)
                      })
                    })]
                  }), (0, mp.jsx)(Cg.m, {
                    onClick: () => {
                      op(Zp)
                    },
                    children: gp("plotsGame:placementBuild")
                  })]
                })]
              }, Zp)
            }))
          })]
        })
      })
    }

    function Sg(pp) {
      let {
        direction: op,
        disabled: gp,
        onTurn: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Ip.D)();
      return (0, mp.jsx)("div", {
        className: bp()("PlotsJournalArrow", op),
        children: (0, mp.jsx)(Cg.d, {
          disabled: gp,
          ariaLabel: Tp("Forward" === op ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Zp(op)
          },
          children: (0, mp.jsx)(ip.e, {
            name: "angle-up"
          })
        })
      })
    }
    var Rg = gp(5547);
    const Fg = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Ag(pp) {
      let {
        page: op,
        building: gp,
        onBuild: Zp,
        onPutAway: Tp
      } = pp;
      const {
        t: zp
      } = (0, Ip.D)(), {
        displayName: Op,
        tier: Dp
      } = sp(op.id), ap = fp(op.id, 0).cells.length, Bp = "locked" === op.state, lp = gp ? Cg.d : Cg.m;
      return (0, mp.jsxs)("article", {
        className: bp()("PlotsJournalPage", {
          Locked: Bp
        }),
        children: [(0, mp.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: zp(Op.translationKey)
        }), (0, mp.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [zp(Fg[Dp]), " \xb7 ", zp("plotsGame:journalBlocks", {
            blocks: String(ap)
          })]
        }), (0, mp.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [yp.map((pp => (0, mp.jsx)("img", {
            className: bp()({
              Shown: pp === op.id
            }),
            src: rg[pp],
            alt: "",
            draggable: !1
          }, pp))), "completed" === op.state && (0, mp.jsx)("span", {
            className: "PlotsJournalStamp",
            children: zp("plotsGame:journalBuilt")
          }), Bp && (0, mp.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, mp.jsx)(ip.e, {
              name: "lock"
            })
          })]
        }), null !== op.note && (0, mp.jsx)("p", {
          className: "PlotsJournalNote",
          children: zp(op.note)
        }), (0, mp.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === op.state && (0, mp.jsx)("p", {
            className: "PlotsJournalHint",
            children: zp("plotsGame:journalLocked", {
              name: zp(sp(op.unlockedBy).displayName.translationKey)
            })
          }), op.active && (0, mp.jsxs)(mp.Fragment, {
            children: [(0, mp.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: zp("plotsGame:journalBuilding")
            }), (0, mp.jsx)(Cg.f, {
              onClick: Tp,
              children: zp("plotsGame:journalPutAway")
            })]
          }), !Bp && !op.active && (0, mp.jsx)(lp, {
            onClick: () => {
              Zp(op.id)
            },
            children: zp("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function yg(pp) {
      let {
        className: op,
        page: gp,
        hidden: Zp,
        building: Tp,
        journal: Op
      } = pp;
      const Dp = (0, zp.useRef)(null);
      return (0, Rg.b)(Dp, Zp), (0, mp.jsxs)("div", {
        ref: Dp,
        className: bp()("PlotsJournalSide", op),
        children: [void 0 !== gp && (0, mp.jsx)(Ag, {
          page: gp,
          building: Tp,
          onBuild: Op.build,
          onPutAway: Op.putAway
        }), void 0 === gp && (0, mp.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var sg = gp(2550);

    function Jg(pp) {
      return Math.cos((0, sg.e)(pp))
    }

    function Lg(pp) {
      return (0, sg.p)(Math.acos(Lo.d.clamp(pp, -1, 1)))
    }

    function kg(pp, op, gp, Zp, Tp) {
      const zp = Math.abs(op - pp),
        Op = (0, sg.p)(Tp / (gp * Math.abs(Math.sin((0, sg.e)(pp))))),
        Dp = 450 * Math.min(1, zp / Zp),
        ap = Op > 0 ? 3 * zp / Op : 1 / 0;
      return Math.round(Math.max(120, Math.min(Dp, ap)))
    }
    class Mg {
      constructor() {
        this.samples = []
      }
      add(pp, op) {
        for (this.samples.push({
            x: pp,
            at: op
          }); op - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const pp = this.samples[0],
          op = this.samples[this.samples.length - 1];
        return op.at > pp.at ? (op.x - pp.x) / (op.at - pp.at) : 0
      }
    }
    var ng = gp(4674);

    function Xg(pp) {
      return Lg(new DOMMatrixReadOnly(getComputedStyle(pp).transform).m11)
    }

    function mg(pp, op) {
      pp.style.transform = `rotateY(${-op}deg)`, pp.classList.add("Turning")
    }

    function Wg(pp, op, gp) {
      const [Zp, Tp] = (0, zp.useState)(gp), Op = (0, zp.useRef)(null), Dp = (0, zp.useRef)(null), ap = (0, zp.useRef)({
        Forward: null,
        Back: null
      }), Bp = op ? 2 : 1, Ip = op ? 180 : 90, lp = Zp - Zp % Bp, bp = lp > 0, jp = lp + Bp < pp, qp = (0, zp.useCallback)((() => {
        const pp = Dp.current;
        return null === pp ? lp : (Dp.current = null, pp.animation.cancel(), (op = ap.current[pp.direction]).style.transform = "", op.classList.remove("Turning"), null === pp.next ? lp : (Tp(pp.next), pp.next));
        var op
      }), [lp]), Cp = (0, zp.useCallback)(((pp, op, gp, Zp) => {
        const Tp = ap.current[pp],
          zp = Xg(Tp),
          Op = op === ("Forward" === pp) ? Ip : 0;
        mg(Tp, Op);
        const lp = Tp.animate([{
          transform: `rotateY(${-zp}deg)`
        }, {
          transform: `rotateY(${-Op}deg)`
        }], {
          duration: (0, ng.b)() ? 0 : kg(zp, Op, Tp.offsetWidth, Ip, Op > zp ? -gp : gp),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Dp.current = {
          direction: pp,
          animation: lp,
          next: op ? Zp + ("Forward" === pp ? Bp : -Bp) : null
        }, lp.onfinish = () => {
          var pp;
          (null === (pp = Dp.current) || void 0 === pp ? void 0 : pp.animation) === lp && qp()
        }
      }), [Bp, Ip, qp]), ip = (0, zp.useCallback)((op => {
        if (null !== Op.current) return;
        const gp = qp();
        ("Forward" === op ? gp + Bp < pp : gp > 0) && Cp(op, !0, 0, gp)
      }), [qp, Cp, Bp, pp]);
      (0, zp.useEffect)((() => () => {
        var pp;
        null === (pp = Dp.current) || void 0 === pp || pp.animation.cancel()
      }), []), (0, zp.useEffect)((() => {
        const pp = pp => {
          var op;
          pp.pointerId !== (null === (op = Op.current) || void 0 === op ? void 0 : op.pointerId) || Op.current.following || (Op.current = null)
        };
        return window.addEventListener("pointerup", pp), () => {
          window.removeEventListener("pointerup", pp)
        }
      }), []);
      const Up = (pp, op, gp) => {
          const Zp = function(pp, op, gp, Zp) {
            return (pp < 0 ? gp : Zp) ? Lo.d.clampAbs(pp, op) : Math.sign(pp) * op * (1 - 1 / (.55 * Math.abs(pp) / op + 1))
          }(pp.base + gp, Bp * pp.width, jp, bp);
          return "Forward" === op ? Math.min(Zp, 0) : Math.max(Zp, 0)
        },
        rp = (pp, op) => {
          const gp = Op.current;
          if (Op.current = null, null === gp.direction) return;
          gp.speed.add(pp, op);
          const Zp = gp.speed.get(),
            Tp = Up(gp, gp.direction, pp - gp.x);
          Cp(gp.direction, null !== function(pp, op, gp, Zp, Tp) {
            if (Math.abs(op) >= .3 ? Math.sign(op) !== Math.sign(pp) : Math.abs(pp) < .5 * gp) return null;
            const zp = pp < 0 ? "Forward" : "Back";
            return ("Forward" === zp ? Zp : Tp) ? zp : null
          }(Tp, Zp, Bp * gp.width, jp, bp), Zp, lp)
        },
        dp = {
          onPointerDown: pp => {
            var op;
            if (!pp.isPrimary || 0 !== pp.button || null !== Dp.current && null !== pp.target.closest("button")) return;
            const gp = new Mg;
            gp.add(pp.clientX, pp.timeStamp);
            const Zp = ap.current.Forward.offsetWidth,
              Tp = Dp.current;
            Dp.current = null;
            let zp = 0;
            if (null !== Tp) {
              const op = ap.current[Tp.direction],
                gp = Xg(op);
              Tp.animation.cancel(), mg(op, gp), zp = function(pp, op, gp, Zp) {
                return (pp < 0 ? gp : Zp) ? pp : Math.sign(pp) * op * (1 / (1 - Math.min(Math.abs(pp) / op, .99)) - 1) / .55
              }(function(pp, op, gp, Zp) {
                return gp * (Jg(op) - Jg("Forward" === pp ? 0 : Zp))
              }(Tp.direction, gp, Zp, Ip), Bp * Zp, jp, bp), pp.currentTarget.setPointerCapture(pp.pointerId)
            }
            Op.current = {
              pointerId: pp.pointerId,
              x: pp.clientX,
              y: pp.clientY,
              base: zp,
              width: Zp,
              following: null !== Tp,
              direction: null !== (op = null === Tp || void 0 === Tp ? void 0 : Tp.direction) && void 0 !== op ? op : null,
              speed: gp
            }
          },
          onPointerMove: pp => {
            const op = Op.current;
            if (null === op || pp.pointerId !== op.pointerId) return;
            if (0 === pp.buttons) return void rp(pp.clientX, pp.timeStamp);
            const gp = pp.clientX - op.x;
            !op.following && function(pp, op) {
              return Math.abs(pp) > 8 && Math.abs(pp) > Math.abs(op)
            }(gp, pp.clientY - op.y) && (op.following = !0, op.direction = gp < 0 ? "Forward" : "Back", pp.currentTarget.setPointerCapture(pp.pointerId)), null !== op.direction && (op.speed.add(pp.clientX, pp.timeStamp), mg(ap.current[op.direction], function(pp, op, gp, Zp) {
              const Tp = gp * Jg("Forward" === pp ? 0 : Zp) + op;
              return Lo.d.clamp(Lg(Tp / gp), 0, Zp)
            }(op.direction, Up(op, op.direction, gp), op.width, Ip)))
          },
          onPointerUp: pp => {
            var op;
            pp.pointerId === (null === (op = Op.current) || void 0 === op ? void 0 : op.pointerId) && rp(pp.clientX, pp.timeStamp)
          },
          onPointerCancel: pp => {
            const op = Op.current;
            pp.pointerId === (null === op || void 0 === op ? void 0 : op.pointerId) && (Op.current = null, null !== op.direction && Cp(op.direction, !1, 0, lp))
          }
        };
      return {
        first: lp,
        step: Bp,
        canGoBack: bp,
        canGoForward: jp,
        turnPage: ip,
        leaves: ap,
        pagesHandlers: dp
      }
    }

    function cg(pp, op) {
      return pp > op && pp >= 600
    }

    function Gg(pp) {
      let {
        journal: op,
        hud: gp,
        guide: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Ip.D)(), Dp = (0, ap.h)(np, op.getPages()), Bp = (0, ap.h)(Zo, gp.getGuide()), lp = Dp.find((pp => pp.active)), jp = (qp = Bp, Cp = void 0 === lp ? null : lp.id, "active" === qp[0] && null === Cp);
      var qp, Cp;
      const ip = (0, Ug.p)(cg),
        {
          first: Up,
          step: rp,
          canGoBack: vp,
          canGoForward: Sp,
          turnPage: Rp,
          leaves: Fp,
          pagesHandlers: Ap
        } = Wg(Dp.length, ip, (() => function(pp) {
          const op = pp.findIndex((pp => pp.active));
          return -1 !== op ? op : Math.max(0, pp.findIndex((pp => "open" === pp.state)))
        }(Dp)));
      (0, zp.useEffect)((() => {
        op.onOpened()
      }), [op]), (0, dp.c)((pp => !jp && ("ArrowLeft" === pp.code || "ArrowRight" === pp.code) && !(0, Vp.isTypingInInput)()), (pp => {
        pp.stopPropagation(), Rp("ArrowLeft" === pp.code ? "Back" : "Forward")
      }));
      const yp = void 0 !== lp,
        sp = (pp, gp, Zp) => (0, mp.jsx)(yg, {
          className: pp,
          page: gp >= 0 && gp < Dp.length ? Dp[gp] : void 0,
          hidden: Zp,
          building: yp,
          journal: op
        });
      return (0, mp.jsx)(ig.c, {
        close: Op.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, mp.jsxs)("section", {
          className: bp()("PlotsJournal", {
            Spread: ip
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Tp("plotsGame:journalTitle"),
          children: [(0, mp.jsx)(Cg.i, {
            className: "PlotsJournalClose",
            onClick: Op.p
          }), "active" === Bp[0] && (0, mp.jsx)(Io, {
            className: "PlotsJournalGuideSkip",
            onSkip: Zp.skip
          }), jp && (0, mp.jsx)(vg, {
            onBuild: op.build
          }), !jp && (0, mp.jsx)(Sg, {
            direction: "Back",
            disabled: !vp,
            onTurn: Rp
          }), (0, mp.jsx)("div", {
            hidden: jp,
            className: "PlotsJournalBookPages",
            ...Ap,
            children: (0, mp.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [ip && sp("Left", Up - 2, !0), sp("Right", Up + 2 * rp - 1, !0), (0, mp.jsxs)("div", {
                ref: pp => {
                  Fp.current.Back = pp
                },
                className: "PlotsJournalLeaf Back",
                children: [sp("Recto", Up - 1, !0), ip && sp("Verso", Up, !1)]
              }), (0, mp.jsxs)("div", {
                ref: pp => {
                  Fp.current.Forward = pp
                },
                className: "PlotsJournalLeaf Forward",
                children: [sp("Recto", Up + rp - 1, !1), ip && sp("Verso", Up + rp, !0)]
              })]
            })
          }), !jp && (0, mp.jsx)(Sg, {
            direction: "Forward",
            disabled: !Sp,
            onTurn: Rp
          })]
        })
      })
    }

    function wg(pp, op, gp, Zp, Tp) {
      const zp = Math.hypot(...op.dir);
      if (!Number.isFinite(zp) || 0 === zp) return -1;
      const {
        from: Op,
        reach: Dp,
        solid: ap
      } = op, Bp = [op.dir[0] / zp, op.dir[1] / zp, op.dir[2] / zp], Ip = null === ap ? Dp : Math.min(Dp, function(pp, op, gp) {
        const Zp = Pg(pp, op, gp);
        if (Zp !== 1 / 0) return Zp;
        return (gp[0] + .5 - pp[0]) * op[0] + (gp[1] + .5 - pp[1]) * op[1] + (gp[2] + .5 - pp[2]) * op[2]
      }(Op, Bp, ap) + .75);
      let lp = -1,
        bp = 1 / 0,
        jp = 1 / 0;
      for (let qp = 0; qp < pp.length; qp += 4) {
        const op = [pp[qp], pp[qp + 1], pp[qp + 2]],
          zp = Tp(qp) ? Dp : Ip;
        let ap = -1,
          Cp = Pg(Op, Bp, op);
        if (Cp > zp) {
          const pp = [op[0] + .5 - Op[0], op[1] + .5 - Op[1], op[2] + .5 - Op[2]];
          if (Cp = pp[0] * Bp[0] + pp[1] * Bp[1] + pp[2] * Bp[2], Cp <= 0 || Cp > zp) continue;
          if (ap = Math.hypot(pp[0] - Cp * Bp[0], pp[1] - Cp * Bp[1], pp[2] - Cp * Bp[2]), ap > .7 || !Zp(qp)) continue
        }(ap < bp || ap === bp && Cp < jp) && gp(qp) && (lp = qp, bp = ap, jp = Cp)
      }
      return lp
    }

    function Pg(pp, op, gp) {
      let Zp = 0,
        Tp = 1 / 0;
      for (let zp = 0; zp < 3; zp++) {
        const Op = gp[zp] - pp[zp];
        if (0 === op[zp]) {
          if (Op > 0 || Op + 1 < 0) return 1 / 0;
          continue
        }
        const Dp = Op / op[zp],
          ap = (Op + 1) / op[zp];
        Zp = Math.max(Zp, Math.min(Dp, ap)), Tp = Math.min(Tp, Math.max(Dp, ap))
      }
      return Zp <= Tp ? Zp : 1 / 0
    }
    var Hg = gp(41712),
      ug = gp(44392),
      Yg = gp(65295);
    const xg = [1, 1, 1];
    class Qg {
      constructor(pp) {
        this.api = pp, this.meshes = null, this.shown = null
      }
      show(pp) {
        if (!(0, Hg.g)(pp, this.shown))
          if (this.shown = null === pp ? null : [pp[0], pp[1], pp[2]], null !== this.meshes)
            for (const op of this.meshes) this.api.setGameMesh(op, null === pp ? {
              visible: !1
            } : {
              anchor: pp,
              visible: !0
            });
          else if (null !== pp) {
          const op = [ug.g, ug.g, ug.g, 0, 0, 0];
          this.meshes = [this.build([op], ug.k, pp), this.build((0, ug.d)(), ug.o, pp)]
        }
      }
      dispose() {
        for (const op of null !== (pp = this.meshes) && void 0 !== pp ? pp : []) {
          var pp;
          this.api.disposeGameMesh(op)
        }
        this.meshes = null, this.shown = null
      }
      build(pp, op, gp) {
        return (0, Yg.o)(this.api, pp, {
          rgb: xg,
          alpha: op,
          onTop: !0
        }, gp)
      }
    }

    function Eg(pp, op) {
      const gp = xo.e.Pb / 2;
      return pp[0] < op[0] + gp && pp[0] + 1 > op[0] - gp && pp[1] < op[1] + xo.e.Hb && pp[1] + 1 > op[1] && pp[2] < op[2] + gp && pp[2] + 1 > op[2] - gp
    }

    function hg(pp, op) {
      return pp.getClientOption(op, "blockReach") + 1
    }
    class tg {
      constructor(pp, op, gp) {
        this.api = pp, this.localPlayerId = op, this.foreseen = gp, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(pp) {
        this.cells = pp
      }
      playerMoved() {
        return eg(this.api.getPositionView(this.localPlayerId)).some(((pp, op) => pp !== this.playerCells[op]))
      }
      hb(pp) {
        const op = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...eg(op)), this.next = this.pickFrom(null === pp ? [op[0], op[1] + 1, op[2]] : (0, Hg.e)(pp), (() => !1)), this.next
      }
      pickFrom(pp, op) {
        const gp = this.api.getPositionView(this.localPlayerId),
          Zp = [gp[0], gp[1] + xo.e.Hb * xo.e.playerEyeToHeightRatio, gp[2]],
          Tp = hg(this.api, this.localPlayerId),
          {
            cells: zp
          } = this,
          Op = pp => [zp[pp], zp[pp + 1], zp[pp + 2]],
          Dp = function(pp, op, gp, Zp, Tp, zp) {
            let Op = -1,
              Dp = -1,
              ap = 1 / 0;
            for (let Bp = 0; Bp < pp.length; Bp += op) {
              const op = (zp(Bp) ? 2 : 0) + (Zp(Bp) ? 1 : 0);
              if (op < Dp || Tp(Bp)) continue;
              const Ip = (pp[Bp] + .5 - gp[0]) ** 2 + (pp[Bp + 1] + .5 - gp[1]) ** 2 + (pp[Bp + 2] + .5 - gp[2]) ** 2;
              (op > Dp || Ip < ap) && (Op = Bp, Dp = op, ap = Ip)
            }
            return Op
          }(zp, 4, pp, (pp => 1 === zp[pp + 3]), (pp => {
            const Zp = Op(pp);
            return Eg(Zp, gp) || this.foreseen.has(Zp.join()) || op(Zp)
          }), (pp => function(pp, op, gp) {
            return (op[0] + .5 - pp[0]) ** 2 + (op[1] + .5 - pp[1]) ** 2 + (op[2] + .5 - pp[2]) ** 2 <= gp ** 2
          }(Zp, Op(pp), Tp)));
        return -1 === Dp ? null : Op(Dp)
      }
    }

    function eg(pp) {
      let [op, gp, Zp] = pp;
      const Tp = xo.e.Pb / 2;
      return [Math.floor(op), Math.floor(gp), Math.floor(Zp), Math.floor(op - Tp), Math.floor(op + Tp), Math.floor(gp + xo.e.Hb), Math.floor(Zp - Tp), Math.floor(Zp + Tp)]
    }
    class fg {
      constructor(pp, op, gp) {
        this.api = pp, this.localPlayerId = op, this.pickNext = gp, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(pp) {
        const [op, , gp] = pp.cameraDirection, Zp = Math.hypot(op, gp);
        Zp > .001 && (this.heading = [op / Zp, gp / Zp])
      }
      tapped(pp, op, gp) {
        const Zp = hg(this.api, this.localPlayerId),
          {
            origin: Tp,
            direction: zp
          } = this.api.getActionRay(),
          Op = [...Tp],
          Dp = [
            [Op, [Op[0] + zp[0] * Zp, Op[1] + zp[1] * Zp, Op[2] + zp[2] * Zp]]
          ];
        null !== pp && Dp.push([Op, (0, Hg.e)(pp)]), this.tap = {
          lines: Dp,
          next: op,
          ms: gp
        }
      }
      filled(pp, op) {
        this.tap = null, this.turnFrom(pp, op), this.retry(op)
      }
      arrived(pp, op) {
        const {
          tap: gp
        } = this;
        if (null === gp || op - gp.ms > 1500) return null;
        const Zp = (0, Hg.e)(pp);
        return (0, Hg.g)(gp.next, pp) || gp.lines.some((pp => {
          let [op, gp] = pp;
          return function(pp, op, gp) {
            const Zp = [gp[0] - op[0], gp[1] - op[1], gp[2] - op[2]],
              Tp = [pp[0] - op[0], pp[1] - op[1], pp[2] - op[2]],
              zp = Zp[0] ** 2 + Zp[1] ** 2 + Zp[2] ** 2,
              Op = 0 === zp ? 0 : Math.min(1, Math.max(0, (Tp[0] * Zp[0] + Tp[1] * Zp[1] + Tp[2] * Zp[2]) / zp));
            return Math.hypot(Tp[0] - Zp[0] * Op, Tp[1] - Zp[1] * Op, Tp[2] - Zp[2] * Op)
          }(Zp, op, gp) <= .9
        })) ? (this.tap = null, this.turnFrom(pp, op), gp.ms) : null
      }
      turnFrom(pp, op) {
        this.pending = {
          from: pp,
          ms: op,
          turnMs: Math.max(50, Math.min(250, op - this.lastFillMs))
        }, this.lastFillMs = op
      }
      retry(pp) {
        const {
          pending: op
        } = this;
        if (null === op) return;
        if (pp - op.ms > 1500) return void(this.pending = null);
        const gp = this.pickNext((0, Hg.e)(op.from), (pp => (0, Hg.g)(pp, op.from)));
        if (null === gp) return;
        this.pending = null;
        const {
          turning: Zp
        } = this;
        if (null !== Zp && pp < Zp.endMs && (0, Hg.g)(Zp.to, gp)) return;
        const Tp = this.api.getActionRay().origin,
          zp = [gp[0] + .5 - Tp[0], gp[1] + .5 - Tp[1], gp[2] + .5 - Tp[2]],
          Op = Math.hypot(zp[0], zp[2]);
        if (Op < .3) {
          const pp = Math.max(Op, .001);
          zp[0] = this.heading[0] * pp, zp[2] = this.heading[1] * pp
        }
        this.api.turnCamera(zp, op.turnMs), this.turning = {
          to: gp,
          endMs: pp + op.turnMs
        }
      }
    }
    class Kg {
      constructor(pp, op, gp, Zp) {
        this.api = pp, this.localPlayerId = op, this.juice = gp, this.tracker = Zp, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Qo(pp), this.meshes = new Eo.j(pp), this.outline = new Qg(pp), this.nextCell = new tg(pp, op, this.foreseen), this.turn = new fg(pp, op, ((pp, op) => this.nextCell.pickFrom(pp, op)))
      }
      yl(pp) {
        const op = "active" === pp[0] ? `${pp[1]}|${pp[3]}|${pp[4]}|${pp[5]}|${pp[6]}` : "";
        if ("active" !== pp[0]) "built" === pp[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , gp, Zp, Tp, zp] = pp;
          op !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = gp) : gp === this.layerY ? this.burstUnlisted(Zp) : gp > this.layerY && this.finishLayer(gp), this.layerY = gp, this.layerCells.has(gp) || this.layerCells.set(gp, Zp.filter(Ng)), this.ghostCells = Zp, this.palette = Tp, this.occupiedCells = zp
        }
        op !== this.blueprint && (this.tracker.show("active" === pp[0] && pp[2] ? {
          id: pp[1],
          y: pp[4]
        } : null), this.blueprint = op, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((pp => this.api.blockNameToBlockId(pp))), this.chunkWatch.watch([...this.ghostCells.filter(Ng), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(pp) {
        this.burstUnlisted([]), pp > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = pp)
      }
      Ll() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const pp = performance.now();
        let op = !1;
        for (const [Zp, Tp] of this.foreseen) {
          var gp;
          if (pp - Tp > 1e3) this.foreseen.delete(Zp), op = !0, (null === (gp = this.lastFilled) || void 0 === gp ? void 0 : gp.join()) === Zp && (this.lastFilled = this.lastSeenFilled)
        }(op || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(pp) {
        const op = new Set;
        for (let Tp = 0; Tp < pp.length; Tp += 4) op.add(`${pp[Tp]},${pp[Tp+1]},${pp[Tp+2]}`);
        const gp = [],
          {
            ghostCells: Zp
          } = this;
        for (let Tp = 0; Tp < Zp.length; Tp += 4) {
          const pp = `${Zp[Tp]},${Zp[Tp+1]},${Zp[Tp+2]}`;
          !op.has(pp) && this.open.delete(pp) && gp.push(this.filledCell(Tp))
        }
        this.burst(gp)
      }
      refresh() {
        const {
          ghostCells: pp,
          palette: op,
          occupiedCells: gp
        } = this, Zp = new Eo.i, Tp = new Set, zp = [], Op = [];
        let Dp = 0;
        for (let ap = 0; ap < pp.length; ap += 4) {
          const [gp, Bp, Ip, lp] = [pp[ap], pp[ap + 1], pp[ap + 2], pp[ap + 3]], bp = this.api.getBlockId(gp, Bp, Ip), jp = `${gp},${Bp},${Ip}`, qp = wo(this.blockIds[lp], bp);
          !qp && Po(bp) ? Zp.add(gp, Bp, Ip, uo(op[lp]), Eo.f, (0, Yo.g)(op[lp])) : qp ? this.open.has(jp) && zp.push(this.filledCell(ap)) : Zp.add(gp, Bp, Ip, Eo.d, Eo.c), qp || Dp++, !qp && this.api.isBlockInLoadedChunk(gp, Bp, Ip) && (Tp.add(jp), Op.push(gp, Bp, Ip, Po(bp) ? 0 : 1))
        }
        this.open = Tp, this.nextCell.setCells(Op), this.tracker.update(this.layerY, this.topLayerY, Dp);
        for (let ap = 0; ap < gp.length; ap += 3) {
          const [pp, op, Tp] = [gp[ap], gp[ap + 1], gp[ap + 2]];
          Po(this.api.getBlockId(pp, op, Tp)) || Zp.add(pp, op, Tp, Eo.d, Eo.c)
        }
        this.meshes.show(Zp.toArray()), this.burst(zp), this.showNext(), this.turn.retry(performance.now())
      }
      burst(pp) {
        const op = performance.now(),
          gp = [];
        for (const [Tp, zp, Op] of pp) {
          const pp = [Tp, zp, Op];
          this.lastSeenFilled = pp, this.foreseen.delete(pp.join()) || gp.push(pp)
        }
        const Zp = this.isHolding(op);
        for (const Tp of gp) {
          if (this.lastFilled = Tp, Zp && this.pressFilled) {
            this.turn.filled(Tp, op);
            continue
          }
          const pp = this.turn.arrived(Tp, op);
          if (null !== pp) {
            this.pressFilled = Zp;
            for (const [op, gp] of this.foreseen) gp <= pp && this.foreseen.delete(op)
          }
        }
        this.juice.filled(pp)
      }
      showNext() {
        var pp;
        this.outline.show(null !== (pp = this.aimed) && void 0 !== pp ? pp : this.nextCell.hb(this.lastFilled))
      }
      afterRender(pp) {
        var op;
        this.turn.look(pp);
        const gp = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === gp ? null : gp.position), this.outline.show(null !== (op = this.aimed) && void 0 !== op ? op : this.nextCell.get())
      }
      isHolding(pp) {
        return null !== this.altMs && pp - this.altMs <= 500
      }
      attemptAltAction(pp) {
        const op = performance.now();
        if (this.isHolding(op) || (this.pressFilled = !1), this.altMs = op, this.pressFilled) return "preventPlacement";
        const gp = this.findAimed(pp);
        if (null !== gp) return this.foreseen.set(gp.join(), op), this.lastFilled = gp, this.aimed = null, this.showNext(), this.turn.filled(gp, op), this.pressFilled = !0, "preventPlacement";
        {
          const gp = this.nextCell.get();
          null !== gp && this.turn.tapped(pp, gp, op)
        }
      }
      holdPressOnEntity() {
        const pp = performance.now();
        this.pressFilled && this.isHolding(pp) && (this.altMs = pp)
      }
      findAimed(pp) {
        return function(pp, op, gp, Zp, Tp, zp, Op) {
          const Dp = pp.xG(op),
            ap = null === Dp || null === pp.blockNameToBlockId(Dp.name, !0) ? null : Dp.name,
            Bp = pp.getPositionView(op),
            {
              origin: Ip,
              direction: lp
            } = pp.getActionRay(),
            bp = wg(Zp, {
              from: Ip,
              dir: lp,
              reach: hg(pp, op),
              solid: gp
            }, (op => {
              const gp = [Zp[op], Zp[op + 1], Zp[op + 2]];
              return !wo(Tp[Zp[op + 3]], pp.getBlockId(...gp)) && !Op.has(gp.join()) && pp.isBlockInLoadedChunk(...gp) && !Eg(gp, Bp)
            }), (pp => null === ap || ap === Ho(Tp[Zp[pp + 3]])), (pp => null !== zp && Zp[pp] === zp[0] && Zp[pp + 1] === zp[1] && Zp[pp + 2] === zp[2]));
          return -1 === bp ? null : [Zp[bp], Zp[bp + 1], Zp[bp + 2]]
        }(this.api, this.localPlayerId, pp, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(pp) {
        const {
          ghostCells: op
        } = this, [gp, Zp, Tp] = uo(this.palette[op[pp + 3]]);
        return [op[pp], op[pp + 1], op[pp + 2], gp, Zp, Tp]
      }
    }

    function Ng(pp, op) {
      return op % 4 !== 3
    }
    class pZ {
      constructor(pp) {
        this.api = pp, this.sent = !1
      }
      Ll() {
        this.sent || Dp.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var oZ = gp(3944),
      gZ = gp(65280);

    function ZZ(pp, op, gp) {
      const Zp = [255 * pp, 255 * op, 255 * gp],
        [Tp, zp, Op] = Zp.map((pp => pp + .4 * (255 - pp)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / gZ.d,
        maxLifeTime: .55 / gZ.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * gZ.d * gZ.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Zp, 1],
          maxColor: [Tp, zp, Op, 1]
        }, {
          timeFraction: 1,
          minColor: [...Zp, 0],
          maxColor: [Tp, zp, Op, 0]
        }],
        blendMode: oZ.e.Standard
      }
    }
    const TZ = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / gZ.d,
      maxLifeTime: .9 / gZ.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * gZ.d * gZ.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: oZ.e.OneOne
    };
    class zZ {
      constructor(pp, op) {
        this.api = pp, this.localPlayerId = op, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(pp) {
        if (this.api.particlesEnabled())
          for (const [op, gp, Zp, Tp, zp, Op] of pp.slice(0, 3)) {
            const pp = `${Tp},${zp},${Op}`;
            let Dp = this.chips.get(pp);
            void 0 === Dp && (Dp = this.api.createParticles(ZZ(Tp, zp, Op), {
              pos: [op + .5, gp + .5, Zp + .5]
            }), this.chips.set(pp, Dp));
            for (let op = 0; op < 8; op++) this.setPoint(op, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Dp.emitPoints([op + .5, gp + .5, Zp + .5], this.points, 8)
          }
      }
      layerDone(pp) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const op = pp.length / 3;
        if (0 === op || !this.api.particlesEnabled()) return;
        const gp = Math.min(op, 48),
          [Zp, Tp, zp] = [pp[0] + .5, pp[1] + 1, pp[2] + .5];
        let Op = 0;
        for (let Dp = 0; Dp < gp; Dp++) {
          const ap = 3 * Math.floor(Dp * op / gp);
          for (let op = 0; op < 2; op++) this.setPoint(Op++, pp[ap] + Math.random() - Zp, pp[ap + 1] + 1 - Tp, pp[ap + 2] + Math.random() - zp, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(TZ, {
          pos: [Zp, Tp, zp]
        }), this.sparkles.emitPoints([Zp, Tp, zp], this.points, Op)
      }
      dispose() {
        var pp;
        for (const op of this.chips.values()) op.stop();
        this.chips.clear(), null === (pp = this.sparkles) || void 0 === pp || pp.stop(), this.sparkles = null
      }
      setPoint(pp, op, gp, Zp, Tp) {
        const zp = 4 * pp;
        this.points[zp] = op, this.points[zp + 1] = gp, this.points[zp + 2] = Zp, this.points[zp + 3] = Tp
      }
    }
    const OZ = "SpecialAction1",
      DZ = "KeyY",
      aZ = "KeyX";

    function BZ(pp) {
      let {
        placement: op
      } = pp;
      const gp = (0, ap.h)(Ko, op.getView()),
        {
          t: Zp
        } = (0, Ip.D)(),
        {
          isTouchScreen: Tp
        } = (0, Dp.m)(["isTouchScreen"]),
        Op = (0, zp.useContext)(Sp),
        lp = null !== gp,
        qp = lp && !gp.blocked && !gp.waiting;
      if ((0, dp.c)((pp => lp && !pp.repeat && !(0, Vp.isTypingInInput)() && !(0, jp.r)() && !Tp), (pp => {
          const gp = function(pp, op, gp) {
            if (pp === aZ) return op.stop;
            if (pp === DZ) return gp ? op.build : lZ;
            return Bp.x[OZ].includes(pp) ? op.rotate : null
          }(pp.code, op, qp);
          null !== gp && (pp.stopPropagation(), gp())
        })), !lp) return null;
      let ip = Tp ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return gp.blocked ? ip = "plotsGame:placementOffPlot" : gp.toClear > 0 ? ip = "plotsGame:placementClear" : "placeSpot" !== Op.hint && "placeBuild" !== Op.hint || (ip = null), (0, mp.jsx)(Cp.f, {
        placement: "bottom",
        children: (0, mp.jsxs)("div", {
          ref: Op.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, mp.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Zp(sp(gp.id).displayName.translationKey)
          }), null !== ip && (0, mp.jsx)("div", {
            className: bp()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: gp.refusals > 0
            }),
            children: Zp(ip)
          }, gp.refusals), (0, mp.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, mp.jsxs)(Cg.d, {
              onClick: op.rotate,
              children: [(0, mp.jsx)(IZ, {
                noaAction: OZ
              }), Zp("plotsGame:placementRotate")]
            }), (0, mp.jsxs)(Cg.T, {
              onClick: op.stop,
              children: [(0, mp.jsx)(IZ, {
                keyCode: aZ
              }), Zp("general:cancel")]
            }), (0, mp.jsx)("span", {
              ref: Op.buildRef,
              className: bp()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Op.hint && qp && Tp
              }),
              children: (0, mp.jsxs)(Cg.m, {
                disabled: !qp,
                onClick: op.build,
                children: [(0, mp.jsx)(IZ, {
                  keyCode: DZ
                }), Zp("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function IZ(pp) {
      return (0, mp.jsx)(rp.c, {
        className: "PlotsPlacementKey",
        ...pp
      })
    }

    function lZ() {}
    var bZ = gp(4191),
      jZ = gp(38592),
      qZ = gp(2670),
      CZ = gp(1591);
    const iZ = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function UZ(pp) {
      let {
        hud: op
      } = pp;
      const gp = (0, ap.h)(go, op.getPlot()),
        [Zp, Tp] = (0, zp.useState)(null),
        Op = (0, jZ.G)(Zp);
      if ("none" === gp[0]) return null;
      const [, Dp, Bp, Ip, lp, jp] = gp;
      return (0, mp.jsx)("div", {
        className: bp()("PlotsPlotBannerContainer", {
          Below: Op
        }),
        children: (0, mp.jsx)(rZ, {
          plotX: Dp,
          plotZ: Bp,
          ownerName: Ip,
          ownerId: lp,
          relation: jp,
          plaqueRef: Tp
        }, `${Dp},${Bp}`)
      })
    }

    function rZ(pp) {
      var op, gp;
      let {
        plotX: Zp,
        plotZ: Tp,
        ownerName: zp,
        ownerId: Op,
        relation: Dp,
        plaqueRef: ap
      } = pp;
      const {
        t: Bp
      } = (0, Ip.D)(), lp = (0, qZ.i)("hiddenPlayerNames"), jp = (0, qZ.i)("players"), qp = null === Op ? null : null !== (op = null === (gp = jp.byId[Op]) || void 0 === gp ? void 0 : gp.cosmetics) && void 0 !== op ? op : null, Cp = Bp("plotsGame:plotBannerCoords", {
        x: Zp,
        z: Tp
      }), Up = "own" === Dp || null !== zp;
      return (0, mp.jsxs)("div", {
        ref: ap,
        className: bp()("PlotsPlotBanner", {
          Own: "own" === Dp,
          Shared: "shared" === Dp
        }),
        role: "status",
        children: [(0, mp.jsxs)("span", {
          className: bp()("PlotsPlotBannerSeal", {
            Face: null !== qp
          }),
          children: [null !== qp && (0, mp.jsx)(bZ.d, {
            cosmetics: qp
          }), null === qp && (0, mp.jsx)(ip.e, {
            name: iZ[Dp]
          })]
        }), (0, mp.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, mp.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Dp && Bp("plotsGame:plotBannerYours"), "own" !== Dp && null !== zp && Bp("plotsGame:plotBannerOwner", {
              name: (0, CZ.d)(zp, lp)
            }), !Up && Cp]
          }), Up && (0, mp.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Cp, "shared" === Dp && (0, mp.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Bp("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const dZ = function(pp, op, gp, Zp) {
      let {
        localPlayerId: Tp
      } = Zp;
      const Dp = new zo;
      let ap = null,
        Bp = null,
        Ip = null,
        lp = null,
        bp = null,
        jp = null;
      const qp = [];
      return {
        onCreate: pp => {
          ap = new zZ(pp, Tp);
          const op = new oo;
          Bp = new Kg(pp, Tp, ap, op), Ip = new pg(pp, Tp), lp = new Xp(pp, Ip), bp = new qg(pp, Tp, Bp.nextCell), jp = new pZ(pp), qp.push((0, Op.Q)((0, zp.createElement)(lg, {
            hud: Dp,
            guide: bp,
            tracker: op,
            placement: Ip
          }, (0, zp.createElement)(UZ, {
            hud: Dp
          }), (0, zp.createElement)(cp, {
            journal: lp
          }), (0, zp.createElement)(Og, {
            placement: Ip
          }), (0, zp.createElement)(BZ, {
            placement: Ip
          })), {
            content: (0, zp.createElement)(Gg, {
              journal: lp,
              hud: Dp,
              guide: bp
            })
          }))
        },
        Ll: () => {
          jp.Ll(), Bp.Ll(), Ip.Ll(), lp.Ll()
        },
        onPlayerAttemptAltAction: (pp, op, gp, Zp, Tp, zp) => {
          if (null !== zp) return void Bp.holdPressOnEntity();
          const Op = void 0 === op ? null : [op, gp, Zp];
          return Bp.attemptAltAction(Op)
        },
        onPlayerClickUp: () => {
          Bp.endPress()
        },
        onAfterRender: (pp, op) => {
          Ip.afterRender(op), Bp.afterRender(op), bp.afterRender(op)
        },
        onClose: () => {
          for (const pp of qp) pp();
          ap.dispose(), Bp.dispose(), Ip.dispose(), ap = null, Bp = null, Ip = null, lp = null, bp = null, jp = null
        },
        onReceivedMessageFromServer: (pp, op) => {
          if ("plotsPlot" === pp) Dp.receivePlot(op);
          else if ("plotsBlueprint" === pp) {
            const pp = op;
            Bp.yl(pp), Ip.yl(pp)
          } else "plotsJournal" === pp ? lp.yl(op) : "plotsJournalOpen" === pp ? lp.openFromServer(op) : "plotsPreviewEnd" === pp ? Ip.endFromServer() : "plotsGuide" === pp ? Dp.receiveGuide(op) : "plotsGuideDone" === pp && Dp.receiveGuideDone()
        }
      }
    }
  },
  65280: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      h: () => zp
    });
    const Zp = 1 / .6,
      Tp = {
        kind: "smokePuff"
      };
    class zp {
      constructor(pp, op, gp) {
        this.style = pp, this.capacity = op, this.half = gp, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(pp, op, gp) {
        var Zp;
        let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (gp === this.lastFrame) return !1;
        if (this.lastFrame = gp, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const zp = null !== (Zp = this.particles) && void 0 !== Zp ? Zp : this.make(pp, op, gp);
        return zp && (zp.moveTo(op, this.half), zp.emit(Tp)), !0
      }
      make(pp, op, gp) {
        if (gp - this.failedFrame < this.retryFrames && gp >= this.failedFrame) return null;
        const zp = pp.createParticles(function(pp, op) {
          var gp;
          const [
            [zp, Op, Dp],
            [ap, Bp, Ip]
          ] = pp.colours, [lp, bp] = "number" === typeof pp.alpha ? [pp.alpha, pp.alpha] : pp.alpha, jp = {
            minColor: [zp, Op, Dp, lp],
            maxColor: [ap, Bp, Ip, bp]
          }, qp = [{
            timeFraction: 0,
            ...jp
          }];
          return pp.hold && qp.push({
            timeFraction: pp.hold,
            ...jp
          }), qp.push({
            timeFraction: 1,
            minColor: [zp, Op, Dp, 0],
            maxColor: [ap, Bp, Ip, 0]
          }), {
            texture: null !== (gp = pp.texture) && void 0 !== gp ? gp : pp.soft ? Tp : "square_particle",
            capacity: op,
            minLifeTime: pp.life[0] / Zp,
            maxLifeTime: pp.life[1] / Zp,
            minEmitPower: pp.power[0] * Zp,
            maxEmitPower: pp.power[1] * Zp,
            minSize: pp.size[0],
            maxSize: pp.size[1],
            emitRate: 0,
            gravity: [0, pp.lift * Zp * Zp, 0],
            dir1: [-pp.spread, 1, -pp.spread],
            dir2: [pp.spread, 1, pp.spread],
            colorGradients: qp,
            blendMode: pp.blendMode
          }
        }(this.style, this.capacity), {
          pos: op,
          half: this.half
        });
        return zp.isLive() ? (this.retryFrames = 0, this.particles = zp, zp) : (zp.dispose(), this.failedFrame = gp, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var pp;
        null === (pp = this.particles) || void 0 === pp || pp.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  41879: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      f: () => Dp,
      i: () => ap
    });
    const Zp = new Map,
      Tp = [];

    function zp() {
      for (const pp of Tp) pp()
    }

    function Op(pp) {
      var op;
      return Zp.set(pp, (null !== (op = Zp.get(pp)) && void 0 !== op ? op : 0) + 1), zp(), () => {
        const op = Zp.get(pp) - 1;
        0 === op ? Zp.delete(pp) : Zp.set(pp, op), zp()
      }
    }

    function Dp() {
      return [...Zp.keys()]
    }

    function ap(pp) {
      Tp.push(pp)
    }
  },
  37793: (pp, op, gp) => {
    gp.d(op, {
      C: () => cp,
      F: () => Xp,
      G: () => Gp,
      c: () => ap,
      e: () => Jp,
      i: () => Dp,
      l: () => np,
      p: () => yp,
      q: () => Sp,
      s: () => Mp,
      t: () => kp,
      u: () => Ap,
      x: () => mp,
      z: () => Wp
    });
    var Zp = gp(33);
    const Tp = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      zp = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Op = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Dp = zp.filter((pp => "docsButton" !== pp)),
      ap = Op.filter((pp => "aiHelperButton" !== pp)),
      Bp = "codeEditorTutorials",
      Ip = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      lp = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bp = null,
      jp = null;
    const qp = new Set,
      Cp = new Set;
    let ip = null;
    const Up = new Set,
      rp = new Set;

    function dp() {
      rp.forEach((pp => {
        pp()
      }))
    }

    function Vp() {
      if (!bp) {
        const pp = Zp.j.getItem(Bp);
        bp = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof pp && null !== pp ? pp : {}
        }
      }
      return bp
    }

    function vp(pp) {
      const op = Vp();
      op[pp] || (bp = {
        ...op,
        [pp]: !0
      }, Zp.j.setItem(Bp, bp))
    }

    function Sp(pp) {
      return "docsOverview" === pp ? zp : "aiHelperOverview" === pp ? Op : jp ? Tp[jp] : []
    }

    function Rp(pp) {
      return ("worldCodeButton" !== pp || !Vp().worldCodeIntroShown) && !Up.has(pp)
    }

    function Fp(pp) {
      var op;
      return (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp ? ip.stepsDone : qp
    }

    function Ap(pp, op) {
      if (! function(pp) {
          return ip ? ip.name === pp : "welcome" === pp
        }(pp) || !Rp(op) || Fp(pp).has(op)) return !1;
      if (ip) return !0;
      const gp = Ip[op];
      return gp ? !Vp()[gp] || Cp.has(op) : !Vp()[lp[pp]]
    }

    function yp(pp) {
      var op;
      return null !== (op = Sp(pp).find((op => Ap(pp, op)))) && void 0 !== op ? op : null
    }

    function sp(pp) {
      var op;
      vp(lp[pp]), (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp && (ip = null)
    }

    function Jp(pp) {
      const op = (ip ? [ip.name] : ["welcome", "docsOverview"]).find((op => yp(op) === pp));
      if (!op) return;
      Fp(op).add(pp);
      const gp = Ip[pp];
      gp && (vp(gp), ip || Cp.add(pp)), null === yp(op) && sp(op), dp()
    }

    function Lp(pp, op) {
      const gp = Sp(pp),
        Zp = Fp(pp);
      for (let Tp = gp.indexOf(op) - 1; Tp >= 0; Tp--)
        if (Zp.has(gp[Tp]) && Rp(gp[Tp])) return gp[Tp];
      return null
    }

    function kp(pp, op) {
      return null !== Lp(pp, op)
    }

    function Mp(pp, op) {
      const gp = Lp(pp, op);
      gp && (Fp(pp).delete(gp), dp())
    }

    function np(pp) {
      sp(pp), "welcome" === pp && Sp("welcome").forEach((pp => {
        const op = Ip[pp];
        op && vp(op)
      })), dp()
    }

    function Xp(pp) {
      ip = {
        name: pp,
        stepsDone: new Set
      }, dp()
    }

    function mp() {
      (ip || 0 !== qp.size || 0 !== Cp.size) && (ip = null, qp.clear(), Cp.clear(), dp())
    }

    function Wp(pp, op) {
      const gp = op ? pp : jp === pp ? null : jp;
      gp !== jp && (jp = gp, dp())
    }

    function cp(pp, op) {
      Up.has(pp) === op && (op ? Up.delete(pp) : Up.add(pp), dp())
    }

    function Gp(pp) {
      return rp.add(pp), () => {
        rp.delete(pp)
      }
    }
  },
  65810: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      g: () => lp
    });
    var Zp = gp(12357),
      Tp = gp(12386),
      zp = gp(12404);
    const Op = [0, 0, 0, 1, 1, 1],
      Dp = (0, Tp.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      ap = (0, Tp.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Bp = (0, Tp.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Ip = [0, 1, 2, 3].map((pp => (0, Tp.d)((0, Tp.l)([
        [3, 2, 0, 5, 7, 3]
      ], pp))));

    function lp(pp) {
      const {
        nC: op,
        model: gp,
        blockModel: Tp,
        meta: lp
      } = Zp.k[pp];
      return void 0 !== op ? op : "CentreCross" === gp ? Dp : null !== Tp && void 0 !== Tp && Tp.startsWith("torch") ? lp.halfblockPlacement === zp.d.side ? Ip[lp.rot - 1] : lp.halfblockPlacement === zp.d.top ? Bp : ap : Op
    }
  },
  41712: (pp, op, gp) => {
    function Zp(pp, op) {
      return null === pp || null === op ? pp === op : pp[0] === op[0] && pp[1] === op[1] && pp[2] === op[2]
    }

    function Tp(pp) {
      return [pp[0] + .5, pp[1] + .5, pp[2] + .5]
    }
    gp.d(op, {
      e: () => Tp,
      g: () => Zp
    })
  },
  41747: (pp, op, gp) => {
    function Zp(pp) {
      return pp.includes("Leaf Bed")
    }

    function Tp(pp) {
      return / Bed(?: Head)?(?:\||$)/.test(pp) && !Zp(pp)
    }

    function zp(pp) {
      return pp.includes(" Strongbed")
    }

    function Op(pp) {
      return Zp(pp) || Tp(pp) || zp(pp)
    }
    gp.d(op, {
      b: () => Op,
      e: () => Zp,
      i: () => zp,
      l: () => Tp
    })
  },
  41740: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp
    });
    var Zp = gp(41747),
      Tp = gp(12357);
    let zp = null;

    function Op() {
      if (null !== zp) return zp;
      const pp = [],
        op = [],
        gp = [],
        Op = [];
      for (const zp of Object.keys(Tp.q))(0, Zp.e)(zp) ? pp.push(zp) : (0, Zp.l)(zp) && op.push(zp), (0, Zp.i)(zp) && gp.push(zp), (zp.includes(" Bed Head") || zp.includes(" Strongbed Head")) && Op.push(zp);
      return zp = {
        leafBeds: pp,
        woolBeds: op,
        strongBeds: gp,
        beds: [...pp, ...op, ...gp],
        bedHeads: Op
      }, zp
    }
    const Dp = {
      get leafBeds() {
        return Op().leafBeds
      },
      get woolBeds() {
        return Op().woolBeds
      },
      get strongBeds() {
        return Op().strongBeds
      },
      get beds() {
        return Op().beds
      },
      get bedHeads() {
        return Op().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65739: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);