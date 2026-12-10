export const id = 28;
export const ids = [28];
export const modules = {
  37571: (ff, tf, If) => {
    If.d(tf, {
      D: () => zf,
      G: () => lf,
      e: () => Uf,
      g: () => wf,
      k: () => of,
      l: () => Cf,
      m: () => af,
      n: () => df,
      q: () => sf,
      r: () => Df,
      s: () => Jf,
      v: () => rf,
      z: () => Tf
    });
    var bf = If(77),
      ef = If(4531),
      Lf = If(4089),
      nf = If(28),
      Ef = If(5975);
    const af = 8,
      df = "InGameHeaderContainer",
      sf = "TopRightElements",
      Df = "TopRightAlerts";

    function zf(ff) {
      const [tf] = (0, ef.b)(), [If, Lf] = (0, bf.useState)(!1);
      return (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const tf = document.querySelector(`.${df}`),
          If = document.querySelector(`.${sf}`),
          bf = () => {
            const bf = ff.getBoundingClientRect(),
              ef = tf ? tf.getBoundingClientRect().right : 0,
              nf = If ? If.getBoundingClientRect().left : window.innerWidth,
              Ef = bf.left < ef + af,
              df = bf.right > nf - af;
            Lf(Ef || df)
          };
        bf();
        const ef = new ResizeObserver(bf);
        return ef.observe(ff), tf && ef.observe(tf), If && ef.observe(If), () => {
          ef.disconnect()
        }
      }), [ff, tf]), If
    }
    const uf = `.InGameUi .${df}`,
      Xf = [uf, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      of = `.InGameUi .${sf}`,
      Cf = `${of} .${Ef.d}`,
      wf = "cornerPushed",
      Uf = 1e3;

    function Jf(ff, tf, If) {
      for (const bf of If) tf.includes(bf) || ff.observe(bf);
      for (const bf of tf) If.includes(bf) || ff.unobserve(bf);
      return If
    }

    function rf(ff, tf) {
      return Of(ff).some((ff => kf(ff, tf)))
    }

    function Tf(ff, tf) {
      return Of(ff).some((ff => {
        var If;
        return ff.getBoundingClientRect().bottom > tf.top && 0 !== (null === (If = ff.closest(`.${Ef.g}-exit`)) || void 0 === If ? void 0 : If.getBoundingClientRect().height) && kf(ff, tf)
      }))
    }

    function Of(ff) {
      return Array.from(ff.querySelectorAll(`:scope > .${Ef.g} .NotificationToast`))
    }

    function kf(ff, tf) {
      const If = ff.getBoundingClientRect(),
        bf = new DOMMatrixReadOnly(getComputedStyle(ff).transform).m41;
      return If.width > 0 && tf.left < If.right - bf + af && tf.right > If.left - bf - af
    }
    const Kf = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff,
        If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ef, df] = (0, bf.useState)(Kf), sf = (0, bf.useRef)(null);
      return (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const bf = new ResizeObserver((() => {
          Of()
        }));
        bf.observe(ff), tf && tf !== ff && bf.observe(tf);
        let Ef = [],
          zf = null;

        function wf(ff, tf, If) {
          df((bf => bf.top === ff && bf.bottom === tf && bf.belowToasts === If ? bf : {
            top: ff,
            bottom: tf,
            belowToasts: If
          }))
        }

        function Tf(ff) {
          var If, bf;
          const ef = null !== (If = null === tf || void 0 === tf || null === (bf = tf.offsetParent) || void 0 === bf ? void 0 : bf.getBoundingClientRect().top) && void 0 !== If ? If : 0;
          return Math.ceil(ff + af / 2) - Math.round(ef)
        }

        function Of() {
          var tf;
          const Lf = ff.getBoundingClientRect(),
            nf = Math.ceil(Lf.bottom),
            df = function() {
              var ff, tf;
              const If = Xf.map((ff => document.querySelector(ff))).filter((ff => null !== ff));
              zf = ef ? document.querySelector(Cf) : null;
              const Lf = null === (ff = zf) || void 0 === ff ? void 0 : ff.closest(of),
                nf = null === (tf = zf) || void 0 === tf ? void 0 : tf.closest(`.${Df}`);
              return Ef = Jf(bf, Ef, zf && Lf && nf ? [...If, zf, Lf, nf] : If), If
            }(),
            sf = function(ff) {
              if (!zf) return null;
              const tf = zf.getBoundingClientRect();
              return tf.height <= 0 ? null : rf(zf, ff) ? Tf(tf.bottom) : null
            }(Lf),
            Uf = df.filter((ff => {
              const tf = ff.getBoundingClientRect();
              return tf.width > 0 && tf.height > 0 && Lf.left < tf.right + af && Lf.right > tf.left - af
            }));
          if (0 === Uf.length && !If) return void wf(null, nf, sf);
          const Of = df.find((ff => ff.matches(uf)));
          wf(Tf(Math.max(null !== (tf = null === Of || void 0 === Of ? void 0 : Of.getBoundingClientRect().bottom) && void 0 !== tf ? tf : 0, ...Uf.map((ff => ff.getBoundingClientRect().bottom)))), nf, sf)
        }
        sf.current = Of;
        const kf = setInterval(Of, Uf);
        Of(), window.addEventListener("resize", Of);
        const Kf = (0, nf.g)(Lf.i, Of);
        return () => {
          sf.current = null, bf.disconnect(), clearInterval(kf), window.removeEventListener("resize", Of), Kf()
        }
      }), [ff, tf, If, ef]), (0, bf.useLayoutEffect)((() => {
        var ff;
        null === (ff = sf.current) || void 0 === ff || ff.call(sf)
      }), [Ef.top, Ef.belowToasts]), Ef
    }
  },
  64107: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      f: () => nf,
      i: () => Ef,
      k: () => df,
      m: () => Df,
      q: () => zf,
      u: () => sf
    });
    const bf = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ef = [0, 1, 2, 0, 2, 3],
      Lf = [4, 5];

    function nf(ff, tf, If, bf, ef) {
      for (let nf = 0; nf < 6; nf++) Lf.includes(nf) === ef && uf(ff, tf, If, bf, nf)
    }

    function Ef(ff, tf, If, bf) {
      for (let ef = 0; ef < 6; ef++) uf(ff, tf, If, bf, ef)
    }

    function af(ff, tf, If, bf, ef) {
      for (let Lf = 0; Lf < 3; Lf++) {
        const [nf, af] = [(Lf + 1) % 3, (Lf + 2) % 3];
        for (const df of [-1, 1])
          for (const sf of [-1, 1]) {
            const Df = [If[0], If[1], If[2]];
            Df[nf] += df * bf[nf] / 2, Df[af] += sf * bf[af] / 2;
            const zf = [ef, ef, ef];
            zf[Lf] = bf[Lf] + ef, Ef(ff, tf, Df, zf)
          }
      }
    }

    function df(ff, tf, If, Lf, nf) {
      for (let Ef = 0; Ef < 6; Ef++)
        for (const af of [0, 1]) {
          const [df, sf, Df] = [af + 2, af + 1, (af + 3) % 4], zf = ff.length / 3;
          for (const [tf, ef] of [
              [af, sf],
              [df, sf],
              [df, Df],
              [af, Df]
            ])
            for (let af = 0; af < 3; af++) {
              const df = bf[3 * (4 * Ef + tf) + af],
                sf = bf[3 * (4 * Ef + ef) + af];
              ff.push((df + (sf - df) * nf) * Lf / 2 + If[af])
            }
          for (const ff of ef) tf.push(zf + ff)
        }
    }

    function sf(ff, tf, If) {
      const bf = [tf[0] - ff[0], tf[1] - ff[1], tf[2] - ff[2]],
        ef = [(ff[0] + tf[0]) / 2, (ff[1] + tf[1]) / 2, (ff[2] + tf[2]) / 2],
        Lf = [];
      for (let nf = 0; nf < 3; nf++) {
        const Ef = (nf + 1) % 3,
          af = (nf + 2) % 3;
        for (const df of [ff[Ef], tf[Ef]])
          for (const sf of [ff[af], tf[af]]) {
            const ff = [0, 0, 0],
              tf = [If, If, If];
            ff[nf] = ef[nf], tf[nf] = bf[nf] + If, ff[Ef] = df, ff[af] = sf, Lf.push([ff, tf])
          }
      }
      return Lf
    }

    function Df(ff, tf, If) {
      const bf = tf[0][0],
        ef = [],
        Lf = [];
      for (const [nf, af] of tf) Ef(ef, Lf, [nf[0] - bf[0], nf[1] - bf[1], nf[2] - bf[2]], af);
      return ff.createGameMesh({
        positions: ef,
        indices: Lf
      }, If, bf)
    }

    function zf(ff, tf, If, bf) {
      const ef = [],
        Lf = [];
      for (const [nf, af, df, sf, Df, zf] of tf) Ef(ef, Lf, [sf + .5, Df + .5, zf + .5], [nf, af, df]);
      return ff.createGameMesh({
        positions: ef,
        indices: Lf
      }, If, bf)
    }

    function uf(ff, tf, If, Lf, nf) {
      let [Ef, af, df] = If, [sf, Df, zf] = Lf;
      const uf = ff.length / 3;
      for (let ef = 4 * nf; ef < 4 * nf + 4; ef++) ff.push(bf[3 * ef] * sf / 2 + Ef, bf[3 * ef + 1] * Df / 2 + af, bf[3 * ef + 2] * zf / 2 + df);
      for (const bf of ef) tf.push(uf + bf)
    }
  },
  64632: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Pf
    });
    var bf = If(77),
      ef = If(3982),
      Lf = If(64636);
    const nf = [1, .62, .05],
      Ef = [.35, .45, .55, .65, .55, .45].map((ff => ({
        size: .85,
        alpha: ff,
        crossed: !1
      })));
    class af {
      constructor(ff) {
        this.api = ff, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Lf.l(ff)
      }
      Fs(ff) {
        this.cells = ff, this.shown = "", 0 === ff.length && this.meshes.dispose()
      }
      afterRender(ff) {
        if (0 === this.cells.length) return;
        this.pulseMs += ff;
        const tf = Ef[Math.floor(this.pulseMs / 160) % Ef.length],
          If = new Lf.k,
          bf = [];
        for (let Lf = 0; Lf < this.cells.length; Lf += 3) {
          const [ff, ef, Ef] = [this.cells[Lf], this.cells[Lf + 1], this.cells[Lf + 2]];
          this.api.isBlockInLoadedChunk(ff, ef, Ef) && 0 === this.api.getBlockId(ff, ef, Ef) && (If.add(ff, ef, Ef, nf, tf), bf.push(ff, ef, Ef))
        }
        const ef = `${Ef.indexOf(tf)}|${bf.join(",")}`;
        ef !== this.shown && (this.shown = ef, this.meshes.show(If.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var df = If(28),
      sf = If(64294);
    const Df = "obQuestCardChanged",
      zf = "obBlockPop",
      uf = "obPhaseParty";
    class Xf {
      constructor(ff) {
        this.getOneBlockPos = ff, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ff) {
        null === this.holdTimeout ? (this.card = ff, df.f.Os(Df, ff, !0), "task" === ff[0] && ff[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ff = this.pending;
          this.pending = null, null !== ff && this.receiveCard(ff)
        }), 1e3))) : this.pending = ff
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ff) {
        df.f.Os(zf, ff, !0)
      }
      receiveParty(ff) {
        df.f.Os(uf, ff, !0)
      }
      setPointer(ff) {
        this.pointer = ff
      }
      afterRender(ff) {
        const tf = this.pointer;
        if (null === tf) return;
        const If = this.getOneBlockPos(),
          bf = null === If ? null : ff.projectWorldPosToViewport([If[0] + .5, If[1] + 1.9, If[2] + .5]),
          ef = null !== bf && bf.x >= 0 && bf.x <= 100 && bf.y >= 0 && bf.y <= 100;
        (0, sf.d)(tf, !ef), ef && (0, sf.b)(tf, Math.round(100 * bf.x) / 100, Math.round(100 * bf.y) / 100)
      }
    }
    var of = If(2535), Cf = If(1761), wf = If(1379), Uf = If(1474);
    let Jf = 1;

    function rf() {
      const [ff, tf] = (0, bf.useState)([]), [If, ef] = (0, bf.useState)(null);
      return (0, Cf.e)(zf, (() => {
        const ff = {
          id: Jf++,
          driftRem: 6 * (Math.random() - .5)
        };
        tf((tf => [...tf.slice(-4), ff])), setTimeout((() => {
          tf((tf => tf.filter((tf => tf.id !== ff.id))))
        }), 900)
      })), (0, Cf.e)(uf, (ff => {
        ef({
          id: Jf++,
          wire: ff
        })
      })), (0, Uf.jsxs)(Uf.Fragment, {
        children: [(0, Uf.jsx)("div", {
          className: "OBBlockPops",
          children: ff.map((ff => (0, Uf.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ff.driftRem}rem`
            },
            children: (0, Uf.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ff.id)))
        }), null !== If && (0, Uf.jsx)(Of, {
          wire: If.wire,
          onDone: () => {
            ef((ff => (null === ff || void 0 === ff ? void 0 : ff.id) === If.id ? null : ff))
          }
        }, If.id)]
      })
    }
    const Tf = {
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

    function Of(ff) {
      let {
        wire: tf,
        onDone: If
      } = ff;
      const {
        t: ef
      } = (0, wf.B)(), [Lf, nf, Ef, af] = tf, df = Object.hasOwn(Tf, Lf) ? ef(Tf[Lf]) : Lf, sf = (0, bf.useRef)(If);
      return sf.current = If, (0, bf.useEffect)((() => {
        const ff = setTimeout((() => {
          sf.current()
        }), 5200);
        return () => {
          clearTimeout(ff)
        }
      }), []), (0, Uf.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Uf.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ff, tf) => (0, Uf.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * tf % 100 + "%",
              "--ob-confetti-delay": tf % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (tf % 2 === 0 ? 1 : -1)
            }
          }, tf)))
        }), (0, Uf.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": nf
          },
          children: [(0, Uf.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: ef("oneblockGame:obPartyUnlocked", {
              phase: df
            })
          }), Ef.length > 0 && (0, Uf.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Uf.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: ef("oneblockGame:obPartyNewBlocks")
            }), Ef.map((ff => (0, Uf.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Uf.jsx)(of.c, {
                itemName: ff,
                amount: 1
              })
            }, ff)))]
          }), af && (0, Uf.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Uf.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Uf.jsx)(of.c, {
                itemName: "Chest",
                amount: 1
              })
            }), ef("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var kf = If(1293),
      Kf = If.n(kf),
      lf = If(37571);
    const Bf = {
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

    function Qf(ff) {
      let {
        hud: tf
      } = ff;
      const If = (0, Cf.f)(Df, tf.getCard());
      if ("none" === If[0] || void 0 === Bf[If[1]]) return null;
      const [, bf, ef, Lf, nf, Ef, af, df, sf, zf] = If;
      return (0, Uf.jsxs)(Uf.Fragment, {
        children: [(0, Uf.jsx)(Yf, {
          task: Bf[bf],
          progress: ef,
          goal: Lf,
          completed: nf,
          mineFirst: Ef,
          pickBlockKey: zf,
          plains: "reach_plains" === bf ? null : {
            blocksMined: af,
            plainsAt: df
          },
          touch: sf
        }, bf), "mine_1" === bf && 0 === ef && !nf && (0, Uf.jsx)(Sf, {
          hud: tf
        })]
      })
    }

    function Yf(ff) {
      let {
        task: tf,
        progress: If,
        goal: ef,
        completed: Lf,
        mineFirst: nf,
        pickBlockKey: Ef,
        plains: af,
        touch: df
      } = ff;
      const {
        t: sf
      } = (0, wf.B)(), [Df, zf] = (0, bf.useState)(null), uf = (0, lf.D)(Df);
      let Xf = sf(df && tf.touchKey ? tf.touchKey : tf.key);
      return null !== Ef ? Xf = sf("oneblockGame:obPickABlock", {
        key: Ef
      }) : nf > 0 && (Xf = sf("oneblockGame:obMineFirst", {
        count: nf
      })), (0, Uf.jsx)("div", {
        className: Kf()("OBQuestCardContainer", {
          Below: uf
        }),
        children: (0, Uf.jsxs)("div", {
          ref: zf,
          className: Kf()("OBQuestCard", {
            Completed: Lf,
            Short: nf > 0 || null !== Ef
          }),
          role: "status",
          children: [(0, Uf.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Uf.jsx)(of.c, {
              itemName: tf.icon,
              amount: 1
            }), Lf && (0, Uf.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Uf.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Uf.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Xf
            }), ef > 1 && (0, Uf.jsx)(Af, {
              className: "OBQuestCardTaskBar",
              progress: If,
              goal: ef
            }), null !== af && af.blocksMined < af.plainsAt && (0, Uf.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Uf.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: sf("oneblockGame:obCardPlainsIn", {
                  count: af.plainsAt - af.blocksMined
                })
              }), (0, Uf.jsx)(Af, {
                className: "OBQuestCardPlainsBar",
                progress: af.blocksMined,
                goal: af.plainsAt,
                hideCount: !0
              })]
            })]
          }), Lf && (0, Uf.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Af(ff) {
      let {
        className: tf,
        progress: If,
        goal: bf,
        hideCount: ef = !1
      } = ff;
      const Lf = Math.min(If, bf);
      return (0, Uf.jsxs)("div", {
        className: Kf()("OBQuestCardBar", tf),
        children: [(0, Uf.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": bf,
          "aria-valuenow": Lf,
          children: (0, Uf.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${bf>0?Lf/bf:0})`
            }
          })
        }), !ef && (0, Uf.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Lf, "/", bf]
        })]
      })
    }

    function Sf(ff) {
      let {
        hud: tf
      } = ff;
      return (0, Uf.jsx)("div", {
        ref: ff => {
          tf.setPointer(ff)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Uf.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Vf = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const jf = 6400;

    function Rf(ff, tf) {
      const If = Math.ceil((ff - 3200) / jf);
      if (If !== Math.ceil((tf - 3200) / jf) || If <= 0) return null;
      const bf = If * jf + 6;
      return [bf, 10, bf]
    }
    const Pf = function(ff, tf, If, Lf) {
      let nf, {
          localPlayerId: Ef
        } = Lf,
        df = [],
        sf = null,
        Df = null;
      const zf = new Xf((() => {
        const ff = nf.getPositionView(Ef);
        return null === ff ? null : Rf(ff[0], ff[2])
      }));
      return {
        onCreate: ff => {
          nf = ff, sf = new af(nf), Df = (0, ef.R)((0, bf.createElement)(bf.Fragment, null, (0, bf.createElement)(Qf, {
            hud: zf
          }), (0, bf.createElement)(rf)))
        },
        onClose: () => {
          var ff, tf;
          null === (ff = Df) || void 0 === ff || ff(), zf.dispose(), null === (tf = sf) || void 0 === tf || tf.dispose(), sf = null
        },
        onReceivedMessageFromServer: (ff, tf) => {
          if ("oneBlockNextBlocks" === ff) df = tf.blocks.map((ff => nf.blockNameToBlockId(ff)));
          else if ("obQuestCard" === ff) zf.receiveCard(tf);
          else if ("obGhostLedge" === ff) {
            var If;
            null === (If = sf) || void 0 === If || If.Fs(tf)
          } else "obBlockPop" === ff ? zf.receivePop(tf) : "obPhaseParty" === ff && zf.receiveParty(tf)
        },
        onAfterRender: (ff, tf) => {
          var If;
          null === (If = sf) || void 0 === If || If.afterRender(ff), zf.afterRender(tf)
        },
        tD: () => {
          if (0 === df.length) return;
          const ff = nf.getPositionView(Ef),
            tf = Rf(ff[0], ff[2]);
          if (!tf) return;
          const [If, bf, ef] = tf;
          if (nf.isBlockInLoadedChunk(If, bf, ef) && 0 === nf.getBlockId(If, bf, ef)) {
            const ff = df.shift();
            nf.setBlockId(If, bf, ef, ff)
          }
        },
        onPlayerAltAction: (ff, tf, If, bf, ef, Lf) => {
          ! function(ff, tf, If, bf) {
            if (!If || "Mesh" !== ff.getEntityType(If)) return !1;
            const ef = Vf[ff.getEntityName(If)];
            !!ef && ff.openShop(tf, bf, ef)
          }(nf, ff, Lf, !1)
        }
      }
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
  64294: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff) {
      let tf = bf.get(ff);
      return tf || (tf = {
        hidden: ff.hidden,
        x: NaN,
        y: NaN
      }, bf.set(ff, tf)), tf
    }

    function Lf(ff, tf) {
      const If = ef(ff);
      If.hidden !== tf && (If.hidden = tf, ff.hidden = tf)
    }

    function nf(ff, tf, If) {
      const bf = ef(ff);
      bf.x === tf && bf.y === If || (bf.x = tf, bf.y = If, ff.style.translate = `${tf}vw ${If}vh`)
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
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);