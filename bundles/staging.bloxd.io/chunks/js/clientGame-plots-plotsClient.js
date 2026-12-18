export const id = 29;
export const ids = [29];
export const modules = {
  38633: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => je,
      d: () => Se,
      e: () => Ze,
      i: () => me
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(80),
      te = Ne(1856),
      le = Ne(1974),
      se = Ne(1847),
      Qe = Ne(1639),
      xe = Ne(1535),
      Re = Ne(38635),
      Le = Ne(1411);

    function me(ee) {
      const [Pe, Ne] = (0, ye.useState)((() => (0, Re.k)(ee)));
      return (0, ye.useEffect)((() => (Ne((0, Re.k)(ee)), (0, Re.I)((() => {
        Ne((0, Re.k)(ee))
      })))), [ee]), Pe
    }

    function he(ee, Pe) {
      "function" === typeof ee ? ee(Pe) : ee && (ee.current = Pe)
    }

    function ue(ee) {
      let {
        tutorial: Pe,
        step: Ne,
        enabled: Me = !0
      } = ee;
      const qe = me(Pe);
      return Me && qe === Ne
    }

    function He(ee, Pe) {
      const Ne = (0, Re.n)(ee),
        Me = Ne.indexOf(Pe);
      return !Ne.slice(Me + 1).some((Pe => (0, Re.x)(ee, Pe)))
    }

    function Xe(ee, Pe, Ne, Me) {
      let {
        tutorial: qe,
        step: ye,
        waitForClick: Ye = !1,
        onPrevious: te
      } = ee;
      const le = Pe && (0, Re.v)(qe, ye),
        se = Pe && !He(qe, ye),
        xe = Ye ? Me : Ne;
      let Le = null;
      le ? Le = () => {
        null === te || void 0 === te || te(), (0, Re.r)(qe, ye)
      } : se && (Le = () => {
        (0, Re.j)(qe)
      }), (0, Qe.m)("popup", null !== xe && void 0 !== xe ? xe : Ne, Le, Pe && null !== xe, null, le ? void 0 : "controller:menusSkipTutorial")
    }

    function de(ee) {
      let {
        tutorial: Pe,
        step: Ne,
        text: Me,
        waitForClick: qe = !1,
        onPrevious: ye
      } = ee;
      const {
        t: Ye
      } = (0, xe.D)(), te = He(Pe, Ne);
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, Le.jsx)("div", {
          className: "TutorialStepText",
          children: Me
        }), (0, Le.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Re.v)(Pe, Ne) && (0, Le.jsx)(le.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ye || void 0 === ye || ye(), (0, Re.r)(Pe, Ne)
            },
            children: Ye("tutorial:back")
          }), !qe && (0, Le.jsx)(le.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Re.e)(Ne)
            },
            padDefaultFocus: !0,
            children: Ye(te ? "tutorial:done" : "tutorial:next")
          }), !te && (0, Le.jsx)(le.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Re.j)(Pe)
            },
            children: Ye("tutorial:skip")
          })]
        })]
      })
    }
    const Ve = 6;

    function Fe(ee) {
      let {
        rect: Pe,
        margin: Ne
      } = ee;
      const Me = Math.max(0, Pe.top - Ne),
        qe = Pe.bottom + Ne,
        ye = Math.max(0, Pe.left - Ne),
        Ye = Pe.right + Ne;
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Me
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: qe,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: 0,
            width: ye,
            height: qe - Me
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: Ye,
            right: 0,
            height: qe - Me
          }
        })]
      })
    }

    function Se(ee) {
      let {
        target: Pe,
        placement: Ne,
        boxRef: Me,
        className: le,
        spotlight: Qe = !0,
        spotlightMargin: xe = Ve,
        children: Re
      } = ee;
      const {
        getArrowProps: me,
        getTooltipProps: he,
        setTooltipRef: ue,
        setTriggerRef: He,
        update: Xe
      } = (0, te.d)({
        placement: Ne,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xe]
      });
      (0, ye.useLayoutEffect)((() => {
        He(Pe)
      }), [Pe, He]);
      const de = function(ee, Pe) {
        const [Ne, Me] = (0, ye.useState)(null);
        return (0, ye.useEffect)((() => {
          if (!Pe || !ee) return void Me(null);
          let Ne = 0,
            qe = null;
          const ye = () => {
            const Pe = ee.getBoundingClientRect();
            qe && Pe.left === qe.left && Pe.top === qe.top && Pe.width === qe.width && Pe.height === qe.height || (qe = Pe, Me(Pe)), Ne = requestAnimationFrame(ye)
          };
          return ye(), () => {
            cancelAnimationFrame(Ne)
          }
        }), [ee, Pe]), Ne
      }(Pe, Qe);
      (0, ye.useEffect)((() => {
        null === Xe || void 0 === Xe || Xe()
      }), [de, Xe]), (0, ye.useEffect)((() => {
        if (Qe || !Pe || !Xe) return;
        const ee = new ResizeObserver((() => {
          Xe()
        }));
        return ee.observe(Pe), Pe.parentElement && ee.observe(Pe.parentElement), () => {
          ee.disconnect()
        }
      }), [Pe, Qe, Xe]), (0, ye.useEffect)((() => {
        Qe && (null === Pe || void 0 === Pe || Pe.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Pe, Qe]);
      const Se = (0, ye.useCallback)((ee => {
        ue(ee), Me && (Me.current = ee)
      }), [ue, Me]);
      return (0, Ye.createPortal)((0, Le.jsxs)(Le.Fragment, {
        children: [de && (0, Le.jsx)(Fe, {
          rect: de,
          margin: xe
        }), (0, Le.jsxs)("div", {
          ref: Se,
          ...he({
            className: qe()("tooltip-container SmallTextLight TutorialStep", le)
          }),
          children: [Re, (0, Le.jsx)("div", {
            ...me({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, se.n)())
    }
    const Ze = (0, ye.forwardRef)((function(ee, Pe) {
      let {
        placement: Ne = "right",
        children: Me,
        ...qe
      } = ee;
      const Ye = ue(qe),
        te = (0, ye.useRef)(null),
        le = (0, ye.useRef)(null);
      Xe(qe, Ye, te, le);
      const [se, Qe] = (0, ye.useState)(null), xe = Me.ref, Re = (0, ye.useCallback)((ee => {
        le.current = ee, Qe(ee), he(Pe, ee), he(xe, ee)
      }), [Pe, xe]);
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, ye.cloneElement)(Me, {
          ref: Re
        }), Ye && (0, Le.jsx)(Se, {
          target: se,
          placement: Ne,
          boxRef: te,
          children: (0, Le.jsx)(de, {
            ...qe
          })
        })]
      })
    }));

    function je(ee) {
      const Pe = ue(ee),
        Ne = (0, ye.useRef)(null);
      return Xe(ee, Pe, Ne, null), Pe ? (0, Ye.createPortal)((0, Le.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Le.jsx)("div", {
          ref: Ne,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Le.jsx)(de, {
            ...ee
          })
        })
      }), (0, se.n)()) : null
    }
  },
  66378: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => le,
      f: () => Ye,
      h: () => se,
      l: () => Qe
    });
    var Me = Ne(66387),
      qe = Ne(65850);
    const ye = .35,
      Ye = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      te = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      le = [.95, .2, .15];
    class se {
      constructor() {
        this.groups = []
      }
      add(ee, Pe, Ne, qe, ye) {
        let Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Me.c;
        for (const Me of this.groups)
          if (Re(Me, qe, ye)) return Me.cells.push(ee, Pe, Ne), void Me.boxes.push(Ye);
        this.groups.push({
          rgb: qe,
          look: ye,
          cells: [ee, Pe, Ne],
          boxes: [Ye]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Qe {
      constructor(ee) {
        this.api = ee, this.shown = []
      }
      show(ee) {
        const Pe = [];
        for (const Ne of ee) {
          const ee = this.shown.findIndex((ee => {
            let {
              group: Pe
            } = ee;
            return Re(Pe, Ne.rgb, Ne.look) && Le(Pe, Ne)
          })); - 1 === ee ? Pe.push(this.build(Ne)) : (Pe.push(this.shown[ee]), this.shown.splice(ee, 1))
        }
        this.dispose(), this.shown = Pe
      }
      dispose() {
        for (const {
            meshes: ee
          }
          of this.shown)
          for (const Pe of ee) this.api.disposeGameMesh(Pe);
        this.shown = []
      }
      build(ee) {
        const {
          rgb: Pe,
          look: Ne,
          boxes: Me
        } = ee, Ye = [Pe[0] + (1 - Pe[0]) * ye, Pe[1] + (1 - Pe[1]) * ye, Pe[2] + (1 - Pe[2]) * ye], te = [this.buildMesh(ee.cells, Pe, Ne.alpha, ((ee, Pe, qe, ye) => {
          xe(ee, Pe, qe, Me[ye], Ne.size, !1)
        })), this.buildMesh(ee.cells, Ye, Ne.alpha, ((ee, Pe, qe, ye) => {
          xe(ee, Pe, qe, Me[ye], Ne.size, !0)
        }))];
        return Ne.crossed && te.push(this.buildMesh(ee.cells, Pe, .9, ((ee, Pe, Me) => {
          (0, qe.j)(ee, Pe, Me, Ne.size + .01, .12)
        }))), {
          group: ee,
          meshes: te
        }
      }
      buildMesh(ee, Pe, Ne, Me) {
        const qe = [ee[0], ee[1], ee[2]],
          ye = [],
          Ye = [];
        for (let te = 0; te < ee.length; te += 3) Me(ye, Ye, [ee[te] - qe[0] + .5, ee[te + 1] - qe[1] + .5, ee[te + 2] - qe[2] + .5], te / 3);
        return this.api.createGameMesh({
          positions: ye,
          indices: Ye
        }, {
          rgb: [Pe[0], Pe[1], Pe[2]],
          alpha: Ne
        }, qe)
      }
    }

    function xe(ee, Pe, Ne, Me, ye, Ye) {
      for (let te = 0; te < Me.length; te += 6) {
        const le = [0, 0, 0],
          se = [0, 0, 0];
        for (let ee = 0; ee < 3; ee++) le[ee] = Ne[ee] + ((Me[te + ee] + Me[te + ee + 3]) / 2 - .5) * ye, se[ee] = (Me[te + ee + 3] - Me[te + ee]) * ye;
        (0, qe.f)(ee, Pe, le, se, Ye)
      }
    }

    function Re(ee, Pe, Ne) {
      return ee.rgb[0] === Pe[0] && ee.rgb[1] === Pe[1] && ee.rgb[2] === Pe[2] && ee.look === Ne
    }

    function Le(ee, Pe) {
      if (ee.cells.length !== Pe.cells.length) return !1;
      for (let Ne = 0; Ne < ee.cells.length; Ne++)
        if (ee.cells[Ne] !== Pe.cells[Ne]) return !1;
      return ee.boxes.every(((ee, Ne) => ee === Pe.boxes[Ne]))
    }
  },
  66389: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => uM
    });
    const Me = [0, 90, 180, 270],
      qe = "plotsBlueprintRequest";
    var ye = Ne(64),
      Ye = Ne(4286),
      te = Ne(23),
      le = Ne(1966),
      se = Ne(2617),
      Qe = Ne(1535),
      xe = Ne(1373),
      Re = Ne.n(xe),
      Le = Ne(2197),
      me = Ne(42497),
      he = Ne(41984),
      ue = Ne(1874),
      He = Ne(2814),
      Xe = Ne(2614),
      de = Ne(6169),
      Ve = Ne(2398);

    function Fe() {}
    const Se = (0, ye.createContext)({
      hint: null,
      journalRef: Fe,
      placementCardRef: Fe,
      buildRef: Fe
    });
    var Ze = Ne(29);
    const je = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Ke = {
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
      ze = ["small", "medium", "large"].flatMap((ee => je.flat().filter((Pe => Ke[Pe].tier === ee))));

    function We(ee) {
      return Ke[ee]
    }
    const ke = new Map(je.flatMap((ee => ee.slice(1).map(((Pe, Ne) => [Pe, ee[Ne]])))));

    function De(ee) {
      var Pe;
      return null !== (Pe = ke.get(ee)) && void 0 !== Pe ? Pe : null
    }
    const Je = {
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

    function ve(ee, Pe) {
      const Ne = new Set(ee),
        Me = function(ee) {
          const Pe = new Set(ee);
          return new Set(ze.filter((ee => {
            const Ne = De(ee);
            return null === Ne || Pe.has(Ne)
          })))
        }(Ne);
      return ze.map((ee => {
        const qe = ee === Pe;
        if (Ne.has(ee)) return {
          id: ee,
          active: qe,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const ye = Je[ee],
          Ye = void 0 === ye || ye.firstBuild && Ne.size > 0 ? null : ye.key;
        return Me.has(ee) ? {
          id: ee,
          active: qe,
          note: Ye,
          state: "open",
          unlockedBy: null
        } : {
          id: ee,
          active: qe,
          note: Ye,
          state: "locked",
          unlockedBy: De(ee)
        }
      }))
    }
    const pe = "plotsJournalChanged";
    class Ae {
      constructor(ee, Pe) {
        this.api = ee, this.placement = Pe, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Tx(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ee => {
          this.placement.start(ee), (0, Ye.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(qe, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      qR(ee) {
        let [, Pe, Ne] = ee;
        this.pages = ve(Pe, Ne), Ze.l.Dx(pe, this.pages, !0)
      }
      openFromServer(ee) {
        let [, Pe] = ee;
        this.openRequested = Pe, this.tR()
      }
      tR() {
        const ee = this.openRequested;
        null === ee || te.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Le.r)() || (0, Ve.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ee, (0, Ye.B)()))
      }
      Tx(ee) {
        this.reported.has(ee) || (this.reported.add(ee), this.api.sendMessageToServer(qe, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ee
        }))
      }
    }
    var ne = Ne(1411);
    const Ue = "KeyJ";

    function we(ee) {
      let {
        journal: Pe
      } = ee;
      const Ne = (0, le.k)(pe, Pe.getPages()),
        {
          isTouchScreen: Me
        } = (0, te.m)(["isTouchScreen"]),
        {
          t: qe
        } = (0, Qe.D)(),
        se = (0, ye.useContext)(Se),
        xe = null !== Ne;
      return (0, ye.useEffect)((() => xe ? (0, me.e)(Ue) : void 0), [xe]), (0, de.d)((ee => xe && ee.code === Ue && !ee.repeat && !(0, Ve.isTypingInInput)()), (ee => {
        (0, Le.X)(ee, !0, Ye.B)
      })), null === Ne ? null : (0, ne.jsx)(he.f, {
        placement: "topRight",
        children: (0, ne.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, ne.jsxs)("button", {
            ref: se.journalRef,
            type: "button",
            className: Re()("PlotsJournalButton SmallTextBold", {
              Touch: Me
            }),
            onClick: Ye.B,
            children: [(0, ne.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, ne.jsx)(He.c, {
                itemName: "Book",
                amount: 0
              })
            }), qe("plotsGame:journalButton"), !Me && (0, ne.jsx)(Xe.e, {
              className: "PlotsJournalButtonKey",
              keyCode: Ue
            }), "openJournal" === se.hint && (0, ne.jsx)(ue.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Ee = Ne(9736);
    const Te = [0, 90, 180, 270],
      oe = /^(meta\|rot\d)\|([lrud]+)$/,
      ge = "nesw",
      Ge = /^meta\|([nesw]*)\|?(Stacked)?$/,
      re = function(ee) {
        const Pe = new WeakMap;
        return (Ne, Me) => {
          let qe = Pe.get(Ne);
          return void 0 === qe && (qe = ee(Ne, Me), Pe.set(Ne, qe)), qe
        }
      }((ee => new Be(ee)));
    class Be {
      constructor(ee) {
        this.blockMetadata = ee, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Pe = new Set(Object.keys(ee).map((Pe => ee[Pe].id)));
        Pe.add(0), this.maxBlockId = Math.max(...Pe)
      }
      static
      for (ee) {
        return re(ee)
      }
      getBlockIdMapping(ee, Pe) {
        const Ne = this.getBlockIdMappingKey(ee, Pe);
        let Me = this.blockIdMappings.get(Ne);
        return void 0 === Me && Te.includes(ee) && (Me = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ee, Pe), this.blockIdMappings.set(Ne, Me)), Me
      }
      turnBlockId(ee, Pe, Ne) {
        return this.mapBlockId(this.blockMetadata[ee], Pe, this.getRotationMapping(Pe, Ne), Ne)
      }
      getBlockIdMappingKey(ee, Pe) {
        return `r${ee}|m${Number(Pe)}`
      }
      createBlockIdMapping(ee, Pe, Ne, Me) {
        const qe = new Uint16Array(Pe + 1),
          ye = this.getRotationMapping(Ne, Me);
        for (const Ye in ee) {
          const Pe = ee[Ye];
          qe[Pe.id] = this.mapBlockId(Pe, Ne, ye, Me)
        }
        return qe
      }
      getRotationMapping(ee, Pe) {
        const Ne = Math.round(ee / 90),
          Me = new Uint8Array(4);
        for (let qe = 0; qe < 4; qe++) Me[qe] = (4 + qe - Ne) % 4;
        if (Pe) {
          let ee = Me[0];
          Me[0] = Me[1], Me[1] = ee, ee = Me[2], Me[2] = Me[3], Me[3] = ee
        }
        return Me
      }
      mapBlockId(ee, Pe, Ne, Me) {
        var qe;
        const {
          blockMetadata: ye
        } = this, Ye = Math.round(Pe / 90), {
          id: te,
          meta: le
        } = ee, {
          rot: se,
          rootName: Qe,
          metaStr: xe
        } = le;
        let Re;
        const [, Le, me] = null !== (qe = Ge.exec(xe)) && void 0 !== qe ? qe : [];
        if (void 0 !== Le) {
          var he, ue;
          Re = null !== (he = null === (ue = ye[`${Qe}|meta|${[ge.split("").filter(((ee,Pe)=>Le.split("").some((ee=>{const Ne=ge.indexOf(ee);return((Me?3-Ne:Ne)+Ye)%4===Pe})))).join(""),me].filter(Boolean).join("|")}`]) || void 0 === ue ? void 0 : ue.id) && void 0 !== he ? he : te
        } else if (null === se) Re = te;
        else {
          var He, Xe, de;
          const ee = Ne[se - 1] + 1;
          let Pe = xe.replace(`rot${se}`, `rot${ee}`);
          Me && le.stairsCorner && (Pe = Pe.replace(/(Left|Right)$/, (ee => "Left" === ee ? "Right" : "Left"))), Me && "Chest" === Qe && (Pe = Pe.replace(/\|(left|right)$/, ((ee, Pe) => "left" === Pe ? "|right" : "|left"))), Me && "door" === (null === (He = ye[Qe]) || void 0 === He ? void 0 : He.model) && (Pe = Pe.endsWith("|right") ? Pe.slice(0, -6) : `${Pe}|right`);
          const qe = oe.exec(Pe);
          if (Me && null !== qe) {
            const ee = "lrud".split("").filter((ee => qe[2].includes("l" === ee ? "r" : "r" === ee ? "l" : ee)));
            Pe = `${qe[1]}|${ee.join("")}`
          }
          const Ye = `${Qe}|${Pe}`;
          if (Re = null !== (Xe = null === (de = ye[Ye]) || void 0 === de ? void 0 : de.id) && void 0 !== Xe ? Xe : null, null === Re) {
            const ee = ye[Qe];
            Re = ee.rootMetaDesc === Ye ? ee.id : te
          }
        }
        return Re
      }
    }

    function Ce(ee, Pe, Ne) {
      let {
        xRotationMappedOrigin: Me,
        shouldSwapXZ: qe
      } = Ne;
      const ye = qe ? Pe : ee;
      return null === Me ? ye : Me - ye
    }

    function fe(ee, Pe, Ne) {
      let {
        zRotationMappedOrigin: Me,
        shouldSwapXZ: qe
      } = Ne;
      const ye = qe ? ee : Pe;
      return null === Me ? ye : Me - ye
    }
    const Ie = {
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
      ie = new Map;

    function Oe(ee, Pe) {
      const Ne = `${ee}|${Pe}`;
      let Me = ie.get(Ne);
      if (void 0 === Me) {
        const {
          size: qe,
          palette: ye,
          layers: Ye
        } = Ie[ee], te = 90 === Pe || 270 === Pe, [le, se] = te ? [qe[2], qe[0]] : [qe[0], qe[2]], Qe = function(ee, Pe, Ne) {
          let Me = null,
            qe = null,
            ye = !1;
          switch (ee) {
            case 0:
              break;
            case 90:
              Me = Pe - 1, ye = !0;
              break;
            case 180:
              Me = Pe - 1, qe = Ne - 1;
              break;
            case 270:
              qe = Ne - 1, ye = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ee}`)
          }
          return {
            xRotationMappedOrigin: Me,
            zRotationMappedOrigin: qe,
            shouldSwapXZ: ye
          }
        }(Pe, le, se), xe = Be.for(Ee.e), Re = ye.map((ee => (0, Ee.d)(xe.turnBlockId((0, Ee.h)(ee), Pe, !1)))), Le = [];
        Ye.forEach(((ee, Pe) => {
          ee.split(" ").forEach(((ee, Ne) => {
            for (let Me = 0; Me < ee.length; Me++)
              if ("." !== ee[Me]) {
                const qe = [Ce(Me, Ne, Qe), Pe, fe(Me, Ne, Qe)];
                Le.push({
                  offset: qe,
                  block: Re[ee.charCodeAt(Me) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Me = {
          size: [le, qe[1], se],
          cells: Le
        }, ie.set(Ne, Me)
      }
      return Me
    }
    const ce = "plotsBuildProgressChanged",
      ae = new Map;

    function be(ee, Pe, Ne) {
      let Me = 0,
        qe = 0;
      return function(ee) {
        let Pe = ae.get(ee);
        if (void 0 === Pe) {
          const Me = [];
          for (const {
              offset: Pe
            }
            of Oe(ee, 0).cells) {
            var Ne;
            Me[Pe[1]] = (null !== (Ne = Me[Pe[1]]) && void 0 !== Ne ? Ne : 0) + 1
          }
          Pe = Me, ae.set(ee, Pe)
        }
        return Pe
      }(ee).forEach(((ee, Ne) => {
        Me += ee, Ne > Pe && (qe += ee)
      })), {
        id: ee,
        filled: Me - qe - Ne,
        total: Me
      }
    }
    class eP {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ee) {
        this.shown = ee, this.topOpen = 0, null === ee && this.Dx(null)
      }
      update(ee, Pe, Ne) {
        const Me = this.shown;
        null !== Me && (ee >= Pe && (this.topOpen = Ne), this.Dx(be(Me.id, Pe - Me.y, ee >= Pe ? Ne : this.topOpen + Ne)))
      }
      Dx(ee) {
        const Pe = this.progress;
        (null === ee || void 0 === ee ? void 0 : ee.id) === (null === Pe || void 0 === Pe ? void 0 : Pe.id) && (null === ee || void 0 === ee ? void 0 : ee.filled) === (null === Pe || void 0 === Pe ? void 0 : Pe.filled) && (null === ee || void 0 === ee ? void 0 : ee.total) === (null === Pe || void 0 === Pe ? void 0 : Pe.total) || (this.progress = ee, Ze.l.Dx(ce, ee, !0))
      }
    }
    const PP = "plotsPlotChanged",
      NP = "plotsGuideChanged",
      MP = "plotsGuideDone";
    class qP {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ee) {
        this.plot = ee, Ze.l.Dx(PP, ee, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ee) {
        this.guide = ee, Ze.l.Dx(NP, ee, !0)
      }
      receiveGuideDone() {
        Ze.l.Dx(MP, void 0, !0)
      }
    }
    var yP = Ne(1639),
      YP = Ne(66328),
      tP = Ne(38633),
      lP = Ne(1989);

    function sP(ee) {
      let {
        onSkip: Pe,
        className: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qe.D)();
      return (0, ne.jsx)("button", {
        type: "button",
        className: Re()("PlotsGuideSkipButton", Ne),
        ...(0, lP.h)(Pe, "pointerup"),
        children: Me("tutorial:skip")
      })
    }

    function QP(ee) {
      let {
        target: Pe,
        placement: Ne,
        spotlight: Me = null,
        children: qe
      } = ee;
      const {
        t: Ye
      } = (0, Qe.D)(), te = (0, ye.useRef)(Pe);
      return te.current = Pe, (0, yP.m)("popup", te, null === Me ? null : Me.onSkip, null !== Me, null, "controller:menusSkipTutorial"), (0, ne.jsxs)(tP.d, {
        target: Pe,
        placement: Ne,
        className: Re()("PlotsGuideBubble", {
          Passive: null === Me
        }),
        spotlight: null !== Me,
        spotlightMargin: 30,
        children: [(0, ne.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, ne.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: YP,
            alt: "",
            draggable: !1
          }), (0, ne.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Ye("plotsGame:maverickName")
          }), null !== Me && (0, ne.jsx)(sP, {
            onSkip: Me.onSkip
          })]
        }), (0, ne.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: qe
        })]
      })
    }

    function xP(ee) {
      let {
        className: Pe,
        icon: Ne,
        title: Me,
        children: qe
      } = ee;
      return (0, ne.jsxs)("div", {
        className: Re()("PlotsCard", Pe),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, ne.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, ne.jsx)(ue.b, {
            name: Ne
          })
        }), (0, ne.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, ne.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Me
          }), qe]
        })]
      })
    }

    function RP(ee) {
      let {
        progress: Pe,
        goal: Ne
      } = ee;
      const Me = Math.min(Pe, Ne);
      return (0, ne.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, ne.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ne,
          "aria-valuenow": Me,
          children: (0, ne.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Me/Ne})`
            }
          })
        }), (0, ne.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Me, "/", Ne]
        })]
      })
    }

    function LP(ee) {
      let {
        progress: Pe,
        guide: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qe.D)(), {
        isTouchScreen: qe
      } = (0, te.m)(["isTouchScreen"]), ye = Pe.filled < 5;
      return (0, ne.jsxs)(ne.Fragment, {
        children: [(ye || Pe.total - Pe.filled <= 5) && (0, ne.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, ne.jsx)("div", {
            ref: Ne.bindHand,
            className: "PlotsGuideHand",
            children: (0, ne.jsx)(ue.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, ne.jsx)(he.f, {
          placement: "bottom",
          children: (0, ne.jsxs)(xP, {
            icon: "hammer",
            title: Me(We(Pe.id).displayName.translationKey),
            children: [ye && (0, ne.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: qe ? Me("plotsGame:guideBuildTouch") : mP(Me)
            }), (0, ne.jsx)(RP, {
              progress: Pe.filled,
              goal: Pe.total
            })]
          })
        })]
      })
    }

    function mP(ee) {
      const Pe = se.D["alt-fire"][0];
      return "Mouse3" === Pe ? ee("plotsGame:guideBuildRightClick") : ee("plotsGame:guideBuildKeys", {
        key: (0, se.r)(Pe)
      })
    }

    function hP() {
      return (0, ne.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, ne.jsx)(ue.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var uP = Ne(1381),
      HP = Ne(1389),
      XP = Ne(1663),
      dP = Ne(5353),
      VP = Ne(46244),
      FP = Ne(45379),
      SP = Ne(45191),
      ZP = Ne(42305),
      jP = Ne(9776),
      KP = Ne(9792),
      zP = Ne(459),
      WP = Ne(45104);
    const kP = new Map([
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
      DP = [...ZP.c.blockRemoveActionRoots, ...SP.b, ...jP.g, "Board", "Code Block", "Custom Lobby Block"],
      JP = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let vP = null;

    function pP() {
      return vP ??= function() {
        const ee = AP(),
          Pe = Math.max(...ee.map((ee => Ee.e[ee].id))) + 1,
          Ne = new Int32Array(Pe),
          Me = new Int32Array(Pe),
          qe = new Uint8Array(Pe).fill(1),
          ye = new Uint8Array(Pe),
          Ye = new Uint8Array(Pe),
          te = new Array(Pe).fill("Air"),
          le = new Map,
          se = ee => {
            let Pe = le.get(ee);
            return void 0 === Pe && (Pe = le.size + 1, le.set(ee, Pe)), Pe
          },
          Qe = new Set(DP);
        for (const Re of ee) {
          var xe;
          const {
            id: ee,
            meta: Pe,
            altActionable: le,
            canBePlacedOver: Le
          } = Ee.e[Re];
          Ne[ee] = se(nP(Re));
          const me = Pe.stairsCorner;
          if (null === me) Me[ee] = Ne[ee];
          else {
            const Ne = me.endsWith("Right");
            Me[ee] = se(`${Pe.rootName}|rot${Ne?Pe.rot%4+1:Pe.rot}|${Pe.halfblockPlacement}|${me.replace("Right","Left")}`)
          }
          qe[ee] = Le ? 1 : 0, ye[ee] = le || null !== Pe.open || Re in WP.c || Qe.has(Pe.rootName) || void 0 !== (0, SP.c)(Pe.rootName) ? 1 : 0;
          const {
            rootName: he
          } = Pe;
          Ye[ee] = null !== Pe.open || SP.b.includes(he) || he.includes("Bookshelf") || he.includes("Mailbox") ? 1 : 0, te[ee] = null !== (xe = (0, FP.g)(ee)) && void 0 !== xe ? xe : he
        }
        return {
          kinds: Ne,
          shapes: Me,
          empty: qe,
          inUse: ye,
          ownAltActionMessage: Ye,
          placingItems: te
        }
      }(), vP
    }

    function AP() {
      return Object.keys(Ee.e).filter((ee => Ee.e[ee].name === ee))
    }

    function nP(ee) {
      var Pe;
      const Ne = Ee.e[ee],
        {
          rootName: Me,
          rot: qe
        } = Ne.meta,
        [, ...ye] = (null !== (Pe = Ne.rootMetaDesc) && void 0 !== Pe ? Pe : ee).split("|"),
        Ye = ye.filter((ee => !("meta" === ee || JP.test(ee) || (0, KP.z)(Ne) && /^[nesw]+$/.test(ee) || "single" === ee && !0 === Ee.e[Me].connectedTexture || jP.g.includes(Me) && /^[lrud]+$/.test(ee) || zP.t.includes(Me) && /^(left|right)$/.test(ee))));
      return [Me, ...Ye].map((ee => "fenceGate" === Ne.model && ee === `rot${qe}` ? "rot" + ((qe - 1) % 2 + 1) : ee)).join("|")
    }

    function UP(ee, Pe) {
      const {
        kinds: Ne,
        shapes: Me
      } = pP();
      return Ne[ee] === Ne[Pe] || Me[ee] === Me[Pe]
    }

    function wP(ee) {
      return 1 === pP().empty[ee]
    }

    function EP(ee) {
      return pP().placingItems[ee]
    }

    function TP(ee) {
      return kP.get(Ee.e[ee].meta.rootName)
    }
    var oP = Ne(66387),
      gP = Ne(923);
    class GP {
      constructor(ee) {
        this.api = ee, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ee) {
        const Pe = gP.d.ix;
        this.chunks = [];
        for (let Ne = 0; Ne < ee.length; Ne += 3) {
          const Me = Math.floor(ee[Ne] / Pe),
            qe = Math.floor(ee[Ne + 1] / Pe),
            ye = Math.floor(ee[Ne + 2] / Pe);
          this.watches(Me, qe, ye) || this.chunks.push(Me, qe, ye)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ee = performance.now();
        if (ee - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ee;
        let Pe = !1;
        for (let Ne = 0; Ne < this.chunks.length; Ne += 3) {
          const ee = this.api.getChunkVersion(this.chunks[Ne], this.chunks[Ne + 1], this.chunks[Ne + 2]);
          this.versions[Ne / 3] !== ee && (this.versions[Ne / 3] = ee, Pe = !0)
        }
        return Pe
      }
      watches(ee, Pe, Ne) {
        for (let Me = 0; Me < this.chunks.length; Me += 3)
          if (this.chunks[Me] === ee && this.chunks[Me + 1] === Pe && this.chunks[Me + 2] === Ne) return !0;
        return !1
      }
    }
    var rP = Ne(66378);

    function BP(ee, Pe, Ne, Me, qe) {
      if (!ee.isBlockInLoadedChunk(Pe, Me - 6, Ne) || !ee.isBlockInLoadedChunk(Pe, Me + 6 + qe, Ne) || !ee.canModifyBlockAt(Pe, Me, Ne)) return NaN;
      let ye = Me - 1;
      if (0 !== ee.getBlockId(Pe, ye, Ne)) {
        for (; ye < Me + 6 && 0 !== ee.getBlockId(Pe, ye + 1, Ne);) ye++;
        return ye
      }
      for (; ye > Me - 6;)
        if (ye--, 0 !== ee.getBlockId(Pe, ye, Ne)) return ye;
      return NaN
    }

    function CP(ee, Pe, Ne, Me, qe) {
      let ye = 0;
      for (let Ye = Me + 1; Ye <= Me + qe; Ye++) 0 !== ee.getBlockId(Pe, Ye, Ne) && ye++;
      return ye
    }

    function fP(ee) {
      const Pe = new Map;
      for (const Ye of ee) {
        var Ne;
        if (Number.isNaN(Ye)) return null;
        Pe.set(Ye, (null !== (Ne = Pe.get(Ye)) && void 0 !== Ne ? Ne : 0) + 1)
      }
      let Me = NaN,
        qe = 0;
      for (const [Ye, te] of Pe)(te > qe || te === qe && Ye < Me) && (Me = Ye, qe = te);
      let ye = 0;
      for (const Ye of ee) ye += Math.abs(Ye - Me);
      return ye
    }

    function IP(ee, Pe, Ne, Me) {
      const {
        eye: qe,
        forward: ye,
        tanHalfFovX: Ye,
        tanHalfFovY: te
      } = ee, [le, se] = function(ee) {
        let [Pe, Ne, Me] = ee;
        const qe = Math.hypot(Pe, Me),
          [ye, Ye] = [Me / qe, -Pe / qe];
        return [
          [ye, 0, Ye],
          [Ne * Ye, Me * ye - Pe * Ye, -Ne * ye]
        ]
      }(ye), [Qe, xe] = [Pe * Ye, Ne * te], Re = ye[0] + Qe * le[0] + xe * se[0], Le = ye[1] + xe * se[1], me = ye[2] + Qe * le[2] + xe * se[2], he = (Me - qe[1]) / Le;
      return he > 0 && he < 1 / 0 ? [qe[0] + he * Re, qe[2] + he * me] : null
    }
    const iP = "plotsBlueprintPlacementChanged",
      OP = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class cP {
      constructor(ee, Pe) {
        this.api = ee, this.localPlayerId = Pe, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ee => {
          var Pe, Ne, Me, ye;
          const Ye = null !== (Pe = null === (Ne = this.placing) || void 0 === Ne ? void 0 : Ne.rotation) && void 0 !== Pe ? Pe : 0,
            {
              size: te
            } = Oe(ee, Ye),
            le = this.api.oV(this.localPlayerId),
            [se, Qe] = null !== (Me = null !== (ye = function(ee, Pe, Ne, Me) {
              const [qe, ye, Ye] = Pe, [te, le, se] = [Math.floor(Ne[0]), Math.floor(Ne[1]), Math.floor(Ne[2])], Qe = 6 + Math.max(qe, Ye) / 2, [xe, Re] = [Math.ceil(Qe + qe / 2), Math.ceil(Qe + Ye / 2)], [Le, me] = [te - xe, se - Re], [he, ue] = [2 * xe + 1, 2 * Re + 1], He = new Float64Array(he * ue), Xe = new Uint16Array(he * ue);
              for (let Ze = 0; Ze < he; Ze++)
                for (let Pe = 0; Pe < ue; Pe++) {
                  const Ne = BP(ee, Le + Ze, me + Pe, le, ye);
                  He[Ze * ue + Pe] = Ne, Number.isNaN(Ne) || (Xe[Ze * ue + Pe] = CP(ee, Le + Ze, me + Pe, Ne, ye))
                }
              const de = Math.hypot(Me[0], Me[2]),
                Ve = [];
              let Fe = null,
                Se = 1 / 0;
              for (let Ze = 0; Ze + qe <= he; Ze++)
                for (let ee = 0; ee + Ye <= ue; ee++) {
                  const [Pe, ye] = [Le + Ze, me + ee], [le, xe] = [Pe + qe / 2 - Ne[0], ye + Ye / 2 - Ne[2]], Re = Math.hypot(le, xe);
                  if (Re > Qe || te >= Pe - 2 && te < Pe + qe + 2 && se >= ye - 2 && se < ye + Ye + 2) continue;
                  Ve.length = 0;
                  let he = 0;
                  for (let Ne = 0; Ne < qe; Ne++)
                    for (let Pe = 0; Pe < Ye; Pe++) Ve.push(He[(Ze + Ne) * ue + ee + Pe]), he += Xe[(Ze + Ne) * ue + ee + Pe];
                  const je = fP(Ve);
                  if (null === je) continue;
                  const Ke = Re + 3 * (je + he) + (1 - (0 === de ? 1 : (le * Me[0] + xe * Me[2]) / (Re * de))) / 2 * 6;
                  Ke < Se && (Se = Ke, Fe = [Pe, ye])
                }
              return Fe
            }(this.api, te, le, this.camera.forward)) && void 0 !== ye ? ye : this.cornerOnTarget(te)) && void 0 !== Me ? Me : [Math.floor(le[0]) + 2, Math.floor(le[2])];
          this.placing = {
            id: ee,
            rotation: Ye,
            corner: [se, this.playerLevel(), Qe],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(qe, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ee,
            rotation: Pe,
            corner: Ne
          } = this.placing, qe = Me[(Me.indexOf(Pe) + 1) % Me.length], [ye, , Ye] = Oe(ee, Pe).size, [te, , le] = Oe(ee, qe).size;
          this.moveTo(Ne[0] + Math.floor(ye / 2) - Math.floor(te / 2), Ne[2] + Math.floor(Ye / 2) - Math.floor(le / 2), qe)
        }, this.hoverAt = (ee, Pe) => {
          this.placing.hover = [ee, Pe], this.moveCentreTo(this.camera, ee, Pe)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ee, Pe) => {
          const Ne = this.placing,
            {
              eye: Me,
              forward: qe,
              tanHalfFovX: ye,
              tanHalfFovY: Ye
            } = this.camera,
            te = {
              eye: [Me[0], Me[1], Me[2]],
              forward: [qe[0], qe[1], qe[2]],
              tanHalfFovX: ye,
              tanHalfFovY: Ye
            },
            le = Ne.corner[1],
            se = IP(te, ee, Pe, le);
          Ne.hover = null, Ne.drag = se && {
            view: te,
            ground: se,
            corner: [Ne.corner[0], Ne.corner[2]],
            level: le
          }
        }, this.dragTo = (ee, Pe) => {
          const Ne = this.placing.drag,
            Me = Ne && IP(Ne.view, ee, Pe, Ne.level);
          null !== Ne && null !== Me && this.moveTo(Ne.corner[0] + Math.round(Me[0] - Ne.ground[0]), Ne.corner[1] + Math.round(Me[1] - Ne.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ee = this.view;
          ee.waiting || (ee.blocked ? this.Dx({
            ...ee,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ee = this.placing,
            {
              id: Pe,
              rotation: Ne,
              corner: Me
            } = ee;
          this.api.sendMessageToServer(qe, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Pe,
            plotsCornerX: Me[0],
            plotsCornerY: Me[1],
            plotsCornerZ: Me[2],
            plotsRotation: Ne
          }), ee.sent = {
            atMs: performance.now(),
            corner: [...Me],
            rotation: Ne,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(qe, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new GP(ee), this.meshes = new rP.l(ee)
      }
      getView() {
        return this.view
      }
      tR() {
        const ee = this.placing;
        null !== ee && (null !== ee.sent && !ee.sent.timedOut && performance.now() - ee.sent.atMs > VP.e ? (ee.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ee) || this.chunkWatch.changed() || this.view.settled !== aP(ee, this.view.blocked)) && this.update())
      }
      afterRender(ee) {
        ! function(ee, Pe) {
          for (let Ne = 0; Ne < 3; Ne++) Pe.eye[Ne] = ee.cameraPosition[Ne], Pe.forward[Ne] = ee.cameraDirection[Ne];
          Pe.tanHalfFovX = ee.tanHalfFovX, Pe.tanHalfFovY = ee.tanHalfFovY
        }(ee, this.camera);
        const Pe = this.placing;
        null !== Pe && null !== Pe.hover && this.moveCentreTo(this.camera, Pe.hover[0], Pe.hover[1])
      }
      qR(ee) {
        const Pe = this.placing;
        if (null === Pe || null === Pe.sent || "active" !== ee[0]) return;
        const {
          sent: Ne
        } = Pe, [, Me, qe, ye, Ye, te, le] = ee;
        qe && Me === Pe.id && le === Ne.rotation && ye === Ne.corner[0] && Ye === Ne.corner[1] && te === Ne.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ee) {
        let [Pe, , Ne] = ee;
        const Me = this.api.getTargetedBlock();
        if (null === Me) return null;
        const [qe, , ye] = Me.position;
        return [qe - Math.floor(Pe / 2), ye - Math.floor(Ne / 2)]
      }
      playerLevel() {
        var ee;
        const [Pe, Ne, Me] = this.api.oV(this.localPlayerId);
        if (null !== (ee = this.api.getLocalPlayerMovement()) && void 0 !== ee && ee.onGround) return Math.ceil(Ne - .01);
        const [qe, ye, Ye] = [Math.floor(Pe), Math.floor(Ne), Math.floor(Me)];
        for (let te = ye; te >= ye - 2; te--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(qe, te, Ye))) return te + 1;
        return ye
      }
      followPlayerLevel(ee) {
        if (bP(ee)) return !1;
        const Pe = this.playerLevel();
        return Pe !== ee.corner[1] && (ee.corner[1] = Pe, !0)
      }
      moveCentreTo(ee, Pe, Ne) {
        const Me = this.placing,
          qe = IP(ee, Pe, Ne, Me.corner[1]);
        if (null !== qe) {
          const [ee, , Pe] = Oe(Me.id, Me.rotation).size;
          this.moveTo(Math.round(qe[0] - ee / 2), Math.round(qe[1] - Pe / 2))
        }
      }
      moveTo(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Me = this.placing;
        if (bP(Me)) return;
        const [qe, ye, Ye] = Me.corner;
        if (this.centreOnPlot(qe, Ye) && !this.centreOnPlot(ee, Pe, Ne))
          if (this.centreOnPlot(ee, Ye, Ne)) Pe = Ye;
          else {
            if (!this.centreOnPlot(qe, Pe, Ne)) return;
            ee = qe
          } ee === qe && Pe === Ye && Ne === Me.rotation || (Me.rotation = Ne, Me.corner = [ee, ye, Pe], Me.moved = !0, Me.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Me,
          corner: qe
        } = this.placing, [ye, , Ye] = Oe(Me, Ne).size;
        return this.api.canModifyBlockAt(ee + Math.floor(ye / 2), qe[1], Pe + Math.floor(Ye / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Dx(null)
      }
      update() {
        const {
          id: ee,
          rotation: Pe,
          corner: Ne,
          refusals: Me
        } = this.placing, qe = new rP.h, ye = [];
        let Ye = !1,
          te = 0;
        for (const {
            offset: xe,
            block: Re
          }
          of Oe(ee, Pe).cells) {
          const [ee, Pe, Me] = [Ne[0] + xe[0], Ne[1] + xe[1], Ne[2] + xe[2]];
          ye.push(ee, Pe, Me);
          const le = !this.api.canModifyBlockAt(ee, Pe, Me),
            se = this.api.getBlockId(ee, Pe, Me),
            Qe = !wP(se) && !UP(this.api.blockNameToBlockId(Re), se);
          Ye ||= le, te += Qe ? 1 : 0, le || Qe ? qe.add(ee, Pe, Me, rP.e, rP.d) : qe.add(ee, Pe, Me, TP(Re), OP, (0, oP.d)(Re))
        }
        this.chunkWatch.watch(ye), this.meshes.show(qe.toArray());
        const le = this.view,
          se = bP(this.placing),
          Qe = aP(this.placing, Ye);
        (null === le || void 0 === le ? void 0 : le.id) === ee && le.blocked === Ye && le.toClear === te && le.waiting === se && le.refusals === Me && le.settled === Qe || this.Dx({
          id: ee,
          blocked: Ye,
          toClear: te,
          waiting: se,
          refusals: Me,
          settled: Qe
        })
      }
      Dx(ee) {
        this.view = ee, Ze.l.Dx(iP, ee, !0)
      }
    }

    function aP(ee, Pe) {
      let {
        moved: Ne,
        stillSinceMs: Me
      } = ee;
      return !Pe && performance.now() - Me >= (Ne ? 1500 : 6e3)
    }

    function bP(ee) {
      let {
        sent: Pe
      } = ee;
      return null !== Pe && !Pe.timedOut
    }
    var eN = Ne(7020);
    class PN {
      constructor(ee) {
        this.placement = ee, this.press = null
      }
      down(ee) {
        if (null !== this.press) return !1;
        const {
          id: Pe,
          mouse: Ne,
          x: Me,
          y: qe,
          atMs: ye
        } = ee;
        return this.press = {
          id: Pe,
          mouse: Ne,
          x: Me,
          y: qe,
          atMs: ye,
          moved: !1
        }, Ne || this.placement.beginDrag(ee.ndcX, ee.ndcY), !0
      }
      move(ee) {
        const Pe = this.press;
        null !== Pe && Pe.id === ee.id && (Pe.moved ||= Math.hypot(ee.x - Pe.x, ee.y - Pe.y) > 8), ee.mouse ? this.placement.hoverAt(ee.ndcX, ee.ndcY) : (null === Pe || void 0 === Pe ? void 0 : Pe.id) === ee.id && this.placement.dragTo(ee.ndcX, ee.ndcY)
      }
      up(ee) {
        const Pe = this.press;
        (null === Pe || void 0 === Pe ? void 0 : Pe.id) === ee.id && (this.move(ee), this.end(), !Pe.moved && (Pe.mouse || ee.atMs - Pe.atMs <= 250) && this.placement.tap())
      }
      cancel(ee) {
        var Pe;
        (null === (Pe = this.press) || void 0 === Pe ? void 0 : Pe.id) === ee && this.end()
      }
      leave(ee) {
        let {
          id: Pe,
          mouse: Ne
        } = ee;
        Ne && this.placement.endHover(), this.cancel(Pe)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const NN = "PlotsPlacementLayer";

    function MN(ee) {
      let {
        placement: Pe
      } = ee;
      return null === (0, le.k)(iP, Pe.getView()) ? null : (0, ne.jsx)(qN, {
        placement: Pe
      })
    }

    function qN(ee) {
      let {
        placement: Pe
      } = ee;
      (0, eN.e)(!0, !0, NN);
      const Ne = (0, ye.useMemo)((() => new PN(Pe)), [Pe]);
      return (0, ne.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ee => {
          "mouse" === ee.pointerType && 0 !== ee.button || !Ne.down(yN(ee)) || ee.currentTarget.setPointerCapture(ee.pointerId)
        },
        onPointerMove: ee => {
          Ne.move(yN(ee))
        },
        onPointerUp: ee => {
          Ne.up(yN(ee))
        },
        onPointerCancel: ee => {
          Ne.cancel(ee.pointerId)
        },
        onLostPointerCapture: ee => {
          Ne.cancel(ee.pointerId)
        },
        onPointerLeave: ee => {
          Ne.leave(yN(ee))
        },
        "aria-hidden": !0
      })
    }

    function yN(ee) {
      const {
        left: Pe,
        top: Ne,
        width: Me,
        height: qe
      } = ee.currentTarget.getBoundingClientRect();
      return {
        id: ee.pointerId,
        mouse: "mouse" === ee.pointerType,
        x: ee.clientX,
        y: ee.clientY,
        ndcX: (ee.clientX - Pe) / Me * 2 - 1,
        ndcY: 1 - (ee.clientY - Ne) / qe * 2,
        atMs: ee.timeStamp
      }
    }

    function YN() {
      return (0, XP.v)().some((ee => ee !== XP.i && ee !== NN))
    }
    const tN = 2500;

    function lN(ee) {
      let {
        hud: Pe,
        guide: Ne,
        tracker: Me,
        placement: qe,
        children: Ye
      } = ee;
      const {
        t: xe
      } = (0, Qe.D)(), {
        isTouchScreen: Re
      } = (0, te.m)(["isTouchScreen"]), Le = (0, le.k)(NP, Pe.getGuide()), me = (0, le.k)(PP, Pe.getPlot()), he = (0, le.k)(ce, Me.get()), ue = function(ee) {
        const {
          loadingOverlayVisible: Pe
        } = (0, te.m)(["loadingOverlayVisible"]), Ne = (0, uP.n)(), Me = (0, dP.b)(), [qe, Ye] = (0, ye.useState)(YN);
        (0, ye.useEffect)((() => {
          const ee = () => {
            Ye(YN())
          };
          ee();
          const Pe = (0, XP.t)(ee),
            Ne = (0, XP.r)(ee);
          return () => {
            Pe(), Ne()
          }
        }), []);
        const se = (0, le.k)(iP, ee.getView()),
          Qe = "clientGame" === (0, HP.w)(Ne);
        return {
          hudHidden: Me || Pe,
          journalOpen: Qe,
          covered: qe || Ne.length > 0 && !Qe,
          placing: null === se ? null : se.settled ? "placeBuild" : "placeSpot"
        }
      }(qe), He = function(ee, Pe, Ne) {
        return "none" === ee[0] || Ne.hudHidden || Ne.journalOpen || Ne.covered ? null : null !== Ne.placing ? Ne.placing : null !== Pe ? "build" : "choose" === ee[1] ? "openJournal" : null
      }(Le, null === he ? null : he.id, ue), Xe = function() {
        const [ee, Pe] = (0, ye.useState)(null), [Ne, Me] = (0, ye.useState)(!1);
        return (0, le.i)(MP, (() => {
          Pe(performance.now())
        })), (0, ye.useEffect)((() => {
          if (null === ee) return;
          const Pe = window.setTimeout((() => {
              Me(!0)
            }), tN),
            Ne = window.setTimeout((() => {
              Me(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Pe), window.clearTimeout(Ne)
          }
        }), [ee]), Ne
      }() && !ue.hudHidden && !ue.covered && !ue.journalOpen && null === ue.placing, [de, Ve] = (0, ye.useState)(!1);
      (0, ye.useEffect)((() => {
        ue.journalOpen && Ve(!0)
      }), [ue.journalOpen]);
      const [Fe, Ze] = (0, ye.useState)(null), [je, Ke] = (0, ye.useState)(null), [ze, We] = (0, ye.useState)(null), ke = (0, ye.useMemo)((() => ({
        hint: He,
        journalRef: Ze,
        placementCardRef: Ke,
        buildRef: We
      })), [He]), De = "plot" === me[0] && "own" === me[5], Je = Re && !de && De ? {
        onSkip: Ne.skip
      } : null;
      return (0, ne.jsxs)(Se.Provider, {
        value: ke,
        children: [Ye, "openJournal" === He && null !== Fe && (0, ne.jsx)(QP, {
          target: Fe,
          placement: "left",
          spotlight: Je,
          children: Re ? xe("plotsGame:guideOpenJournal") : xe("plotsGame:guideOpenJournalKeys", {
            key: (0, se.r)(Ue)
          })
        }), "placeSpot" === He && null !== je && (0, ne.jsxs)(ne.Fragment, {
          children: [Re && (0, ne.jsx)(hP, {}), (0, ne.jsx)(QP, {
            target: je,
            placement: "top",
            children: xe(Re ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === He && null !== ze && null !== je && (0, ne.jsx)(QP, {
          target: Re ? ze : je,
          placement: "top",
          children: xe(Re ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === He && null !== he && (0, ne.jsx)(LP, {
          progress: he,
          guide: Ne
        }), Xe && null !== Fe && (0, ne.jsx)(QP, {
          target: Fe,
          placement: "left",
          children: xe("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var sN = Ne(66031),
      QN = Ne(66040);
    class xN {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.localPlayerId = Pe, this.nextCell = Ne, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ee => {
          this.hand = ee
        }
      }
      afterRender(ee) {
        const Pe = this.hand;
        if (null === Pe) return;
        const Ne = this.nextCell.get();
        if (null === Ne) return void(0, sN.h)(Pe, !0);
        const Me = (0, QN.c)(Pe, ee, this.api.getPositionView(this.localPlayerId), Ne, 1, 40);
        null !== Me && (0, sN.d)(Pe, Math.round(100 * Me.x) / 100, Math.round(100 * Me.y) / 100)
      }
    }
    var RN = Ne(1974),
      LN = Ne(7031),
      mN = Ne(1159);
    const hN = {
        farm_hut: Ne.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Ne.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Ne.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Ne.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Ne.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Ne.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Ne.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Ne.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Ne.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Ne.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Ne.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Ne.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      uN = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      HN = ["market_stand", "rusticHome_tent", "farm_hut"].map((ee => ({
        id: ee,
        blocks: Oe(ee, 0).cells.length
      }))).sort(((ee, Pe) => ee.blocks - Pe.blocks)).map(((ee, Pe) => ({
        ...ee,
        effortKey: uN[Pe]
      })));

    function XN(ee) {
      let {
        onBuild: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qe.D)();
      return (0, ne.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, ne.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, ne.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Ne("plotsGame:guidePickTitle")
          }), (0, ne.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, ne.jsx)("img", {
              src: YP,
              alt: "",
              draggable: !1
            }), Ne("plotsGame:guidePickNote")]
          }), (0, ne.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: HN.map((ee => {
              let {
                id: Me,
                blocks: qe,
                effortKey: ye
              } = ee;
              return (0, ne.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, ne.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Pe(Me)
                  },
                  children: (0, ne.jsx)("img", {
                    src: hN[Me],
                    alt: "",
                    draggable: !1
                  })
                }), (0, ne.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, ne.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, ne.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Ne(We(Me).displayName.translationKey)
                    }), (0, ne.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Ne(ye)
                    }), (0, ne.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Ne("plotsGame:journalBlocks", {
                        blocks: String(qe)
                      })
                    })]
                  }), (0, ne.jsx)(RN.m, {
                    onClick: () => {
                      Pe(Me)
                    },
                    children: Ne("plotsGame:placementBuild")
                  })]
                })]
              }, Me)
            }))
          })]
        })
      })
    }

    function dN(ee) {
      let {
        direction: Pe,
        disabled: Ne,
        onTurn: Me
      } = ee;
      const {
        t: qe
      } = (0, Qe.D)();
      return (0, ne.jsx)("div", {
        className: Re()("PlotsJournalArrow", Pe),
        children: (0, ne.jsx)(RN.e, {
          disabled: Ne,
          ariaLabel: qe("Forward" === Pe ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Me(Pe)
          },
          children: (0, ne.jsx)(ue.b, {
            name: "angle-up"
          })
        })
      })
    }
    var VN = Ne(5718);
    const FN = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function SN(ee) {
      let {
        page: Pe,
        building: Ne,
        onBuild: Me,
        onPutAway: qe
      } = ee;
      const {
        t: ye
      } = (0, Qe.D)(), {
        displayName: Ye,
        tier: te
      } = We(Pe.id), le = Oe(Pe.id, 0).cells.length, se = "locked" === Pe.state, xe = Ne ? RN.e : RN.m;
      return (0, ne.jsxs)("article", {
        className: Re()("PlotsJournalPage", {
          Locked: se
        }),
        children: [(0, ne.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: ye(Ye.translationKey)
        }), (0, ne.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [ye(FN[te]), " \xb7 ", ye("plotsGame:journalBlocks", {
            blocks: String(le)
          })]
        }), (0, ne.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [ze.map((ee => (0, ne.jsx)("img", {
            className: Re()({
              Shown: ee === Pe.id
            }),
            src: hN[ee],
            alt: "",
            draggable: !1
          }, ee))), "completed" === Pe.state && (0, ne.jsx)("span", {
            className: "PlotsJournalStamp",
            children: ye("plotsGame:journalBuilt")
          }), se && (0, ne.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, ne.jsx)(ue.b, {
              name: "lock"
            })
          })]
        }), null !== Pe.note && (0, ne.jsx)("p", {
          className: "PlotsJournalNote",
          children: ye(Pe.note)
        }), (0, ne.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Pe.state && (0, ne.jsx)("p", {
            className: "PlotsJournalHint",
            children: ye("plotsGame:journalLocked", {
              name: ye(We(Pe.unlockedBy).displayName.translationKey)
            })
          }), Pe.active && (0, ne.jsxs)(ne.Fragment, {
            children: [(0, ne.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: ye("plotsGame:journalBuilding")
            }), (0, ne.jsx)(RN.i, {
              onClick: qe,
              children: ye("plotsGame:journalPutAway")
            })]
          }), !se && !Pe.active && (0, ne.jsx)(xe, {
            onClick: () => {
              Me(Pe.id)
            },
            children: ye("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function ZN(ee) {
      let {
        className: Pe,
        page: Ne,
        hidden: Me,
        building: qe,
        journal: Ye
      } = ee;
      const te = (0, ye.useRef)(null);
      return (0, VN.c)(te, Me), (0, ne.jsxs)("div", {
        ref: te,
        className: Re()("PlotsJournalSide", Pe),
        children: [void 0 !== Ne && (0, ne.jsx)(SN, {
          page: Ne,
          building: qe,
          onBuild: Ye.build,
          onPutAway: Ye.putAway
        }), void 0 === Ne && (0, ne.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var jN = Ne(2608);

    function KN(ee) {
      return Math.cos((0, jN.m)(ee))
    }

    function zN(ee) {
      return (0, jN.E)(Math.acos(zP.c.clamp(ee, -1, 1)))
    }

    function WN(ee, Pe, Ne, Me, qe) {
      const ye = Math.abs(Pe - ee),
        Ye = (0, jN.E)(qe / (Ne * Math.abs(Math.sin((0, jN.m)(ee))))),
        te = 450 * Math.min(1, ye / Me),
        le = Ye > 0 ? 3 * ye / Ye : 1 / 0;
      return Math.round(Math.max(120, Math.min(te, le)))
    }
    class kN {
      constructor() {
        this.samples = []
      }
      add(ee, Pe) {
        for (this.samples.push({
            x: ee,
            at: Pe
          }); Pe - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ee = this.samples[0],
          Pe = this.samples[this.samples.length - 1];
        return Pe.at > ee.at ? (Pe.x - ee.x) / (Pe.at - ee.at) : 0
      }
    }
    var DN = Ne(4803);

    function JN(ee) {
      return zN(new DOMMatrixReadOnly(getComputedStyle(ee).transform).m11)
    }

    function vN(ee, Pe) {
      ee.style.transform = `rotateY(${-Pe}deg)`, ee.classList.add("Turning")
    }

    function pN(ee, Pe, Ne) {
      const [Me, qe] = (0, ye.useState)(Ne), Ye = (0, ye.useRef)(null), te = (0, ye.useRef)(null), le = (0, ye.useRef)({
        Forward: null,
        Back: null
      }), se = Pe ? 2 : 1, Qe = Pe ? 180 : 90, xe = Me - Me % se, Re = xe > 0, Le = xe + se < ee, me = (0, ye.useCallback)((() => {
        const ee = te.current;
        return null === ee ? xe : (te.current = null, ee.animation.cancel(), (Pe = le.current[ee.direction]).style.transform = "", Pe.classList.remove("Turning"), null === ee.next ? xe : (qe(ee.next), ee.next));
        var Pe
      }), [xe]), he = (0, ye.useCallback)(((ee, Pe, Ne, Me) => {
        const qe = le.current[ee],
          ye = JN(qe),
          Ye = Pe === ("Forward" === ee) ? Qe : 0;
        vN(qe, Ye);
        const xe = qe.animate([{
          transform: `rotateY(${-ye}deg)`
        }, {
          transform: `rotateY(${-Ye}deg)`
        }], {
          duration: (0, DN.b)() ? 0 : WN(ye, Ye, qe.offsetWidth, Qe, Ye > ye ? -Ne : Ne),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        te.current = {
          direction: ee,
          animation: xe,
          next: Pe ? Me + ("Forward" === ee ? se : -se) : null
        }, xe.onfinish = () => {
          var ee;
          (null === (ee = te.current) || void 0 === ee ? void 0 : ee.animation) === xe && me()
        }
      }), [se, Qe, me]), ue = (0, ye.useCallback)((Pe => {
        if (null !== Ye.current) return;
        const Ne = me();
        ("Forward" === Pe ? Ne + se < ee : Ne > 0) && he(Pe, !0, 0, Ne)
      }), [me, he, se, ee]);
      (0, ye.useEffect)((() => () => {
        var ee;
        null === (ee = te.current) || void 0 === ee || ee.animation.cancel()
      }), []), (0, ye.useEffect)((() => {
        const ee = ee => {
          var Pe;
          ee.pointerId !== (null === (Pe = Ye.current) || void 0 === Pe ? void 0 : Pe.pointerId) || Ye.current.following || (Ye.current = null)
        };
        return window.addEventListener("pointerup", ee), () => {
          window.removeEventListener("pointerup", ee)
        }
      }), []);
      const He = (ee, Pe, Ne) => {
          const Me = function(ee, Pe, Ne, Me) {
            return (ee < 0 ? Ne : Me) ? zP.c.clampAbs(ee, Pe) : Math.sign(ee) * Pe * (1 - 1 / (.55 * Math.abs(ee) / Pe + 1))
          }(ee.base + Ne, se * ee.width, Le, Re);
          return "Forward" === Pe ? Math.min(Me, 0) : Math.max(Me, 0)
        },
        Xe = (ee, Pe) => {
          const Ne = Ye.current;
          if (Ye.current = null, null === Ne.direction) return;
          Ne.speed.add(ee, Pe);
          const Me = Ne.speed.get(),
            qe = He(Ne, Ne.direction, ee - Ne.x);
          he(Ne.direction, null !== function(ee, Pe, Ne, Me, qe) {
            if (Math.abs(Pe) >= .3 ? Math.sign(Pe) !== Math.sign(ee) : Math.abs(ee) < .5 * Ne) return null;
            const ye = ee < 0 ? "Forward" : "Back";
            return ("Forward" === ye ? Me : qe) ? ye : null
          }(qe, Me, se * Ne.width, Le, Re), Me, xe)
        },
        de = {
          onPointerDown: ee => {
            var Pe;
            if (!ee.isPrimary || 0 !== ee.button || null !== te.current && null !== ee.target.closest("button")) return;
            const Ne = new kN;
            Ne.add(ee.clientX, ee.timeStamp);
            const Me = le.current.Forward.offsetWidth,
              qe = te.current;
            te.current = null;
            let ye = 0;
            if (null !== qe) {
              const Pe = le.current[qe.direction],
                Ne = JN(Pe);
              qe.animation.cancel(), vN(Pe, Ne), ye = function(ee, Pe, Ne, Me) {
                return (ee < 0 ? Ne : Me) ? ee : Math.sign(ee) * Pe * (1 / (1 - Math.min(Math.abs(ee) / Pe, .99)) - 1) / .55
              }(function(ee, Pe, Ne, Me) {
                return Ne * (KN(Pe) - KN("Forward" === ee ? 0 : Me))
              }(qe.direction, Ne, Me, Qe), se * Me, Le, Re), ee.currentTarget.setPointerCapture(ee.pointerId)
            }
            Ye.current = {
              pointerId: ee.pointerId,
              x: ee.clientX,
              y: ee.clientY,
              base: ye,
              width: Me,
              following: null !== qe,
              direction: null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.direction) && void 0 !== Pe ? Pe : null,
              speed: Ne
            }
          },
          onPointerMove: ee => {
            const Pe = Ye.current;
            if (null === Pe || ee.pointerId !== Pe.pointerId) return;
            if (0 === ee.buttons) return void Xe(ee.clientX, ee.timeStamp);
            const Ne = ee.clientX - Pe.x;
            !Pe.following && function(ee, Pe) {
              return Math.abs(ee) > 8 && Math.abs(ee) > Math.abs(Pe)
            }(Ne, ee.clientY - Pe.y) && (Pe.following = !0, Pe.direction = Ne < 0 ? "Forward" : "Back", ee.currentTarget.setPointerCapture(ee.pointerId)), null !== Pe.direction && (Pe.speed.add(ee.clientX, ee.timeStamp), vN(le.current[Pe.direction], function(ee, Pe, Ne, Me) {
              const qe = Ne * KN("Forward" === ee ? 0 : Me) + Pe;
              return zP.c.clamp(zN(qe / Ne), 0, Me)
            }(Pe.direction, He(Pe, Pe.direction, Ne), Pe.width, Qe)))
          },
          onPointerUp: ee => {
            var Pe;
            ee.pointerId === (null === (Pe = Ye.current) || void 0 === Pe ? void 0 : Pe.pointerId) && Xe(ee.clientX, ee.timeStamp)
          },
          onPointerCancel: ee => {
            const Pe = Ye.current;
            ee.pointerId === (null === Pe || void 0 === Pe ? void 0 : Pe.pointerId) && (Ye.current = null, null !== Pe.direction && he(Pe.direction, !1, 0, xe))
          }
        };
      return {
        first: xe,
        step: se,
        canGoBack: Re,
        canGoForward: Le,
        turnPage: ue,
        leaves: le,
        pagesHandlers: de
      }
    }

    function AN(ee, Pe) {
      return ee > Pe && ee >= 600
    }

    function nN(ee) {
      let {
        journal: Pe,
        hud: Ne,
        guide: Me
      } = ee;
      const {
        t: qe
      } = (0, Qe.D)(), te = (0, le.k)(pe, Pe.getPages()), se = (0, le.k)(NP, Ne.getGuide()), xe = te.find((ee => ee.active)), Le = (me = se, he = void 0 === xe ? null : xe.id, "active" === me[0] && null === he);
      var me, he;
      const ue = (0, mN.l)(AN),
        {
          first: He,
          step: Xe,
          canGoBack: Fe,
          canGoForward: Se,
          turnPage: Ze,
          leaves: je,
          pagesHandlers: Ke
        } = pN(te.length, ue, (() => function(ee) {
          const Pe = ee.findIndex((ee => ee.active));
          return -1 !== Pe ? Pe : Math.max(0, ee.findIndex((ee => "open" === ee.state)))
        }(te)));
      (0, ye.useEffect)((() => {
        Pe.onOpened()
      }), [Pe]), (0, de.d)((ee => !Le && ("ArrowLeft" === ee.code || "ArrowRight" === ee.code) && !(0, Ve.isTypingInInput)()), (ee => {
        ee.stopPropagation(), Ze("ArrowLeft" === ee.code ? "Back" : "Forward")
      }));
      const ze = void 0 !== xe,
        We = (ee, Ne, Me) => (0, ne.jsx)(ZN, {
          className: ee,
          page: Ne >= 0 && Ne < te.length ? te[Ne] : void 0,
          hidden: Me,
          building: ze,
          journal: Pe
        });
      return (0, ne.jsx)(LN.c, {
        close: Ye.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, ne.jsxs)("section", {
          className: Re()("PlotsJournal", {
            Spread: ue
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": qe("plotsGame:journalTitle"),
          children: [(0, ne.jsx)(RN.l, {
            className: "PlotsJournalClose",
            onClick: Ye.o
          }), "active" === se[0] && (0, ne.jsx)(sP, {
            className: "PlotsJournalGuideSkip",
            onSkip: Me.skip
          }), Le && (0, ne.jsx)(XN, {
            onBuild: Pe.build
          }), !Le && (0, ne.jsx)(dN, {
            direction: "Back",
            disabled: !Fe,
            onTurn: Ze
          }), (0, ne.jsx)("div", {
            hidden: Le,
            className: "PlotsJournalBookPages",
            ...Ke,
            children: (0, ne.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [ue && We("Left", He - 2, !0), We("Right", He + 2 * Xe - 1, !0), (0, ne.jsxs)("div", {
                ref: ee => {
                  je.current.Back = ee
                },
                className: "PlotsJournalLeaf Back",
                children: [We("Recto", He - 1, !0), ue && We("Verso", He, !1)]
              }), (0, ne.jsxs)("div", {
                ref: ee => {
                  je.current.Forward = ee
                },
                className: "PlotsJournalLeaf Forward",
                children: [We("Recto", He + Xe - 1, !1), ue && We("Verso", He + Xe, !0)]
              })]
            })
          }), !Le && (0, ne.jsx)(dN, {
            direction: "Forward",
            disabled: !Se,
            onTurn: Ze
          })]
        })
      })
    }

    function UN(ee, Pe, Ne, Me, qe) {
      const ye = Math.hypot(...Pe.dir);
      if (!Number.isFinite(ye) || 0 === ye) return -1;
      const {
        from: Ye,
        reach: te,
        solid: le
      } = Pe, se = [Pe.dir[0] / ye, Pe.dir[1] / ye, Pe.dir[2] / ye], Qe = null === le ? te : Math.min(te, function(ee, Pe, Ne) {
        const Me = wN(ee, Pe, Ne);
        if (Me !== 1 / 0) return Me;
        return (Ne[0] + .5 - ee[0]) * Pe[0] + (Ne[1] + .5 - ee[1]) * Pe[1] + (Ne[2] + .5 - ee[2]) * Pe[2]
      }(Ye, se, le) + .75);
      let xe = -1,
        Re = 1 / 0,
        Le = 1 / 0;
      for (let me = 0; me < ee.length; me += 4) {
        const Pe = [ee[me], ee[me + 1], ee[me + 2]],
          ye = qe(me) ? te : Qe;
        let le = -1,
          he = wN(Ye, se, Pe);
        if (he > ye) {
          const ee = [Pe[0] + .5 - Ye[0], Pe[1] + .5 - Ye[1], Pe[2] + .5 - Ye[2]];
          if (he = ee[0] * se[0] + ee[1] * se[1] + ee[2] * se[2], he <= 0 || he > ye) continue;
          if (le = Math.hypot(ee[0] - he * se[0], ee[1] - he * se[1], ee[2] - he * se[2]), le > .7 || !Me(me)) continue
        }(le < Re || le === Re && he < Le) && Ne(me) && (xe = me, Re = le, Le = he)
      }
      return xe
    }

    function wN(ee, Pe, Ne) {
      let Me = 0,
        qe = 1 / 0;
      for (let ye = 0; ye < 3; ye++) {
        const Ye = Ne[ye] - ee[ye];
        if (0 === Pe[ye]) {
          if (Ye > 0 || Ye + 1 < 0) return 1 / 0;
          continue
        }
        const te = Ye / Pe[ye],
          le = (Ye + 1) / Pe[ye];
        Me = Math.max(Me, Math.min(te, le)), qe = Math.min(qe, Math.max(te, le))
      }
      return Me <= qe ? Me : 1 / 0
    }
    var EN = Ne(42261),
      TN = Ne(45348),
      oN = Ne(65850);
    const gN = [1, 1, 1];
    class GN {
      constructor(ee) {
        this.api = ee, this.meshes = null, this.shown = null
      }
      show(ee) {
        if (!(0, EN.i)(ee, this.shown))
          if (this.shown = null === ee ? null : [ee[0], ee[1], ee[2]], null !== this.meshes)
            for (const Pe of this.meshes) this.api.setGameMesh(Pe, null === ee ? {
              visible: !1
            } : {
              anchor: ee,
              visible: !0
            });
          else if (null !== ee) {
          const Pe = [TN.e, TN.e, TN.e, 0, 0, 0];
          this.meshes = [this.build([Pe], TN.i, ee), this.build((0, TN.d)(), TN.p, ee)]
        }
      }
      dispose() {
        for (const Pe of null !== (ee = this.meshes) && void 0 !== ee ? ee : []) {
          var ee;
          this.api.disposeGameMesh(Pe)
        }
        this.meshes = null, this.shown = null
      }
      build(ee, Pe, Ne) {
        return (0, oN.n)(this.api, ee, {
          rgb: gN,
          alpha: Pe,
          onTop: !0
        }, Ne)
      }
    }

    function rN(ee, Pe) {
      const Ne = gP.d.ZL / 2;
      return ee[0] < Pe[0] + Ne && ee[0] + 1 > Pe[0] - Ne && ee[1] < Pe[1] + gP.d.jL && ee[1] + 1 > Pe[1] && ee[2] < Pe[2] + Ne && ee[2] + 1 > Pe[2] - Ne
    }

    function BN(ee, Pe) {
      return ee.getClientOption(Pe, "blockReach") + 1
    }
    class CN {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.localPlayerId = Pe, this.foreseen = Ne, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ee) {
        this.cells = ee
      }
      playerMoved() {
        return fN(this.api.getPositionView(this.localPlayerId)).some(((ee, Pe) => ee !== this.playerCells[Pe]))
      }
      JL(ee) {
        const Pe = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...fN(Pe)), this.next = this.pickFrom(null === ee ? [Pe[0], Pe[1] + 1, Pe[2]] : (0, EN.e)(ee), (() => !1)), this.next
      }
      pickFrom(ee, Pe) {
        const Ne = this.api.getPositionView(this.localPlayerId),
          Me = [Ne[0], Ne[1] + gP.d.jL * gP.d.playerEyeToHeightRatio, Ne[2]],
          qe = BN(this.api, this.localPlayerId),
          {
            cells: ye
          } = this,
          Ye = ee => [ye[ee], ye[ee + 1], ye[ee + 2]],
          te = function(ee, Pe, Ne, Me, qe, ye) {
            let Ye = -1,
              te = -1,
              le = 1 / 0;
            for (let se = 0; se < ee.length; se += Pe) {
              const Pe = (ye(se) ? 2 : 0) + (Me(se) ? 1 : 0);
              if (Pe < te || qe(se)) continue;
              const Qe = (ee[se] + .5 - Ne[0]) ** 2 + (ee[se + 1] + .5 - Ne[1]) ** 2 + (ee[se + 2] + .5 - Ne[2]) ** 2;
              (Pe > te || Qe < le) && (Ye = se, te = Pe, le = Qe)
            }
            return Ye
          }(ye, 4, ee, (ee => 1 === ye[ee + 3]), (ee => {
            const Me = Ye(ee);
            return rN(Me, Ne) || this.foreseen.has(Me.join()) || Pe(Me)
          }), (ee => function(ee, Pe, Ne) {
            return (Pe[0] + .5 - ee[0]) ** 2 + (Pe[1] + .5 - ee[1]) ** 2 + (Pe[2] + .5 - ee[2]) ** 2 <= Ne ** 2
          }(Me, Ye(ee), qe)));
        return -1 === te ? null : Ye(te)
      }
    }

    function fN(ee) {
      let [Pe, Ne, Me] = ee;
      const qe = gP.d.ZL / 2;
      return [Math.floor(Pe), Math.floor(Ne), Math.floor(Me), Math.floor(Pe - qe), Math.floor(Pe + qe), Math.floor(Ne + gP.d.jL), Math.floor(Me - qe), Math.floor(Me + qe)]
    }
    class IN {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.localPlayerId = Pe, this.pickNext = Ne, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ee) {
        const [Pe, , Ne] = ee.cameraDirection, Me = Math.hypot(Pe, Ne);
        Me > .001 && (this.heading = [Pe / Me, Ne / Me])
      }
      tapped(ee, Pe, Ne) {
        const Me = BN(this.api, this.localPlayerId),
          {
            origin: qe,
            direction: ye
          } = this.api.getActionRay(),
          Ye = [...qe],
          te = [
            [Ye, [Ye[0] + ye[0] * Me, Ye[1] + ye[1] * Me, Ye[2] + ye[2] * Me]]
          ];
        null !== ee && te.push([Ye, (0, EN.e)(ee)]), this.tap = {
          lines: te,
          next: Pe,
          ms: Ne
        }
      }
      filled(ee, Pe) {
        this.tap = null, this.turnFrom(ee, Pe), this.retry(Pe)
      }
      arrived(ee, Pe) {
        const {
          tap: Ne
        } = this;
        if (null === Ne || Pe - Ne.ms > 1500) return null;
        const Me = (0, EN.e)(ee);
        return (0, EN.i)(Ne.next, ee) || Ne.lines.some((ee => {
          let [Pe, Ne] = ee;
          return function(ee, Pe, Ne) {
            const Me = [Ne[0] - Pe[0], Ne[1] - Pe[1], Ne[2] - Pe[2]],
              qe = [ee[0] - Pe[0], ee[1] - Pe[1], ee[2] - Pe[2]],
              ye = Me[0] ** 2 + Me[1] ** 2 + Me[2] ** 2,
              Ye = 0 === ye ? 0 : Math.min(1, Math.max(0, (qe[0] * Me[0] + qe[1] * Me[1] + qe[2] * Me[2]) / ye));
            return Math.hypot(qe[0] - Me[0] * Ye, qe[1] - Me[1] * Ye, qe[2] - Me[2] * Ye)
          }(Me, Pe, Ne) <= .9
        })) ? (this.tap = null, this.turnFrom(ee, Pe), Ne.ms) : null
      }
      turnFrom(ee, Pe) {
        this.pending = {
          from: ee,
          ms: Pe,
          turnMs: Math.max(50, Math.min(250, Pe - this.lastFillMs))
        }, this.lastFillMs = Pe
      }
      retry(ee) {
        const {
          pending: Pe
        } = this;
        if (null === Pe) return;
        if (ee - Pe.ms > 1500) return void(this.pending = null);
        const Ne = this.pickNext((0, EN.e)(Pe.from), (ee => (0, EN.i)(ee, Pe.from)));
        if (null === Ne) return;
        this.pending = null;
        const {
          turning: Me
        } = this;
        if (null !== Me && ee < Me.endMs && (0, EN.i)(Me.to, Ne)) return;
        const qe = this.api.getActionRay().origin,
          ye = [Ne[0] + .5 - qe[0], Ne[1] + .5 - qe[1], Ne[2] + .5 - qe[2]],
          Ye = Math.hypot(ye[0], ye[2]);
        if (Ye < .3) {
          const ee = Math.max(Ye, .001);
          ye[0] = this.heading[0] * ee, ye[2] = this.heading[1] * ee
        }
        this.api.turnCamera(ye, Pe.turnMs), this.turning = {
          to: Ne,
          endMs: ee + Pe.turnMs
        }
      }
    }
    class iN {
      constructor(ee, Pe, Ne, Me) {
        this.api = ee, this.localPlayerId = Pe, this.juice = Ne, this.tracker = Me, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new GP(ee), this.meshes = new rP.l(ee), this.outline = new GN(ee), this.nextCell = new CN(ee, Pe, this.foreseen), this.turn = new IN(ee, Pe, ((ee, Pe) => this.nextCell.pickFrom(ee, Pe)))
      }
      qR(ee) {
        const Pe = "active" === ee[0] ? `${ee[1]}|${ee[3]}|${ee[4]}|${ee[5]}|${ee[6]}` : "";
        if ("active" !== ee[0]) "built" === ee[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Ne, Me, qe, ye] = ee;
          Pe !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Ne) : Ne === this.layerY ? this.burstUnlisted(Me) : Ne > this.layerY && this.finishLayer(Ne), this.layerY = Ne, this.layerCells.has(Ne) || this.layerCells.set(Ne, Me.filter(ON)), this.ghostCells = Me, this.palette = qe, this.occupiedCells = ye
        }
        Pe !== this.blueprint && (this.tracker.show("active" === ee[0] && ee[2] ? {
          id: ee[1],
          y: ee[4]
        } : null), this.blueprint = Pe, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ee => this.api.blockNameToBlockId(ee))), this.chunkWatch.watch([...this.ghostCells.filter(ON), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ee) {
        this.burstUnlisted([]), ee > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ee)
      }
      tR() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ee = performance.now();
        let Pe = !1;
        for (const [Me, qe] of this.foreseen) {
          var Ne;
          if (ee - qe > 1e3) this.foreseen.delete(Me), Pe = !0, (null === (Ne = this.lastFilled) || void 0 === Ne ? void 0 : Ne.join()) === Me && (this.lastFilled = this.lastSeenFilled)
        }(Pe || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ee) {
        const Pe = new Set;
        for (let qe = 0; qe < ee.length; qe += 4) Pe.add(`${ee[qe]},${ee[qe+1]},${ee[qe+2]}`);
        const Ne = [],
          {
            ghostCells: Me
          } = this;
        for (let qe = 0; qe < Me.length; qe += 4) {
          const ee = `${Me[qe]},${Me[qe+1]},${Me[qe+2]}`;
          !Pe.has(ee) && this.open.delete(ee) && Ne.push(this.filledCell(qe))
        }
        this.burst(Ne)
      }
      refresh() {
        const {
          ghostCells: ee,
          palette: Pe,
          occupiedCells: Ne
        } = this, Me = new rP.h, qe = new Set, ye = [], Ye = [];
        let te = 0;
        for (let le = 0; le < ee.length; le += 4) {
          const [Ne, se, Qe, xe] = [ee[le], ee[le + 1], ee[le + 2], ee[le + 3]], Re = this.api.getBlockId(Ne, se, Qe), Le = `${Ne},${se},${Qe}`, me = UP(this.blockIds[xe], Re);
          !me && wP(Re) ? Me.add(Ne, se, Qe, TP(Pe[xe]), rP.f, (0, oP.d)(Pe[xe])) : me ? this.open.has(Le) && ye.push(this.filledCell(le)) : Me.add(Ne, se, Qe, rP.e, rP.d), me || te++, !me && this.api.isBlockInLoadedChunk(Ne, se, Qe) && (qe.add(Le), Ye.push(Ne, se, Qe, wP(Re) ? 0 : 1))
        }
        this.open = qe, this.nextCell.setCells(Ye), this.tracker.update(this.layerY, this.topLayerY, te);
        for (let le = 0; le < Ne.length; le += 3) {
          const [ee, Pe, qe] = [Ne[le], Ne[le + 1], Ne[le + 2]];
          wP(this.api.getBlockId(ee, Pe, qe)) || Me.add(ee, Pe, qe, rP.e, rP.d)
        }
        this.meshes.show(Me.toArray()), this.burst(ye), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ee) {
        const Pe = performance.now(),
          Ne = [];
        for (const [qe, ye, Ye] of ee) {
          const ee = [qe, ye, Ye];
          this.lastSeenFilled = ee, this.foreseen.delete(ee.join()) || Ne.push(ee)
        }
        const Me = this.isHolding(Pe);
        for (const qe of Ne) {
          if (this.lastFilled = qe, Me && this.pressFilled) {
            this.turn.filled(qe, Pe);
            continue
          }
          const ee = this.turn.arrived(qe, Pe);
          if (null !== ee) {
            this.pressFilled = Me;
            for (const [Pe, Ne] of this.foreseen) Ne <= ee && this.foreseen.delete(Pe)
          }
        }
        this.juice.filled(ee)
      }
      showNext() {
        var ee;
        this.outline.show(null !== (ee = this.aimed) && void 0 !== ee ? ee : this.nextCell.JL(this.lastFilled))
      }
      afterRender(ee) {
        var Pe;
        this.turn.look(ee);
        const Ne = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Ne ? null : Ne.position), this.outline.show(null !== (Pe = this.aimed) && void 0 !== Pe ? Pe : this.nextCell.get())
      }
      isHolding(ee) {
        return null !== this.altMs && ee - this.altMs <= 500
      }
      attemptAltAction(ee) {
        const Pe = performance.now();
        if (this.isHolding(Pe) || (this.pressFilled = !1), this.altMs = Pe, this.pressFilled) return "preventPlacement";
        const Ne = this.findAimed(ee);
        if (null !== Ne) return this.foreseen.set(Ne.join(), Pe), this.lastFilled = Ne, this.aimed = null, this.showNext(), this.turn.filled(Ne, Pe), this.pressFilled = !0, "preventPlacement";
        {
          const Ne = this.nextCell.get();
          null !== Ne && this.turn.tapped(ee, Ne, Pe)
        }
      }
      holdPressOnEntity() {
        const ee = performance.now();
        this.pressFilled && this.isHolding(ee) && (this.altMs = ee)
      }
      findAimed(ee) {
        return function(ee, Pe, Ne, Me, qe, ye, Ye) {
          const te = ee.yE(Pe),
            le = null === te || null === ee.blockNameToBlockId(te.name, !0) ? null : te.name,
            se = ee.getPositionView(Pe),
            {
              origin: Qe,
              direction: xe
            } = ee.getActionRay(),
            Re = UN(Me, {
              from: Qe,
              dir: xe,
              reach: BN(ee, Pe),
              solid: Ne
            }, (Pe => {
              const Ne = [Me[Pe], Me[Pe + 1], Me[Pe + 2]];
              return !UP(qe[Me[Pe + 3]], ee.getBlockId(...Ne)) && !Ye.has(Ne.join()) && ee.isBlockInLoadedChunk(...Ne) && !rN(Ne, se)
            }), (ee => null === le || le === EP(qe[Me[ee + 3]])), (ee => null !== ye && Me[ee] === ye[0] && Me[ee + 1] === ye[1] && Me[ee + 2] === ye[2]));
          return -1 === Re ? null : [Me[Re], Me[Re + 1], Me[Re + 2]]
        }(this.api, this.localPlayerId, ee, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ee) {
        const {
          ghostCells: Pe
        } = this, [Ne, Me, qe] = TP(this.palette[Pe[ee + 3]]);
        return [Pe[ee], Pe[ee + 1], Pe[ee + 2], Ne, Me, qe]
      }
    }

    function ON(ee, Pe) {
      return Pe % 4 !== 3
    }
    class cN {
      constructor(ee) {
        this.api = ee, this.sent = !1
      }
      tR() {
        this.sent || te.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var aN = Ne(3955),
      bN = Ne(65841);

    function eM(ee, Pe, Ne) {
      const Me = [255 * ee, 255 * Pe, 255 * Ne],
        [qe, ye, Ye] = Me.map((ee => ee + .4 * (255 - ee)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / bN.e,
        maxLifeTime: .55 / bN.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * bN.e * bN.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Me, 1],
          maxColor: [qe, ye, Ye, 1]
        }, {
          timeFraction: 1,
          minColor: [...Me, 0],
          maxColor: [qe, ye, Ye, 0]
        }],
        blendMode: aN.i.Standard
      }
    }
    const PM = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / bN.e,
      maxLifeTime: .9 / bN.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * bN.e * bN.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: aN.i.OneOne
    };
    class NM {
      constructor(ee, Pe) {
        this.api = ee, this.localPlayerId = Pe, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ee) {
        if (this.api.particlesEnabled())
          for (const [Pe, Ne, Me, qe, ye, Ye] of ee.slice(0, 3)) {
            const ee = `${qe},${ye},${Ye}`;
            let te = this.chips.get(ee);
            void 0 === te && (te = this.api.createParticles(eM(qe, ye, Ye), {
              pos: [Pe + .5, Ne + .5, Me + .5]
            }), this.chips.set(ee, te));
            for (let Pe = 0; Pe < 8; Pe++) this.setPoint(Pe, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            te.emitPoints([Pe + .5, Ne + .5, Me + .5], this.points, 8)
          }
      }
      layerDone(ee) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Pe = ee.length / 3;
        if (0 === Pe || !this.api.particlesEnabled()) return;
        const Ne = Math.min(Pe, 48),
          [Me, qe, ye] = [ee[0] + .5, ee[1] + 1, ee[2] + .5];
        let Ye = 0;
        for (let te = 0; te < Ne; te++) {
          const le = 3 * Math.floor(te * Pe / Ne);
          for (let Pe = 0; Pe < 2; Pe++) this.setPoint(Ye++, ee[le] + Math.random() - Me, ee[le + 1] + 1 - qe, ee[le + 2] + Math.random() - ye, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(PM, {
          pos: [Me, qe, ye]
        }), this.sparkles.emitPoints([Me, qe, ye], this.points, Ye)
      }
      dispose() {
        var ee;
        for (const Pe of this.chips.values()) Pe.stop();
        this.chips.clear(), null === (ee = this.sparkles) || void 0 === ee || ee.stop(), this.sparkles = null
      }
      setPoint(ee, Pe, Ne, Me, qe) {
        const ye = 4 * ee;
        this.points[ye] = Pe, this.points[ye + 1] = Ne, this.points[ye + 2] = Me, this.points[ye + 3] = qe
      }
    }
    const MM = "SpecialAction1",
      qM = "KeyY",
      yM = "KeyX";

    function YM(ee) {
      let {
        placement: Pe
      } = ee;
      const Ne = (0, le.k)(iP, Pe.getView()),
        {
          t: Me
        } = (0, Qe.D)(),
        {
          isTouchScreen: qe
        } = (0, te.m)(["isTouchScreen"]),
        Ye = (0, ye.useContext)(Se),
        xe = null !== Ne,
        me = xe && !Ne.blocked && !Ne.waiting;
      if ((0, de.d)((ee => xe && !ee.repeat && !(0, Ve.isTypingInInput)() && !(0, Le.r)() && !qe), (ee => {
          const Ne = function(ee, Pe, Ne) {
            if (ee === yM) return Pe.stop;
            if (ee === qM) return Ne ? Pe.build : lM;
            return se.D[MM].includes(ee) ? Pe.rotate : null
          }(ee.code, Pe, me);
          null !== Ne && (ee.stopPropagation(), Ne())
        })), !xe) return null;
      let ue = qe ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Ne.blocked ? ue = "plotsGame:placementOffPlot" : Ne.toClear > 0 ? ue = "plotsGame:placementClear" : "placeSpot" !== Ye.hint && "placeBuild" !== Ye.hint || (ue = null), (0, ne.jsx)(he.f, {
        placement: "bottom",
        children: (0, ne.jsxs)("div", {
          ref: Ye.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, ne.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Me(We(Ne.id).displayName.translationKey)
          }), null !== ue && (0, ne.jsx)("div", {
            className: Re()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Ne.refusals > 0
            }),
            children: Me(ue)
          }, Ne.refusals), (0, ne.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, ne.jsxs)(RN.e, {
              onClick: Pe.rotate,
              children: [(0, ne.jsx)(tM, {
                noaAction: MM
              }), Me("plotsGame:placementRotate")]
            }), (0, ne.jsxs)(RN.R, {
              onClick: Pe.stop,
              children: [(0, ne.jsx)(tM, {
                keyCode: yM
              }), Me("general:cancel")]
            }), (0, ne.jsx)("span", {
              ref: Ye.buildRef,
              className: Re()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Ye.hint && me && qe
              }),
              children: (0, ne.jsxs)(RN.m, {
                disabled: !me,
                onClick: Pe.build,
                children: [(0, ne.jsx)(tM, {
                  keyCode: qM
                }), Me("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function tM(ee) {
      return (0, ne.jsx)(Xe.e, {
        className: "PlotsPlacementKey",
        ...ee
      })
    }

    function lM() {}
    var sM = Ne(4205),
      QM = Ne(42034),
      xM = Ne(2705),
      RM = Ne(1600);
    const LM = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function mM(ee) {
      let {
        hud: Pe
      } = ee;
      const Ne = (0, le.k)(PP, Pe.getPlot()),
        [Me, qe] = (0, ye.useState)(null),
        Ye = (0, QM.D)(Me);
      if ("none" === Ne[0]) return null;
      const [, te, se, Qe, xe, Le] = Ne;
      return (0, ne.jsx)("div", {
        className: Re()("PlotsPlotBannerContainer", {
          Below: Ye
        }),
        children: (0, ne.jsx)(hM, {
          plotX: te,
          plotZ: se,
          ownerName: Qe,
          ownerId: xe,
          relation: Le,
          plaqueRef: qe
        }, `${te},${se}`)
      })
    }

    function hM(ee) {
      var Pe, Ne;
      let {
        plotX: Me,
        plotZ: qe,
        ownerName: ye,
        ownerId: Ye,
        relation: te,
        plaqueRef: le
      } = ee;
      const {
        t: se
      } = (0, Qe.D)(), xe = (0, xM.m)("hiddenPlayerNames"), Le = (0, xM.m)("players"), me = null === Ye ? null : null !== (Pe = null === (Ne = Le.byId[Ye]) || void 0 === Ne ? void 0 : Ne.cosmetics) && void 0 !== Pe ? Pe : null, he = se("plotsGame:plotBannerCoords", {
        x: Me,
        z: qe
      }), He = "own" === te || null !== ye;
      return (0, ne.jsxs)("div", {
        ref: le,
        className: Re()("PlotsPlotBanner", {
          Own: "own" === te,
          Shared: "shared" === te
        }),
        role: "status",
        children: [(0, ne.jsxs)("span", {
          className: Re()("PlotsPlotBannerSeal", {
            Face: null !== me
          }),
          children: [null !== me && (0, ne.jsx)(sM.e, {
            cosmetics: me
          }), null === me && (0, ne.jsx)(ue.b, {
            name: LM[te]
          })]
        }), (0, ne.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, ne.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === te && se("plotsGame:plotBannerYours"), "own" !== te && null !== ye && se("plotsGame:plotBannerOwner", {
              name: (0, RM.g)(ye, xe)
            }), !He && he]
          }), He && (0, ne.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [he, "shared" === te && (0, ne.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: se("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const uM = function(ee, Pe, Ne, Me) {
      let {
        localPlayerId: qe
      } = Me;
      const te = new qP;
      let le = null,
        se = null,
        Qe = null,
        xe = null,
        Re = null,
        Le = null;
      const me = [];
      return {
        onCreate: ee => {
          le = new NM(ee, qe);
          const Pe = new eP;
          se = new iN(ee, qe, le, Pe), Qe = new cP(ee, qe), xe = new Ae(ee, Qe), Re = new xN(ee, qe, se.nextCell), Le = new cN(ee), me.push((0, Ye.P)((0, ye.createElement)(lN, {
            hud: te,
            guide: Re,
            tracker: Pe,
            placement: Qe
          }, (0, ye.createElement)(mM, {
            hud: te
          }), (0, ye.createElement)(we, {
            journal: xe
          }), (0, ye.createElement)(MN, {
            placement: Qe
          }), (0, ye.createElement)(YM, {
            placement: Qe
          })), {
            content: (0, ye.createElement)(nN, {
              journal: xe,
              hud: te,
              guide: Re
            })
          }))
        },
        tR: () => {
          Le.tR(), se.tR(), Qe.tR(), xe.tR()
        },
        onPlayerAttemptAltAction: (ee, Pe, Ne, Me, qe, ye) => {
          if (null !== ye) return void se.holdPressOnEntity();
          const Ye = void 0 === Pe ? null : [Pe, Ne, Me];
          return se.attemptAltAction(Ye)
        },
        onPlayerClickUp: () => {
          se.endPress()
        },
        onAfterRender: (ee, Pe) => {
          Qe.afterRender(Pe), se.afterRender(Pe), Re.afterRender(Pe)
        },
        onClose: () => {
          for (const ee of me) ee();
          le.dispose(), se.dispose(), Qe.dispose(), le = null, se = null, Qe = null, xe = null, Re = null, Le = null
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          if ("plotsPlot" === ee) te.receivePlot(Pe);
          else if ("plotsBlueprint" === ee) {
            const ee = Pe;
            se.qR(ee), Qe.qR(ee)
          } else "plotsJournal" === ee ? xe.qR(Pe) : "plotsJournalOpen" === ee ? xe.openFromServer(Pe) : "plotsPreviewEnd" === ee ? Qe.endFromServer() : "plotsGuide" === ee ? te.receiveGuide(Pe) : "plotsGuideDone" === ee && te.receiveGuideDone()
        }
      }
    }
  },
  65841: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      f: () => ye
    });
    const Me = 1 / .6,
      qe = {
        kind: "smokePuff"
      };
    class ye {
      constructor(ee, Pe, Ne) {
        this.style = ee, this.capacity = Pe, this.half = Ne, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ee, Pe, Ne) {
        var Me;
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ne === this.lastFrame) return !1;
        if (this.lastFrame = Ne, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ye = null !== (Me = this.particles) && void 0 !== Me ? Me : this.make(ee, Pe, Ne);
        return ye && (ye.moveTo(Pe, this.half), ye.emit(qe)), !0
      }
      make(ee, Pe, Ne) {
        if (Ne - this.failedFrame < this.retryFrames && Ne >= this.failedFrame) return null;
        const ye = ee.createParticles(function(ee, Pe) {
          var Ne;
          const [
            [ye, Ye, te],
            [le, se, Qe]
          ] = ee.colours, [xe, Re] = "number" === typeof ee.alpha ? [ee.alpha, ee.alpha] : ee.alpha, Le = {
            minColor: [ye, Ye, te, xe],
            maxColor: [le, se, Qe, Re]
          }, me = [{
            timeFraction: 0,
            ...Le
          }];
          return ee.hold && me.push({
            timeFraction: ee.hold,
            ...Le
          }), me.push({
            timeFraction: 1,
            minColor: [ye, Ye, te, 0],
            maxColor: [le, se, Qe, 0]
          }), {
            texture: null !== (Ne = ee.texture) && void 0 !== Ne ? Ne : ee.soft ? qe : "square_particle",
            capacity: Pe,
            minLifeTime: ee.life[0] / Me,
            maxLifeTime: ee.life[1] / Me,
            minEmitPower: ee.power[0] * Me,
            maxEmitPower: ee.power[1] * Me,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * Me * Me, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: me,
            blendMode: ee.blendMode
          }
        }(this.style, this.capacity), {
          pos: Pe,
          half: this.half
        });
        return ye.isLive() ? (this.retryFrames = 0, this.particles = ye, ye) : (ye.dispose(), this.failedFrame = Ne, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42497: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => te,
      k: () => le
    });
    const Me = new Map,
      qe = [];

    function ye() {
      for (const ee of qe) ee()
    }

    function Ye(ee) {
      var Pe;
      return Me.set(ee, (null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : 0) + 1), ye(), () => {
        const Pe = Me.get(ee) - 1;
        0 === Pe ? Me.delete(ee) : Me.set(ee, Pe), ye()
      }
    }

    function te() {
      return [...Me.keys()]
    }

    function le(ee) {
      qe.push(ee)
    }
  },
  38635: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => ne,
      E: () => Ue,
      F: () => we,
      G: () => Ae,
      I: () => Ee,
      c: () => le,
      e: () => ke,
      h: () => te,
      j: () => pe,
      k: () => ze,
      n: () => Se,
      r: () => ve,
      v: () => Je,
      x: () => Ke
    });
    var Me = Ne(37);
    const qe = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ye = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ye = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      te = ye.filter((ee => "docsButton" !== ee)),
      le = Ye.filter((ee => "aiHelperButton" !== ee)),
      se = "codeEditorTutorials",
      Qe = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xe = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Re = null,
      Le = null;
    const me = new Set,
      he = new Set;
    let ue = null;
    const He = new Set,
      Xe = new Set;

    function de() {
      Xe.forEach((ee => {
        ee()
      }))
    }

    function Ve() {
      if (!Re) {
        const ee = Me.k.getItem(se);
        Re = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ee && null !== ee ? ee : {}
        }
      }
      return Re
    }

    function Fe(ee) {
      const Pe = Ve();
      Pe[ee] || (Re = {
        ...Pe,
        [ee]: !0
      }, Me.k.setItem(se, Re))
    }

    function Se(ee) {
      return "docsOverview" === ee ? ye : "aiHelperOverview" === ee ? Ye : Le ? qe[Le] : []
    }

    function Ze(ee) {
      return ("worldCodeButton" !== ee || !Ve().worldCodeIntroShown) && !He.has(ee)
    }

    function je(ee) {
      var Pe;
      return (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee ? ue.stepsDone : me
    }

    function Ke(ee, Pe) {
      if (! function(ee) {
          return ue ? ue.name === ee : "welcome" === ee
        }(ee) || !Ze(Pe) || je(ee).has(Pe)) return !1;
      if (ue) return !0;
      const Ne = Qe[Pe];
      return Ne ? !Ve()[Ne] || he.has(Pe) : !Ve()[xe[ee]]
    }

    function ze(ee) {
      var Pe;
      return null !== (Pe = Se(ee).find((Pe => Ke(ee, Pe)))) && void 0 !== Pe ? Pe : null
    }

    function We(ee) {
      var Pe;
      Fe(xe[ee]), (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee && (ue = null)
    }

    function ke(ee) {
      const Pe = (ue ? [ue.name] : ["welcome", "docsOverview"]).find((Pe => ze(Pe) === ee));
      if (!Pe) return;
      je(Pe).add(ee);
      const Ne = Qe[ee];
      Ne && (Fe(Ne), ue || he.add(ee)), null === ze(Pe) && We(Pe), de()
    }

    function De(ee, Pe) {
      const Ne = Se(ee),
        Me = je(ee);
      for (let qe = Ne.indexOf(Pe) - 1; qe >= 0; qe--)
        if (Me.has(Ne[qe]) && Ze(Ne[qe])) return Ne[qe];
      return null
    }

    function Je(ee, Pe) {
      return null !== De(ee, Pe)
    }

    function ve(ee, Pe) {
      const Ne = De(ee, Pe);
      Ne && (je(ee).delete(Ne), de())
    }

    function pe(ee) {
      We(ee), "welcome" === ee && Se("welcome").forEach((ee => {
        const Pe = Qe[ee];
        Pe && Fe(Pe)
      })), de()
    }

    function Ae(ee) {
      ue = {
        name: ee,
        stepsDone: new Set
      }, de()
    }

    function ne() {
      (ue || 0 !== me.size || 0 !== he.size) && (ue = null, me.clear(), he.clear(), de())
    }

    function Ue(ee, Pe) {
      const Ne = Pe ? ee : Le === ee ? null : Le;
      Ne !== Le && (Le = Ne, de())
    }

    function we(ee, Pe) {
      He.has(ee) === Pe && (Pe ? He.delete(ee) : He.add(ee), de())
    }

    function Ee(ee) {
      return Xe.add(ee), () => {
        Xe.delete(ee)
      }
    }
  },
  66387: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      d: () => xe
    });
    var Me = Ne(9736),
      qe = Ne(9769),
      ye = Ne(9787);
    const Ye = [0, 0, 0, 1, 1, 1],
      te = (0, qe.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      le = (0, qe.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      se = (0, qe.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Qe = [0, 1, 2, 3].map((ee => (0, qe.b)((0, qe.i)([
        [3, 2, 0, 5, 7, 3]
      ], ee))));

    function xe(ee) {
      const {
        Lu: Pe,
        model: Ne,
        blockModel: qe,
        meta: xe
      } = Me.e[ee];
      return void 0 !== Pe ? Pe : "CentreCross" === Ne ? te : null !== qe && void 0 !== qe && qe.startsWith("torch") ? xe.halfblockPlacement === ye.d.side ? Qe[xe.rot - 1] : xe.halfblockPlacement === ye.d.top ? se : le : Ye
    }
  },
  42261: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return null === ee || null === Pe ? ee === Pe : ee[0] === Pe[0] && ee[1] === Pe[1] && ee[2] === Pe[2]
    }

    function qe(ee) {
      return [ee[0] + .5, ee[1] + .5, ee[2] + .5]
    }
    Ne.d(Pe, {
      e: () => qe,
      i: () => Me
    })
  },
  42311: (ee, Pe, Ne) => {
    function Me(ee) {
      return ee.includes("Leaf Bed")
    }

    function qe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Me(ee)
    }

    function ye(ee) {
      return ee.includes(" Strongbed")
    }

    function Ye(ee) {
      return Me(ee) || qe(ee) || ye(ee)
    }
    Ne.d(Pe, {
      c: () => Ye,
      f: () => Me,
      g: () => ye,
      h: () => qe
    })
  },
  42305: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(42311),
      qe = Ne(9736);
    let ye = null;

    function Ye() {
      if (null !== ye) return ye;
      const ee = [],
        Pe = [],
        Ne = [],
        Ye = [];
      for (const ye of Object.keys(qe.j))(0, Me.f)(ye) ? ee.push(ye) : (0, Me.h)(ye) && Pe.push(ye), (0, Me.g)(ye) && Ne.push(ye), (ye.includes(" Bed Head") || ye.includes(" Strongbed Head")) && Ye.push(ye);
      return ye = {
        leafBeds: ee,
        woolBeds: Pe,
        strongBeds: Ne,
        beds: [...ee, ...Pe, ...Ne],
        bedHeads: Ye
      }, ye
    }
    const te = {
      get leafBeds() {
        return Ye().leafBeds
      },
      get woolBeds() {
        return Ye().woolBeds
      },
      get strongBeds() {
        return Ye().strongBeds
      },
      get beds() {
        return Ye().beds
      },
      get bedHeads() {
        return Ye().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66328: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);