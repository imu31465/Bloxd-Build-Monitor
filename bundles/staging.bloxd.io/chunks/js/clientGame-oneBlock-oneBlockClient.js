export const id = 26;
export const ids = [26];
export const modules = {
  36100: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => kr,
      g: () => Sr,
      i: () => Rr,
      k: () => Nr,
      o: () => ar
    });
    var pr = tr(72),
      sr = tr(4643),
      Kr = tr(2441),
      Cr = tr(3754),
      br = tr(33);
    const kr = 8,
      Sr = "InGameHeaderContainer",
      Rr = "TopRightElements";

    function Nr(rr) {
      const [Lr] = (0, sr.d)(), [tr, Cr] = (0, pr.useState)(!1);
      return (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const Lr = document.querySelector(`.${Sr}`),
          tr = document.querySelector(`.${Rr}`),
          pr = () => {
            const pr = rr.getBoundingClientRect(),
              sr = Lr ? Lr.getBoundingClientRect().right : 0,
              Kr = tr ? tr.getBoundingClientRect().left : window.innerWidth,
              br = pr.left < sr + kr,
              Sr = pr.right > Kr - kr;
            Cr(br || Sr)
          };
        pr();
        const sr = new ResizeObserver(pr);
        return sr.observe(rr), Lr && sr.observe(Lr), tr && sr.observe(tr), () => {
          sr.disconnect()
        }
      }), [rr, Lr]), (0, Kr.f)(rr, {
        placement: tr
      }), tr
    }
    const yr = `.InGameUi .${Sr}`,
      qr = [yr, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Br = 1e3;

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
        tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sr, Sr] = (0, pr.useState)(null);
      return (0, pr.useLayoutEffect)((() => {
        if (!rr) return;
        const pr = new ResizeObserver((() => {
          Kr()
        }));
        pr.observe(rr), Lr && Lr !== rr && pr.observe(Lr);
        let sr = [];

        function Kr() {
          var Kr, Cr, br;
          const Rr = rr.getBoundingClientRect(),
            Nr = function() {
              const rr = qr.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
              for (const Lr of rr) sr.includes(Lr) || pr.observe(Lr);
              for (const Lr of sr) rr.includes(Lr) || pr.unobserve(Lr);
              return sr = rr, rr
            }(),
            Br = Nr.filter((rr => {
              const Lr = rr.getBoundingClientRect();
              return Lr.width > 0 && Lr.height > 0 && Rr.left < Lr.right + kr && Rr.right > Lr.left - kr
            }));
          if (0 === Br.length && !tr) return void Sr(null);
          const ar = Nr.find((rr => rr.matches(yr))),
            er = Math.max(null !== (Kr = null === ar || void 0 === ar ? void 0 : ar.getBoundingClientRect().bottom) && void 0 !== Kr ? Kr : 0, ...Br.map((rr => rr.getBoundingClientRect().bottom))),
            Zr = null !== (Cr = null === Lr || void 0 === Lr || null === (br = Lr.offsetParent) || void 0 === br ? void 0 : br.getBoundingClientRect().top) && void 0 !== Cr ? Cr : 0;
          Sr(Math.ceil(er + kr / 2) - Math.round(Zr))
        }
        const Rr = setInterval(Kr, Br);
        Kr(), window.addEventListener("resize", Kr);
        const Nr = (0, br.o)(Cr.g, Kr);
        return () => {
          pr.disconnect(), clearInterval(Rr), window.removeEventListener("resize", Kr), Nr()
        }
      }), [rr, Lr, tr]), (0, Kr.f)(rr, {
        placement: sr
      }), sr
    }
  },
  40800: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      g: () => br,
      h: () => kr
    });
    const pr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sr = [0, 1, 2, 0, 2, 3],
      Kr = [4, 5];

    function Cr(rr, Lr, tr, pr, sr) {
      for (let Cr = 0; Cr < 6; Cr++) Kr.includes(Cr) === sr && Sr(rr, Lr, tr, pr, Cr)
    }

    function br(rr, Lr, tr, pr) {
      for (let sr = 0; sr < 6; sr++) Sr(rr, Lr, tr, pr, sr)
    }

    function kr(rr, Lr, tr, Kr, Cr) {
      for (let br = 0; br < 6; br++)
        for (const kr of [0, 1]) {
          const [Sr, Rr, Nr] = [kr + 2, kr + 1, (kr + 3) % 4], yr = rr.length / 3;
          for (const [Lr, sr] of [
              [kr, Rr],
              [Sr, Rr],
              [Sr, Nr],
              [kr, Nr]
            ])
            for (let kr = 0; kr < 3; kr++) {
              const Sr = pr[3 * (4 * br + Lr) + kr],
                Rr = pr[3 * (4 * br + sr) + kr];
              rr.push((Sr + (Rr - Sr) * Cr) * Kr / 2 + tr[kr])
            }
          for (const rr of sr) Lr.push(yr + rr)
        }
    }

    function Sr(rr, Lr, tr, Kr, Cr) {
      let [br, kr, Sr] = tr, [Rr, Nr, yr] = Kr;
      const qr = rr.length / 3;
      for (let sr = 4 * Cr; sr < 4 * Cr + 4; sr++) rr.push(pr[3 * sr] * Rr / 2 + br, pr[3 * sr + 1] * Nr / 2 + kr, pr[3 * sr + 2] * yr / 2 + Sr);
      for (const pr of sr) Lr.push(qr + pr)
    }
  },
  42027: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => Tr
    });
    var pr = tr(72),
      sr = tr(3672),
      Kr = tr(42029);
    const Cr = [1, .62, .05],
      br = [.35, .45, .55, .65, .55, .45].map((rr => ({
        size: .85,
        alpha: rr,
        crossed: !1
      })));
    class kr {
      constructor(rr) {
        this.api = rr, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Kr.n(rr)
      }
      WN(rr) {
        this.cells = rr, this.shown = "", 0 === rr.length && this.meshes.dispose()
      }
      afterRender(rr) {
        if (0 === this.cells.length) return;
        this.pulseMs += rr;
        const Lr = br[Math.floor(this.pulseMs / 160) % br.length],
          tr = new Kr.k,
          pr = [];
        for (let Kr = 0; Kr < this.cells.length; Kr += 3) {
          const [rr, sr, br] = [this.cells[Kr], this.cells[Kr + 1], this.cells[Kr + 2]];
          this.api.isBlockInLoadedChunk(rr, sr, br) && 0 === this.api.getBlockId(rr, sr, br) && (tr.add(rr, sr, br, Cr, Lr), pr.push(rr, sr, br))
        }
        const sr = `${br.indexOf(Lr)}|${pr.join(",")}`;
        sr !== this.shown && (this.shown = sr, this.meshes.show(tr.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Sr = tr(33),
      Rr = tr(40768);
    const Nr = "obQuestCardChanged",
      yr = "obBlockPop",
      qr = "obPhaseParty";
    class Br {
      constructor(rr) {
        this.getOneBlockPos = rr, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(rr) {
        null === this.holdTimeout ? (this.card = rr, Sr.l.qN(Nr, rr, !0), "task" === rr[0] && rr[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const rr = this.pending;
          this.pending = null, null !== rr && this.receiveCard(rr)
        }), 1e3))) : this.pending = rr
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(rr) {
        Sr.l.qN(yr, rr, !0)
      }
      receiveParty(rr) {
        Sr.l.qN(qr, rr, !0)
      }
      setPointer(rr) {
        this.pointer = rr
      }
      afterRender(rr) {
        const Lr = this.pointer;
        if (null === Lr) return;
        const tr = this.getOneBlockPos(),
          pr = null === tr ? null : rr.projectWorldPosToViewport([tr[0] + .5, tr[1] + 1.9, tr[2] + .5]),
          sr = null !== pr && pr.x >= 0 && pr.x <= 100 && pr.y >= 0 && pr.y <= 100;
        (0, Rr.c)(Lr, !sr), sr && (0, Rr.b)(Lr, Math.round(100 * pr.x) / 100, Math.round(100 * pr.y) / 100)
      }
    }
    var ar = tr(2227),
      er = tr(1669),
      Zr = tr(1317),
      vr = tr(1423);
    let wr = 1;

    function xr() {
      const [rr, Lr] = (0, pr.useState)([]), [tr, sr] = (0, pr.useState)(null);
      return (0, er.d)(yr, (() => {
        const rr = {
          id: wr++,
          driftRem: 6 * (Math.random() - .5)
        };
        Lr((Lr => [...Lr.slice(-4), rr])), setTimeout((() => {
          Lr((Lr => Lr.filter((Lr => Lr.id !== rr.id))))
        }), 900)
      })), (0, er.d)(qr, (rr => {
        sr({
          id: wr++,
          wire: rr
        })
      })), (0, vr.jsxs)(vr.Fragment, {
        children: [(0, vr.jsx)("div", {
          className: "OBBlockPops",
          children: rr.map((rr => (0, vr.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${rr.driftRem}rem`
            },
            children: (0, vr.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, rr.id)))
        }), null !== tr && (0, vr.jsx)(gr, {
          wire: tr.wire,
          onDone: () => {
            sr((rr => (null === rr || void 0 === rr ? void 0 : rr.id) === tr.id ? null : rr))
          }
        }, tr.id)]
      })
    }
    const jr = {
      Forest: "oneblockGame:phaseForest",
      Plains: "oneblockGame:phasePlains",
      Hills: "oneblockGame:phaseHills",
      Village: "oneblockGame:phaseVillage",
      Ocean: "oneblockGame:phaseOcean",
      Blossom: "oneblockGame:phaseBlossom",
      Caves: "oneblockGame:phaseCaves",
      Jungle: "oneblockGame:phaseJungle",
      Desert: "oneblockGame:phaseDesert",
      Ruins: "oneblockGame:phaseRuins",
      Swamp: "oneblockGame:phaseSwamp",
      Dungeon: "oneblockGame:phaseDungeon",
      Frozen: "oneblockGame:phaseFrozen",
      Mountains: "oneblockGame:phaseMountains",
      Rainbow: "oneblockGame:phaseRainbow",
      Volcano: "oneblockGame:phaseVolcano",
      Moon: "oneblockGame:phaseMoon"
    };

    function gr(rr) {
      let {
        wire: Lr,
        onDone: tr
      } = rr;
      const {
        t: sr
      } = (0, Zr.z)(), [Kr, Cr, br, kr] = Lr, Sr = Object.hasOwn(jr, Kr) ? sr(jr[Kr]) : Kr, Rr = (0, pr.useRef)(tr);
      return Rr.current = tr, (0, pr.useEffect)((() => {
        const rr = setTimeout((() => {
          Rr.current()
        }), 5200);
        return () => {
          clearTimeout(rr)
        }
      }), []), (0, vr.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, vr.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((rr, Lr) => (0, vr.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Lr % 100 + "%",
              "--ob-confetti-delay": Lr % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Lr % 2 === 0 ? 1 : -1)
            }
          }, Lr)))
        }), (0, vr.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Cr
          },
          children: [(0, vr.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: sr("oneblockGame:obPartyUnlocked", {
              phase: Sr
            })
          }), br.length > 0 && (0, vr.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, vr.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: sr("oneblockGame:obPartyNewBlocks")
            }), br.map((rr => (0, vr.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, vr.jsx)(ar.b, {
                itemName: rr,
                amount: 1
              })
            }, rr)))]
          }), kr && (0, vr.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, vr.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, vr.jsx)(ar.b, {
                itemName: "Chest",
                amount: 1
              })
            }), sr("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var cr = tr(1218),
      lr = tr.n(cr),
      fr = tr(36100);
    const ur = {
      mine_1: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMineFirst",
        touchKey: "oneblockGame:obCardMineFirstTouch"
      },
      mine_5: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      mine_10: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      collect_dirt: {
        icon: "Dirt",
        key: "oneblockGame:obCardCollect"
      },
      place_5: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      place_3: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      reach_plains: {
        icon: "Grass Block",
        key: "oneblockGame:obCardPlains"
      },
      collect_coins: {
        icon: "Gold Coin",
        key: "oneblockGame:obCardCoins"
      }
    };

    function Hr(rr) {
      let {
        hud: Lr
      } = rr;
      const tr = (0, er.g)(Nr, Lr.getCard());
      if ("none" === tr[0] || void 0 === ur[tr[1]]) return null;
      const [, pr, sr, Kr, Cr, br, kr, Sr, Rr, yr] = tr;
      return (0, vr.jsxs)(vr.Fragment, {
        children: [(0, vr.jsx)(Er, {
          task: ur[pr],
          progress: sr,
          goal: Kr,
          completed: Cr,
          mineFirst: br,
          pickBlockKey: yr,
          plains: "reach_plains" === pr ? null : {
            blocksMined: kr,
            plainsAt: Sr
          },
          touch: Rr
        }, pr), "mine_1" === pr && 0 === sr && !Cr && (0, vr.jsx)(Fr, {
          hud: Lr
        })]
      })
    }

    function Er(rr) {
      let {
        task: Lr,
        progress: tr,
        goal: sr,
        completed: Kr,
        mineFirst: Cr,
        pickBlockKey: br,
        plains: kr,
        touch: Sr
      } = rr;
      const {
        t: Rr
      } = (0, Zr.z)(), [Nr, yr] = (0, pr.useState)(null), qr = (0, fr.k)(Nr);
      let Br = Rr(Sr && Lr.touchKey ? Lr.touchKey : Lr.key);
      return null !== br ? Br = Rr("oneblockGame:obPickABlock", {
        key: br
      }) : Cr > 0 && (Br = Rr("oneblockGame:obMineFirst", {
        count: Cr
      })), (0, vr.jsx)("div", {
        className: lr()("OBQuestCardContainer", {
          Below: qr
        }),
        children: (0, vr.jsxs)("div", {
          ref: yr,
          className: lr()("OBQuestCard", {
            Completed: Kr,
            Short: Cr > 0 || null !== br
          }),
          role: "status",
          children: [(0, vr.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, vr.jsx)(ar.b, {
              itemName: Lr.icon,
              amount: 1
            }), Kr && (0, vr.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, vr.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, vr.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Br
            }), sr > 1 && (0, vr.jsx)(Yr, {
              className: "OBQuestCardTaskBar",
              progress: tr,
              goal: sr
            }), null !== kr && kr.blocksMined < kr.plainsAt && (0, vr.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, vr.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Rr("oneblockGame:obCardPlainsIn", {
                  count: kr.plainsAt - kr.blocksMined
                })
              }), (0, vr.jsx)(Yr, {
                className: "OBQuestCardPlainsBar",
                progress: kr.blocksMined,
                goal: kr.plainsAt,
                hideCount: !0
              })]
            })]
          }), Kr && (0, vr.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Yr(rr) {
      let {
        className: Lr,
        progress: tr,
        goal: pr,
        hideCount: sr = !1
      } = rr;
      const Kr = Math.min(tr, pr);
      return (0, vr.jsxs)("div", {
        className: lr()("OBQuestCardBar", Lr),
        children: [(0, vr.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": pr,
          "aria-valuenow": Kr,
          children: (0, vr.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${pr>0?Kr/pr:0})`
            }
          })
        }), !sr && (0, vr.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Kr, "/", pr]
        })]
      })
    }

    function Fr(rr) {
      let {
        hud: Lr
      } = rr;
      return (0, vr.jsx)("div", {
        ref: rr => {
          Lr.setPointer(rr)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, vr.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const ir = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const nr = 6400;

    function Dr(rr, Lr) {
      const tr = Math.ceil((rr - 3200) / nr);
      if (tr !== Math.ceil((Lr - 3200) / nr) || tr <= 0) return null;
      const pr = tr * nr + 6;
      return [pr, 10, pr]
    }
    const Tr = function(rr, Lr, tr, Kr) {
      let Cr, {
          localPlayerId: br
        } = Kr,
        Sr = [],
        Rr = null,
        Nr = null;
      const yr = new Br((() => {
        const rr = Cr.getPositionView(br);
        return null === rr ? null : Dr(rr[0], rr[2])
      }));
      return {
        onCreate: rr => {
          Cr = rr, Rr = new kr(Cr), Nr = (0, sr.P)((0, pr.createElement)(pr.Fragment, null, (0, pr.createElement)(Hr, {
            hud: yr
          }), (0, pr.createElement)(xr)))
        },
        onClose: () => {
          var rr, Lr;
          null === (rr = Nr) || void 0 === rr || rr(), yr.dispose(), null === (Lr = Rr) || void 0 === Lr || Lr.dispose(), Rr = null
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          if ("oneBlockNextBlocks" === rr) Sr = Lr.blocks.map((rr => Cr.blockNameToBlockId(rr)));
          else if ("obQuestCard" === rr) yr.receiveCard(Lr);
          else if ("obGhostLedge" === rr) {
            var tr;
            null === (tr = Rr) || void 0 === tr || tr.WN(Lr)
          } else "obBlockPop" === rr ? yr.receivePop(Lr) : "obPhaseParty" === rr && yr.receiveParty(Lr)
        },
        onAfterRender: (rr, Lr) => {
          var tr;
          null === (tr = Rr) || void 0 === tr || tr.afterRender(rr), yr.afterRender(Lr)
        },
        ON: () => {
          if (0 === Sr.length) return;
          const rr = Cr.getPositionView(br),
            Lr = Dr(rr[0], rr[2]);
          if (!Lr) return;
          const [tr, pr, sr] = Lr;
          if (Cr.isBlockInLoadedChunk(tr, pr, sr) && 0 === Cr.getBlockId(tr, pr, sr)) {
            const rr = Sr.shift();
            Cr.setBlockId(tr, pr, sr, rr)
          }
        },
        onPlayerAltAction: (rr, Lr, tr, pr, sr, Kr) => {
          ! function(rr, Lr, tr, pr) {
            if (!tr || "Mesh" !== rr.getEntityType(tr)) return !1;
            const sr = ir[rr.getEntityName(tr)];
            !!sr && rr.openShop(Lr, pr, sr)
          }(Cr, rr, Kr, !1)
        }
      }
    }
  },
  42029: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      e: () => kr,
      i: () => Cr,
      k: () => Sr,
      n: () => Rr
    });
    var pr = tr(42038),
      sr = tr(40800);
    const Kr = .35,
      Cr = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      br = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      kr = [.95, .2, .15];
    class Sr {
      constructor() {
        this.groups = []
      }
      add(rr, Lr, tr, sr, Kr) {
        let Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pr.c;
        for (const pr of this.groups)
          if (yr(pr, sr, Kr)) return pr.cells.push(rr, Lr, tr), void pr.boxes.push(Cr);
        this.groups.push({
          rgb: sr,
          look: Kr,
          cells: [rr, Lr, tr],
          boxes: [Cr]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Rr {
      constructor(rr) {
        this.api = rr, this.shown = []
      }
      show(rr) {
        const Lr = [];
        for (const tr of rr) {
          const rr = this.shown.findIndex((rr => {
            let {
              group: Lr
            } = rr;
            return yr(Lr, tr.rgb, tr.look) && qr(Lr, tr)
          })); - 1 === rr ? Lr.push(this.build(tr)) : (Lr.push(this.shown[rr]), this.shown.splice(rr, 1))
        }
        this.dispose(), this.shown = Lr
      }
      dispose() {
        for (const {
            meshes: rr
          }
          of this.shown)
          for (const Lr of rr) this.api.disposeGameMesh(Lr);
        this.shown = []
      }
      build(rr) {
        const {
          rgb: Lr,
          look: tr,
          boxes: pr
        } = rr, Cr = [Lr[0] + (1 - Lr[0]) * Kr, Lr[1] + (1 - Lr[1]) * Kr, Lr[2] + (1 - Lr[2]) * Kr], br = [this.buildMesh(rr.cells, Lr, tr.alpha, ((rr, Lr, sr, Kr) => {
          Nr(rr, Lr, sr, pr[Kr], tr.size, !1)
        })), this.buildMesh(rr.cells, Cr, tr.alpha, ((rr, Lr, sr, Kr) => {
          Nr(rr, Lr, sr, pr[Kr], tr.size, !0)
        }))];
        return tr.crossed && br.push(this.buildMesh(rr.cells, Lr, .9, ((rr, Lr, pr) => {
          (0, sr.h)(rr, Lr, pr, tr.size + .01, .12)
        }))), {
          group: rr,
          meshes: br
        }
      }
      buildMesh(rr, Lr, tr, pr) {
        const sr = [rr[0], rr[1], rr[2]],
          Kr = [],
          Cr = [];
        for (let br = 0; br < rr.length; br += 3) pr(Kr, Cr, [rr[br] - sr[0] + .5, rr[br + 1] - sr[1] + .5, rr[br + 2] - sr[2] + .5], br / 3);
        return this.api.createGameMesh({
          positions: Kr,
          indices: Cr
        }, {
          rgb: [Lr[0], Lr[1], Lr[2]],
          alpha: tr
        }, sr)
      }
    }

    function Nr(rr, Lr, tr, pr, Kr, Cr) {
      for (let br = 0; br < pr.length; br += 6) {
        const kr = [0, 0, 0],
          Sr = [0, 0, 0];
        for (let rr = 0; rr < 3; rr++) kr[rr] = tr[rr] + ((pr[br + rr] + pr[br + rr + 3]) / 2 - .5) * Kr, Sr[rr] = (pr[br + rr + 3] - pr[br + rr]) * Kr;
        (0, sr.e)(rr, Lr, kr, Sr, Cr)
      }
    }

    function yr(rr, Lr, tr) {
      return rr.rgb[0] === Lr[0] && rr.rgb[1] === Lr[1] && rr.rgb[2] === Lr[2] && rr.look === tr
    }

    function qr(rr, Lr) {
      if (rr.cells.length !== Lr.cells.length) return !1;
      for (let tr = 0; tr < rr.cells.length; tr++)
        if (rr.cells[tr] !== Lr.cells[tr]) return !1;
      return rr.boxes.every(((rr, tr) => rr === Lr.boxes[tr]))
    }
  },
  40768: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      c: () => Kr
    });
    const pr = new WeakMap;

    function sr(rr) {
      let Lr = pr.get(rr);
      return Lr || (Lr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, pr.set(rr, Lr)), Lr
    }

    function Kr(rr, Lr) {
      const tr = sr(rr);
      tr.hidden !== Lr && (tr.hidden = Lr, rr.hidden = Lr)
    }

    function Cr(rr, Lr, tr) {
      const pr = sr(rr);
      pr.x === Lr && pr.y === tr || (pr.x = Lr, pr.y = tr, rr.style.translate = `${Lr}vw ${tr}vh`)
    }
  },
  42038: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      g: () => Nr
    });
    var pr = tr(10657),
      sr = tr(10678),
      Kr = tr(10699);
    const Cr = [0, 0, 0, 1, 1, 1],
      br = (0, sr.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      kr = (0, sr.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Sr = (0, sr.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Rr = [0, 1, 2, 3].map((rr => (0, sr.b)((0, sr.n)([
        [3, 2, 0, 5, 7, 3]
      ], rr))));

    function Nr(rr) {
      const {
        Fe: Lr,
        model: tr,
        blockModel: sr,
        meta: Nr
      } = pr.i[rr];
      return void 0 !== Lr ? Lr : "CentreCross" === tr ? br : null !== sr && void 0 !== sr && sr.startsWith("torch") ? Nr.halfblockPlacement === Kr.e.side ? Rr[Nr.rot - 1] : Nr.halfblockPlacement === Kr.e.top ? Sr : kr : Cr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);