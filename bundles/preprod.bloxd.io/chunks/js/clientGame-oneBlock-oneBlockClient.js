export const id = 27;
export const ids = [27];
export const modules = {
  66154: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      f: () => wk,
      j: () => ik,
      k: () => Vk,
      m: () => dk,
      q: () => uk,
      u: () => Yk
    });
    const Xk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Sk = [0, 1, 2, 0, 2, 3],
      Tk = [4, 5];

    function wk(kk, ek, Ck, Xk, Sk) {
      for (let wk = 0; wk < 6; wk++) Tk.includes(wk) === Sk && Kk(kk, ek, Ck, Xk, wk)
    }

    function ik(kk, ek, Ck, Xk) {
      for (let Sk = 0; Sk < 6; Sk++) Kk(kk, ek, Ck, Xk, Sk)
    }

    function Gk(kk, ek, Ck, Xk, Sk) {
      for (let Tk = 0; Tk < 3; Tk++) {
        const [wk, Gk] = [(Tk + 1) % 3, (Tk + 2) % 3];
        for (const Vk of [-1, 1])
          for (const Yk of [-1, 1]) {
            const dk = [Ck[0], Ck[1], Ck[2]];
            dk[wk] += Vk * Xk[wk] / 2, dk[Gk] += Yk * Xk[Gk] / 2;
            const uk = [Sk, Sk, Sk];
            uk[Tk] = Xk[Tk] + Sk, ik(kk, ek, dk, uk)
          }
      }
    }

    function Vk(kk, ek, Ck, Tk, wk) {
      for (let ik = 0; ik < 6; ik++)
        for (const Gk of [0, 1]) {
          const [Vk, Yk, dk] = [Gk + 2, Gk + 1, (Gk + 3) % 4], uk = kk.length / 3;
          for (const [ek, Sk] of [
              [Gk, Yk],
              [Vk, Yk],
              [Vk, dk],
              [Gk, dk]
            ])
            for (let Gk = 0; Gk < 3; Gk++) {
              const Vk = Xk[3 * (4 * ik + ek) + Gk],
                Yk = Xk[3 * (4 * ik + Sk) + Gk];
              kk.push((Vk + (Yk - Vk) * wk) * Tk / 2 + Ck[Gk])
            }
          for (const kk of Sk) ek.push(uk + kk)
        }
    }

    function Yk(kk, ek, Ck) {
      const Xk = [ek[0] - kk[0], ek[1] - kk[1], ek[2] - kk[2]],
        Sk = [(kk[0] + ek[0]) / 2, (kk[1] + ek[1]) / 2, (kk[2] + ek[2]) / 2],
        Tk = [];
      for (let wk = 0; wk < 3; wk++) {
        const ik = (wk + 1) % 3,
          Gk = (wk + 2) % 3;
        for (const Vk of [kk[ik], ek[ik]])
          for (const Yk of [kk[Gk], ek[Gk]]) {
            const kk = [0, 0, 0],
              ek = [Ck, Ck, Ck];
            kk[wk] = Sk[wk], ek[wk] = Xk[wk] + Ck, kk[ik] = Vk, kk[Gk] = Yk, Tk.push([kk, ek])
          }
      }
      return Tk
    }

    function dk(kk, ek, Ck) {
      const Xk = ek[0][0],
        Sk = [],
        Tk = [];
      for (const [wk, Gk] of ek) ik(Sk, Tk, [wk[0] - Xk[0], wk[1] - Xk[1], wk[2] - Xk[2]], Gk);
      return kk.createGameMesh({
        positions: Sk,
        indices: Tk
      }, Ck, Xk)
    }

    function uk(kk, ek, Ck, Xk) {
      const Sk = [],
        Tk = [];
      for (const [wk, Gk, Vk, Yk, dk, uk] of ek) ik(Sk, Tk, [Yk + .5, dk + .5, uk + .5], [wk, Gk, Vk]);
      return kk.createGameMesh({
        positions: Sk,
        indices: Tk
      }, Ck, Xk)
    }

    function Kk(kk, ek, Ck, Tk, wk) {
      let [ik, Gk, Vk] = Ck, [Yk, dk, uk] = Tk;
      const Kk = kk.length / 3;
      for (let Sk = 4 * wk; Sk < 4 * wk + 4; Sk++) kk.push(Xk[3 * Sk] * Yk / 2 + ik, Xk[3 * Sk + 1] * dk / 2 + Gk, Xk[3 * Sk + 2] * uk / 2 + Vk);
      for (const Xk of Sk) ek.push(Kk + Xk)
    }
  },
  66738: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Lk
    });
    var Xk = Ck(62),
      Sk = Ck(4791),
      Tk = Ck(66740);
    const wk = [1, .62, .05],
      ik = [.35, .45, .55, .65, .55, .45].map((kk => ({
        size: .85,
        alpha: kk,
        crossed: !1
      })));
    class Gk {
      constructor(kk) {
        this.api = kk, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Tk.l(kk)
      }
      Rd(kk) {
        this.cells = kk, this.shown = "", 0 === kk.length && this.meshes.dispose()
      }
      afterRender(kk) {
        if (0 === this.cells.length) return;
        this.pulseMs += kk;
        const ek = ik[Math.floor(this.pulseMs / 160) % ik.length],
          Ck = new Tk.h,
          Xk = [];
        for (let Tk = 0; Tk < this.cells.length; Tk += 3) {
          const [kk, Sk, ik] = [this.cells[Tk], this.cells[Tk + 1], this.cells[Tk + 2]];
          this.api.isBlockInLoadedChunk(kk, Sk, ik) && 0 === this.api.getBlockId(kk, Sk, ik) && (Ck.add(kk, Sk, ik, wk, ek), Xk.push(kk, Sk, ik))
        }
        const Sk = `${ik.indexOf(ek)}|${Xk.join(",")}`;
        Sk !== this.shown && (this.shown = Sk, this.meshes.show(Ck.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Vk = Ck(26),
      Yk = Ck(66359);
    const dk = "obQuestCardChanged",
      uk = "obBlockPop",
      Kk = "obPhaseParty";
    class Qk {
      constructor(kk) {
        this.getOneBlockPos = kk, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(kk) {
        null === this.holdTimeout ? (this.card = kk, Vk.k.Xd(dk, kk, !0), "task" === kk[0] && kk[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const kk = this.pending;
          this.pending = null, null !== kk && this.receiveCard(kk)
        }), 1e3))) : this.pending = kk
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(kk) {
        Vk.k.Xd(uk, kk, !0)
      }
      receiveParty(kk) {
        Vk.k.Xd(Kk, kk, !0)
      }
      setPointer(kk) {
        this.pointer = kk
      }
      afterRender(kk) {
        const ek = this.pointer;
        if (null === ek) return;
        const Ck = this.getOneBlockPos(),
          Xk = null === Ck ? null : kk.projectWorldPosToViewport([Ck[0] + .5, Ck[1] + 1.9, Ck[2] + .5]),
          Sk = null !== Xk && Xk.x >= 0 && Xk.x <= 100 && Xk.y >= 0 && Xk.y <= 100;
        (0, Yk.g)(ek, !Sk), Sk && (0, Yk.d)(ek, Math.round(100 * Xk.x) / 100, Math.round(100 * Xk.y) / 100)
      }
    }
    var Jk = Ck(2921),
      Pk = Ck(1994),
      xk = Ck(1510),
      ck = Ck(1402);
    let Ak = 1;

    function yk() {
      const [kk, ek] = (0, Xk.useState)([]), [Ck, Sk] = (0, Xk.useState)(null);
      return (0, Pk.h)(uk, (() => {
        const kk = {
          id: Ak++,
          driftRem: 6 * (Math.random() - .5)
        };
        ek((ek => [...ek.slice(-4), kk])), setTimeout((() => {
          ek((ek => ek.filter((ek => ek.id !== kk.id))))
        }), 900)
      })), (0, Pk.h)(Kk, (kk => {
        Sk({
          id: Ak++,
          wire: kk
        })
      })), (0, ck.jsxs)(ck.Fragment, {
        children: [(0, ck.jsx)("div", {
          className: "OBBlockPops",
          children: kk.map((kk => (0, ck.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${kk.driftRem}rem`
            },
            children: (0, ck.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, kk.id)))
        }), null !== Ck && (0, ck.jsx)(Rk, {
          wire: Ck.wire,
          onDone: () => {
            Sk((kk => (null === kk || void 0 === kk ? void 0 : kk.id) === Ck.id ? null : kk))
          }
        }, Ck.id)]
      })
    }
    const Uk = {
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
      Moon: "oneblockGame:phaseMoon",
      Canyon: "oneblockGame:phaseCanyon",
      Abyss: "oneblockGame:phaseAbyss"
    };

    function Rk(kk) {
      let {
        wire: ek,
        onDone: Ck
      } = kk;
      const {
        t: Sk
      } = (0, xk.D)(), [Tk, wk, ik, Gk] = ek, Vk = Object.hasOwn(Uk, Tk) ? Sk(Uk[Tk]) : Tk, Yk = (0, Xk.useRef)(Ck);
      return Yk.current = Ck, (0, Xk.useEffect)((() => {
        const kk = setTimeout((() => {
          Yk.current()
        }), 5200);
        return () => {
          clearTimeout(kk)
        }
      }), []), (0, ck.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, ck.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((kk, ek) => (0, ck.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * ek % 100 + "%",
              "--ob-confetti-delay": ek % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (ek % 2 === 0 ? 1 : -1)
            }
          }, ek)))
        }), (0, ck.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": wk
          },
          children: [(0, ck.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Sk("oneblockGame:obPartyUnlocked", {
              phase: Vk
            })
          }), ik.length > 0 && (0, ck.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, ck.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Sk("oneblockGame:obPartyNewBlocks")
            }), ik.map((kk => (0, ck.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ck.jsx)(Jk.d, {
                itemName: kk,
                amount: 1
              })
            }, kk)))]
          }), Gk && (0, ck.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, ck.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ck.jsx)(Jk.d, {
                itemName: "Chest",
                amount: 1
              })
            }), Sk("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var lk = Ck(1363),
      pk = Ck.n(lk),
      nk = Ck(7323);
    const fk = {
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

    function Zk(kk) {
      let {
        hud: ek
      } = kk;
      const Ck = (0, Pk.i)(dk, ek.getCard());
      if ("none" === Ck[0] || void 0 === fk[Ck[1]]) return null;
      const [, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, uk] = Ck;
      return (0, ck.jsxs)(ck.Fragment, {
        children: [(0, ck.jsx)(ak, {
          task: fk[Xk],
          progress: Sk,
          goal: Tk,
          completed: wk,
          mineFirst: ik,
          pickBlockKey: uk,
          plains: "reach_plains" === Xk ? null : {
            blocksMined: Gk,
            plainsAt: Vk
          },
          touch: Yk
        }, Xk), "mine_1" === Xk && 0 === Sk && !wk && (0, ck.jsx)(bk, {
          hud: ek
        })]
      })
    }

    function ak(kk) {
      let {
        task: ek,
        progress: Ck,
        goal: Sk,
        completed: Tk,
        mineFirst: wk,
        pickBlockKey: ik,
        plains: Gk,
        touch: Vk
      } = kk;
      const {
        t: Yk
      } = (0, xk.D)(), [dk, uk] = (0, Xk.useState)(null), Kk = (0, nk.M)(dk);
      let Qk = Yk(Vk && ek.touchKey ? ek.touchKey : ek.key);
      return null !== ik ? Qk = Yk("oneblockGame:obPickABlock", {
        key: ik
      }) : wk > 0 && (Qk = Yk("oneblockGame:obMineFirst", {
        count: wk
      })), (0, ck.jsx)("div", {
        className: pk()("OBQuestCardContainer", {
          Below: Kk
        }),
        children: (0, ck.jsxs)("div", {
          ref: uk,
          className: pk()("OBQuestCard", {
            Completed: Tk,
            Short: wk > 0 || null !== ik
          }),
          role: "status",
          children: [(0, ck.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, ck.jsx)(Jk.d, {
              itemName: ek.icon,
              amount: 1
            }), Tk && (0, ck.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, ck.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, ck.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Qk
            }), Sk > 1 && (0, ck.jsx)(qk, {
              className: "OBQuestCardTaskBar",
              progress: Ck,
              goal: Sk
            }), null !== Gk && Gk.blocksMined < Gk.plainsAt && (0, ck.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, ck.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Yk("oneblockGame:obCardPlainsIn", {
                  count: Gk.plainsAt - Gk.blocksMined
                })
              }), (0, ck.jsx)(qk, {
                className: "OBQuestCardPlainsBar",
                progress: Gk.blocksMined,
                goal: Gk.plainsAt,
                hideCount: !0
              })]
            })]
          }), Tk && (0, ck.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function qk(kk) {
      let {
        className: ek,
        progress: Ck,
        goal: Xk,
        hideCount: Sk = !1
      } = kk;
      const Tk = Math.min(Ck, Xk);
      return (0, ck.jsxs)("div", {
        className: pk()("OBQuestCardBar", ek),
        children: [(0, ck.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Xk,
          "aria-valuenow": Tk,
          children: (0, ck.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Xk>0?Tk/Xk:0})`
            }
          })
        }), !Sk && (0, ck.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Tk, "/", Xk]
        })]
      })
    }

    function bk(kk) {
      let {
        hud: ek
      } = kk;
      return (0, ck.jsx)("div", {
        ref: kk => {
          ek.setPointer(kk)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, ck.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const rk = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Mk = 6400;

    function jk(kk, ek) {
      const Ck = Math.ceil((kk - 3200) / Mk);
      if (Ck !== Math.ceil((ek - 3200) / Mk) || Ck <= 0) return null;
      const Xk = Ck * Mk + 6;
      return [Xk, 10, Xk]
    }
    const Lk = function(kk, ek, Ck, Tk) {
      let wk, {
          localPlayerId: ik
        } = Tk,
        Vk = [],
        Yk = null,
        dk = null;
      const uk = new Qk((() => {
        const kk = wk.getPositionView(ik);
        return null === kk ? null : jk(kk[0], kk[2])
      }));
      return {
        onCreate: kk => {
          wk = kk, Yk = new Gk(wk), dk = (0, Sk.P)((0, Xk.createElement)(Xk.Fragment, null, (0, Xk.createElement)(Zk, {
            hud: uk
          }), (0, Xk.createElement)(yk)))
        },
        onClose: () => {
          var kk, ek;
          null === (kk = dk) || void 0 === kk || kk(), uk.dispose(), null === (ek = Yk) || void 0 === ek || ek.dispose(), Yk = null
        },
        onReceivedMessageFromServer: (kk, ek) => {
          if ("oneBlockNextBlocks" === kk) Vk = ek.blocks.map((kk => wk.blockNameToBlockId(kk)));
          else if ("obQuestCard" === kk) uk.receiveCard(ek);
          else if ("obGhostLedge" === kk) {
            var Ck;
            null === (Ck = Yk) || void 0 === Ck || Ck.Rd(ek)
          } else "obBlockPop" === kk ? uk.receivePop(ek) : "obPhaseParty" === kk && uk.receiveParty(ek)
        },
        onAfterRender: (kk, ek) => {
          var Ck;
          null === (Ck = Yk) || void 0 === Ck || Ck.afterRender(kk), uk.afterRender(ek)
        },
        pd: () => {
          if (0 === Vk.length) return;
          const kk = wk.getPositionView(ik),
            ek = jk(kk[0], kk[2]);
          if (!ek) return;
          const [Ck, Xk, Sk] = ek;
          if (wk.isBlockInLoadedChunk(Ck, Xk, Sk) && 0 === wk.getBlockId(Ck, Xk, Sk)) {
            const kk = Vk.shift();
            wk.setBlockId(Ck, Xk, Sk, kk)
          }
        },
        onPlayerAltAction: (kk, ek, Ck, Xk, Sk, Tk) => {
          ! function(kk, ek, Ck, Xk) {
            if (!Ck || "Mesh" !== kk.getEntityType(Ck)) return !1;
            const Sk = rk[kk.getEntityName(Ck)];
            !!Sk && kk.openShop(ek, Xk, Sk)
          }(wk, kk, Tk, !1)
        }
      }
    }
  },
  66740: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      c: () => Gk,
      f: () => wk,
      h: () => Vk,
      l: () => Yk
    });
    var Xk = Ck(66748),
      Sk = Ck(66154);
    const Tk = .35,
      wk = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      ik = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Gk = [.95, .2, .15];
    class Vk {
      constructor() {
        this.groups = []
      }
      add(kk, ek, Ck, Sk, Tk) {
        let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Xk.c;
        for (const Xk of this.groups)
          if (uk(Xk, Sk, Tk)) return Xk.cells.push(kk, ek, Ck), void Xk.boxes.push(wk);
        this.groups.push({
          rgb: Sk,
          look: Tk,
          cells: [kk, ek, Ck],
          boxes: [wk]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Yk {
      constructor(kk) {
        this.api = kk, this.shown = []
      }
      show(kk) {
        const ek = [];
        for (const Ck of kk) {
          const kk = this.shown.findIndex((kk => {
            let {
              group: ek
            } = kk;
            return uk(ek, Ck.rgb, Ck.look) && Kk(ek, Ck)
          })); - 1 === kk ? ek.push(this.build(Ck)) : (ek.push(this.shown[kk]), this.shown.splice(kk, 1))
        }
        this.dispose(), this.shown = ek
      }
      dispose() {
        for (const {
            meshes: kk
          }
          of this.shown)
          for (const ek of kk) this.api.disposeGameMesh(ek);
        this.shown = []
      }
      build(kk) {
        const {
          rgb: ek,
          look: Ck,
          boxes: Xk
        } = kk, wk = [ek[0] + (1 - ek[0]) * Tk, ek[1] + (1 - ek[1]) * Tk, ek[2] + (1 - ek[2]) * Tk], ik = [this.buildMesh(kk.cells, ek, Ck.alpha, ((kk, ek, Sk, Tk) => {
          dk(kk, ek, Sk, Xk[Tk], Ck.size, !1)
        })), this.buildMesh(kk.cells, wk, Ck.alpha, ((kk, ek, Sk, Tk) => {
          dk(kk, ek, Sk, Xk[Tk], Ck.size, !0)
        }))];
        return Ck.crossed && ik.push(this.buildMesh(kk.cells, ek, .9, ((kk, ek, Xk) => {
          (0, Sk.k)(kk, ek, Xk, Ck.size + .01, .12)
        }))), {
          group: kk,
          meshes: ik
        }
      }
      buildMesh(kk, ek, Ck, Xk) {
        const Sk = [kk[0], kk[1], kk[2]],
          Tk = [],
          wk = [];
        for (let ik = 0; ik < kk.length; ik += 3) Xk(Tk, wk, [kk[ik] - Sk[0] + .5, kk[ik + 1] - Sk[1] + .5, kk[ik + 2] - Sk[2] + .5], ik / 3);
        return this.api.createGameMesh({
          positions: Tk,
          indices: wk
        }, {
          rgb: [ek[0], ek[1], ek[2]],
          alpha: Ck
        }, Sk)
      }
    }

    function dk(kk, ek, Ck, Xk, Tk, wk) {
      for (let ik = 0; ik < Xk.length; ik += 6) {
        const Gk = [0, 0, 0],
          Vk = [0, 0, 0];
        for (let kk = 0; kk < 3; kk++) Gk[kk] = Ck[kk] + ((Xk[ik + kk] + Xk[ik + kk + 3]) / 2 - .5) * Tk, Vk[kk] = (Xk[ik + kk + 3] - Xk[ik + kk]) * Tk;
        (0, Sk.f)(kk, ek, Gk, Vk, wk)
      }
    }

    function uk(kk, ek, Ck) {
      return kk.rgb[0] === ek[0] && kk.rgb[1] === ek[1] && kk.rgb[2] === ek[2] && kk.look === Ck
    }

    function Kk(kk, ek) {
      if (kk.cells.length !== ek.cells.length) return !1;
      for (let Ck = 0; Ck < kk.cells.length; Ck++)
        if (kk.cells[Ck] !== ek.cells[Ck]) return !1;
      return kk.boxes.every(((kk, Ck) => kk === ek.boxes[Ck]))
    }
  },
  66359: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => Tk
    });
    const Xk = new WeakMap;

    function Sk(kk) {
      let ek = Xk.get(kk);
      return ek || (ek = {
        hidden: kk.hidden,
        x: NaN,
        y: NaN
      }, Xk.set(kk, ek)), ek
    }

    function Tk(kk, ek) {
      const Ck = Sk(kk);
      Ck.hidden !== ek && (Ck.hidden = ek, kk.hidden = ek)
    }

    function wk(kk, ek, Ck) {
      const Xk = Sk(kk);
      Xk.x === ek && Xk.y === Ck || (Xk.x = ek, Xk.y = Ck, kk.style.translate = `${ek}vw ${Ck}vh`)
    }
  },
  66748: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      e: () => dk
    });
    var Xk = Ck(10567),
      Sk = Ck(10589),
      Tk = Ck(10602);
    const wk = [0, 0, 0, 1, 1, 1],
      ik = (0, Sk.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Gk = (0, Sk.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Vk = (0, Sk.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Yk = [0, 1, 2, 3].map((kk => (0, Sk.b)((0, Sk.o)([
        [3, 2, 0, 5, 7, 3]
      ], kk))));

    function dk(kk) {
      const {
        Tm: ek,
        model: Ck,
        blockModel: Sk,
        meta: dk
      } = Xk.h[kk];
      return void 0 !== ek ? ek : "CentreCross" === Ck ? ik : null !== Sk && void 0 !== Sk && Sk.startsWith("torch") ? dk.halfblockPlacement === Tk.d.side ? Yk[dk.rot - 1] : dk.halfblockPlacement === Tk.d.top ? Vk : Gk : wk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);