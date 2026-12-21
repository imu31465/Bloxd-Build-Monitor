export const id = 29;
export const ids = [29];
export const modules = {
  38855: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => nk,
      e: () => Sk,
      f: () => qk,
      j: () => Gk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(94),
      Tk = jk(1847),
      ck = jk(1970),
      yk = jk(1842),
      Uk = jk(1618),
      Ak = jk(1528),
      Ck = jk(38860),
      Ek = jk(1413);

    function Gk(kk) {
      const [Rk, jk] = (0, Qk.useState)((() => (0, Ck.m)(kk)));
      return (0, Qk.useEffect)((() => (jk((0, Ck.m)(kk)), (0, Ck.M)((() => {
        jk((0, Ck.m)(kk))
      })))), [kk]), Rk
    }

    function Lk(kk, Rk) {
      "function" === typeof kk ? kk(Rk) : kk && (kk.current = Rk)
    }

    function Dk(kk) {
      let {
        tutorial: Rk,
        step: jk,
        enabled: rk = !0
      } = kk;
      const Yk = Gk(Rk);
      return rk && Yk === jk
    }

    function bk(kk, Rk) {
      const jk = (0, Ck.n)(kk),
        rk = jk.indexOf(Rk);
      return !jk.slice(rk + 1).some((Rk => (0, Ck.y)(kk, Rk)))
    }

    function Bk(kk, Rk, jk, rk) {
      let {
        tutorial: Yk,
        step: Qk,
        waitForClick: wk = !1,
        onPrevious: Tk
      } = kk;
      const ck = Rk && (0, Ck.v)(Yk, Qk),
        yk = Rk && !bk(Yk, Qk),
        Ak = wk ? rk : jk;
      let Ek = null;
      ck ? Ek = () => {
        null === Tk || void 0 === Tk || Tk(), (0, Ck.r)(Yk, Qk)
      } : yk && (Ek = () => {
        (0, Ck.l)(Yk)
      }), (0, Uk.y)("popup", null !== Ak && void 0 !== Ak ? Ak : jk, Ek, Rk && null !== Ak, null, ck ? void 0 : "controller:menusSkipTutorial")
    }

    function Ik(kk) {
      let {
        tutorial: Rk,
        step: jk,
        text: rk,
        waitForClick: Yk = !1,
        onPrevious: Qk
      } = kk;
      const {
        t: wk
      } = (0, Ak.D)(), Tk = bk(Rk, jk);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "TutorialStepText",
          children: rk
        }), (0, Ek.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Ck.v)(Rk, jk) && (0, Ek.jsx)(ck.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Qk || void 0 === Qk || Qk(), (0, Ck.r)(Rk, jk)
            },
            children: wk("tutorial:back")
          }), !Yk && (0, Ek.jsx)(ck.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ck.f)(jk)
            },
            padDefaultFocus: !0,
            children: wk(Tk ? "tutorial:done" : "tutorial:next")
          }), !Tk && (0, Ek.jsx)(ck.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ck.l)(Rk)
            },
            children: wk("tutorial:skip")
          })]
        })]
      })
    }
    const dk = 6;

    function lk(kk) {
      let {
        rect: Rk,
        margin: jk
      } = kk;
      const rk = Math.max(0, Rk.top - jk),
        Yk = Rk.bottom + jk,
        Qk = Math.max(0, Rk.left - jk),
        wk = Rk.right + jk;
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: rk
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Yk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rk,
            left: 0,
            width: Qk,
            height: Yk - rk
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rk,
            left: wk,
            right: 0,
            height: Yk - rk
          }
        })]
      })
    }

    function Sk(kk) {
      let {
        target: Rk,
        placement: jk,
        boxRef: rk,
        className: ck,
        spotlight: Uk = !0,
        spotlightMargin: Ak = dk,
        children: Ck
      } = kk;
      const {
        getArrowProps: Gk,
        getTooltipProps: Lk,
        setTooltipRef: Dk,
        setTriggerRef: bk,
        update: Bk
      } = (0, Tk.d)({
        placement: jk,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ak]
      });
      (0, Qk.useLayoutEffect)((() => {
        bk(Rk)
      }), [Rk, bk]);
      const Ik = function(kk, Rk) {
        const [jk, rk] = (0, Qk.useState)(null);
        return (0, Qk.useEffect)((() => {
          if (!Rk || !kk) return void rk(null);
          let jk = 0,
            Yk = null;
          const Qk = () => {
            const Rk = kk.getBoundingClientRect();
            Yk && Rk.left === Yk.left && Rk.top === Yk.top && Rk.width === Yk.width && Rk.height === Yk.height || (Yk = Rk, rk(Rk)), jk = requestAnimationFrame(Qk)
          };
          return Qk(), () => {
            cancelAnimationFrame(jk)
          }
        }), [kk, Rk]), jk
      }(Rk, Uk);
      (0, Qk.useEffect)((() => {
        null === Bk || void 0 === Bk || Bk()
      }), [Ik, Bk]), (0, Qk.useEffect)((() => {
        if (Uk || !Rk || !Bk) return;
        const kk = new ResizeObserver((() => {
          Bk()
        }));
        return kk.observe(Rk), Rk.parentElement && kk.observe(Rk.parentElement), () => {
          kk.disconnect()
        }
      }), [Rk, Uk, Bk]), (0, Qk.useEffect)((() => {
        Uk && (null === Rk || void 0 === Rk || Rk.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Rk, Uk]);
      const Sk = (0, Qk.useCallback)((kk => {
        Dk(kk), rk && (rk.current = kk)
      }), [Dk, rk]);
      return (0, wk.createPortal)((0, Ek.jsxs)(Ek.Fragment, {
        children: [Ik && (0, Ek.jsx)(lk, {
          rect: Ik,
          margin: Ak
        }), (0, Ek.jsxs)("div", {
          ref: Sk,
          ...Lk({
            className: Yk()("tooltip-container SmallTextLight TutorialStep", ck)
          }),
          children: [Ck, (0, Ek.jsx)("div", {
            ...Gk({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, yk.i)())
    }
    const qk = (0, Qk.forwardRef)((function(kk, Rk) {
      let {
        placement: jk = "right",
        children: rk,
        ...Yk
      } = kk;
      const wk = Dk(Yk),
        Tk = (0, Qk.useRef)(null),
        ck = (0, Qk.useRef)(null);
      Bk(Yk, wk, Tk, ck);
      const [yk, Uk] = (0, Qk.useState)(null), Ak = rk.ref, Ck = (0, Qk.useCallback)((kk => {
        ck.current = kk, Uk(kk), Lk(Rk, kk), Lk(Ak, kk)
      }), [Rk, Ak]);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Qk.cloneElement)(rk, {
          ref: Ck
        }), wk && (0, Ek.jsx)(Sk, {
          target: yk,
          placement: jk,
          boxRef: Tk,
          children: (0, Ek.jsx)(Ik, {
            ...Yk
          })
        })]
      })
    }));

    function nk(kk) {
      const Rk = Dk(kk),
        jk = (0, Qk.useRef)(null);
      return Bk(kk, Rk, jk, null), Rk ? (0, wk.createPortal)((0, Ek.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ek.jsx)("div", {
          ref: jk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ek.jsx)(Ik, {
            ...kk
          })
        })
      }), (0, yk.i)()) : null
    }
  },
  66688: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      i: () => ck,
      l: () => wk,
      p: () => yk,
      r: () => Uk
    });
    var rk = jk(66697),
      Yk = jk(66161);
    const Qk = .35,
      wk = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Tk = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      ck = [.95, .2, .15];
    class yk {
      constructor() {
        this.groups = []
      }
      add(kk, Rk, jk, Yk, Qk) {
        let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rk.d;
        for (const rk of this.groups)
          if (Ck(rk, Yk, Qk)) return rk.cells.push(kk, Rk, jk), void rk.boxes.push(wk);
        this.groups.push({
          rgb: Yk,
          look: Qk,
          cells: [kk, Rk, jk],
          boxes: [wk]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Uk {
      constructor(kk) {
        this.api = kk, this.shown = []
      }
      show(kk) {
        const Rk = [];
        for (const jk of kk) {
          const kk = this.shown.findIndex((kk => {
            let {
              group: Rk
            } = kk;
            return Ck(Rk, jk.rgb, jk.look) && Ek(Rk, jk)
          })); - 1 === kk ? Rk.push(this.build(jk)) : (Rk.push(this.shown[kk]), this.shown.splice(kk, 1))
        }
        this.dispose(), this.shown = Rk
      }
      dispose() {
        for (const {
            meshes: kk
          }
          of this.shown)
          for (const Rk of kk) this.api.disposeGameMesh(Rk);
        this.shown = []
      }
      build(kk) {
        const {
          rgb: Rk,
          look: jk,
          boxes: rk
        } = kk, wk = [Rk[0] + (1 - Rk[0]) * Qk, Rk[1] + (1 - Rk[1]) * Qk, Rk[2] + (1 - Rk[2]) * Qk], Tk = [this.buildMesh(kk.cells, Rk, jk.alpha, ((kk, Rk, Yk, Qk) => {
          Ak(kk, Rk, Yk, rk[Qk], jk.size, !1)
        })), this.buildMesh(kk.cells, wk, jk.alpha, ((kk, Rk, Yk, Qk) => {
          Ak(kk, Rk, Yk, rk[Qk], jk.size, !0)
        }))];
        return jk.crossed && Tk.push(this.buildMesh(kk.cells, Rk, .9, ((kk, Rk, rk) => {
          (0, Yk.n)(kk, Rk, rk, jk.size + .01, .12)
        }))), {
          group: kk,
          meshes: Tk
        }
      }
      buildMesh(kk, Rk, jk, rk) {
        const Yk = [kk[0], kk[1], kk[2]],
          Qk = [],
          wk = [];
        for (let Tk = 0; Tk < kk.length; Tk += 3) rk(Qk, wk, [kk[Tk] - Yk[0] + .5, kk[Tk + 1] - Yk[1] + .5, kk[Tk + 2] - Yk[2] + .5], Tk / 3);
        return this.api.createGameMesh({
          positions: Qk,
          indices: wk
        }, {
          rgb: [Rk[0], Rk[1], Rk[2]],
          alpha: jk
        }, Yk)
      }
    }

    function Ak(kk, Rk, jk, rk, Qk, wk) {
      for (let Tk = 0; Tk < rk.length; Tk += 6) {
        const ck = [0, 0, 0],
          yk = [0, 0, 0];
        for (let kk = 0; kk < 3; kk++) ck[kk] = jk[kk] + ((rk[Tk + kk] + rk[Tk + kk + 3]) / 2 - .5) * Qk, yk[kk] = (rk[Tk + kk + 3] - rk[Tk + kk]) * Qk;
        (0, Yk.f)(kk, Rk, ck, yk, wk)
      }
    }

    function Ck(kk, Rk, jk) {
      return kk.rgb[0] === Rk[0] && kk.rgb[1] === Rk[1] && kk.rgb[2] === Rk[2] && kk.look === jk
    }

    function Ek(kk, Rk) {
      if (kk.cells.length !== Rk.cells.length) return !1;
      for (let jk = 0; jk < kk.cells.length; jk++)
        if (kk.cells[jk] !== Rk.cells[jk]) return !1;
      return kk.boxes.every(((kk, jk) => kk === Rk.boxes[jk]))
    }
  },
  66706: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => br
    });
    const rk = [0, 90, 180, 270],
      Yk = "plotsBlueprintRequest";
    var Qk = jk(76),
      wk = jk(4343),
      Tk = jk(21),
      ck = jk(1963),
      yk = jk(2584),
      Uk = jk(1528),
      Ak = jk(1383),
      Ck = jk.n(Ak),
      Ek = jk(2194),
      Gk = jk(42739),
      Lk = jk(42236),
      Dk = jk(1867),
      bk = jk(2757),
      Bk = jk(2575),
      Ik = jk(6133),
      dk = jk(2375);

    function lk() {}
    const Sk = (0, Qk.createContext)({
      hint: null,
      journalRef: lk,
      placementCardRef: lk,
      buildRef: lk
    });
    var qk = jk(29);
    const nk = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Kk = {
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
      ak = ["small", "medium", "large"].flatMap((kk => nk.flat().filter((Rk => Kk[Rk].tier === kk))));

    function pk(kk) {
      return Kk[kk]
    }
    const zk = new Map(nk.flatMap((kk => kk.slice(1).map(((Rk, jk) => [Rk, kk[jk]])))));

    function Fk(kk) {
      var Rk;
      return null !== (Rk = zk.get(kk)) && void 0 !== Rk ? Rk : null
    }
    const Hk = {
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

    function Zk(kk, Rk) {
      const jk = new Set(kk),
        rk = function(kk) {
          const Rk = new Set(kk);
          return new Set(ak.filter((kk => {
            const jk = Fk(kk);
            return null === jk || Rk.has(jk)
          })))
        }(jk);
      return ak.map((kk => {
        const Yk = kk === Rk;
        if (jk.has(kk)) return {
          id: kk,
          active: Yk,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Qk = Hk[kk],
          wk = void 0 === Qk || Qk.firstBuild && jk.size > 0 ? null : Qk.key;
        return rk.has(kk) ? {
          id: kk,
          active: Yk,
          note: wk,
          state: "open",
          unlockedBy: null
        } : {
          id: kk,
          active: Yk,
          note: wk,
          state: "locked",
          unlockedBy: Fk(kk)
        }
      }))
    }
    const tk = "plotsJournalChanged";
    class Xk {
      constructor(kk, Rk) {
        this.api = kk, this.placement = Rk, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.lA(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = kk => {
          this.placement.start(kk), (0, wk.o)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Yk, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      xA(kk) {
        let [, Rk, jk] = kk;
        this.pages = Zk(Rk, jk), qk.l.EA(tk, this.pages, !0)
      }
      openFromServer(kk) {
        let [, Rk] = kk;
        this.openRequested = Rk, this.vA()
      }
      vA() {
        const kk = this.openRequested;
        null === kk || Tk.c.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Ek.w)() || (0, dk.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = kk, (0, wk.G)()))
      }
      lA(kk) {
        this.reported.has(kk) || (this.reported.add(kk), this.api.sendMessageToServer(Yk, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: kk
        }))
      }
    }
    var xk = jk(1413);
    const Jk = "KeyJ";

    function Nk(kk) {
      let {
        journal: Rk
      } = kk;
      const jk = (0, ck.h)(tk, Rk.getPages()),
        {
          isTouchScreen: rk
        } = (0, Tk.p)(["isTouchScreen"]),
        {
          t: Yk
        } = (0, Uk.D)(),
        yk = (0, Qk.useContext)(Sk),
        Ak = null !== jk;
      return (0, Qk.useEffect)((() => Ak ? (0, Gk.c)(Jk) : void 0), [Ak]), (0, Ik.d)((kk => Ak && kk.code === Jk && !kk.repeat && !(0, dk.isTypingInInput)()), (kk => {
        (0, Ek.fb)(kk, !0, wk.G)
      })), null === jk ? null : (0, xk.jsx)(Lk.f, {
        placement: "topRight",
        children: (0, xk.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, xk.jsxs)("button", {
            ref: yk.journalRef,
            type: "button",
            className: Ck()("PlotsJournalButton SmallTextBold", {
              Touch: rk
            }),
            onClick: wk.G,
            children: [(0, xk.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, xk.jsx)(bk.c, {
                itemName: "Book",
                amount: 0
              })
            }), Yk("plotsGame:journalButton"), !rk && (0, xk.jsx)(Bk.e, {
              className: "PlotsJournalButtonKey",
              keyCode: Jk
            }), "openJournal" === yk.hint && (0, xk.jsx)(Dk.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var vk = jk(9674);
    const fk = [0, 90, 180, 270],
      ik = /^(meta\|rot\d)\|([lrud]+)$/,
      Vk = "nesw",
      sk = /^meta\|([nesw]*)\|?(Stacked)?$/,
      uk = function(kk) {
        const Rk = new WeakMap;
        return (jk, rk) => {
          let Yk = Rk.get(jk);
          return void 0 === Yk && (Yk = kk(jk, rk), Rk.set(jk, Yk)), Yk
        }
      }((kk => new Pk(kk)));
    class Pk {
      constructor(kk) {
        this.blockMetadata = kk, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Rk = new Set(Object.keys(kk).map((Rk => kk[Rk].id)));
        Rk.add(0), this.maxBlockId = Math.max(...Rk)
      }
      static
      for (kk) {
        return uk(kk)
      }
      getBlockIdMapping(kk, Rk) {
        const jk = this.getBlockIdMappingKey(kk, Rk);
        let rk = this.blockIdMappings.get(jk);
        return void 0 === rk && fk.includes(kk) && (rk = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, kk, Rk), this.blockIdMappings.set(jk, rk)), rk
      }
      turnBlockId(kk, Rk, jk) {
        return this.mapBlockId(this.blockMetadata[kk], Rk, this.getRotationMapping(Rk, jk), jk)
      }
      getBlockIdMappingKey(kk, Rk) {
        return `r${kk}|m${Number(Rk)}`
      }
      createBlockIdMapping(kk, Rk, jk, rk) {
        const Yk = new Uint16Array(Rk + 1),
          Qk = this.getRotationMapping(jk, rk);
        for (const wk in kk) {
          const Rk = kk[wk];
          Yk[Rk.id] = this.mapBlockId(Rk, jk, Qk, rk)
        }
        return Yk
      }
      getRotationMapping(kk, Rk) {
        const jk = Math.round(kk / 90),
          rk = new Uint8Array(4);
        for (let Yk = 0; Yk < 4; Yk++) rk[Yk] = (4 + Yk - jk) % 4;
        if (Rk) {
          let kk = rk[0];
          rk[0] = rk[1], rk[1] = kk, kk = rk[2], rk[2] = rk[3], rk[3] = kk
        }
        return rk
      }
      mapBlockId(kk, Rk, jk, rk) {
        var Yk;
        const {
          blockMetadata: Qk
        } = this, wk = Math.round(Rk / 90), {
          id: Tk,
          meta: ck
        } = kk, {
          rot: yk,
          rootName: Uk,
          metaStr: Ak
        } = ck;
        let Ck;
        const [, Ek, Gk] = null !== (Yk = sk.exec(Ak)) && void 0 !== Yk ? Yk : [];
        if (void 0 !== Ek) {
          var Lk, Dk;
          Ck = null !== (Lk = null === (Dk = Qk[`${Uk}|meta|${[Vk.split("").filter(((kk,Rk)=>Ek.split("").some((kk=>{const jk=Vk.indexOf(kk);return((rk?3-jk:jk)+wk)%4===Rk})))).join(""),Gk].filter(Boolean).join("|")}`]) || void 0 === Dk ? void 0 : Dk.id) && void 0 !== Lk ? Lk : Tk
        } else if (null === yk) Ck = Tk;
        else {
          var bk, Bk, Ik;
          const kk = jk[yk - 1] + 1;
          let Rk = Ak.replace(`rot${yk}`, `rot${kk}`);
          rk && ck.stairsCorner && (Rk = Rk.replace(/(Left|Right)$/, (kk => "Left" === kk ? "Right" : "Left"))), rk && "Chest" === Uk && (Rk = Rk.replace(/\|(left|right)$/, ((kk, Rk) => "left" === Rk ? "|right" : "|left"))), rk && "door" === (null === (bk = Qk[Uk]) || void 0 === bk ? void 0 : bk.model) && (Rk = Rk.endsWith("|right") ? Rk.slice(0, -6) : `${Rk}|right`);
          const Yk = ik.exec(Rk);
          if (rk && null !== Yk) {
            const kk = "lrud".split("").filter((kk => Yk[2].includes("l" === kk ? "r" : "r" === kk ? "l" : kk)));
            Rk = `${Yk[1]}|${kk.join("")}`
          }
          const wk = `${Uk}|${Rk}`;
          if (Ck = null !== (Bk = null === (Ik = Qk[wk]) || void 0 === Ik ? void 0 : Ik.id) && void 0 !== Bk ? Bk : null, null === Ck) {
            const kk = Qk[Uk];
            Ck = kk.rootMetaDesc === wk ? kk.id : Tk
          }
        }
        return Ck
      }
    }

    function mk(kk, Rk, jk) {
      let {
        xRotationMappedOrigin: rk,
        shouldSwapXZ: Yk
      } = jk;
      const Qk = Yk ? Rk : kk;
      return null === rk ? Qk : rk - Qk
    }

    function hk(kk, Rk, jk) {
      let {
        zRotationMappedOrigin: rk,
        shouldSwapXZ: Yk
      } = jk;
      const Qk = Yk ? kk : Rk;
      return null === rk ? Qk : rk - Qk
    }
    const gk = {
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
      ek = new Map;

    function Wk(kk, Rk) {
      const jk = `${kk}|${Rk}`;
      let rk = ek.get(jk);
      if (void 0 === rk) {
        const {
          size: Yk,
          palette: Qk,
          layers: wk
        } = gk[kk], Tk = 90 === Rk || 270 === Rk, [ck, yk] = Tk ? [Yk[2], Yk[0]] : [Yk[0], Yk[2]], Uk = function(kk, Rk, jk) {
          let rk = null,
            Yk = null,
            Qk = !1;
          switch (kk) {
            case 0:
              break;
            case 90:
              rk = Rk - 1, Qk = !0;
              break;
            case 180:
              rk = Rk - 1, Yk = jk - 1;
              break;
            case 270:
              Yk = jk - 1, Qk = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${kk}`)
          }
          return {
            xRotationMappedOrigin: rk,
            zRotationMappedOrigin: Yk,
            shouldSwapXZ: Qk
          }
        }(Rk, ck, yk), Ak = Pk.for(vk.h), Ck = Qk.map((kk => (0, vk.f)(Ak.turnBlockId((0, vk.j)(kk), Rk, !1)))), Ek = [];
        wk.forEach(((kk, Rk) => {
          kk.split(" ").forEach(((kk, jk) => {
            for (let rk = 0; rk < kk.length; rk++)
              if ("." !== kk[rk]) {
                const Yk = [mk(rk, jk, Uk), Rk, hk(rk, jk, Uk)];
                Ek.push({
                  offset: Yk,
                  block: Ck[kk.charCodeAt(rk) - "a".charCodeAt(0)]
                })
              }
          }))
        })), rk = {
          size: [ck, Yk[1], yk],
          cells: Ek
        }, ek.set(jk, rk)
      }
      return rk
    }
    const Ok = "plotsBuildProgressChanged",
      Mk = new Map;

    function kR(kk, Rk, jk) {
      let rk = 0,
        Yk = 0;
      return function(kk) {
        let Rk = Mk.get(kk);
        if (void 0 === Rk) {
          const rk = [];
          for (const {
              offset: Rk
            }
            of Wk(kk, 0).cells) {
            var jk;
            rk[Rk[1]] = (null !== (jk = rk[Rk[1]]) && void 0 !== jk ? jk : 0) + 1
          }
          Rk = rk, Mk.set(kk, Rk)
        }
        return Rk
      }(kk).forEach(((kk, jk) => {
        rk += kk, jk > Rk && (Yk += kk)
      })), {
        id: kk,
        filled: rk - Yk - jk,
        total: rk
      }
    }
    class RR {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(kk) {
        this.shown = kk, this.topOpen = 0, null === kk && this.EA(null)
      }
      update(kk, Rk, jk) {
        const rk = this.shown;
        null !== rk && (kk >= Rk && (this.topOpen = jk), this.EA(kR(rk.id, Rk - rk.y, kk >= Rk ? jk : this.topOpen + jk)))
      }
      EA(kk) {
        const Rk = this.progress;
        (null === kk || void 0 === kk ? void 0 : kk.id) === (null === Rk || void 0 === Rk ? void 0 : Rk.id) && (null === kk || void 0 === kk ? void 0 : kk.filled) === (null === Rk || void 0 === Rk ? void 0 : Rk.filled) && (null === kk || void 0 === kk ? void 0 : kk.total) === (null === Rk || void 0 === Rk ? void 0 : Rk.total) || (this.progress = kk, qk.l.EA(Ok, kk, !0))
      }
    }
    const jR = "plotsPlotChanged",
      rR = "plotsGuideChanged",
      YR = "plotsGuideDone";
    class QR {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(kk) {
        this.plot = kk, qk.l.EA(jR, kk, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(kk) {
        this.guide = kk, qk.l.EA(rR, kk, !0)
      }
      receiveGuideDone() {
        qk.l.EA(YR, void 0, !0)
      }
    }
    var wR = jk(1618),
      TR = jk(66629),
      cR = jk(38855),
      yR = jk(1992);

    function UR(kk) {
      let {
        onSkip: Rk,
        className: jk
      } = kk;
      const {
        t: rk
      } = (0, Uk.D)();
      return (0, xk.jsx)("button", {
        type: "button",
        className: Ck()("PlotsGuideSkipButton", jk),
        ...(0, yR.h)(Rk, "pointerup"),
        children: rk("tutorial:skip")
      })
    }

    function AR(kk) {
      let {
        target: Rk,
        placement: jk,
        spotlight: rk = null,
        children: Yk
      } = kk;
      const {
        t: wk
      } = (0, Uk.D)(), Tk = (0, Qk.useRef)(Rk);
      return Tk.current = Rk, (0, wR.y)("popup", Tk, null === rk ? null : rk.onSkip, null !== rk, null, "controller:menusSkipTutorial"), (0, xk.jsxs)(cR.e, {
        target: Rk,
        placement: jk,
        className: Ck()("PlotsGuideBubble", {
          Passive: null === rk
        }),
        spotlight: null !== rk,
        spotlightMargin: 30,
        children: [(0, xk.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, xk.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: TR,
            alt: "",
            draggable: !1
          }), (0, xk.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: wk("plotsGame:maverickName")
          }), null !== rk && (0, xk.jsx)(UR, {
            onSkip: rk.onSkip
          })]
        }), (0, xk.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Yk
        })]
      })
    }

    function CR(kk) {
      let {
        className: Rk,
        icon: jk,
        title: rk,
        children: Yk
      } = kk;
      return (0, xk.jsxs)("div", {
        className: Ck()("PlotsCard", Rk),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, xk.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, xk.jsx)(Dk.e, {
            name: jk
          })
        }), (0, xk.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, xk.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: rk
          }), Yk]
        })]
      })
    }

    function ER(kk) {
      let {
        progress: Rk,
        goal: jk
      } = kk;
      const rk = Math.min(Rk, jk);
      return (0, xk.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, xk.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": jk,
          "aria-valuenow": rk,
          children: (0, xk.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${rk/jk})`
            }
          })
        }), (0, xk.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [rk, "/", jk]
        })]
      })
    }

    function GR(kk) {
      let {
        progress: Rk,
        guide: jk
      } = kk;
      const {
        t: rk
      } = (0, Uk.D)(), {
        isTouchScreen: Yk
      } = (0, Tk.p)(["isTouchScreen"]), Qk = Rk.filled < 5;
      return (0, xk.jsxs)(xk.Fragment, {
        children: [(Qk || Rk.total - Rk.filled <= 5) && (0, xk.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, xk.jsx)("div", {
            ref: jk.bindHand,
            className: "PlotsGuideHand",
            children: (0, xk.jsx)(Dk.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, xk.jsx)(Lk.f, {
          placement: "bottom",
          children: (0, xk.jsxs)(CR, {
            icon: "hammer",
            title: rk(pk(Rk.id).displayName.translationKey),
            children: [Qk && (0, xk.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Yk ? rk("plotsGame:guideBuildTouch") : LR(rk)
            }), (0, xk.jsx)(ER, {
              progress: Rk.filled,
              goal: Rk.total
            })]
          })
        })]
      })
    }

    function LR(kk) {
      const Rk = yk.x["alt-fire"][0];
      return "Mouse3" === Rk ? kk("plotsGame:guideBuildRightClick") : kk("plotsGame:guideBuildKeys", {
        key: (0, yk.n)(Rk)
      })
    }

    function DR() {
      return (0, xk.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, xk.jsx)(Dk.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var bR = jk(1386),
      BR = jk(1397),
      IR = jk(1650),
      dR = jk(5331),
      lR = jk(46397),
      SR = jk(45546),
      qR = jk(45361),
      nR = jk(42539),
      KR = jk(9708),
      aR = jk(9722),
      pR = jk(472),
      zR = jk(45286);
    const FR = new Map([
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
      HR = [...nR.b.blockRemoveActionRoots, ...qR.c, ...KR.j, "Board", "Code Block", "Custom Lobby Block"],
      ZR = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let oR = null;

    function tR() {
      return oR ??= function() {
        const kk = XR(),
          Rk = Math.max(...kk.map((kk => vk.h[kk].id))) + 1,
          jk = new Int32Array(Rk),
          rk = new Int32Array(Rk),
          Yk = new Uint8Array(Rk).fill(1),
          Qk = new Uint8Array(Rk),
          wk = new Uint8Array(Rk),
          Tk = new Array(Rk).fill("Air"),
          ck = new Map,
          yk = kk => {
            let Rk = ck.get(kk);
            return void 0 === Rk && (Rk = ck.size + 1, ck.set(kk, Rk)), Rk
          },
          Uk = new Set(HR);
        for (const Ck of kk) {
          var Ak;
          const {
            id: kk,
            meta: Rk,
            altActionable: ck,
            canBePlacedOver: Ek
          } = vk.h[Ck];
          jk[kk] = yk(xR(Ck));
          const Gk = Rk.stairsCorner;
          if (null === Gk) rk[kk] = jk[kk];
          else {
            const jk = Gk.endsWith("Right");
            rk[kk] = yk(`${Rk.rootName}|rot${jk?Rk.rot%4+1:Rk.rot}|${Rk.halfblockPlacement}|${Gk.replace("Right","Left")}`)
          }
          Yk[kk] = Ek ? 1 : 0, Qk[kk] = ck || null !== Rk.open || Ck in zR.b || Uk.has(Rk.rootName) || void 0 !== (0, qR.d)(Rk.rootName) ? 1 : 0;
          const {
            rootName: Lk
          } = Rk;
          wk[kk] = null !== Rk.open || qR.c.includes(Lk) || Lk.includes("Bookshelf") || Lk.includes("Mailbox") ? 1 : 0, Tk[kk] = null !== (Ak = (0, SR.f)(kk)) && void 0 !== Ak ? Ak : Lk
        }
        return {
          kinds: jk,
          shapes: rk,
          empty: Yk,
          inUse: Qk,
          ownAltActionMessage: wk,
          placingItems: Tk
        }
      }(), oR
    }

    function XR() {
      return Object.keys(vk.h).filter((kk => vk.h[kk].name === kk))
    }

    function xR(kk) {
      var Rk;
      const jk = vk.h[kk],
        {
          rootName: rk,
          rot: Yk
        } = jk.meta,
        [, ...Qk] = (null !== (Rk = jk.rootMetaDesc) && void 0 !== Rk ? Rk : kk).split("|"),
        wk = Qk.filter((kk => !("meta" === kk || ZR.test(kk) || (0, aR.x)(jk) && /^[nesw]+$/.test(kk) || "single" === kk && !0 === vk.h[rk].connectedTexture || KR.j.includes(rk) && /^[lrud]+$/.test(kk) || pR.A.includes(rk) && /^(left|right)$/.test(kk))));
      return [rk, ...wk].map((kk => "fenceGate" === jk.model && kk === `rot${Yk}` ? "rot" + ((Yk - 1) % 2 + 1) : kk)).join("|")
    }

    function JR(kk, Rk) {
      const {
        kinds: jk,
        shapes: rk
      } = tR();
      return jk[kk] === jk[Rk] || rk[kk] === rk[Rk]
    }

    function NR(kk) {
      return 1 === tR().empty[kk]
    }

    function vR(kk) {
      return tR().placingItems[kk]
    }

    function fR(kk) {
      return FR.get(vk.h[kk].meta.rootName)
    }
    var iR = jk(66697),
      VR = jk(933);
    class sR {
      constructor(kk) {
        this.api = kk, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(kk) {
        const Rk = VR.e.zA;
        this.chunks = [];
        for (let jk = 0; jk < kk.length; jk += 3) {
          const rk = Math.floor(kk[jk] / Rk),
            Yk = Math.floor(kk[jk + 1] / Rk),
            Qk = Math.floor(kk[jk + 2] / Rk);
          this.watches(rk, Yk, Qk) || this.chunks.push(rk, Yk, Qk)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const kk = performance.now();
        if (kk - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = kk;
        let Rk = !1;
        for (let jk = 0; jk < this.chunks.length; jk += 3) {
          const kk = this.api.getChunkVersion(this.chunks[jk], this.chunks[jk + 1], this.chunks[jk + 2]);
          this.versions[jk / 3] !== kk && (this.versions[jk / 3] = kk, Rk = !0)
        }
        return Rk
      }
      watches(kk, Rk, jk) {
        for (let rk = 0; rk < this.chunks.length; rk += 3)
          if (this.chunks[rk] === kk && this.chunks[rk + 1] === Rk && this.chunks[rk + 2] === jk) return !0;
        return !1
      }
    }
    var uR = jk(66688);

    function PR(kk, Rk, jk, rk, Yk) {
      if (!kk.isBlockInLoadedChunk(Rk, rk - 6, jk) || !kk.isBlockInLoadedChunk(Rk, rk + 6 + Yk, jk) || !kk.canModifyBlockAt(Rk, rk, jk)) return NaN;
      let Qk = rk - 1;
      if (0 !== kk.getBlockId(Rk, Qk, jk)) {
        for (; Qk < rk + 6 && 0 !== kk.getBlockId(Rk, Qk + 1, jk);) Qk++;
        return Qk
      }
      for (; Qk > rk - 6;)
        if (Qk--, 0 !== kk.getBlockId(Rk, Qk, jk)) return Qk;
      return NaN
    }

    function mR(kk, Rk, jk, rk, Yk) {
      let Qk = 0;
      for (let wk = rk + 1; wk <= rk + Yk; wk++) 0 !== kk.getBlockId(Rk, wk, jk) && Qk++;
      return Qk
    }

    function hR(kk) {
      const Rk = new Map;
      for (const wk of kk) {
        var jk;
        if (Number.isNaN(wk)) return null;
        Rk.set(wk, (null !== (jk = Rk.get(wk)) && void 0 !== jk ? jk : 0) + 1)
      }
      let rk = NaN,
        Yk = 0;
      for (const [wk, Tk] of Rk)(Tk > Yk || Tk === Yk && wk < rk) && (rk = wk, Yk = Tk);
      let Qk = 0;
      for (const wk of kk) Qk += Math.abs(wk - rk);
      return Qk
    }

    function gR(kk, Rk, jk, rk) {
      const {
        eye: Yk,
        forward: Qk,
        tanHalfFovX: wk,
        tanHalfFovY: Tk
      } = kk, [ck, yk] = function(kk) {
        let [Rk, jk, rk] = kk;
        const Yk = Math.hypot(Rk, rk),
          [Qk, wk] = [rk / Yk, -Rk / Yk];
        return [
          [Qk, 0, wk],
          [jk * wk, rk * Qk - Rk * wk, -jk * Qk]
        ]
      }(Qk), [Uk, Ak] = [Rk * wk, jk * Tk], Ck = Qk[0] + Uk * ck[0] + Ak * yk[0], Ek = Qk[1] + Ak * yk[1], Gk = Qk[2] + Uk * ck[2] + Ak * yk[2], Lk = (rk - Yk[1]) / Ek;
      return Lk > 0 && Lk < 1 / 0 ? [Yk[0] + Lk * Ck, Yk[2] + Lk * Gk] : null
    }
    const eR = "plotsBlueprintPlacementChanged",
      WR = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class OR {
      constructor(kk, Rk) {
        this.api = kk, this.localPlayerId = Rk, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = kk => {
          var Rk, jk, rk, Qk;
          const wk = null !== (Rk = null === (jk = this.placing) || void 0 === jk ? void 0 : jk.rotation) && void 0 !== Rk ? Rk : 0,
            {
              size: Tk
            } = Wk(kk, wk),
            ck = this.api.kS(this.localPlayerId),
            [yk, Uk] = null !== (rk = null !== (Qk = function(kk, Rk, jk, rk) {
              const [Yk, Qk, wk] = Rk, [Tk, ck, yk] = [Math.floor(jk[0]), Math.floor(jk[1]), Math.floor(jk[2])], Uk = 6 + Math.max(Yk, wk) / 2, [Ak, Ck] = [Math.ceil(Uk + Yk / 2), Math.ceil(Uk + wk / 2)], [Ek, Gk] = [Tk - Ak, yk - Ck], [Lk, Dk] = [2 * Ak + 1, 2 * Ck + 1], bk = new Float64Array(Lk * Dk), Bk = new Uint16Array(Lk * Dk);
              for (let qk = 0; qk < Lk; qk++)
                for (let Rk = 0; Rk < Dk; Rk++) {
                  const jk = PR(kk, Ek + qk, Gk + Rk, ck, Qk);
                  bk[qk * Dk + Rk] = jk, Number.isNaN(jk) || (Bk[qk * Dk + Rk] = mR(kk, Ek + qk, Gk + Rk, jk, Qk))
                }
              const Ik = Math.hypot(rk[0], rk[2]),
                dk = [];
              let lk = null,
                Sk = 1 / 0;
              for (let qk = 0; qk + Yk <= Lk; qk++)
                for (let kk = 0; kk + wk <= Dk; kk++) {
                  const [Rk, Qk] = [Ek + qk, Gk + kk], [ck, Ak] = [Rk + Yk / 2 - jk[0], Qk + wk / 2 - jk[2]], Ck = Math.hypot(ck, Ak);
                  if (Ck > Uk || Tk >= Rk - 2 && Tk < Rk + Yk + 2 && yk >= Qk - 2 && yk < Qk + wk + 2) continue;
                  dk.length = 0;
                  let Lk = 0;
                  for (let jk = 0; jk < Yk; jk++)
                    for (let Rk = 0; Rk < wk; Rk++) dk.push(bk[(qk + jk) * Dk + kk + Rk]), Lk += Bk[(qk + jk) * Dk + kk + Rk];
                  const nk = hR(dk);
                  if (null === nk) continue;
                  const Kk = Ck + 3 * (nk + Lk) + (1 - (0 === Ik ? 1 : (ck * rk[0] + Ak * rk[2]) / (Ck * Ik))) / 2 * 6;
                  Kk < Sk && (Sk = Kk, lk = [Rk, Qk])
                }
              return lk
            }(this.api, Tk, ck, this.camera.forward)) && void 0 !== Qk ? Qk : this.cornerOnTarget(Tk)) && void 0 !== rk ? rk : [Math.floor(ck[0]) + 2, Math.floor(ck[2])];
          this.placing = {
            id: kk,
            rotation: wk,
            corner: [yk, this.playerLevel(), Uk],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Yk, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: kk,
            rotation: Rk,
            corner: jk
          } = this.placing, Yk = rk[(rk.indexOf(Rk) + 1) % rk.length], [Qk, , wk] = Wk(kk, Rk).size, [Tk, , ck] = Wk(kk, Yk).size;
          this.moveTo(jk[0] + Math.floor(Qk / 2) - Math.floor(Tk / 2), jk[2] + Math.floor(wk / 2) - Math.floor(ck / 2), Yk)
        }, this.hoverAt = (kk, Rk) => {
          this.placing.hover = [kk, Rk], this.moveCentreTo(this.camera, kk, Rk)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (kk, Rk) => {
          const jk = this.placing,
            {
              eye: rk,
              forward: Yk,
              tanHalfFovX: Qk,
              tanHalfFovY: wk
            } = this.camera,
            Tk = {
              eye: [rk[0], rk[1], rk[2]],
              forward: [Yk[0], Yk[1], Yk[2]],
              tanHalfFovX: Qk,
              tanHalfFovY: wk
            },
            ck = jk.corner[1],
            yk = gR(Tk, kk, Rk, ck);
          jk.hover = null, jk.drag = yk && {
            view: Tk,
            ground: yk,
            corner: [jk.corner[0], jk.corner[2]],
            level: ck
          }
        }, this.dragTo = (kk, Rk) => {
          const jk = this.placing.drag,
            rk = jk && gR(jk.view, kk, Rk, jk.level);
          null !== jk && null !== rk && this.moveTo(jk.corner[0] + Math.round(rk[0] - jk.ground[0]), jk.corner[1] + Math.round(rk[1] - jk.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const kk = this.view;
          kk.waiting || (kk.blocked ? this.EA({
            ...kk,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const kk = this.placing,
            {
              id: Rk,
              rotation: jk,
              corner: rk
            } = kk;
          this.api.sendMessageToServer(Yk, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Rk,
            plotsCornerX: rk[0],
            plotsCornerY: rk[1],
            plotsCornerZ: rk[2],
            plotsRotation: jk
          }), kk.sent = {
            atMs: performance.now(),
            corner: [...rk],
            rotation: jk,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Yk, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new sR(kk), this.meshes = new uR.r(kk)
      }
      getView() {
        return this.view
      }
      vA() {
        const kk = this.placing;
        null !== kk && (null !== kk.sent && !kk.sent.timedOut && performance.now() - kk.sent.atMs > lR.d ? (kk.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(kk) || this.chunkWatch.changed() || this.view.settled !== MR(kk, this.view.blocked)) && this.update())
      }
      afterRender(kk) {
        ! function(kk, Rk) {
          for (let jk = 0; jk < 3; jk++) Rk.eye[jk] = kk.cameraPosition[jk], Rk.forward[jk] = kk.cameraDirection[jk];
          Rk.tanHalfFovX = kk.tanHalfFovX, Rk.tanHalfFovY = kk.tanHalfFovY
        }(kk, this.camera);
        const Rk = this.placing;
        null !== Rk && null !== Rk.hover && this.moveCentreTo(this.camera, Rk.hover[0], Rk.hover[1])
      }
      xA(kk) {
        const Rk = this.placing;
        if (null === Rk || null === Rk.sent || "active" !== kk[0]) return;
        const {
          sent: jk
        } = Rk, [, rk, Yk, Qk, wk, Tk, ck] = kk;
        Yk && rk === Rk.id && ck === jk.rotation && Qk === jk.corner[0] && wk === jk.corner[1] && Tk === jk.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(kk) {
        let [Rk, , jk] = kk;
        const rk = this.api.getTargetedBlock();
        if (null === rk) return null;
        const [Yk, , Qk] = rk.position;
        return [Yk - Math.floor(Rk / 2), Qk - Math.floor(jk / 2)]
      }
      playerLevel() {
        var kk;
        const [Rk, jk, rk] = this.api.kS(this.localPlayerId);
        if (null !== (kk = this.api.getLocalPlayerMovement()) && void 0 !== kk && kk.onGround) return Math.ceil(jk - .01);
        const [Yk, Qk, wk] = [Math.floor(Rk), Math.floor(jk), Math.floor(rk)];
        for (let Tk = Qk; Tk >= Qk - 2; Tk--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Yk, Tk, wk))) return Tk + 1;
        return Qk
      }
      followPlayerLevel(kk) {
        if (kj(kk)) return !1;
        const Rk = this.playerLevel();
        return Rk !== kk.corner[1] && (kk.corner[1] = Rk, !0)
      }
      moveCentreTo(kk, Rk, jk) {
        const rk = this.placing,
          Yk = gR(kk, Rk, jk, rk.corner[1]);
        if (null !== Yk) {
          const [kk, , Rk] = Wk(rk.id, rk.rotation).size;
          this.moveTo(Math.round(Yk[0] - kk / 2), Math.round(Yk[1] - Rk / 2))
        }
      }
      moveTo(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const rk = this.placing;
        if (kj(rk)) return;
        const [Yk, Qk, wk] = rk.corner;
        if (this.centreOnPlot(Yk, wk) && !this.centreOnPlot(kk, Rk, jk))
          if (this.centreOnPlot(kk, wk, jk)) Rk = wk;
          else {
            if (!this.centreOnPlot(Yk, Rk, jk)) return;
            kk = Yk
          } kk === Yk && Rk === wk && jk === rk.rotation || (rk.rotation = jk, rk.corner = [kk, Qk, Rk], rk.moved = !0, rk.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: rk,
          corner: Yk
        } = this.placing, [Qk, , wk] = Wk(rk, jk).size;
        return this.api.canModifyBlockAt(kk + Math.floor(Qk / 2), Yk[1], Rk + Math.floor(wk / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.EA(null)
      }
      update() {
        const {
          id: kk,
          rotation: Rk,
          corner: jk,
          refusals: rk
        } = this.placing, Yk = new uR.p, Qk = [];
        let wk = !1,
          Tk = 0;
        for (const {
            offset: Ak,
            block: Ck
          }
          of Wk(kk, Rk).cells) {
          const [kk, Rk, rk] = [jk[0] + Ak[0], jk[1] + Ak[1], jk[2] + Ak[2]];
          Qk.push(kk, Rk, rk);
          const ck = !this.api.canModifyBlockAt(kk, Rk, rk),
            yk = this.api.getBlockId(kk, Rk, rk),
            Uk = !NR(yk) && !JR(this.api.blockNameToBlockId(Ck), yk);
          wk ||= ck, Tk += Uk ? 1 : 0, ck || Uk ? Yk.add(kk, Rk, rk, uR.i, uR.e) : Yk.add(kk, Rk, rk, fR(Ck), WR, (0, iR.f)(Ck))
        }
        this.chunkWatch.watch(Qk), this.meshes.show(Yk.toArray());
        const ck = this.view,
          yk = kj(this.placing),
          Uk = MR(this.placing, wk);
        (null === ck || void 0 === ck ? void 0 : ck.id) === kk && ck.blocked === wk && ck.toClear === Tk && ck.waiting === yk && ck.refusals === rk && ck.settled === Uk || this.EA({
          id: kk,
          blocked: wk,
          toClear: Tk,
          waiting: yk,
          refusals: rk,
          settled: Uk
        })
      }
      EA(kk) {
        this.view = kk, qk.l.EA(eR, kk, !0)
      }
    }

    function MR(kk, Rk) {
      let {
        moved: jk,
        stillSinceMs: rk
      } = kk;
      return !Rk && performance.now() - rk >= (jk ? 1500 : 6e3)
    }

    function kj(kk) {
      let {
        sent: Rk
      } = kk;
      return null !== Rk && !Rk.timedOut
    }
    var Rj = jk(6978);
    class jj {
      constructor(kk) {
        this.placement = kk, this.press = null
      }
      down(kk) {
        if (null !== this.press) return !1;
        const {
          id: Rk,
          mouse: jk,
          x: rk,
          y: Yk,
          atMs: Qk
        } = kk;
        return this.press = {
          id: Rk,
          mouse: jk,
          x: rk,
          y: Yk,
          atMs: Qk,
          moved: !1
        }, jk || this.placement.beginDrag(kk.ndcX, kk.ndcY), !0
      }
      move(kk) {
        const Rk = this.press;
        null !== Rk && Rk.id === kk.id && (Rk.moved ||= Math.hypot(kk.x - Rk.x, kk.y - Rk.y) > 8), kk.mouse ? this.placement.hoverAt(kk.ndcX, kk.ndcY) : (null === Rk || void 0 === Rk ? void 0 : Rk.id) === kk.id && this.placement.dragTo(kk.ndcX, kk.ndcY)
      }
      up(kk) {
        const Rk = this.press;
        (null === Rk || void 0 === Rk ? void 0 : Rk.id) === kk.id && (this.move(kk), this.end(), !Rk.moved && (Rk.mouse || kk.atMs - Rk.atMs <= 250) && this.placement.tap())
      }
      cancel(kk) {
        var Rk;
        (null === (Rk = this.press) || void 0 === Rk ? void 0 : Rk.id) === kk && this.end()
      }
      leave(kk) {
        let {
          id: Rk,
          mouse: jk
        } = kk;
        jk && this.placement.endHover(), this.cancel(Rk)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const rj = "PlotsPlacementLayer";

    function Yj(kk) {
      let {
        placement: Rk
      } = kk;
      return null === (0, ck.h)(eR, Rk.getView()) ? null : (0, xk.jsx)(Qj, {
        placement: Rk
      })
    }

    function Qj(kk) {
      let {
        placement: Rk
      } = kk;
      (0, Rj.d)(!0, !0, rj);
      const jk = (0, Qk.useMemo)((() => new jj(Rk)), [Rk]);
      return (0, xk.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: kk => {
          "mouse" === kk.pointerType && 0 !== kk.button || !jk.down(wj(kk)) || kk.currentTarget.setPointerCapture(kk.pointerId)
        },
        onPointerMove: kk => {
          jk.move(wj(kk))
        },
        onPointerUp: kk => {
          jk.up(wj(kk))
        },
        onPointerCancel: kk => {
          jk.cancel(kk.pointerId)
        },
        onLostPointerCapture: kk => {
          jk.cancel(kk.pointerId)
        },
        onPointerLeave: kk => {
          jk.leave(wj(kk))
        },
        "aria-hidden": !0
      })
    }

    function wj(kk) {
      const {
        left: Rk,
        top: jk,
        width: rk,
        height: Yk
      } = kk.currentTarget.getBoundingClientRect();
      return {
        id: kk.pointerId,
        mouse: "mouse" === kk.pointerType,
        x: kk.clientX,
        y: kk.clientY,
        ndcX: (kk.clientX - Rk) / rk * 2 - 1,
        ndcY: 1 - (kk.clientY - jk) / Yk * 2,
        atMs: kk.timeStamp
      }
    }

    function Tj() {
      return (0, IR.s)().some((kk => kk !== IR.f && kk !== rj))
    }
    const cj = 2500;

    function yj(kk) {
      let {
        hud: Rk,
        guide: jk,
        tracker: rk,
        placement: Yk,
        children: wk
      } = kk;
      const {
        t: Ak
      } = (0, Uk.D)(), {
        isTouchScreen: Ck
      } = (0, Tk.p)(["isTouchScreen"]), Ek = (0, ck.h)(rR, Rk.getGuide()), Gk = (0, ck.h)(jR, Rk.getPlot()), Lk = (0, ck.h)(Ok, rk.get()), Dk = function(kk) {
        const {
          loadingOverlayVisible: Rk
        } = (0, Tk.p)(["loadingOverlayVisible"]), jk = (0, bR.l)(), rk = (0, dR.e)(), [Yk, wk] = (0, Qk.useState)(Tj);
        (0, Qk.useEffect)((() => {
          const kk = () => {
            wk(Tj())
          };
          kk();
          const Rk = (0, IR.p)(kk),
            jk = (0, IR.l)(kk);
          return () => {
            Rk(), jk()
          }
        }), []);
        const yk = (0, ck.h)(eR, kk.getView()),
          Uk = "clientGame" === (0, BR.o)(jk);
        return {
          hudHidden: rk || Rk,
          journalOpen: Uk,
          covered: Yk || jk.length > 0 && !Uk,
          placing: null === yk ? null : yk.settled ? "placeBuild" : "placeSpot"
        }
      }(Yk), bk = function(kk, Rk, jk) {
        return "none" === kk[0] || jk.hudHidden || jk.journalOpen || jk.covered ? null : null !== jk.placing ? jk.placing : null !== Rk ? "build" : "choose" === kk[1] ? "openJournal" : null
      }(Ek, null === Lk ? null : Lk.id, Dk), Bk = function() {
        const [kk, Rk] = (0, Qk.useState)(null), [jk, rk] = (0, Qk.useState)(!1);
        return (0, ck.e)(YR, (() => {
          Rk(performance.now())
        })), (0, Qk.useEffect)((() => {
          if (null === kk) return;
          const Rk = window.setTimeout((() => {
              rk(!0)
            }), cj),
            jk = window.setTimeout((() => {
              rk(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Rk), window.clearTimeout(jk)
          }
        }), [kk]), jk
      }() && !Dk.hudHidden && !Dk.covered && !Dk.journalOpen && null === Dk.placing, [Ik, dk] = (0, Qk.useState)(!1);
      (0, Qk.useEffect)((() => {
        Dk.journalOpen && dk(!0)
      }), [Dk.journalOpen]);
      const [lk, qk] = (0, Qk.useState)(null), [nk, Kk] = (0, Qk.useState)(null), [ak, pk] = (0, Qk.useState)(null), zk = (0, Qk.useMemo)((() => ({
        hint: bk,
        journalRef: qk,
        placementCardRef: Kk,
        buildRef: pk
      })), [bk]), Fk = "plot" === Gk[0] && "own" === Gk[5], Hk = Ck && !Ik && Fk ? {
        onSkip: jk.skip
      } : null;
      return (0, xk.jsxs)(Sk.Provider, {
        value: zk,
        children: [wk, "openJournal" === bk && null !== lk && (0, xk.jsx)(AR, {
          target: lk,
          placement: "left",
          spotlight: Hk,
          children: Ck ? Ak("plotsGame:guideOpenJournal") : Ak("plotsGame:guideOpenJournalKeys", {
            key: (0, yk.n)(Jk)
          })
        }), "placeSpot" === bk && null !== nk && (0, xk.jsxs)(xk.Fragment, {
          children: [Ck && (0, xk.jsx)(DR, {}), (0, xk.jsx)(AR, {
            target: nk,
            placement: "top",
            children: Ak(Ck ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === bk && null !== ak && null !== nk && (0, xk.jsx)(AR, {
          target: Ck ? ak : nk,
          placement: "top",
          children: Ak(Ck ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === bk && null !== Lk && (0, xk.jsx)(GR, {
          progress: Lk,
          guide: jk
        }), Bk && null !== lk && (0, xk.jsx)(AR, {
          target: lk,
          placement: "left",
          children: Ak("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Uj = jk(66342),
      Aj = jk(66345);
    class Cj {
      constructor(kk, Rk, jk) {
        this.api = kk, this.localPlayerId = Rk, this.nextCell = jk, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = kk => {
          this.hand = kk
        }
      }
      afterRender(kk) {
        const Rk = this.hand;
        if (null === Rk) return;
        const jk = this.nextCell.get();
        if (null === jk) return void(0, Uj.d)(Rk, !0);
        const rk = (0, Aj.e)(Rk, kk, this.api.getPositionView(this.localPlayerId), jk, 1, 40);
        null !== rk && (0, Uj.c)(Rk, Math.round(100 * rk.x) / 100, Math.round(100 * rk.y) / 100)
      }
    }
    var Ej = jk(1970),
      Gj = jk(6988),
      Lj = jk(1178);
    const Dj = {
        farm_hut: jk.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: jk.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: jk.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: jk.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: jk.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: jk.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: jk.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: jk.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: jk.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: jk.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: jk.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: jk.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      bj = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Bj = ["market_stand", "rusticHome_tent", "farm_hut"].map((kk => ({
        id: kk,
        blocks: Wk(kk, 0).cells.length
      }))).sort(((kk, Rk) => kk.blocks - Rk.blocks)).map(((kk, Rk) => ({
        ...kk,
        effortKey: bj[Rk]
      })));

    function Ij(kk) {
      let {
        onBuild: Rk
      } = kk;
      const {
        t: jk
      } = (0, Uk.D)();
      return (0, xk.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, xk.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, xk.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: jk("plotsGame:guidePickTitle")
          }), (0, xk.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, xk.jsx)("img", {
              src: TR,
              alt: "",
              draggable: !1
            }), jk("plotsGame:guidePickNote")]
          }), (0, xk.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Bj.map((kk => {
              let {
                id: rk,
                blocks: Yk,
                effortKey: Qk
              } = kk;
              return (0, xk.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, xk.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Rk(rk)
                  },
                  children: (0, xk.jsx)("img", {
                    src: Dj[rk],
                    alt: "",
                    draggable: !1
                  })
                }), (0, xk.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, xk.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, xk.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: jk(pk(rk).displayName.translationKey)
                    }), (0, xk.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: jk(Qk)
                    }), (0, xk.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: jk("plotsGame:journalBlocks", {
                        blocks: String(Yk)
                      })
                    })]
                  }), (0, xk.jsx)(Ej.j, {
                    onClick: () => {
                      Rk(rk)
                    },
                    children: jk("plotsGame:placementBuild")
                  })]
                })]
              }, rk)
            }))
          })]
        })
      })
    }

    function dj(kk) {
      let {
        direction: Rk,
        disabled: jk,
        onTurn: rk
      } = kk;
      const {
        t: Yk
      } = (0, Uk.D)();
      return (0, xk.jsx)("div", {
        className: Ck()("PlotsJournalArrow", Rk),
        children: (0, xk.jsx)(Ej.d, {
          disabled: jk,
          ariaLabel: Yk("Forward" === Rk ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            rk(Rk)
          },
          children: (0, xk.jsx)(Dk.e, {
            name: "angle-up"
          })
        })
      })
    }
    var lj = jk(5680);
    const Sj = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function qj(kk) {
      let {
        page: Rk,
        building: jk,
        onBuild: rk,
        onPutAway: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Uk.D)(), {
        displayName: wk,
        tier: Tk
      } = pk(Rk.id), ck = Wk(Rk.id, 0).cells.length, yk = "locked" === Rk.state, Ak = jk ? Ej.d : Ej.j;
      return (0, xk.jsxs)("article", {
        className: Ck()("PlotsJournalPage", {
          Locked: yk
        }),
        children: [(0, xk.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Qk(wk.translationKey)
        }), (0, xk.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Qk(Sj[Tk]), " \xb7 ", Qk("plotsGame:journalBlocks", {
            blocks: String(ck)
          })]
        }), (0, xk.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [ak.map((kk => (0, xk.jsx)("img", {
            className: Ck()({
              Shown: kk === Rk.id
            }),
            src: Dj[kk],
            alt: "",
            draggable: !1
          }, kk))), "completed" === Rk.state && (0, xk.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Qk("plotsGame:journalBuilt")
          }), yk && (0, xk.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, xk.jsx)(Dk.e, {
              name: "lock"
            })
          })]
        }), null !== Rk.note && (0, xk.jsx)("p", {
          className: "PlotsJournalNote",
          children: Qk(Rk.note)
        }), (0, xk.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Rk.state && (0, xk.jsx)("p", {
            className: "PlotsJournalHint",
            children: Qk("plotsGame:journalLocked", {
              name: Qk(pk(Rk.unlockedBy).displayName.translationKey)
            })
          }), Rk.active && (0, xk.jsxs)(xk.Fragment, {
            children: [(0, xk.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Qk("plotsGame:journalBuilding")
            }), (0, xk.jsx)(Ej.e, {
              onClick: Yk,
              children: Qk("plotsGame:journalPutAway")
            })]
          }), !yk && !Rk.active && (0, xk.jsx)(Ak, {
            onClick: () => {
              rk(Rk.id)
            },
            children: Qk("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function nj(kk) {
      let {
        className: Rk,
        page: jk,
        hidden: rk,
        building: Yk,
        journal: wk
      } = kk;
      const Tk = (0, Qk.useRef)(null);
      return (0, lj.e)(Tk, rk), (0, xk.jsxs)("div", {
        ref: Tk,
        className: Ck()("PlotsJournalSide", Rk),
        children: [void 0 !== jk && (0, xk.jsx)(qj, {
          page: jk,
          building: Yk,
          onBuild: wk.build,
          onPutAway: wk.putAway
        }), void 0 === jk && (0, xk.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Kj = jk(2567);

    function aj(kk) {
      return Math.cos((0, Kj.j)(kk))
    }

    function pj(kk) {
      return (0, Kj.v)(Math.acos(pR.e.clamp(kk, -1, 1)))
    }

    function zj(kk, Rk, jk, rk, Yk) {
      const Qk = Math.abs(Rk - kk),
        wk = (0, Kj.v)(Yk / (jk * Math.abs(Math.sin((0, Kj.j)(kk))))),
        Tk = 450 * Math.min(1, Qk / rk),
        ck = wk > 0 ? 3 * Qk / wk : 1 / 0;
      return Math.round(Math.max(120, Math.min(Tk, ck)))
    }
    class Fj {
      constructor() {
        this.samples = []
      }
      add(kk, Rk) {
        for (this.samples.push({
            x: kk,
            at: Rk
          }); Rk - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const kk = this.samples[0],
          Rk = this.samples[this.samples.length - 1];
        return Rk.at > kk.at ? (Rk.x - kk.x) / (Rk.at - kk.at) : 0
      }
    }
    var Hj = jk(4824);

    function Zj(kk) {
      return pj(new DOMMatrixReadOnly(getComputedStyle(kk).transform).m11)
    }

    function oj(kk, Rk) {
      kk.style.transform = `rotateY(${-Rk}deg)`, kk.classList.add("Turning")
    }

    function tj(kk, Rk, jk) {
      const [rk, Yk] = (0, Qk.useState)(jk), wk = (0, Qk.useRef)(null), Tk = (0, Qk.useRef)(null), ck = (0, Qk.useRef)({
        Forward: null,
        Back: null
      }), yk = Rk ? 2 : 1, Uk = Rk ? 180 : 90, Ak = rk - rk % yk, Ck = Ak > 0, Ek = Ak + yk < kk, Gk = (0, Qk.useCallback)((() => {
        const kk = Tk.current;
        return null === kk ? Ak : (Tk.current = null, kk.animation.cancel(), (Rk = ck.current[kk.direction]).style.transform = "", Rk.classList.remove("Turning"), null === kk.next ? Ak : (Yk(kk.next), kk.next));
        var Rk
      }), [Ak]), Lk = (0, Qk.useCallback)(((kk, Rk, jk, rk) => {
        const Yk = ck.current[kk],
          Qk = Zj(Yk),
          wk = Rk === ("Forward" === kk) ? Uk : 0;
        oj(Yk, wk);
        const Ak = Yk.animate([{
          transform: `rotateY(${-Qk}deg)`
        }, {
          transform: `rotateY(${-wk}deg)`
        }], {
          duration: (0, Hj.b)() ? 0 : zj(Qk, wk, Yk.offsetWidth, Uk, wk > Qk ? -jk : jk),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Tk.current = {
          direction: kk,
          animation: Ak,
          next: Rk ? rk + ("Forward" === kk ? yk : -yk) : null
        }, Ak.onfinish = () => {
          var kk;
          (null === (kk = Tk.current) || void 0 === kk ? void 0 : kk.animation) === Ak && Gk()
        }
      }), [yk, Uk, Gk]), Dk = (0, Qk.useCallback)((Rk => {
        if (null !== wk.current) return;
        const jk = Gk();
        ("Forward" === Rk ? jk + yk < kk : jk > 0) && Lk(Rk, !0, 0, jk)
      }), [Gk, Lk, yk, kk]);
      (0, Qk.useEffect)((() => () => {
        var kk;
        null === (kk = Tk.current) || void 0 === kk || kk.animation.cancel()
      }), []), (0, Qk.useEffect)((() => {
        const kk = kk => {
          var Rk;
          kk.pointerId !== (null === (Rk = wk.current) || void 0 === Rk ? void 0 : Rk.pointerId) || wk.current.following || (wk.current = null)
        };
        return window.addEventListener("pointerup", kk), () => {
          window.removeEventListener("pointerup", kk)
        }
      }), []);
      const bk = (kk, Rk, jk) => {
          const rk = function(kk, Rk, jk, rk) {
            return (kk < 0 ? jk : rk) ? pR.e.clampAbs(kk, Rk) : Math.sign(kk) * Rk * (1 - 1 / (.55 * Math.abs(kk) / Rk + 1))
          }(kk.base + jk, yk * kk.width, Ek, Ck);
          return "Forward" === Rk ? Math.min(rk, 0) : Math.max(rk, 0)
        },
        Bk = (kk, Rk) => {
          const jk = wk.current;
          if (wk.current = null, null === jk.direction) return;
          jk.speed.add(kk, Rk);
          const rk = jk.speed.get(),
            Yk = bk(jk, jk.direction, kk - jk.x);
          Lk(jk.direction, null !== function(kk, Rk, jk, rk, Yk) {
            if (Math.abs(Rk) >= .3 ? Math.sign(Rk) !== Math.sign(kk) : Math.abs(kk) < .5 * jk) return null;
            const Qk = kk < 0 ? "Forward" : "Back";
            return ("Forward" === Qk ? rk : Yk) ? Qk : null
          }(Yk, rk, yk * jk.width, Ek, Ck), rk, Ak)
        },
        Ik = {
          onPointerDown: kk => {
            var Rk;
            if (!kk.isPrimary || 0 !== kk.button || null !== Tk.current && null !== kk.target.closest("button")) return;
            const jk = new Fj;
            jk.add(kk.clientX, kk.timeStamp);
            const rk = ck.current.Forward.offsetWidth,
              Yk = Tk.current;
            Tk.current = null;
            let Qk = 0;
            if (null !== Yk) {
              const Rk = ck.current[Yk.direction],
                jk = Zj(Rk);
              Yk.animation.cancel(), oj(Rk, jk), Qk = function(kk, Rk, jk, rk) {
                return (kk < 0 ? jk : rk) ? kk : Math.sign(kk) * Rk * (1 / (1 - Math.min(Math.abs(kk) / Rk, .99)) - 1) / .55
              }(function(kk, Rk, jk, rk) {
                return jk * (aj(Rk) - aj("Forward" === kk ? 0 : rk))
              }(Yk.direction, jk, rk, Uk), yk * rk, Ek, Ck), kk.currentTarget.setPointerCapture(kk.pointerId)
            }
            wk.current = {
              pointerId: kk.pointerId,
              x: kk.clientX,
              y: kk.clientY,
              base: Qk,
              width: rk,
              following: null !== Yk,
              direction: null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.direction) && void 0 !== Rk ? Rk : null,
              speed: jk
            }
          },
          onPointerMove: kk => {
            const Rk = wk.current;
            if (null === Rk || kk.pointerId !== Rk.pointerId) return;
            if (0 === kk.buttons) return void Bk(kk.clientX, kk.timeStamp);
            const jk = kk.clientX - Rk.x;
            !Rk.following && function(kk, Rk) {
              return Math.abs(kk) > 8 && Math.abs(kk) > Math.abs(Rk)
            }(jk, kk.clientY - Rk.y) && (Rk.following = !0, Rk.direction = jk < 0 ? "Forward" : "Back", kk.currentTarget.setPointerCapture(kk.pointerId)), null !== Rk.direction && (Rk.speed.add(kk.clientX, kk.timeStamp), oj(ck.current[Rk.direction], function(kk, Rk, jk, rk) {
              const Yk = jk * aj("Forward" === kk ? 0 : rk) + Rk;
              return pR.e.clamp(pj(Yk / jk), 0, rk)
            }(Rk.direction, bk(Rk, Rk.direction, jk), Rk.width, Uk)))
          },
          onPointerUp: kk => {
            var Rk;
            kk.pointerId === (null === (Rk = wk.current) || void 0 === Rk ? void 0 : Rk.pointerId) && Bk(kk.clientX, kk.timeStamp)
          },
          onPointerCancel: kk => {
            const Rk = wk.current;
            kk.pointerId === (null === Rk || void 0 === Rk ? void 0 : Rk.pointerId) && (wk.current = null, null !== Rk.direction && Lk(Rk.direction, !1, 0, Ak))
          }
        };
      return {
        first: Ak,
        step: yk,
        canGoBack: Ck,
        canGoForward: Ek,
        turnPage: Dk,
        leaves: ck,
        pagesHandlers: Ik
      }
    }

    function Xj(kk, Rk) {
      return kk > Rk && kk >= 600
    }

    function xj(kk) {
      let {
        journal: Rk,
        hud: jk,
        guide: rk
      } = kk;
      const {
        t: Yk
      } = (0, Uk.D)(), Tk = (0, ck.h)(tk, Rk.getPages()), yk = (0, ck.h)(rR, jk.getGuide()), Ak = Tk.find((kk => kk.active)), Ek = (Gk = yk, Lk = void 0 === Ak ? null : Ak.id, "active" === Gk[0] && null === Lk);
      var Gk, Lk;
      const Dk = (0, Lj.o)(Xj),
        {
          first: bk,
          step: Bk,
          canGoBack: lk,
          canGoForward: Sk,
          turnPage: qk,
          leaves: nk,
          pagesHandlers: Kk
        } = tj(Tk.length, Dk, (() => function(kk) {
          const Rk = kk.findIndex((kk => kk.active));
          return -1 !== Rk ? Rk : Math.max(0, kk.findIndex((kk => "open" === kk.state)))
        }(Tk)));
      (0, Qk.useEffect)((() => {
        Rk.onOpened()
      }), [Rk]), (0, Ik.d)((kk => !Ek && ("ArrowLeft" === kk.code || "ArrowRight" === kk.code) && !(0, dk.isTypingInInput)()), (kk => {
        kk.stopPropagation(), qk("ArrowLeft" === kk.code ? "Back" : "Forward")
      }));
      const ak = void 0 !== Ak,
        pk = (kk, jk, rk) => (0, xk.jsx)(nj, {
          className: kk,
          page: jk >= 0 && jk < Tk.length ? Tk[jk] : void 0,
          hidden: rk,
          building: ak,
          journal: Rk
        });
      return (0, xk.jsx)(Gj.e, {
        close: wk.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, xk.jsxs)("section", {
          className: Ck()("PlotsJournal", {
            Spread: Dk
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Yk("plotsGame:journalTitle"),
          children: [(0, xk.jsx)(Ej.f, {
            className: "PlotsJournalClose",
            onClick: wk.p
          }), "active" === yk[0] && (0, xk.jsx)(UR, {
            className: "PlotsJournalGuideSkip",
            onSkip: rk.skip
          }), Ek && (0, xk.jsx)(Ij, {
            onBuild: Rk.build
          }), !Ek && (0, xk.jsx)(dj, {
            direction: "Back",
            disabled: !lk,
            onTurn: qk
          }), (0, xk.jsx)("div", {
            hidden: Ek,
            className: "PlotsJournalBookPages",
            ...Kk,
            children: (0, xk.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Dk && pk("Left", bk - 2, !0), pk("Right", bk + 2 * Bk - 1, !0), (0, xk.jsxs)("div", {
                ref: kk => {
                  nk.current.Back = kk
                },
                className: "PlotsJournalLeaf Back",
                children: [pk("Recto", bk - 1, !0), Dk && pk("Verso", bk, !1)]
              }), (0, xk.jsxs)("div", {
                ref: kk => {
                  nk.current.Forward = kk
                },
                className: "PlotsJournalLeaf Forward",
                children: [pk("Recto", bk + Bk - 1, !1), Dk && pk("Verso", bk + Bk, !0)]
              })]
            })
          }), !Ek && (0, xk.jsx)(dj, {
            direction: "Forward",
            disabled: !Sk,
            onTurn: qk
          })]
        })
      })
    }

    function Jj(kk, Rk, jk, rk, Yk) {
      const Qk = Math.hypot(...Rk.dir);
      if (!Number.isFinite(Qk) || 0 === Qk) return -1;
      const {
        from: wk,
        reach: Tk,
        solid: ck
      } = Rk, yk = [Rk.dir[0] / Qk, Rk.dir[1] / Qk, Rk.dir[2] / Qk], Uk = null === ck ? Tk : Math.min(Tk, function(kk, Rk, jk) {
        const rk = Nj(kk, Rk, jk);
        if (rk !== 1 / 0) return rk;
        return (jk[0] + .5 - kk[0]) * Rk[0] + (jk[1] + .5 - kk[1]) * Rk[1] + (jk[2] + .5 - kk[2]) * Rk[2]
      }(wk, yk, ck) + .75);
      let Ak = -1,
        Ck = 1 / 0,
        Ek = 1 / 0;
      for (let Gk = 0; Gk < kk.length; Gk += 4) {
        const Rk = [kk[Gk], kk[Gk + 1], kk[Gk + 2]],
          Qk = Yk(Gk) ? Tk : Uk;
        let ck = -1,
          Lk = Nj(wk, yk, Rk);
        if (Lk > Qk) {
          const kk = [Rk[0] + .5 - wk[0], Rk[1] + .5 - wk[1], Rk[2] + .5 - wk[2]];
          if (Lk = kk[0] * yk[0] + kk[1] * yk[1] + kk[2] * yk[2], Lk <= 0 || Lk > Qk) continue;
          if (ck = Math.hypot(kk[0] - Lk * yk[0], kk[1] - Lk * yk[1], kk[2] - Lk * yk[2]), ck > .7 || !rk(Gk)) continue
        }(ck < Ck || ck === Ck && Lk < Ek) && jk(Gk) && (Ak = Gk, Ck = ck, Ek = Lk)
      }
      return Ak
    }

    function Nj(kk, Rk, jk) {
      let rk = 0,
        Yk = 1 / 0;
      for (let Qk = 0; Qk < 3; Qk++) {
        const wk = jk[Qk] - kk[Qk];
        if (0 === Rk[Qk]) {
          if (wk > 0 || wk + 1 < 0) return 1 / 0;
          continue
        }
        const Tk = wk / Rk[Qk],
          ck = (wk + 1) / Rk[Qk];
        rk = Math.max(rk, Math.min(Tk, ck)), Yk = Math.min(Yk, Math.max(Tk, ck))
      }
      return rk <= Yk ? rk : 1 / 0
    }
    var vj = jk(42490),
      fj = jk(45514),
      ij = jk(66161);
    const Vj = [1, 1, 1];
    class sj {
      constructor(kk) {
        this.api = kk, this.meshes = null, this.shown = null
      }
      show(kk) {
        if (!(0, vj.h)(kk, this.shown))
          if (this.shown = null === kk ? null : [kk[0], kk[1], kk[2]], null !== this.meshes)
            for (const Rk of this.meshes) this.api.setGameMesh(Rk, null === kk ? {
              visible: !1
            } : {
              anchor: kk,
              visible: !0
            });
          else if (null !== kk) {
          const Rk = [fj.h, fj.h, fj.h, 0, 0, 0];
          this.meshes = [this.build([Rk], fj.k, kk), this.build((0, fj.d)(), fj.n, kk)]
        }
      }
      dispose() {
        for (const Rk of null !== (kk = this.meshes) && void 0 !== kk ? kk : []) {
          var kk;
          this.api.disposeGameMesh(Rk)
        }
        this.meshes = null, this.shown = null
      }
      build(kk, Rk, jk) {
        return (0, ij.r)(this.api, kk, {
          rgb: Vj,
          alpha: Rk,
          onTop: !0
        }, jk)
      }
    }

    function uj(kk, Rk) {
      const jk = VR.e.cE / 2;
      return kk[0] < Rk[0] + jk && kk[0] + 1 > Rk[0] - jk && kk[1] < Rk[1] + VR.e.yE && kk[1] + 1 > Rk[1] && kk[2] < Rk[2] + jk && kk[2] + 1 > Rk[2] - jk
    }

    function Pj(kk, Rk) {
      return kk.getClientOption(Rk, "blockReach") + 1
    }
    class mj {
      constructor(kk, Rk, jk) {
        this.api = kk, this.localPlayerId = Rk, this.foreseen = jk, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(kk) {
        this.cells = kk
      }
      playerMoved() {
        return hj(this.api.getPositionView(this.localPlayerId)).some(((kk, Rk) => kk !== this.playerCells[Rk]))
      }
      lE(kk) {
        const Rk = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...hj(Rk)), this.next = this.pickFrom(null === kk ? [Rk[0], Rk[1] + 1, Rk[2]] : (0, vj.e)(kk), (() => !1)), this.next
      }
      pickFrom(kk, Rk) {
        const jk = this.api.getPositionView(this.localPlayerId),
          rk = [jk[0], jk[1] + VR.e.yE * VR.e.playerEyeToHeightRatio, jk[2]],
          Yk = Pj(this.api, this.localPlayerId),
          {
            cells: Qk
          } = this,
          wk = kk => [Qk[kk], Qk[kk + 1], Qk[kk + 2]],
          Tk = function(kk, Rk, jk, rk, Yk, Qk) {
            let wk = -1,
              Tk = -1,
              ck = 1 / 0;
            for (let yk = 0; yk < kk.length; yk += Rk) {
              const Rk = (Qk(yk) ? 2 : 0) + (rk(yk) ? 1 : 0);
              if (Rk < Tk || Yk(yk)) continue;
              const Uk = (kk[yk] + .5 - jk[0]) ** 2 + (kk[yk + 1] + .5 - jk[1]) ** 2 + (kk[yk + 2] + .5 - jk[2]) ** 2;
              (Rk > Tk || Uk < ck) && (wk = yk, Tk = Rk, ck = Uk)
            }
            return wk
          }(Qk, 4, kk, (kk => 1 === Qk[kk + 3]), (kk => {
            const rk = wk(kk);
            return uj(rk, jk) || this.foreseen.has(rk.join()) || Rk(rk)
          }), (kk => function(kk, Rk, jk) {
            return (Rk[0] + .5 - kk[0]) ** 2 + (Rk[1] + .5 - kk[1]) ** 2 + (Rk[2] + .5 - kk[2]) ** 2 <= jk ** 2
          }(rk, wk(kk), Yk)));
        return -1 === Tk ? null : wk(Tk)
      }
    }

    function hj(kk) {
      let [Rk, jk, rk] = kk;
      const Yk = VR.e.cE / 2;
      return [Math.floor(Rk), Math.floor(jk), Math.floor(rk), Math.floor(Rk - Yk), Math.floor(Rk + Yk), Math.floor(jk + VR.e.yE), Math.floor(rk - Yk), Math.floor(rk + Yk)]
    }
    class gj {
      constructor(kk, Rk, jk) {
        this.api = kk, this.localPlayerId = Rk, this.pickNext = jk, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(kk) {
        const [Rk, , jk] = kk.cameraDirection, rk = Math.hypot(Rk, jk);
        rk > .001 && (this.heading = [Rk / rk, jk / rk])
      }
      tapped(kk, Rk, jk) {
        const rk = Pj(this.api, this.localPlayerId),
          {
            origin: Yk,
            direction: Qk
          } = this.api.getActionRay(),
          wk = [...Yk],
          Tk = [
            [wk, [wk[0] + Qk[0] * rk, wk[1] + Qk[1] * rk, wk[2] + Qk[2] * rk]]
          ];
        null !== kk && Tk.push([wk, (0, vj.e)(kk)]), this.tap = {
          lines: Tk,
          next: Rk,
          ms: jk
        }
      }
      filled(kk, Rk) {
        this.tap = null, this.turnFrom(kk, Rk), this.retry(Rk)
      }
      arrived(kk, Rk) {
        const {
          tap: jk
        } = this;
        if (null === jk || Rk - jk.ms > 1500) return null;
        const rk = (0, vj.e)(kk);
        return (0, vj.h)(jk.next, kk) || jk.lines.some((kk => {
          let [Rk, jk] = kk;
          return function(kk, Rk, jk) {
            const rk = [jk[0] - Rk[0], jk[1] - Rk[1], jk[2] - Rk[2]],
              Yk = [kk[0] - Rk[0], kk[1] - Rk[1], kk[2] - Rk[2]],
              Qk = rk[0] ** 2 + rk[1] ** 2 + rk[2] ** 2,
              wk = 0 === Qk ? 0 : Math.min(1, Math.max(0, (Yk[0] * rk[0] + Yk[1] * rk[1] + Yk[2] * rk[2]) / Qk));
            return Math.hypot(Yk[0] - rk[0] * wk, Yk[1] - rk[1] * wk, Yk[2] - rk[2] * wk)
          }(rk, Rk, jk) <= .9
        })) ? (this.tap = null, this.turnFrom(kk, Rk), jk.ms) : null
      }
      turnFrom(kk, Rk) {
        this.pending = {
          from: kk,
          ms: Rk,
          turnMs: Math.max(50, Math.min(250, Rk - this.lastFillMs))
        }, this.lastFillMs = Rk
      }
      retry(kk) {
        const {
          pending: Rk
        } = this;
        if (null === Rk) return;
        if (kk - Rk.ms > 1500) return void(this.pending = null);
        const jk = this.pickNext((0, vj.e)(Rk.from), (kk => (0, vj.h)(kk, Rk.from)));
        if (null === jk) return;
        this.pending = null;
        const {
          turning: rk
        } = this;
        if (null !== rk && kk < rk.endMs && (0, vj.h)(rk.to, jk)) return;
        const Yk = this.api.getActionRay().origin,
          Qk = [jk[0] + .5 - Yk[0], jk[1] + .5 - Yk[1], jk[2] + .5 - Yk[2]],
          wk = Math.hypot(Qk[0], Qk[2]);
        if (wk < .3) {
          const kk = Math.max(wk, .001);
          Qk[0] = this.heading[0] * kk, Qk[2] = this.heading[1] * kk
        }
        this.api.turnCamera(Qk, Rk.turnMs), this.turning = {
          to: jk,
          endMs: kk + Rk.turnMs
        }
      }
    }
    class ej {
      constructor(kk, Rk, jk, rk) {
        this.api = kk, this.localPlayerId = Rk, this.juice = jk, this.tracker = rk, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new sR(kk), this.meshes = new uR.r(kk), this.outline = new sj(kk), this.nextCell = new mj(kk, Rk, this.foreseen), this.turn = new gj(kk, Rk, ((kk, Rk) => this.nextCell.pickFrom(kk, Rk)))
      }
      xA(kk) {
        const Rk = "active" === kk[0] ? `${kk[1]}|${kk[3]}|${kk[4]}|${kk[5]}|${kk[6]}` : "";
        if ("active" !== kk[0]) "built" === kk[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , jk, rk, Yk, Qk] = kk;
          Rk !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = jk) : jk === this.layerY ? this.burstUnlisted(rk) : jk > this.layerY && this.finishLayer(jk), this.layerY = jk, this.layerCells.has(jk) || this.layerCells.set(jk, rk.filter(Wj)), this.ghostCells = rk, this.palette = Yk, this.occupiedCells = Qk
        }
        Rk !== this.blueprint && (this.tracker.show("active" === kk[0] && kk[2] ? {
          id: kk[1],
          y: kk[4]
        } : null), this.blueprint = Rk, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((kk => this.api.blockNameToBlockId(kk))), this.chunkWatch.watch([...this.ghostCells.filter(Wj), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(kk) {
        this.burstUnlisted([]), kk > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = kk)
      }
      vA() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const kk = performance.now();
        let Rk = !1;
        for (const [rk, Yk] of this.foreseen) {
          var jk;
          if (kk - Yk > 1e3) this.foreseen.delete(rk), Rk = !0, (null === (jk = this.lastFilled) || void 0 === jk ? void 0 : jk.join()) === rk && (this.lastFilled = this.lastSeenFilled)
        }(Rk || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(kk) {
        const Rk = new Set;
        for (let Yk = 0; Yk < kk.length; Yk += 4) Rk.add(`${kk[Yk]},${kk[Yk+1]},${kk[Yk+2]}`);
        const jk = [],
          {
            ghostCells: rk
          } = this;
        for (let Yk = 0; Yk < rk.length; Yk += 4) {
          const kk = `${rk[Yk]},${rk[Yk+1]},${rk[Yk+2]}`;
          !Rk.has(kk) && this.open.delete(kk) && jk.push(this.filledCell(Yk))
        }
        this.burst(jk)
      }
      refresh() {
        const {
          ghostCells: kk,
          palette: Rk,
          occupiedCells: jk
        } = this, rk = new uR.p, Yk = new Set, Qk = [], wk = [];
        let Tk = 0;
        for (let ck = 0; ck < kk.length; ck += 4) {
          const [jk, yk, Uk, Ak] = [kk[ck], kk[ck + 1], kk[ck + 2], kk[ck + 3]], Ck = this.api.getBlockId(jk, yk, Uk), Ek = `${jk},${yk},${Uk}`, Gk = JR(this.blockIds[Ak], Ck);
          !Gk && NR(Ck) ? rk.add(jk, yk, Uk, fR(Rk[Ak]), uR.l, (0, iR.f)(Rk[Ak])) : Gk ? this.open.has(Ek) && Qk.push(this.filledCell(ck)) : rk.add(jk, yk, Uk, uR.i, uR.e), Gk || Tk++, !Gk && this.api.isBlockInLoadedChunk(jk, yk, Uk) && (Yk.add(Ek), wk.push(jk, yk, Uk, NR(Ck) ? 0 : 1))
        }
        this.open = Yk, this.nextCell.setCells(wk), this.tracker.update(this.layerY, this.topLayerY, Tk);
        for (let ck = 0; ck < jk.length; ck += 3) {
          const [kk, Rk, Yk] = [jk[ck], jk[ck + 1], jk[ck + 2]];
          NR(this.api.getBlockId(kk, Rk, Yk)) || rk.add(kk, Rk, Yk, uR.i, uR.e)
        }
        this.meshes.show(rk.toArray()), this.burst(Qk), this.showNext(), this.turn.retry(performance.now())
      }
      burst(kk) {
        const Rk = performance.now(),
          jk = [];
        for (const [Yk, Qk, wk] of kk) {
          const kk = [Yk, Qk, wk];
          this.lastSeenFilled = kk, this.foreseen.delete(kk.join()) || jk.push(kk)
        }
        const rk = this.isHolding(Rk);
        for (const Yk of jk) {
          if (this.lastFilled = Yk, rk && this.pressFilled) {
            this.turn.filled(Yk, Rk);
            continue
          }
          const kk = this.turn.arrived(Yk, Rk);
          if (null !== kk) {
            this.pressFilled = rk;
            for (const [Rk, jk] of this.foreseen) jk <= kk && this.foreseen.delete(Rk)
          }
        }
        this.juice.filled(kk)
      }
      showNext() {
        var kk;
        this.outline.show(null !== (kk = this.aimed) && void 0 !== kk ? kk : this.nextCell.lE(this.lastFilled))
      }
      afterRender(kk) {
        var Rk;
        this.turn.look(kk);
        const jk = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === jk ? null : jk.position), this.outline.show(null !== (Rk = this.aimed) && void 0 !== Rk ? Rk : this.nextCell.get())
      }
      isHolding(kk) {
        return null !== this.altMs && kk - this.altMs <= 500
      }
      attemptAltAction(kk) {
        const Rk = performance.now();
        if (this.isHolding(Rk) || (this.pressFilled = !1), this.altMs = Rk, this.pressFilled) return "preventPlacement";
        const jk = this.findAimed(kk);
        if (null !== jk) return this.foreseen.set(jk.join(), Rk), this.lastFilled = jk, this.aimed = null, this.showNext(), this.turn.filled(jk, Rk), this.pressFilled = !0, "preventPlacement";
        {
          const jk = this.nextCell.get();
          null !== jk && this.turn.tapped(kk, jk, Rk)
        }
      }
      holdPressOnEntity() {
        const kk = performance.now();
        this.pressFilled && this.isHolding(kk) && (this.altMs = kk)
      }
      findAimed(kk) {
        return function(kk, Rk, jk, rk, Yk, Qk, wk) {
          const Tk = kk.YV(Rk),
            ck = null === Tk || null === kk.blockNameToBlockId(Tk.name, !0) ? null : Tk.name,
            yk = kk.getPositionView(Rk),
            {
              origin: Uk,
              direction: Ak
            } = kk.getActionRay(),
            Ck = Jj(rk, {
              from: Uk,
              dir: Ak,
              reach: Pj(kk, Rk),
              solid: jk
            }, (Rk => {
              const jk = [rk[Rk], rk[Rk + 1], rk[Rk + 2]];
              return !JR(Yk[rk[Rk + 3]], kk.getBlockId(...jk)) && !wk.has(jk.join()) && kk.isBlockInLoadedChunk(...jk) && !uj(jk, yk)
            }), (kk => null === ck || ck === vR(Yk[rk[kk + 3]])), (kk => null !== Qk && rk[kk] === Qk[0] && rk[kk + 1] === Qk[1] && rk[kk + 2] === Qk[2]));
          return -1 === Ck ? null : [rk[Ck], rk[Ck + 1], rk[Ck + 2]]
        }(this.api, this.localPlayerId, kk, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(kk) {
        const {
          ghostCells: Rk
        } = this, [jk, rk, Yk] = fR(this.palette[Rk[kk + 3]]);
        return [Rk[kk], Rk[kk + 1], Rk[kk + 2], jk, rk, Yk]
      }
    }

    function Wj(kk, Rk) {
      return Rk % 4 !== 3
    }
    class Oj {
      constructor(kk) {
        this.api = kk, this.sent = !1
      }
      vA() {
        this.sent || Tk.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Mj = jk(3992),
      kr = jk(66154);

    function Rr(kk, Rk, jk) {
      const rk = [255 * kk, 255 * Rk, 255 * jk],
        [Yk, Qk, wk] = rk.map((kk => kk + .4 * (255 - kk)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / kr.d,
        maxLifeTime: .55 / kr.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * kr.d * kr.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...rk, 1],
          maxColor: [Yk, Qk, wk, 1]
        }, {
          timeFraction: 1,
          minColor: [...rk, 0],
          maxColor: [Yk, Qk, wk, 0]
        }],
        blendMode: Mj.g.Standard
      }
    }
    const jr = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / kr.d,
      maxLifeTime: .9 / kr.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * kr.d * kr.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Mj.g.OneOne
    };
    class rr {
      constructor(kk, Rk) {
        this.api = kk, this.localPlayerId = Rk, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(kk) {
        if (this.api.particlesEnabled())
          for (const [Rk, jk, rk, Yk, Qk, wk] of kk.slice(0, 3)) {
            const kk = `${Yk},${Qk},${wk}`;
            let Tk = this.chips.get(kk);
            void 0 === Tk && (Tk = this.api.createParticles(Rr(Yk, Qk, wk), {
              pos: [Rk + .5, jk + .5, rk + .5]
            }), this.chips.set(kk, Tk));
            for (let Rk = 0; Rk < 8; Rk++) this.setPoint(Rk, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Tk.emitPoints([Rk + .5, jk + .5, rk + .5], this.points, 8)
          }
      }
      layerDone(kk) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Rk = kk.length / 3;
        if (0 === Rk || !this.api.particlesEnabled()) return;
        const jk = Math.min(Rk, 48),
          [rk, Yk, Qk] = [kk[0] + .5, kk[1] + 1, kk[2] + .5];
        let wk = 0;
        for (let Tk = 0; Tk < jk; Tk++) {
          const ck = 3 * Math.floor(Tk * Rk / jk);
          for (let Rk = 0; Rk < 2; Rk++) this.setPoint(wk++, kk[ck] + Math.random() - rk, kk[ck + 1] + 1 - Yk, kk[ck + 2] + Math.random() - Qk, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(jr, {
          pos: [rk, Yk, Qk]
        }), this.sparkles.emitPoints([rk, Yk, Qk], this.points, wk)
      }
      dispose() {
        var kk;
        for (const Rk of this.chips.values()) Rk.stop();
        this.chips.clear(), null === (kk = this.sparkles) || void 0 === kk || kk.stop(), this.sparkles = null
      }
      setPoint(kk, Rk, jk, rk, Yk) {
        const Qk = 4 * kk;
        this.points[Qk] = Rk, this.points[Qk + 1] = jk, this.points[Qk + 2] = rk, this.points[Qk + 3] = Yk
      }
    }
    const Yr = "SpecialAction1",
      Qr = "KeyY",
      wr = "KeyX";

    function Tr(kk) {
      let {
        placement: Rk
      } = kk;
      const jk = (0, ck.h)(eR, Rk.getView()),
        {
          t: rk
        } = (0, Uk.D)(),
        {
          isTouchScreen: Yk
        } = (0, Tk.p)(["isTouchScreen"]),
        wk = (0, Qk.useContext)(Sk),
        Ak = null !== jk,
        Gk = Ak && !jk.blocked && !jk.waiting;
      if ((0, Ik.d)((kk => Ak && !kk.repeat && !(0, dk.isTypingInInput)() && !(0, Ek.w)() && !Yk), (kk => {
          const jk = function(kk, Rk, jk) {
            if (kk === wr) return Rk.stop;
            if (kk === Qr) return jk ? Rk.build : yr;
            return yk.x[Yr].includes(kk) ? Rk.rotate : null
          }(kk.code, Rk, Gk);
          null !== jk && (kk.stopPropagation(), jk())
        })), !Ak) return null;
      let Dk = Yk ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return jk.blocked ? Dk = "plotsGame:placementOffPlot" : jk.toClear > 0 ? Dk = "plotsGame:placementClear" : "placeSpot" !== wk.hint && "placeBuild" !== wk.hint || (Dk = null), (0, xk.jsx)(Lk.f, {
        placement: "bottom",
        children: (0, xk.jsxs)("div", {
          ref: wk.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, xk.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: rk(pk(jk.id).displayName.translationKey)
          }), null !== Dk && (0, xk.jsx)("div", {
            className: Ck()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: jk.refusals > 0
            }),
            children: rk(Dk)
          }, jk.refusals), (0, xk.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, xk.jsxs)(Ej.d, {
              onClick: Rk.rotate,
              children: [(0, xk.jsx)(cr, {
                noaAction: Yr
              }), rk("plotsGame:placementRotate")]
            }), (0, xk.jsxs)(Ej.T, {
              onClick: Rk.stop,
              children: [(0, xk.jsx)(cr, {
                keyCode: wr
              }), rk("general:cancel")]
            }), (0, xk.jsx)("span", {
              ref: wk.buildRef,
              className: Ck()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === wk.hint && Gk && Yk
              }),
              children: (0, xk.jsxs)(Ej.j, {
                disabled: !Gk,
                onClick: Rk.build,
                children: [(0, xk.jsx)(cr, {
                  keyCode: Qr
                }), rk("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function cr(kk) {
      return (0, xk.jsx)(Bk.e, {
        className: "PlotsPlacementKey",
        ...kk
      })
    }

    function yr() {}
    var Ur = jk(4260),
      Ar = jk(42278),
      Cr = jk(2663),
      Er = jk(1591);
    const Gr = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Lr(kk) {
      let {
        hud: Rk
      } = kk;
      const jk = (0, ck.h)(jR, Rk.getPlot()),
        [rk, Yk] = (0, Qk.useState)(null),
        wk = (0, Ar.x)(rk);
      if ("none" === jk[0]) return null;
      const [, Tk, yk, Uk, Ak, Ek] = jk;
      return (0, xk.jsx)("div", {
        className: Ck()("PlotsPlotBannerContainer", {
          Below: wk
        }),
        children: (0, xk.jsx)(Dr, {
          plotX: Tk,
          plotZ: yk,
          ownerName: Uk,
          ownerId: Ak,
          relation: Ek,
          plaqueRef: Yk
        }, `${Tk},${yk}`)
      })
    }

    function Dr(kk) {
      var Rk, jk;
      let {
        plotX: rk,
        plotZ: Yk,
        ownerName: Qk,
        ownerId: wk,
        relation: Tk,
        plaqueRef: ck
      } = kk;
      const {
        t: yk
      } = (0, Uk.D)(), Ak = (0, Cr.i)("hiddenPlayerNames"), Ek = (0, Cr.i)("players"), Gk = null === wk ? null : null !== (Rk = null === (jk = Ek.byId[wk]) || void 0 === jk ? void 0 : jk.cosmetics) && void 0 !== Rk ? Rk : null, Lk = yk("plotsGame:plotBannerCoords", {
        x: rk,
        z: Yk
      }), bk = "own" === Tk || null !== Qk;
      return (0, xk.jsxs)("div", {
        ref: ck,
        className: Ck()("PlotsPlotBanner", {
          Own: "own" === Tk,
          Shared: "shared" === Tk
        }),
        role: "status",
        children: [(0, xk.jsxs)("span", {
          className: Ck()("PlotsPlotBannerSeal", {
            Face: null !== Gk
          }),
          children: [null !== Gk && (0, xk.jsx)(Ur.d, {
            cosmetics: Gk
          }), null === Gk && (0, xk.jsx)(Dk.e, {
            name: Gr[Tk]
          })]
        }), (0, xk.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, xk.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Tk && yk("plotsGame:plotBannerYours"), "own" !== Tk && null !== Qk && yk("plotsGame:plotBannerOwner", {
              name: (0, Er.e)(Qk, Ak)
            }), !bk && Lk]
          }), bk && (0, xk.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Lk, "shared" === Tk && (0, xk.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: yk("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const br = function(kk, Rk, jk, rk) {
      let {
        localPlayerId: Yk
      } = rk;
      const Tk = new QR;
      let ck = null,
        yk = null,
        Uk = null,
        Ak = null,
        Ck = null,
        Ek = null;
      const Gk = [];
      return {
        onCreate: kk => {
          ck = new rr(kk, Yk);
          const Rk = new RR;
          yk = new ej(kk, Yk, ck, Rk), Uk = new OR(kk, Yk), Ak = new Xk(kk, Uk), Ck = new Cj(kk, Yk, yk.nextCell), Ek = new Oj(kk), Gk.push((0, wk.V)((0, Qk.createElement)(yj, {
            hud: Tk,
            guide: Ck,
            tracker: Rk,
            placement: Uk
          }, (0, Qk.createElement)(Lr, {
            hud: Tk
          }), (0, Qk.createElement)(Nk, {
            journal: Ak
          }), (0, Qk.createElement)(Yj, {
            placement: Uk
          }), (0, Qk.createElement)(Tr, {
            placement: Uk
          })), {
            content: (0, Qk.createElement)(xj, {
              journal: Ak,
              hud: Tk,
              guide: Ck
            })
          }))
        },
        vA: () => {
          Ek.vA(), yk.vA(), Uk.vA(), Ak.vA()
        },
        onPlayerAttemptAltAction: (kk, Rk, jk, rk, Yk, Qk) => {
          if (null !== Qk) return void yk.holdPressOnEntity();
          const wk = void 0 === Rk ? null : [Rk, jk, rk];
          return yk.attemptAltAction(wk)
        },
        onPlayerClickUp: () => {
          yk.endPress()
        },
        onAfterRender: (kk, Rk) => {
          Uk.afterRender(Rk), yk.afterRender(Rk), Ck.afterRender(Rk)
        },
        onClose: () => {
          for (const kk of Gk) kk();
          ck.dispose(), yk.dispose(), Uk.dispose(), ck = null, yk = null, Uk = null, Ak = null, Ck = null, Ek = null
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          if ("plotsPlot" === kk) Tk.receivePlot(Rk);
          else if ("plotsBlueprint" === kk) {
            const kk = Rk;
            yk.xA(kk), Uk.xA(kk)
          } else "plotsJournal" === kk ? Ak.xA(Rk) : "plotsJournalOpen" === kk ? Ak.openFromServer(Rk) : "plotsPreviewEnd" === kk ? Uk.endFromServer() : "plotsGuide" === kk ? Tk.receiveGuide(Rk) : "plotsGuideDone" === kk && Tk.receiveGuideDone()
        }
      }
    }
  },
  66154: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      h: () => Qk
    });
    const rk = 1 / .6,
      Yk = {
        kind: "smokePuff"
      };
    class Qk {
      constructor(kk, Rk, jk) {
        this.style = kk, this.capacity = Rk, this.half = jk, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, Rk, jk) {
        var rk;
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (jk === this.lastFrame) return !1;
        if (this.lastFrame = jk, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Qk = null !== (rk = this.particles) && void 0 !== rk ? rk : this.make(kk, Rk, jk);
        return Qk && (Qk.moveTo(Rk, this.half), Qk.emit(Yk)), !0
      }
      make(kk, Rk, jk) {
        if (jk - this.failedFrame < this.retryFrames && jk >= this.failedFrame) return null;
        const Qk = kk.createParticles(function(kk, Rk) {
          var jk;
          const [
            [Qk, wk, Tk],
            [ck, yk, Uk]
          ] = kk.colours, [Ak, Ck] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Ek = {
            minColor: [Qk, wk, Tk, Ak],
            maxColor: [ck, yk, Uk, Ck]
          }, Gk = [{
            timeFraction: 0,
            ...Ek
          }];
          return kk.hold && Gk.push({
            timeFraction: kk.hold,
            ...Ek
          }), Gk.push({
            timeFraction: 1,
            minColor: [Qk, wk, Tk, 0],
            maxColor: [ck, yk, Uk, 0]
          }), {
            texture: null !== (jk = kk.texture) && void 0 !== jk ? jk : kk.soft ? Yk : "square_particle",
            capacity: Rk,
            minLifeTime: kk.life[0] / rk,
            maxLifeTime: kk.life[1] / rk,
            minEmitPower: kk.power[0] * rk,
            maxEmitPower: kk.power[1] * rk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * rk * rk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: Gk,
            blendMode: kk.blendMode
          }
        }(this.style, this.capacity), {
          pos: Rk,
          half: this.half
        });
        return Qk.isLive() ? (this.retryFrames = 0, this.particles = Qk, Qk) : (Qk.dispose(), this.failedFrame = jk, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42739: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Tk,
      h: () => ck
    });
    const rk = new Map,
      Yk = [];

    function Qk() {
      for (const kk of Yk) kk()
    }

    function wk(kk) {
      var Rk;
      return rk.set(kk, (null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : 0) + 1), Qk(), () => {
        const Rk = rk.get(kk) - 1;
        0 === Rk ? rk.delete(kk) : rk.set(kk, Rk), Qk()
      }
    }

    function Tk() {
      return [...rk.keys()]
    }

    function ck(kk) {
      Yk.push(kk)
    }
  },
  38860: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => xk,
      F: () => Jk,
      H: () => Nk,
      L: () => Xk,
      M: () => vk,
      b: () => ck,
      f: () => zk,
      i: () => Tk,
      l: () => tk,
      m: () => ak,
      n: () => Sk,
      r: () => Zk,
      v: () => Hk,
      y: () => Kk
    });
    var rk = jk(39);
    const Yk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Qk = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      wk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Tk = Qk.filter((kk => "docsButton" !== kk)),
      ck = wk.filter((kk => "aiHelperButton" !== kk)),
      yk = "codeEditorTutorials",
      Uk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ak = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Ck = null,
      Ek = null;
    const Gk = new Set,
      Lk = new Set;
    let Dk = null;
    const bk = new Set,
      Bk = new Set;

    function Ik() {
      Bk.forEach((kk => {
        kk()
      }))
    }

    function dk() {
      if (!Ck) {
        const kk = rk.k.getItem(yk);
        Ck = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return Ck
    }

    function lk(kk) {
      const Rk = dk();
      Rk[kk] || (Ck = {
        ...Rk,
        [kk]: !0
      }, rk.k.setItem(yk, Ck))
    }

    function Sk(kk) {
      return "docsOverview" === kk ? Qk : "aiHelperOverview" === kk ? wk : Ek ? Yk[Ek] : []
    }

    function qk(kk) {
      return ("worldCodeButton" !== kk || !dk().worldCodeIntroShown) && !bk.has(kk)
    }

    function nk(kk) {
      var Rk;
      return (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk ? Dk.stepsDone : Gk
    }

    function Kk(kk, Rk) {
      if (! function(kk) {
          return Dk ? Dk.name === kk : "welcome" === kk
        }(kk) || !qk(Rk) || nk(kk).has(Rk)) return !1;
      if (Dk) return !0;
      const jk = Uk[Rk];
      return jk ? !dk()[jk] || Lk.has(Rk) : !dk()[Ak[kk]]
    }

    function ak(kk) {
      var Rk;
      return null !== (Rk = Sk(kk).find((Rk => Kk(kk, Rk)))) && void 0 !== Rk ? Rk : null
    }

    function pk(kk) {
      var Rk;
      lk(Ak[kk]), (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk && (Dk = null)
    }

    function zk(kk) {
      const Rk = (Dk ? [Dk.name] : ["welcome", "docsOverview"]).find((Rk => ak(Rk) === kk));
      if (!Rk) return;
      nk(Rk).add(kk);
      const jk = Uk[kk];
      jk && (lk(jk), Dk || Lk.add(kk)), null === ak(Rk) && pk(Rk), Ik()
    }

    function Fk(kk, Rk) {
      const jk = Sk(kk),
        rk = nk(kk);
      for (let Yk = jk.indexOf(Rk) - 1; Yk >= 0; Yk--)
        if (rk.has(jk[Yk]) && qk(jk[Yk])) return jk[Yk];
      return null
    }

    function Hk(kk, Rk) {
      return null !== Fk(kk, Rk)
    }

    function Zk(kk, Rk) {
      const jk = Fk(kk, Rk);
      jk && (nk(kk).delete(jk), Ik())
    }

    function tk(kk) {
      pk(kk), "welcome" === kk && Sk("welcome").forEach((kk => {
        const Rk = Uk[kk];
        Rk && lk(Rk)
      })), Ik()
    }

    function Xk(kk) {
      Dk = {
        name: kk,
        stepsDone: new Set
      }, Ik()
    }

    function xk() {
      (Dk || 0 !== Gk.size || 0 !== Lk.size) && (Dk = null, Gk.clear(), Lk.clear(), Ik())
    }

    function Jk(kk, Rk) {
      const jk = Rk ? kk : Ek === kk ? null : Ek;
      jk !== Ek && (Ek = jk, Ik())
    }

    function Nk(kk, Rk) {
      bk.has(kk) === Rk && (Rk ? bk.delete(kk) : bk.add(kk), Ik())
    }

    function vk(kk) {
      return Bk.add(kk), () => {
        Bk.delete(kk)
      }
    }
  },
  66697: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => Ak
    });
    var rk = jk(9674),
      Yk = jk(9703),
      Qk = jk(9713);
    const wk = [0, 0, 0, 1, 1, 1],
      Tk = (0, Yk.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      ck = (0, Yk.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      yk = (0, Yk.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Uk = [0, 1, 2, 3].map((kk => (0, Yk.d)((0, Yk.p)([
        [3, 2, 0, 5, 7, 3]
      ], kk))));

    function Ak(kk) {
      const {
        WL: Rk,
        model: jk,
        blockModel: Yk,
        meta: Ak
      } = rk.h[kk];
      return void 0 !== Rk ? Rk : "CentreCross" === jk ? Tk : null !== Yk && void 0 !== Yk && Yk.startsWith("torch") ? Ak.halfblockPlacement === Qk.d.side ? Uk[Ak.rot - 1] : Ak.halfblockPlacement === Qk.d.top ? yk : ck : wk
    }
  },
  42490: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return null === kk || null === Rk ? kk === Rk : kk[0] === Rk[0] && kk[1] === Rk[1] && kk[2] === Rk[2]
    }

    function Yk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    jk.d(Rk, {
      e: () => Yk,
      h: () => rk
    })
  },
  42545: (kk, Rk, jk) => {
    function rk(kk) {
      return kk.includes("Leaf Bed")
    }

    function Yk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !rk(kk)
    }

    function Qk(kk) {
      return kk.includes(" Strongbed")
    }

    function wk(kk) {
      return rk(kk) || Yk(kk) || Qk(kk)
    }
    jk.d(Rk, {
      e: () => wk,
      i: () => rk,
      k: () => Qk,
      n: () => Yk
    })
  },
  42539: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk
    });
    var rk = jk(42545),
      Yk = jk(9674);
    let Qk = null;

    function wk() {
      if (null !== Qk) return Qk;
      const kk = [],
        Rk = [],
        jk = [],
        wk = [];
      for (const Qk of Object.keys(Yk.l))(0, rk.i)(Qk) ? kk.push(Qk) : (0, rk.n)(Qk) && Rk.push(Qk), (0, rk.k)(Qk) && jk.push(Qk), (Qk.includes(" Bed Head") || Qk.includes(" Strongbed Head")) && wk.push(Qk);
      return Qk = {
        leafBeds: kk,
        woolBeds: Rk,
        strongBeds: jk,
        beds: [...kk, ...Rk, ...jk],
        bedHeads: wk
      }, Qk
    }
    const Tk = {
      get leafBeds() {
        return wk().leafBeds
      },
      get woolBeds() {
        return wk().woolBeds
      },
      get strongBeds() {
        return wk().strongBeds
      },
      get beds() {
        return wk().beds
      },
      get bedHeads() {
        return wk().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66629: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);