export const id = 239;
export const ids = [239, 261];
export const modules = {
  38414: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      capturePreviewPicture: () => Te,
      holdPreviewsLow: () => Ne.c,
      openLiveFigure: () => Ye,
      pageRenderBackend: () => le.C,
      rasterNametag: () => ze
    });
    var Be = Pe(1408),
      fe = Pe(3738),
      Ee = Pe(36198),
      Ne = Pe(38421),
      Qe = Pe(38424),
      Fe = Pe(36176),
      ge = Pe(38428),
      Ue = Pe(38531),
      Ke = Pe(4906);
    var ke = Pe(4921);
    var ie = Pe(4911);
    const de = new(Pe(38566).c)(new URL(Pe.p + Pe.u(42), Pe.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var me = Pe(1924),
      Oe = Pe(105);
    const Re = 3e4,
      ue = 1e4;
    let Ze = null,
      Se = !1,
      re = 0;
    const Ie = new Map;

    function De() {
      return !Se && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Oe.isWebKit)()
    }

    function be(ee) {
      var Me;
      Se || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ee}`), Se = !0, null === (Me = Ze) || void 0 === Me || Me.then((ee => {
        ee.terminate()
      }), (() => {})), Ze = null;
      for (const Pe of Ie.values()) Pe("failed");
      Ie.clear()
    }

    function ve() {
      return Ze ??= (async () => {
        const ee = await async function() {
          return await de.ready(), de.start()
        }(), Me = new Promise(((Me, Pe) => {
          ee.onmessage = Pe => {
            var Be;
            let {
              data: fe
            } = Pe;
            "started" !== fe.type ? "failed" !== fe.type ? (null === (Be = Ie.get(fe.id)) || void 0 === Be || Be(fe.url), Ie.delete(fe.id)) : be(`failed a picture (${fe.message})`) : Me(ee)
          }, ee.onerror = ee => {
            ee.preventDefault();
            const Me = ee.message || "its script did not load or run";
            be(`stopped (${Me})`), Pe(new Error(Me))
          }
        }));
        return (0, me.n)(Me, Re, `did not start in ${Re/1e3} s`).catch((Me => {
          throw ee.terminate(), Me
        }))
      })(), Ze
    }
    const ne = 480,
      Ae = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function ae(ee, Me) {
      try {
        performance.measure(ee, {
          start: Me,
          end: performance.now()
        })
      } catch {}
    }

    function oe(ee) {
      const Me = Math.min(ee.width, Math.round(ee.height * Ke.d));
      return {
        canvas: ee,
        x: Math.round((ee.width - Me) / 2),
        width: Me
      }
    }

    function we(ee, Me, Pe, Be) {
      return new Promise((fe => {
        let Ee = !1;
        const Qe = Be => {
          (0, Ne.b)((() => {
            if (!Me() || !ee.isConnected) return void fe();
            const Ne = oe(ee),
              Fe = Je(Ne);
            if (null === Fe) return void fe();
            const ge = Pe.wanted(Fe.height);
            if ("take" !== ge) return "hU" === ge && Pe.hU(), void fe();
            const Ue = (0, ie.v)(),
              Ke = () => {
                Be > 1 && Me() ? Qe(Be - 1) : fe()
              },
              ke = ee => {
                const Me = performance.now();
                Pe.taken(ee, Fe.height, Ue), ae(Ae.keep, Me)
              },
              de = performance.now(),
              Re = !Ee && Pe.offThread() && De() ? function(ee, Me) {
                const {
                  canvas: Pe,
                  x: Be,
                  width: fe
                } = ee;
                try {
                  if ((0, Oe.isBlink)()) {
                    const ee = {
                      resizeWidth: Me.width,
                      resizeHeight: Me.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Pe, Be, 0, fe, Pe.height, ee).then((ee => ({
                      bitmap: ee,
                      crop: {
                        x: 0,
                        width: ee.width
                      }
                    })))
                  }
                  return createImageBitmap(Pe).then((ee => ({
                    bitmap: ee,
                    crop: {
                      x: Be,
                      width: fe
                    }
                  })))
                } catch {
                  return null
                }
              }(Ne, Fe) : null;
            if (null === Re) {
              const ee = Xe(Ne);
              return ae(Ae.page, de), null === ee ? void Ke() : (ke(ee), void fe())
            }
            ae(Ae.snapshot, de);
            (async () => {
              let ee;
              try {
                ee = await Re
              } catch {
                return Ee = !0, void Ke()
              }
              const Me = await async function(ee, Me, Pe, Be) {
                let fe = null;
                if (!Se) try {
                  fe = await ve()
                } catch (ge) {
                  be(`did not start (${String(ge)})`)
                }
                if (null === fe || Se) return ee.close(), "failed";
                const Ee = ++re,
                  Ne = new Promise((ee => {
                    Ie.set(Ee, ee)
                  })),
                  Qe = {
                    type: "picture",
                    id: Ee,
                    bitmap: ee,
                    crop: Me,
                    width: Pe,
                    height: Be
                  };
                try {
                  fe.postMessage(Qe, [ee])
                } catch (ge) {
                  return Ie.delete(Ee), ee.close(), be(`refused a picture (${String(ge)})`), "failed"
                }
                const Fe = `did not answer in ${ue/1e3} s`;
                return (0, me.n)(Ne, ue, Fe).catch((() => (be(Fe), "failed")))
              }(ee.bitmap, ee.crop, Fe.width, Fe.height).catch((() => "failed"));
              ae(Ae.worker, de), null !== Me && "failed" !== Me ? (ke(Me), fe()) : Ke()
            })()
          }))
        };
        Qe(Be)
      }))
    }

    function Je(ee) {
      let {
        canvas: Me,
        width: Pe
      } = ee;
      if (0 === Pe || 0 === Me.height) return null;
      const Be = Math.min(1, ne / Me.height);
      return {
        width: Math.max(1, Math.round(Pe * Be)),
        height: Math.max(1, Math.round(Me.height * Be))
      }
    }

    function Xe(ee) {
      const Me = Je(ee);
      if (null === Me) return null;
      const {
        canvas: Pe,
        x: Be,
        width: fe
      } = ee, Ee = document.createElement("canvas");
      Ee.width = Me.width, Ee.height = Me.height;
      const Ne = Ee.getContext("2d", {
        willReadFrequently: !0
      });
      return Ne ? (Ne.drawImage(Pe, Be, 0, fe, Pe.height, 0, 0, Ee.width, Ee.height), function(ee) {
        for (let Me = 3; Me < ee.length; Me += 4)
          if (0 !== ee[Me]) return !0;
        return !1
      }(Ne.getImageData(0, 0, Ee.width, Ee.height).data) ? Ee.toDataURL("image/webp", .85) : null) : null
    }
    var le = Pe(38569);
    const Ge = 16,
      Ve = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Ne.q
      },
      ye = 30,
      Le = 1e4,
      Ce = Qe.c * Ke.d / Ke.b,
      We = 40;

    function Ye(ee, Me, Pe, ge) {
      let Ue = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
        dx: 0,
        dy: 0
      });
      const Ke = Ee.i.openCharacter(ee, "player");
      let ie = !1,
        de = !1,
        me = null;
      const Oe = {
        alpha: Ee.d.player.yaw,
        beta: Ee.d.player.pitch
      };
      let Re = Oe,
        ue = null;
      const Ze = () => {
          var ee;
          null === (ee = ue) || void 0 === ee || ee(), ue = null
        },
        Se = (ee, Me) => {
          Re = (0, Fe.h)(Re, ee, Me), Ke.setOrbit({
            yaw: Re.alpha,
            pitch: Re.beta
          })
        };
      let re = null,
        Ie = null;
      const De = (ee, Me) => {
          (0, ke.i)((() => ie ? {
            dx: 0,
            dy: 0
          } : ee()), ((ee, Me) => {
            ie || Se(ee, Me)
          }), Ne.b, (() => {
            ie || Me()
          }))
        },
        be = async () => {
          const ee = Ke.dev.canvas(),
            Me = await (Be = () => ee.isConnected && function(ee) {
              const Me = He(oe(ee), Ge);
              return null !== Me && qe(Me.pixels)
            }(ee), fe = Ne.b, Ee = () => !ie && Ke.isReady(), Qe = Ve, new Promise((ee => {
              let Me = Number.NEGATIVE_INFINITY;
              const Pe = () => {
                fe((() => {
                  try {
                    if (!Ee()) return void ee(!1);
                    if (Qe.skip()) return void ee(!0);
                    const fe = Qe.now();
                    if (fe - Me >= Qe.minGapMs && (Me = fe, Be())) return void ee(!0);
                    Pe()
                  } catch (fe) {
                    console.warn("[loading-character] couldn't read a figure's frame", fe), ee(!1)
                  }
                }))
              };
              Pe()
            })));
          var Be, fe, Ee, Qe;
          return !Me || ie || de || (de = !0, De(Ue, (() => {
            de && Pe(!0)
          }))), Me
        };
      return Ke.ready.then((() => {
        if (ie) return !1;
        for (const Ne of Be.u) {
          var ee;
          Ke.setCosmetic(Ne, null !== (ee = Me.cosmetics[Ne]) && void 0 !== ee ? ee : (0, fe.b)(Ne))
        }
        const Pe = Promise.all(Be.u.map((ee => Ke.untilDrawn(ee)))).then((() => !0)),
          Ee = new Promise((ee => {
            setTimeout((() => {
              (0, Ne.b)((() => {
                ee(!1)
              }))
            }), Le)
          }));
        return Promise.race([Pe, Ee])
      })).then((async ee => {
        if (!ie && Ke.isReady() && await be() && ee) return we(Ke.dev.canvas(), (() => !ie && Ke.isReady()), ge, ye)
      })).catch((ee => {
        console.warn("[loading-character] a figure couldn't draw", ee)
      })), {
        resize: (ee, Me) => {
          const Be = (0, Qe.d)(ee, Me, window.devicePixelRatio, void 0, Ce),
            fe = null !== me && (me[0] !== Be[0] || me[1] !== Be[1]);
          me = Be, Ke.resize(ee, Me, Ce), fe && de && (de = !1, Pe(!1), be())
        },
        turn: (ee, Me) => {
          Ze(), !ie && Ke.isReady() && Se(ee, Me)
        },
        settle: ee => {
          if (Ze(), ie || !Ke.isReady()) return;
          const Me = Re,
            Pe = {
              alpha: (0, ke.f)(Re.alpha, Oe.alpha),
              beta: Oe.beta
            },
            Be = performance.now();
          let fe = 0;
          const Ee = () => {
            const Ne = (performance.now() - Be) / ee;
            Re = (0, ke.g)(Me, Pe, Ne), Ke.setOrbit({
              yaw: Re.alpha,
              pitch: Re.beta
            }), fe = Ne < 1 ? requestAnimationFrame(Ee) : 0
          };
          fe = requestAnimationFrame(Ee), ue = () => {
            cancelAnimationFrame(fe)
          }
        },
        stopSettle: Ze,
        showTurned: De,
        readHitMask: () => {
          var ee;
          null === (ee = Ie) || void 0 === ee || ee();
          const Me = ee => {
            Ie = (0, Ne.b)((() => {
              Ie = null;
              const Pe = Ke.dev.canvas(),
                Be = !ie && Ke.isReady() && Pe.isConnected ? function(ee) {
                  const Me = He({
                    canvas: ee,
                    x: 0,
                    width: ee.width
                  }, We);
                  if (null === Me || !qe(Me.pixels)) return null;
                  const Pe = new Uint8Array(Me.cols * Me.rows);
                  for (let Be = 0; Be < Pe.length; Be++) Pe[Be] = 0 !== Me.pixels[4 * Be + 3] ? 1 : 0;
                  return {
                    cols: Me.cols,
                    rows: Me.rows,
                    drawn: Pe
                  }
                }(Pe) : null;
              null !== Be ? re = Be : ee > 1 && !ie && Me(ee - 1)
            }))
          };
          Me(ye)
        },
        hitMask: () => re,
        close: () => {
          var ee;
          ie = !0, Ze(), null === (ee = Ie) || void 0 === ee || ee(), Ke.close()
        }
      }
    }

    function Te(ee, Me) {
      return new Promise((Pe => {
        const Be = fe => {
          (0, Ne.b)((() => {
            if (!Me()) return void Pe(null);
            const Ee = ee.isConnected ? Xe(oe(ee)) : null;
            null !== Ee || fe <= 1 || !ee.isConnected ? Pe(Ee) : Be(fe - 1)
          }))
        };
        Be(ye)
      }))
    }
    let xe = null;

    function He(ee, Me) {
      let {
        canvas: Pe,
        x: Be,
        width: fe
      } = ee;
      if (0 === fe || 0 === Pe.height) return null;
      if (xe ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === xe) return null;
      const Ee = xe.canvas;
      Ee.height = Math.min(Pe.height, Me), Ee.width = Math.max(1, Math.round(fe * Ee.height / Pe.height));
      const Ne = xe;
      return Ne.imageSmoothingQuality = "high", Ne.drawImage(Pe, Be, 0, fe, Pe.height, 0, 0, Ee.width, Ee.height), {
        cols: Ee.width,
        rows: Ee.height,
        pixels: Ne.getImageData(0, 0, Ee.width, Ee.height).data
      }
    }

    function qe(ee) {
      for (let Me = 3; Me < ee.length; Me += 4)
        if (0 !== ee[Me]) return !0;
      return !1
    }
    async function ze(ee) {
      var Me;
      await Ue.m.load();
      const Pe = {
          name: ee.name,
          info: null,
          colour: null !== (Me = ee.nameColour) && void 0 !== Me ? Me : "default",
          ranks: ee.ranks,
          effects: [],
          health: null,
          KQ: null,
          hideNameSeed: null,
          player: !ee.isYou && void 0 === ee.relation
        },
        Be = document.createElement("canvas");
      Be.getContext("2d", {
        willReadFrequently: !0
      });
      const [fe, Ee] = (0, ge.d)((0, ge.e)(ge.c.Nametag, Pe), Be, !0);
      return 0 === fe || 0 === Ee ? null : {
        src: Be.toDataURL("image/png"),
        width: fe,
        height: Ee
      }
    }
  },
  36202: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      f: () => fe,
      j: () => Ke
    });
    var Be = Pe(1820);

    function fe(ee) {
      var Me;
      return {
        ...Qe.store,
        yaw: Qe.store.yaw + (null !== (Me = Be.e[ee].previewYaw) && void 0 !== Me ? Me : 0)
      }
    }
    const Ee = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ne = {
        ...Ee,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Qe = {
        player: Ee,
        store: Ne,
        showcase: {
          ...Ne,
          target: [0, 1.9, 0]
        }
      };

    function Fe(ee, Me) {
      ee instanceof Promise ? ee.then(Me).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Me(ee)
    }
    class ge {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Me;
        this.view = ee, null === (Me = this.opened) || void 0 === Me || Me.show(ee)
      }
      resize(ee, Me) {
        var Pe;
        this.size = {
          width: ee,
          height: Me
        }, null === (Pe = this.opened) || void 0 === Pe || Pe.resize(ee, Me)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class Ue {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Fe(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Me;
        return null !== (ee = null === (Me = this.opened) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Me) {
        var Pe;
        null === (Pe = this.opened) || void 0 === Pe || Pe.setCosmetic(ee, Me)
      }
      setNametag(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.setNametag(ee)
      }
      playEmote(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.playEmote(ee)
      }
      setOrbit(ee) {
        var Me;
        null === (Me = this.opened) || void 0 === Me || Me.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      async untilDrawn(ee) {
        var Me;
        await this.ready, await (null === (Me = this.opened) || void 0 === Me ? void 0 : Me.untilDrawn(ee))
      }
      resize() {
        for (var ee, Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        this.size = Pe, null === (ee = this.opened) || void 0 === ee || ee.resize(...Pe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const Ke = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new ge(this.current().openMob(ee))
      }
      openPet(ee) {
        return new ge(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new ge(this.current().openMobLineup(ee))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Me) {
        return new Ue(this.current().openCharacter(ee, Me))
      }
    }
  },
  36198: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be.e,
      g: () => Be.f,
      i: () => Be.j
    });
    var Be = Pe(36202);
    class fe {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class Ee {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290), Pe.e(305), Pe.e(308), Pe.e(95), Pe.e(267), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(94), Pe.e(186)]).then((() => Pe(43880))))), this.characterScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(177), Pe.e(274), Pe.e(290), Pe.e(305), Pe.e(308), Pe.e(95), Pe.e(236), Pe.e(267), Pe.e(118), Pe.e(280), Pe.e(219), Pe.e(271), Pe.e(136), Pe.e(94), Pe.e(291), Pe.e(185)]).then((() => Pe(43973)))))
      }
      openMob(ee) {
        return this.mobScene.run((Me => Me.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Me => Me.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Me => Me.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Me) {
        return this.characterScene.run((Pe => Pe.openCharacterPreview(ee, Me)))
      }
    }
    Be.j.setDefaultHost((() => new Ee))
  },
  38424: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      d: () => Ee
    });
    const Be = 4e5,
      fe = 2;

    function Ee(ee, Me, Pe) {
      let [Ee, Ne] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Me], Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Be, Fe = Math.min(Number.isFinite(Pe) && Pe > 0 ? Pe : 1, fe);
      const ge = Math.max(0, Ee, ee) * Math.max(0, Ne, Me) * Fe * Fe;
      return ge > Qe && (Fe *= Math.sqrt(Qe / ge)), [Math.max(1, Math.floor(Math.max(0, ee) * Fe)), Math.max(1, Math.floor(Math.max(0, Me) * Fe))]
    }
  },
  36176: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be,
      g: () => Ke,
      h: () => Ue
    });
    const Be = .01,
      fe = .08,
      Ee = .01,
      Ne = 5,
      Qe = 100,
      Fe = 40,
      ge = 800;

    function Ue(ee, Me, Pe) {
      return {
        ...ee,
        alpha: ee.alpha - Me * Be,
        beta: Math.min(Math.PI - Ee, Math.max(Ee, ee.beta - Pe * Be))
      }
    }

    function Ke(ee) {
      const {
        canvas: Me
      } = ee;
      let Pe = null;
      const Be = ee => {
          var Be;
          Pe = {
            pointer: ee.pointerId,
            x: ee.clientX,
            y: ee.clientY
          }, null === (Be = Me.setPointerCapture) || void 0 === Be || Be.call(Me, ee.pointerId)
        },
        Ee = Me => {
          var Be;
          const fe = ee.orbit;
          if ((null === (Be = Pe) || void 0 === Be ? void 0 : Be.pointer) !== Me.pointerId || null === fe) return;
          const Ee = Me.clientX - Pe.x,
            Ne = Me.clientY - Pe.y;
          Pe = {
            ...Pe,
            x: Me.clientX,
            y: Me.clientY
          }, ee.setOrbit({
            ...Ue(fe, Ee, Ne),
            radius: fe.radius
          })
        },
        Ke = ee => {
          var Me;
          (null === (Me = Pe) || void 0 === Me ? void 0 : Me.pointer) === ee.pointerId && (Pe = null)
        },
        ke = Me => {
          const Pe = ee.orbit;
          if (null === Pe) return;
          Me.preventDefault();
          const Be = Me.deltaY * (Me.deltaMode === WheelEvent.DOM_DELTA_LINE ? Fe : Me.deltaMode === WheelEvent.DOM_DELTA_PAGE ? ge : 1),
            Ee = Math.min(Qe, Math.max(Ne, Pe.radius + Be * fe));
          ee.setOrbit({
            ...Pe,
            radius: Ee
          })
        };
      return Me.style.touchAction = "none", Me.addEventListener("pointerdown", Be), Me.addEventListener("pointermove", Ee), Me.addEventListener("pointerup", Ke), Me.addEventListener("pointercancel", Ke), Me.addEventListener("wheel", ke, {
        passive: !1
      }), () => {
        Me.removeEventListener("pointerdown", Be), Me.removeEventListener("pointermove", Ee), Me.removeEventListener("pointerup", Ke), Me.removeEventListener("pointercancel", Ke), Me.removeEventListener("wheel", ke)
      }
    }
  },
  38421: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Oe,
      c: () => Ue,
      f: () => ie,
      h: () => Ke,
      l: () => Re,
      o: () => de,
      p: () => me,
      q: () => ke
    });
    const Be = 30,
      fe = 4;
    let Ee = 0,
      Ne = !1,
      Qe = !1,
      Fe = Number.NEGATIVE_INFINITY,
      ge = [];

    function Ue() {
      0 === Ee && (Ne = !1, Qe = !1), Ee++;
      let ee = !1;
      return () => {
        ee || (ee = !0, Ee--)
      }
    }

    function Ke(ee) {
      ee && (Qe = !0)
    }

    function ke() {
      return Qe
    }

    function ie(ee) {
      Ne = ee
    }

    function de() {
      return Ee > 0
    }

    function me(ee) {
      return !(Ee > 0 && (Ne || ee - Fe < 1e3 / Be - fe)) && (Fe = ee, !0)
    }

    function Oe(ee) {
      return ge.push(ee), () => {
        ge = ge.filter((Me => Me !== ee))
      }
    }

    function Re() {
      if (0 === ge.length) return;
      const ee = ge;
      ge = [];
      for (const Pe of ee) try {
        Pe()
      } catch (Me) {
        console.warn("[bloxd-previews] an after-draw callback threw", Me)
      }
    }
  },
  38774: (ee, Me, Pe) => {
    function Be(ee) {
      return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
    }
    Pe.d(Me, {
      c: () => fe,
      d: () => Fe,
      g: () => Ue,
      i: () => Qe,
      k: () => Ne,
      o: () => ge,
      p: () => Be,
      q: () => Ee
    });
    const fe = "https://discord.gg/playbloxd";

    function Ee(ee, Me) {
      return "download" === ee ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ee || "noContext" === ee || "graphicsLost" === ee ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ee}Title`,
        help: `wasmUnsupported:${ee}Help${Me?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Me ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Me ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ee ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Ne(ee, Me) {
      return {
        ...Ee(ee, Me),
        help: Me ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
      }
    }

    function Qe(ee) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ee}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function Fe(ee, Me) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Me ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ee.code
        },
        discordLink: Me,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function ge() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Ue(ee, Me, Pe) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Pe ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ee.reason
        },
        discordLink: null === ee.name,
        confirm: Me ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  38566: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    const Be = {
      wait: function(ee) {
        return new Promise((Me => {
          setTimeout(Me, ee)
        }))
      },
      stallMs: 2e4
    };
    class fe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Be;
        this.url = ee, this.options = Me, this.timing = Pe, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Me => (this.fetchAbort === ee && (this.fetchAbort = null), Me)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(ee) {
        for (let Me = 0;; Me++) {
          const Pe = new URL(this.url);
          if (Me > 0 && Pe.searchParams.set("cache-bust", `${Date.now()}-${Me}`), await this.fetchWhole(Pe, ee)) return this.scriptUrl = Pe, !0;
          if (Me >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Me), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Me) {
        const Pe = new AbortController;
        let Be;
        const fe = () => {
            clearTimeout(Be), Be = setTimeout((() => {
              Pe.abort()
            }), this.timing.stallMs)
          },
          Ee = () => {
            Pe.abort()
          };
        Me.addEventListener("abort", Ee, {
          once: !0
        }), fe();
        try {
          var Ne;
          const Me = await fetch(ee, {
            signal: Pe.signal
          });
          if (!Me.ok) return !1;
          const Be = null === (Ne = Me.body) || void 0 === Ne ? void 0 : Ne.getReader();
          if (!Be) return !1;
          for (;;) {
            const {
              done: ee
            } = await Be.read();
            if (ee) return !0;
            fe()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Be), Me.removeEventListener("abort", Ee)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);