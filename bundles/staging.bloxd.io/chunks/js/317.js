export const id = 317;
export const ids = [317];
export const modules = {
  41157: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      rasterNametag: () => Ye
    });
    var Me = Ne(41166),
      qe = Ne(41175),
      ye = Ne(41278);
    async function Ye(ee) {
      var Pe;
      await ye.k.load();
      const Ne = {
          name: ee.name,
          info: null,
          colour: null !== (Pe = ee.nameColour) && void 0 !== Pe ? Pe : "default",
          ranks: ee.ranks,
          effects: [],
          health: null,
          sl: null,
          hideNameSeed: null,
          player: !ee.isYou && void 0 === ee.relation
        },
        Ye = document.createElement("canvas");
      Ye.getContext("2d", {
        willReadFrequently: !0
      });
      const [te, le] = (0, qe.c)((0, qe.f)(Me.b.Nametag, Ne), Ye, !0);
      return 0 === te || 0 === le ? null : {
        src: Ye.toDataURL("image/png"),
        width: te,
        height: le
      }
    }
  },
  41121: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      capturePreviewPicture: () => We,
      holdPreviewsLow: () => ye.d,
      openLiveFigure: () => ze,
      pageRenderBackend: () => Ve.Q,
      rasterNametag: () => de.rasterNametag,
      yoursOnly: () => Fe
    });
    var Me = Ne(4885),
      qe = Ne(38992),
      ye = Ne(41129),
      Ye = Ne(41137),
      te = Ne(5667),
      le = Ne(6479);
    var se = Ne(41143),
      Qe = Ne(41147);
    const xe = 16,
      Re = 40;
    let Le = null;

    function me(ee, Pe) {
      let {
        canvas: Ne,
        x: Me,
        width: qe
      } = ee;
      if (0 === qe || 0 === Ne.height) return null;
      if (Le ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Le) return null;
      const ye = Le.canvas;
      ye.height = Math.min(Ne.height, Pe), ye.width = Math.max(1, Math.round(qe * ye.height / Ne.height));
      const Ye = Le;
      return Ye.imageSmoothingQuality = "high", Ye.drawImage(Ne, Me, 0, qe, Ne.height, 0, 0, ye.width, ye.height), {
        cols: ye.width,
        rows: ye.height,
        pixels: Ye.getImageData(0, 0, ye.width, ye.height).data
      }
    }
    var he = Ne(792),
      ue = Ne(4578);
    const He = 30,
      Xe = 1e4;
    var de = Ne(41157),
      Ve = Ne(41307);
    const Fe = !1,
      Se = (Ze = {
        joinedAt: ye.C,
        playable: ye.G
      }, {
        minGapMs: () => {
          const ee = Ze.joinedAt();
          return null !== ee && je() - ee >= 1500 && !Ze.playable() ? 1e3 : 250
        },
        now: je = () => performance.now()
      });
    var Ze, je;
    const Ke = Ye.b * le.f / le.d;

    function ze(ee, Pe, Ne, le) {
      const Le = qe.f.openCharacter(ee, "player");
      let de = !1,
        Ve = !1,
        Fe = null,
        Ze = {
          alpha: Me.d.player.yaw,
          beta: Me.d.player.pitch
        };
      let je = null,
        ze = null;
      const We = async () => {
        const ee = Le.dev.canvas(),
          Pe = await (Me = () => ee.isConnected && function(ee) {
            const Pe = me((0, se.d)(ee), xe);
            return null !== Pe && (0, Qe.d)(Pe.pixels)
          }(ee), qe = ye.c, Ye = () => !de && Le.isReady(), te = Se, new Promise((ee => {
            let Pe = Number.NEGATIVE_INFINITY;
            const Ne = () => {
              qe((() => {
                try {
                  if (!Ye()) return void ee(!1);
                  const qe = te.now(),
                    ye = "function" === typeof te.minGapMs ? te.minGapMs() : te.minGapMs;
                  if (qe - Pe >= ye && (Pe = qe, Me())) return void ee(!0);
                  Ne()
                } catch (qe) {
                  console.warn("[loading-character] couldn't read a figure's frame", qe), ee(!1)
                }
              }))
            };
            Ne()
          })));
        var Me, qe, Ye, te;
        return !Pe || de || Ve || (Ve = !0, Ne(!0)), Pe
      };
      return Le.ready.then((() => !de && function(ee, Pe, Ne) {
        for (const Ye of he.p) {
          var Me;
          ee.setCosmetic(Ye, null !== (Me = Pe.cosmetics[Ye]) && void 0 !== Me ? Me : (0, ue.b)(Ye))
        }
        const qe = Promise.all(he.p.map((Pe => ee.untilDrawn(Pe)))).then((() => !0)),
          ye = new Promise((ee => {
            setTimeout((() => {
              Ne((() => {
                ee(!1)
              }))
            }), Xe)
          }));
        return Promise.race([qe, ye])
      }(Le, Pe, ye.c))).then((async ee => {
        if (!de && Le.isReady() && await We() && ee) return (0, se.g)(Le.dev.canvas(), (() => !de && Le.isReady()), le, He)
      })).catch((ee => {
        console.warn("[loading-character] a figure couldn't draw", ee)
      })), {
        resize: (ee, Pe) => {
          const Me = (0, Ye.d)(ee, Pe, window.devicePixelRatio, void 0, Ke),
            qe = null !== Fe && (Fe[0] !== Me[0] || Fe[1] !== Me[1]);
          Fe = Me, Le.resize(ee, Pe, Ke), qe && Ve && (Ve = !1, Ne(!1), We())
        },
        turn: (ee, Pe) => {
          !de && Le.isReady() && ((ee, Pe) => {
            Ze = (0, te.i)(Ze, ee, Pe), Le.setOrbit({
              yaw: Ze.alpha,
              pitch: Ze.beta
            })
          })(ee, Pe)
        },
        readHitMask: () => {
          var ee;
          null === (ee = ze) || void 0 === ee || ee();
          const Pe = ee => {
            ze = (0, ye.c)((() => {
              ze = null;
              const Ne = Le.dev.canvas(),
                Me = !de && Le.isReady() && Ne.isConnected ? function(ee) {
                  const Pe = me({
                    canvas: ee,
                    x: 0,
                    width: ee.width
                  }, Re);
                  if (null === Pe || !(0, Qe.d)(Pe.pixels)) return null;
                  const Ne = new Uint8Array(Pe.cols * Pe.rows);
                  for (let Me = 0; Me < Ne.length; Me++) Ne[Me] = 0 !== Pe.pixels[4 * Me + 3] ? 1 : 0;
                  return {
                    cols: Pe.cols,
                    rows: Pe.rows,
                    drawn: Ne
                  }
                }(Ne) : null;
              null !== Me ? je = Me : ee > 1 && !de && Pe(ee - 1)
            }))
          };
          Pe(He)
        },
        hitMask: () => je,
        close: () => {
          var ee;
          de = !0, null === (ee = ze) || void 0 === ee || ee(), Le.close()
        }
      }
    }

    function We(ee, Pe) {
      return new Promise((Ne => {
        const Me = qe => {
          (0, ye.c)((() => {
            if (!Pe()) return void Ne(null);
            const ye = ee.isConnected ? (0, se.j)((0, se.d)(ee)) : null;
            null !== ye || qe <= 1 || !ee.isConnected ? Ne(ye) : Me(qe - 1)
          }))
        };
        Me(He)
      }))
    }
  },
  41137: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      d: () => ye
    });
    const Me = 4e5,
      qe = 2;

    function ye(ee, Pe, Ne) {
      let [ye, Ye] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Pe], te = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me, le = Math.min(Number.isFinite(Ne) && Ne > 0 ? Ne : 1, qe);
      const se = Math.max(0, ye, ee) * Math.max(0, Ye, Pe) * le * le;
      return se > te && (le *= Math.sqrt(te / se)), [Math.max(1, Math.floor(Math.max(0, ee) * le)), Math.max(1, Math.floor(Math.max(0, Pe) * le))]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);