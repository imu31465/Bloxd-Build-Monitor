export const id = 27;
export const ids = [27];
export const modules = {
  37305: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP,
      l: () => IP,
      o: () => gP,
      r: () => jP,
      s: () => HP
    });
    var AP = RP(71),
      fP = RP(4486),
      sP = RP(4003),
      SP = RP(23),
      GP = RP(5817);
    const lP = 8,
      wP = "InGameHeaderContainer",
      IP = "TopRightElements",
      gP = "TopRightAlerts";

    function jP(PP) {
      const [JP] = (0, fP.d)(), [RP, sP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const JP = document.querySelector(`.${wP}`),
          RP = document.querySelector(`.${IP}`),
          AP = () => {
            const AP = PP.getBoundingClientRect(),
              fP = JP ? JP.getBoundingClientRect().right : 0,
              SP = RP ? RP.getBoundingClientRect().left : window.innerWidth,
              GP = AP.left < fP + lP,
              wP = AP.right > SP - lP;
            sP(GP || wP)
          };
        AP();
        const fP = new ResizeObserver(AP);
        return fP.observe(PP), JP && fP.observe(JP), RP && fP.observe(RP), () => {
          fP.disconnect()
        }
      }), [PP, JP]), RP
    }
    const vP = `.InGameUi .${wP}`,
      yP = [vP, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zP = `.InGameUi .${IP}`,
      pP = `${zP} .${GP.c}`,
      xP = 1e3,
      LP = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function HP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP,
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [GP, wP] = (0, AP.useState)(LP), IP = (0, AP.useRef)(null);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const AP = new ResizeObserver((() => {
          ZP()
        }));
        AP.observe(PP), JP && JP !== PP && AP.observe(JP);
        let GP = [],
          jP = null;

        function LP(PP, JP, RP) {
          wP((AP => AP.top === PP && AP.bottom === JP && AP.belowToasts === RP ? AP : {
            top: PP,
            bottom: JP,
            belowToasts: RP
          }))
        }

        function HP(PP) {
          var RP, AP;
          const fP = null !== (RP = null === JP || void 0 === JP || null === (AP = JP.offsetParent) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : 0;
          return Math.ceil(PP + lP / 2) - Math.round(fP)
        }

        function ZP() {
          var JP;
          const sP = PP.getBoundingClientRect(),
            SP = Math.ceil(sP.bottom),
            wP = function() {
              var PP, JP;
              const RP = yP.map((PP => document.querySelector(PP))).filter((PP => null !== PP));
              jP = fP ? document.querySelector(pP) : null;
              const sP = null === (PP = jP) || void 0 === PP ? void 0 : PP.closest(zP),
                SP = null === (JP = jP) || void 0 === JP ? void 0 : JP.closest(`.${gP}`),
                lP = jP && sP && SP ? [...RP, jP, sP, SP] : RP;
              for (const fP of lP) GP.includes(fP) || AP.observe(fP);
              for (const fP of GP) lP.includes(fP) || AP.unobserve(fP);
              return GP = lP, RP
            }(),
            IP = function(PP) {
              if (!jP) return null;
              const JP = jP.getBoundingClientRect();
              return JP.height <= 0 ? null : Array.from(jP.querySelectorAll(".NotificationToast")).some((JP => {
                const RP = JP.getBoundingClientRect();
                return RP.width > 0 && PP.left < RP.right + lP && PP.right > RP.left - lP
              })) ? HP(JP.bottom) : null
            }(sP),
            xP = wP.filter((PP => {
              const JP = PP.getBoundingClientRect();
              return JP.width > 0 && JP.height > 0 && sP.left < JP.right + lP && sP.right > JP.left - lP
            }));
          if (0 === xP.length && !RP) return void LP(null, SP, IP);
          const ZP = wP.find((PP => PP.matches(vP)));
          LP(HP(Math.max(null !== (JP = null === ZP || void 0 === ZP ? void 0 : ZP.getBoundingClientRect().bottom) && void 0 !== JP ? JP : 0, ...xP.map((PP => PP.getBoundingClientRect().bottom)))), SP, IP)
        }
        IP.current = ZP;
        const nP = setInterval(ZP, xP);
        ZP(), window.addEventListener("resize", ZP);
        const DP = (0, SP.o)(sP.f, ZP);
        return () => {
          IP.current = null, AP.disconnect(), clearInterval(nP), window.removeEventListener("resize", ZP), DP()
        }
      }), [PP, JP, RP, fP]), (0, AP.useLayoutEffect)((() => {
        var PP;
        null === (PP = IP.current) || void 0 === PP || PP.call(IP)
      }), [GP.top, GP.belowToasts]), GP
    }
  },
  42461: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      f: () => SP,
      i: () => GP,
      k: () => wP,
      m: () => gP,
      o: () => jP,
      r: () => IP
    });
    const AP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      fP = [0, 1, 2, 0, 2, 3],
      sP = [4, 5];

    function SP(PP, JP, RP, AP, fP) {
      for (let SP = 0; SP < 6; SP++) sP.includes(SP) === fP && vP(PP, JP, RP, AP, SP)
    }

    function GP(PP, JP, RP, AP) {
      for (let fP = 0; fP < 6; fP++) vP(PP, JP, RP, AP, fP)
    }

    function lP(PP, JP, RP, AP, fP) {
      for (let sP = 0; sP < 3; sP++) {
        const [SP, lP] = [(sP + 1) % 3, (sP + 2) % 3];
        for (const wP of [-1, 1])
          for (const IP of [-1, 1]) {
            const gP = [RP[0], RP[1], RP[2]];
            gP[SP] += wP * AP[SP] / 2, gP[lP] += IP * AP[lP] / 2;
            const jP = [fP, fP, fP];
            jP[sP] = AP[sP] + fP, GP(PP, JP, gP, jP)
          }
      }
    }

    function wP(PP, JP, RP, sP, SP) {
      for (let GP = 0; GP < 6; GP++)
        for (const lP of [0, 1]) {
          const [wP, IP, gP] = [lP + 2, lP + 1, (lP + 3) % 4], jP = PP.length / 3;
          for (const [JP, fP] of [
              [lP, IP],
              [wP, IP],
              [wP, gP],
              [lP, gP]
            ])
            for (let lP = 0; lP < 3; lP++) {
              const wP = AP[3 * (4 * GP + JP) + lP],
                IP = AP[3 * (4 * GP + fP) + lP];
              PP.push((wP + (IP - wP) * SP) * sP / 2 + RP[lP])
            }
          for (const PP of fP) JP.push(jP + PP)
        }
    }

    function IP(PP, JP, RP) {
      const AP = [JP[0] - PP[0], JP[1] - PP[1], JP[2] - PP[2]],
        fP = [(PP[0] + JP[0]) / 2, (PP[1] + JP[1]) / 2, (PP[2] + JP[2]) / 2],
        sP = [];
      for (let SP = 0; SP < 3; SP++) {
        const GP = (SP + 1) % 3,
          lP = (SP + 2) % 3;
        for (const wP of [PP[GP], JP[GP]])
          for (const IP of [PP[lP], JP[lP]]) {
            const PP = [0, 0, 0],
              JP = [RP, RP, RP];
            PP[SP] = fP[SP], JP[SP] = AP[SP] + RP, PP[GP] = wP, PP[lP] = IP, sP.push([PP, JP])
          }
      }
      return sP
    }

    function gP(PP, JP, RP) {
      const AP = JP[0][0],
        fP = [],
        sP = [];
      for (const [SP, lP] of JP) GP(fP, sP, [SP[0] - AP[0], SP[1] - AP[1], SP[2] - AP[2]], lP);
      return PP.createGameMesh({
        positions: fP,
        indices: sP
      }, RP, AP)
    }

    function jP(PP, JP, RP, AP) {
      const fP = [],
        sP = [];
      for (const [SP, lP, wP, IP, gP, jP] of JP) GP(fP, sP, [IP + .5, gP + .5, jP + .5], [SP, lP, wP]);
      return PP.createGameMesh({
        positions: fP,
        indices: sP
      }, RP, AP)
    }

    function vP(PP, JP, RP, sP, SP) {
      let [GP, lP, wP] = RP, [IP, gP, jP] = sP;
      const vP = PP.length / 3;
      for (let fP = 4 * SP; fP < 4 * SP + 4; fP++) PP.push(AP[3 * fP] * IP / 2 + GP, AP[3 * fP + 1] * gP / 2 + lP, AP[3 * fP + 2] * jP / 2 + wP);
      for (const AP of fP) JP.push(vP + AP)
    }
  },
  43694: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => NP
    });
    var AP = RP(71),
      fP = RP(3902),
      sP = RP(43696);
    const SP = [1, .62, .05],
      GP = [.35, .45, .55, .65, .55, .45].map((PP => ({
        size: .85,
        alpha: PP,
        crossed: !1
      })));
    class lP {
      constructor(PP) {
        this.api = PP, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new sP.r(PP)
      }
      Xg(PP) {
        this.cells = PP, this.shown = "", 0 === PP.length && this.meshes.dispose()
      }
      afterRender(PP) {
        if (0 === this.cells.length) return;
        this.pulseMs += PP;
        const JP = GP[Math.floor(this.pulseMs / 160) % GP.length],
          RP = new sP.n,
          AP = [];
        for (let sP = 0; sP < this.cells.length; sP += 3) {
          const [PP, fP, GP] = [this.cells[sP], this.cells[sP + 1], this.cells[sP + 2]];
          this.api.isBlockInLoadedChunk(PP, fP, GP) && 0 === this.api.getBlockId(PP, fP, GP) && (RP.add(PP, fP, GP, SP, JP), AP.push(PP, fP, GP))
        }
        const fP = `${GP.indexOf(JP)}|${AP.join(",")}`;
        fP !== this.shown && (this.shown = fP, this.meshes.show(RP.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var wP = RP(23),
      IP = RP(42437);
    const gP = "obQuestCardChanged",
      jP = "obBlockPop",
      vP = "obPhaseParty";
    class yP {
      constructor(PP) {
        this.getOneBlockPos = PP, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(PP) {
        null === this.holdTimeout ? (this.card = PP, wP.m.lg(gP, PP, !0), "task" === PP[0] && PP[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const PP = this.pending;
          this.pending = null, null !== PP && this.receiveCard(PP)
        }), 1e3))) : this.pending = PP
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(PP) {
        wP.m.lg(jP, PP, !0)
      }
      receiveParty(PP) {
        wP.m.lg(vP, PP, !0)
      }
      setPointer(PP) {
        this.pointer = PP
      }
      afterRender(PP) {
        const JP = this.pointer;
        if (null === JP) return;
        const RP = this.getOneBlockPos(),
          AP = null === RP ? null : PP.projectWorldPosToViewport([RP[0] + .5, RP[1] + 1.9, RP[2] + .5]),
          fP = null !== AP && AP.x >= 0 && AP.x <= 100 && AP.y >= 0 && AP.y <= 100;
        (0, IP.e)(JP, !fP), fP && (0, IP.b)(JP, Math.round(100 * AP.x) / 100, Math.round(100 * AP.y) / 100)
      }
    }
    var zP = RP(2537),
      pP = RP(1781),
      xP = RP(1442),
      LP = RP(1536);
    let HP = 1;

    function ZP() {
      const [PP, JP] = (0, AP.useState)([]), [RP, fP] = (0, AP.useState)(null);
      return (0, pP.h)(jP, (() => {
        const PP = {
          id: HP++,
          driftRem: 6 * (Math.random() - .5)
        };
        JP((JP => [...JP.slice(-4), PP])), setTimeout((() => {
          JP((JP => JP.filter((JP => JP.id !== PP.id))))
        }), 900)
      })), (0, pP.h)(vP, (PP => {
        fP({
          id: HP++,
          wire: PP
        })
      })), (0, LP.jsxs)(LP.Fragment, {
        children: [(0, LP.jsx)("div", {
          className: "OBBlockPops",
          children: PP.map((PP => (0, LP.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${PP.driftRem}rem`
            },
            children: (0, LP.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, PP.id)))
        }), null !== RP && (0, LP.jsx)(DP, {
          wire: RP.wire,
          onDone: () => {
            fP((PP => (null === PP || void 0 === PP ? void 0 : PP.id) === RP.id ? null : PP))
          }
        }, RP.id)]
      })
    }
    const nP = {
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

    function DP(PP) {
      let {
        wire: JP,
        onDone: RP
      } = PP;
      const {
        t: fP
      } = (0, xP.A)(), [sP, SP, GP, lP] = JP, wP = Object.hasOwn(nP, sP) ? fP(nP[sP]) : sP, IP = (0, AP.useRef)(RP);
      return IP.current = RP, (0, AP.useEffect)((() => {
        const PP = setTimeout((() => {
          IP.current()
        }), 5200);
        return () => {
          clearTimeout(PP)
        }
      }), []), (0, LP.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, LP.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((PP, JP) => (0, LP.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * JP % 100 + "%",
              "--ob-confetti-delay": JP % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (JP % 2 === 0 ? 1 : -1)
            }
          }, JP)))
        }), (0, LP.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": SP
          },
          children: [(0, LP.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: fP("oneblockGame:obPartyUnlocked", {
              phase: wP
            })
          }), GP.length > 0 && (0, LP.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, LP.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: fP("oneblockGame:obPartyNewBlocks")
            }), GP.map((PP => (0, LP.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, LP.jsx)(zP.d, {
                itemName: PP,
                amount: 1
              })
            }, PP)))]
          }), lP && (0, LP.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, LP.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, LP.jsx)(zP.d, {
                itemName: "Chest",
                amount: 1
              })
            }), fP("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var TP = RP(1337),
      hP = RP.n(TP),
      aP = RP(37305);
    const YP = {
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

    function iP(PP) {
      let {
        hud: JP
      } = PP;
      const RP = (0, pP.l)(gP, JP.getCard());
      if ("none" === RP[0] || void 0 === YP[RP[1]]) return null;
      const [, AP, fP, sP, SP, GP, lP, wP, IP, jP] = RP;
      return (0, LP.jsxs)(LP.Fragment, {
        children: [(0, LP.jsx)(WP, {
          task: YP[AP],
          progress: fP,
          goal: sP,
          completed: SP,
          mineFirst: GP,
          pickBlockKey: jP,
          plains: "reach_plains" === AP ? null : {
            blocksMined: lP,
            plainsAt: wP
          },
          touch: IP
        }, AP), "mine_1" === AP && 0 === fP && !SP && (0, LP.jsx)(OP, {
          hud: JP
        })]
      })
    }

    function WP(PP) {
      let {
        task: JP,
        progress: RP,
        goal: fP,
        completed: sP,
        mineFirst: SP,
        pickBlockKey: GP,
        plains: lP,
        touch: wP
      } = PP;
      const {
        t: IP
      } = (0, xP.A)(), [gP, jP] = (0, AP.useState)(null), vP = (0, aP.r)(gP);
      let yP = IP(wP && JP.touchKey ? JP.touchKey : JP.key);
      return null !== GP ? yP = IP("oneblockGame:obPickABlock", {
        key: GP
      }) : SP > 0 && (yP = IP("oneblockGame:obMineFirst", {
        count: SP
      })), (0, LP.jsx)("div", {
        className: hP()("OBQuestCardContainer", {
          Below: vP
        }),
        children: (0, LP.jsxs)("div", {
          ref: jP,
          className: hP()("OBQuestCard", {
            Completed: sP,
            Short: SP > 0 || null !== GP
          }),
          role: "status",
          children: [(0, LP.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, LP.jsx)(zP.d, {
              itemName: JP.icon,
              amount: 1
            }), sP && (0, LP.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, LP.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, LP.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: yP
            }), fP > 1 && (0, LP.jsx)(mP, {
              className: "OBQuestCardTaskBar",
              progress: RP,
              goal: fP
            }), null !== lP && lP.blocksMined < lP.plainsAt && (0, LP.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, LP.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: IP("oneblockGame:obCardPlainsIn", {
                  count: lP.plainsAt - lP.blocksMined
                })
              }), (0, LP.jsx)(mP, {
                className: "OBQuestCardPlainsBar",
                progress: lP.blocksMined,
                goal: lP.plainsAt,
                hideCount: !0
              })]
            })]
          }), sP && (0, LP.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function mP(PP) {
      let {
        className: JP,
        progress: RP,
        goal: AP,
        hideCount: fP = !1
      } = PP;
      const sP = Math.min(RP, AP);
      return (0, LP.jsxs)("div", {
        className: hP()("OBQuestCardBar", JP),
        children: [(0, LP.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": AP,
          "aria-valuenow": sP,
          children: (0, LP.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${AP>0?sP/AP:0})`
            }
          })
        }), !fP && (0, LP.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [sP, "/", AP]
        })]
      })
    }

    function OP(PP) {
      let {
        hud: JP
      } = PP;
      return (0, LP.jsx)("div", {
        ref: PP => {
          JP.setPointer(PP)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, LP.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const rP = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const XP = 6400;

    function oP(PP, JP) {
      const RP = Math.ceil((PP - 3200) / XP);
      if (RP !== Math.ceil((JP - 3200) / XP) || RP <= 0) return null;
      const AP = RP * XP + 6;
      return [AP, 10, AP]
    }
    const NP = function(PP, JP, RP, sP) {
      let SP, {
          localPlayerId: GP
        } = sP,
        wP = [],
        IP = null,
        gP = null;
      const jP = new yP((() => {
        const PP = SP.getPositionView(GP);
        return null === PP ? null : oP(PP[0], PP[2])
      }));
      return {
        onCreate: PP => {
          SP = PP, IP = new lP(SP), gP = (0, fP.R)((0, AP.createElement)(AP.Fragment, null, (0, AP.createElement)(iP, {
            hud: jP
          }), (0, AP.createElement)(ZP)))
        },
        onClose: () => {
          var PP, JP;
          null === (PP = gP) || void 0 === PP || PP(), jP.dispose(), null === (JP = IP) || void 0 === JP || JP.dispose(), IP = null
        },
        onReceivedMessageFromServer: (PP, JP) => {
          if ("oneBlockNextBlocks" === PP) wP = JP.blocks.map((PP => SP.blockNameToBlockId(PP)));
          else if ("obQuestCard" === PP) jP.receiveCard(JP);
          else if ("obGhostLedge" === PP) {
            var RP;
            null === (RP = IP) || void 0 === RP || RP.Xg(JP)
          } else "obBlockPop" === PP ? jP.receivePop(JP) : "obPhaseParty" === PP && jP.receiveParty(JP)
        },
        onAfterRender: (PP, JP) => {
          var RP;
          null === (RP = IP) || void 0 === RP || RP.afterRender(PP), jP.afterRender(JP)
        },
        cg: () => {
          if (0 === wP.length) return;
          const PP = SP.getPositionView(GP),
            JP = oP(PP[0], PP[2]);
          if (!JP) return;
          const [RP, AP, fP] = JP;
          if (SP.isBlockInLoadedChunk(RP, AP, fP) && 0 === SP.getBlockId(RP, AP, fP)) {
            const PP = wP.shift();
            SP.setBlockId(RP, AP, fP, PP)
          }
        },
        onPlayerAltAction: (PP, JP, RP, AP, fP, sP) => {
          ! function(PP, JP, RP, AP) {
            if (!RP || "Mesh" !== PP.getEntityType(RP)) return !1;
            const fP = rP[PP.getEntityName(RP)];
            !!fP && PP.openShop(JP, AP, fP)
          }(SP, PP, sP, !1)
        }
      }
    }
  },
  43696: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP,
      g: () => lP,
      k: () => SP,
      n: () => wP,
      r: () => IP
    });
    var AP = RP(43702),
      fP = RP(42461);
    const sP = .35,
      SP = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      GP = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      lP = [.95, .2, .15];
    class wP {
      constructor() {
        this.groups = []
      }
      add(PP, JP, RP, fP, sP) {
        let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : AP.e;
        for (const AP of this.groups)
          if (jP(AP, fP, sP)) return AP.cells.push(PP, JP, RP), void AP.boxes.push(SP);
        this.groups.push({
          rgb: fP,
          look: sP,
          cells: [PP, JP, RP],
          boxes: [SP]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class IP {
      constructor(PP) {
        this.api = PP, this.shown = []
      }
      show(PP) {
        const JP = [];
        for (const RP of PP) {
          const PP = this.shown.findIndex((PP => {
            let {
              group: JP
            } = PP;
            return jP(JP, RP.rgb, RP.look) && vP(JP, RP)
          })); - 1 === PP ? JP.push(this.build(RP)) : (JP.push(this.shown[PP]), this.shown.splice(PP, 1))
        }
        this.dispose(), this.shown = JP
      }
      dispose() {
        for (const {
            meshes: PP
          }
          of this.shown)
          for (const JP of PP) this.api.disposeGameMesh(JP);
        this.shown = []
      }
      build(PP) {
        const {
          rgb: JP,
          look: RP,
          boxes: AP
        } = PP, SP = [JP[0] + (1 - JP[0]) * sP, JP[1] + (1 - JP[1]) * sP, JP[2] + (1 - JP[2]) * sP], GP = [this.buildMesh(PP.cells, JP, RP.alpha, ((PP, JP, fP, sP) => {
          gP(PP, JP, fP, AP[sP], RP.size, !1)
        })), this.buildMesh(PP.cells, SP, RP.alpha, ((PP, JP, fP, sP) => {
          gP(PP, JP, fP, AP[sP], RP.size, !0)
        }))];
        return RP.crossed && GP.push(this.buildMesh(PP.cells, JP, .9, ((PP, JP, AP) => {
          (0, fP.k)(PP, JP, AP, RP.size + .01, .12)
        }))), {
          group: PP,
          meshes: GP
        }
      }
      buildMesh(PP, JP, RP, AP) {
        const fP = [PP[0], PP[1], PP[2]],
          sP = [],
          SP = [];
        for (let GP = 0; GP < PP.length; GP += 3) AP(sP, SP, [PP[GP] - fP[0] + .5, PP[GP + 1] - fP[1] + .5, PP[GP + 2] - fP[2] + .5], GP / 3);
        return this.api.createGameMesh({
          positions: sP,
          indices: SP
        }, {
          rgb: [JP[0], JP[1], JP[2]],
          alpha: RP
        }, fP)
      }
    }

    function gP(PP, JP, RP, AP, sP, SP) {
      for (let GP = 0; GP < AP.length; GP += 6) {
        const lP = [0, 0, 0],
          wP = [0, 0, 0];
        for (let PP = 0; PP < 3; PP++) lP[PP] = RP[PP] + ((AP[GP + PP] + AP[GP + PP + 3]) / 2 - .5) * sP, wP[PP] = (AP[GP + PP + 3] - AP[GP + PP]) * sP;
        (0, fP.f)(PP, JP, lP, wP, SP)
      }
    }

    function jP(PP, JP, RP) {
      return PP.rgb[0] === JP[0] && PP.rgb[1] === JP[1] && PP.rgb[2] === JP[2] && PP.look === RP
    }

    function vP(PP, JP) {
      if (PP.cells.length !== JP.cells.length) return !1;
      for (let RP = 0; RP < PP.cells.length; RP++)
        if (PP.cells[RP] !== JP.cells[RP]) return !1;
      return PP.boxes.every(((PP, RP) => PP === JP.boxes[RP]))
    }
  },
  42437: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP) {
      let JP = AP.get(PP);
      return JP || (JP = {
        hidden: PP.hidden,
        x: NaN,
        y: NaN
      }, AP.set(PP, JP)), JP
    }

    function sP(PP, JP) {
      const RP = fP(PP);
      RP.hidden !== JP && (RP.hidden = JP, PP.hidden = JP)
    }

    function SP(PP, JP, RP) {
      const AP = fP(PP);
      AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
    }
  },
  43702: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP,
      f: () => gP
    });
    var AP = RP(11649),
      fP = RP(11675),
      sP = RP(11693);
    const SP = [0, 0, 0, 1, 1, 1],
      GP = (0, fP.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      lP = (0, fP.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      wP = (0, fP.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      IP = [0, 1, 2, 3].map((PP => (0, fP.b)((0, fP.j)([
        [3, 2, 0, 5, 7, 3]
      ], PP))));

    function gP(PP) {
      const {
        Tp: JP,
        model: RP,
        blockModel: fP,
        meta: gP
      } = AP.f[PP];
      return void 0 !== JP ? JP : "CentreCross" === RP ? GP : null !== fP && void 0 !== fP && fP.startsWith("torch") ? gP.halfblockPlacement === sP.e.side ? IP[gP.rot - 1] : gP.halfblockPlacement === sP.e.top ? wP : lP : SP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);