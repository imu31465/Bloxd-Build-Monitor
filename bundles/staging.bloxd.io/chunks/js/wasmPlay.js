export const id = 80;
export const ids = [80];
export const modules = {
  42422: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      h: () => fe
    });
    const Be = "The world isn't loaded, so no blocks can be seen.",
      fe = "The world isn't loaded, so nothing in it can be seen."
  },
  5763: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue
    });
    var Be = Pe(24),
      fe = Pe(26),
      Ee = Pe(1465),
      Ne = Pe(4115);
    const Qe = 3e4,
      Fe = 1e3;

    function ge() {
      return "visible" === document.visibilityState && "inGame" === Be.d.get("gameState") && (0, Ee.z)()
    }

    function Ue(ee, Me) {
      (0, Ne.s)() || function(ee, Me, Pe) {
        let Be = 0;
        const fe = setInterval((() => {
          Me() && (Be += Fe, Be >= ee && (clearInterval(fe), Pe()))
        }), Fe)
      }(Qe, ge, (() => {
        Me().then((() => {
          ee(`saved for the player after ${Qe/1e3} s of play`), (0, Ne.H)(), fe.i.cU("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  35938: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Me * ee.length))]
    }

    function fe(ee) {
      return ee.toFixed(1)
    }
    Pe.d(Me, {
      c: () => fe,
      d: () => Be
    })
  },
  40435: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      h: () => Ue,
      i: () => Se,
      j: () => Ze,
      k: () => ue
    });
    var Be = Pe(5763),
      fe = Pe(35938),
      Ee = Pe(4115);
    const Ne = 20,
      Qe = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "TK", "jobMs"];

    function Fe(ee) {
      return [...ee].sort(((ee, Me) => ee - Me))
    }
    const ge = [];

    function Ue(ee, Me, Pe) {
      return `${ee},${Me},${Pe}`
    }
    class Ke {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ee, Me) {
        var Pe;
        const Be = null !== (Pe = this.pending.get(ee)) && void 0 !== Pe ? Pe : [];
        Be.push({
          editAt: Me,
          meshJobId: 0
        }), this.pending.set(ee, Be)
      }
      frame(ee) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ee - this.lastFrameAt)), this.lastFrameAt = ee, this.frames++, ee - this.windowStart >= 1e3 && this.summarise(ee)
      }
      sent(ee, Me, Pe, Be, fe, Ee, Ne) {
        this.jobs.set(Me, {
          sentAt: Ne,
          receivedAt: 0,
          ahead: Pe,
          inFlight: Be,
          TK: fe,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Pe), this.maxCapacity = Math.max(this.maxCapacity, fe);
        for (const Fe of null !== (Qe = this.pending.get(ee)) && void 0 !== Qe ? Qe : []) {
          var Qe;
          Ee.includes(Fe.meshJobId) || (Fe.meshJobId = Me)
        }
      }
      received(ee, Me, Pe) {
        const Be = this.jobs.get(ee);
        void 0 !== Be && (this.roundTrips.push(Pe - Be.sentAt), Be.receivedAt = Pe, Be.jobMs = Me)
      }
      failed(ee) {
        this.jobs.delete(ee)
      }
      reassign(ee, Me, Pe) {
        this.jobs.delete(Me);
        for (const fe of null !== (Be = this.pending.get(ee)) && void 0 !== Be ? Be : []) {
          var Be;
          fe.meshJobId === Me && (fe.meshJobId = Pe)
        }
      }
      applied(ee, Me, Pe) {
        const Be = this.jobs.get(Me);
        this.jobs.delete(Me), void 0 !== Be && this.show(ee, Be, Pe, (ee => ee.meshJobId === Me))
      }
      emptied(ee, Me) {
        const Pe = {
          sentAt: Me,
          receivedAt: Me,
          ahead: 0,
          inFlight: 0,
          TK: 0,
          jobMs: 0
        };
        this.show(ee, Pe, Me, (() => !0))
      }
      show(ee, Me, Pe, Be) {
        const fe = this.pending.get(ee);
        if (!fe) return;
        const Ee = fe.filter((fe => !Be(fe) || (this.record(ee, fe.editAt, Me, Pe), !1)));
        Ee.length > 0 ? this.pending.set(ee, Ee) : this.pending.delete(ee)
      }
      BK(ee) {
        this.reported += ee, this === ie && this.reported >= Ne && null !== de && (de(), de = null)
      }
      record(ee, Me, Pe, Be) {
        const fe = {
          totalMs: Be - Me,
          slotMs: Pe.sentAt - Me,
          workerMs: Pe.receivedAt - Pe.sentAt,
          applyMs: Be - Pe.receivedAt,
          ahead: Pe.ahead,
          inFlight: Pe.inFlight,
          TK: Pe.TK,
          jobMs: Pe.jobMs
        };
        if (this.edits[this.nextEdit] = fe, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(fe.totalMs), this.BK(1), fe.totalMs < 100 || ++this.outliers > 5) return;
        const Ne = ee => Math.round(ee);
        (0, Ee.j)("remesh", `slow edit (${ee}) shown in ${Ne(fe.totalMs)} ms: slot ${Ne(fe.slotMs)}, worker ${Ne(fe.workerMs)} (${fe.ahead} ahead, ${fe.inFlight}/${fe.TK} in flight; job ${Ne(fe.jobMs)}), apply ${Ne(fe.applyMs)}`)
      }
      summarise(ee) {
        const Me = (ee - this.windowStart) / 1e3;
        for (const [Pe, Be] of this.pending) {
          const Me = Be.filter((Me => ee - Me.editAt <= 1e4));
          this.gaveUp += Be.length - Me.length, this.BK(Be.length - Me.length), Me.length > 0 ? this.pending.set(Pe, Me) : this.pending.delete(Pe)
        }
        for (const [Pe, Be] of this.jobs) ee - Be.sentAt > (Be.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Pe);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const ee = Fe(this.roundTrips),
            Pe = Fe(this.windowEdits),
            Be = Math.max(0, this.outliers - 5);
          (0, Ee.j)("remesh", `${Math.round(this.frames/Me)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,fe.d)(ee,.5))} max ${Math.round((0,fe.d)(ee,1))} ms | ${Pe.length} edits shown, p50 ${Math.round((0,fe.d)(Pe,.5))} max ${Math.round((0,fe.d)(Pe,1))} ms${Be>0?`, ${Be} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = ee, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ee = Qe.map((ee => {
          const Me = Fe(this.edits.map((Me => Me[ee])));
          return `${ee}: p50 ${Math.round((0,fe.d)(Me,.5))} p90 ${Math.round((0,fe.d)(Me,.9))} max ${Math.round((0,fe.d)(Me,1))}`
        }));
        return [`${this.edits.length} edits`, ...ee].join("\n")
      }
      dump() {
        const ee = this.edits.map((ee => Qe.map((Me => Math.round(10 * ee[Me]) / 10)).join(",")));
        return [this.stats(), Qe.join(","), ...ee].join("\n")
      }
    }
    class ke {
      constructor(ee, Me) {
        this.log = ee, this.Ik = Me
      }
      edit(ee, Me, Pe) {
        const [Be, fe, Ee] = this.Ik.nK.iEe(ee, Me, Pe), Ne = this.Ik.nK.Jm.Xm(Be, fe, Ee);
        Ne && Ne.om && this.log.edit(Ue(Be, fe, Ee), performance.now())
      }
      sent(ee, Me, Pe, Be, fe) {
        this.log.sent(Ue(ee.i, ee.j, ee.k), Me, Pe, Be, fe, ge, performance.now())
      }
      received(ee) {
        this.log.received(ee.meshJobId, ee.jobMs, performance.now())
      }
      failed(ee) {
        this.log.failed(ee)
      }
      applied(ee, Me) {
        this.log.applied(Ue(ee.i, ee.j, ee.k), Me, performance.now())
      }
    }
    let ie = null,
      de = null,
      me = !1,
      Oe = null;

    function Re() {
      return new Promise((ee => {
        null !== ie && ie.reported >= Ne ? ee() : de = ee
      }))
    }

    function ue() {
      const ee = new Ke;
      return ie = ee, (0, Ee.g)("remesh", (() => ee.dump())), (0, Ee.b)("remeshStats", (() => {
        console.log(ee.stats())
      })), me || (me = !0, (0, Be.b)((ee => {
        (0, Ee.j)("remesh", ee)
      }), Re)), ee
    }

    function Ze(ee) {
      const Me = ue();
      Oe = new ke(Me, ee), ee.OJ.meshProbe = Oe, ee.on("beforeRender", (() => {
        Me.frame(performance.now())
      }))
    }

    function Se(ee, Me, Pe) {
      var Be;
      null === (Be = Oe) || void 0 === Be || Be.edit(ee, Me, Pe)
    }
  },
  35977: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    const Be = new Set(["chunkBorders"])
  },
  39265: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      e: () => Be
    });
    const Be = 3,
      fe = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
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
  41843: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ke,
      h: () => ke
    });
    var Be = Pe(177),
      fe = Pe(207),
      Ee = Pe(1743),
      Ne = Pe(2070),
      Qe = Pe(1754),
      Fe = Pe(38992),
      ge = Pe(712),
      Ue = Pe(4050);

    function Ke(ee) {
      (0, Ne.reportClientError)("matchmake_failed", ee, Be.m[Be.m.SHADER_PACK])
    }
    async function ke(ee, Me) {
      var Pe;
      const Be = null === (Pe = await Ue.shaderPackPage.preload()) || void 0 === Pe ? void 0 : Pe.listing,
        Ne = (0, Fe.e)();
      Be && null !== Ne && await Qe.e.reportShaderPackSession(ee, {
        packId: Be.packId,
        sourceHash: Be.sourceHash,
        game: (0, Ee.f)(Me, fe.E, "other"),
        playSessionId: Ne,
        visitSessionId: (0, ge.getVisitSessionId)()
      })
    }
  },
  36035: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee
    });
    var Be = Pe(1478);

    function fe() {
      var ee, Me;
      return null !== (ee = null === (Me = screen.orientation) || void 0 === Me ? void 0 : Me.type) && void 0 !== ee ? ee : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const Ee = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && fe() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = fe(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, Be.ym)(new Error("Game view size held for 60 s"))
        }), 6e4)
      }
      release() {
        clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
          if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
          else {
            this.holding = !1;
            for (const ee of this.resizers) ee()
          }
        }), 1e3)
      }
      heldSizer(ee) {
        let Me = !1;
        return () => {
          if (Me && this.isHeld()) return null;
          const Pe = ee();
          return Me ||= null !== Pe, Pe
        }
      }
      onRelease(ee) {
        return this.resizers.add(ee), () => {
          this.resizers.delete(ee)
        }
      }
    }
  },
  10458: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      d: () => fe
    });
    let Be = Promise.resolve();

    function fe(ee) {
      Be = ee
    }

    function Ee() {
      return Be
    }
  },
  43795: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      g: () => ge,
      i: () => Fe
    });
    var Be = Pe(2047);
    const fe = 33177600,
      Ee = 3e4;
    let Ne = !1;

    function Qe(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Qe = 1,
        type: Fe = "image/png",
        quality: ge
      } = Be;
      return ee.mK() ? Ne ? Promise.reject(new Error("A screenshot is already being taken")) : (Ne = !0, new Promise(((Be, Ue) => {
        let Ke, ke = 2,
          ie = null;
        const de = () => {
          var Me;
          Ne = !1, null === (Me = ie) || void 0 === Me || Me(), clearTimeout(Ke);
          try {
            ee.restoreSize()
          } catch (Pe) {
            console.error("A screenshot couldn't size the canvas back", Pe)
          }
        };
        Ke = setTimeout((() => {
          de(), Ue(new Error("No frame was drawn to capture"))
        }), Ee);
        try {
          const Be = function(ee, Me, Pe) {
            const Be = Math.max(1, ee),
              Ee = Math.max(1, Me),
              Ne = Math.min(1, Pe / Math.max(Be, Ee), Math.sqrt(fe / (Be * Ee)));
            return {
              width: Math.max(1, Math.floor(Be * Ne)),
              height: Math.max(1, Math.floor(Ee * Ne))
            }
          }(Me, Pe, ee.maxTextureSize);
          ee.resize(Be.width, Be.height, Qe * Be.width / Math.max(1, Me))
        } catch (me) {
          return de(), void Ue(me)
        }
        ie = ee.onFrameDrawn((() => {
          if (ke--, ke > 0) return;
          const {
            canvas: Me
          } = ee, Pe = {
            width: Me.width,
            height: Me.height
          };
          try {
            "toBlob" in Me ? Me.toBlob((ee => {
              ee ? Be({
                blob: ee,
                ...Pe
              }) : Ue(new Error("The canvas gave no image"))
            }), Fe, ge) : Me.convertToBlob({
              type: Fe,
              quality: ge
            }).then((ee => {
              Be({
                blob: ee,
                ...Pe
              })
            }), Ue)
          } catch (me) {
            Ue(me)
          } finally {
            de()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Fe(ee) {
      return ee.mK() ? new Promise(((Me, Pe) => {
        let Be;
        const fe = ee.onFrameDrawn((() => {
          fe(), clearTimeout(Be), createImageBitmap(ee.canvas).then(Me, Pe)
        }));
        Be = setTimeout((() => {
          fe(), Pe(new Error("No frame was drawn to take"))
        }), Ee)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function ge(ee, Me, Pe) {
      try {
        const fe = await Qe(ee, Me, Pe);
        (0, Be.d)(fe.blob, `bloxd-screenshot-${fe.width}x${fe.height}-${Date.now()}.png`)
      } catch (fe) {
        console.error("Error taking screenshot:", fe)
      }
    }
  },
  40179: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    const Be = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      serverSilenceExcused: null
    }
  },
  41760: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(340),
      fe = Pe(151),
      Ee = Pe(36);

    function Ne() {
      Ee.k.setItem(Be.Yb, Ee.k.getItem(Be.Yb) + 1), (0, fe.is99NightsCrazyGamesBundle)() && Ee.k.setItem(Be.Vb, Ee.k.getItem(Be.Vb) + 1)
    }
  },
  36013: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => fe
    });
    let Be = null;

    function fe() {
      Be = performance.now()
    }

    function Ee() {
      return Be
    }
  },
  43698: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => Ge,
      D: () => le,
      H: () => je,
      L: () => ye,
      O: () => we,
      R: () => Ve,
      V: () => oe,
      X: () => He,
      Z: () => xe,
      bb: () => Xe,
      c: () => qe,
      g: () => Ce,
      k: () => Ae,
      n: () => ze,
      r: () => ae,
      s: () => ne,
      t: () => Le,
      x: () => Je
    });
    var Be = Pe(1646),
      fe = Pe(26),
      Ee = Pe(1465),
      Ne = Pe(3501),
      Qe = Pe(5964),
      Fe = Pe(5934),
      ge = Pe(4895);
    let Ue, Ke = !1,
      ke = !1,
      ie = !1,
      de = !1;
    const me = 1300,
      Oe = 3e3;
    let Re = 0,
      ue = !1,
      Ze = !1,
      Se = 0;
    const re = 2;
    let Ie = !1,
      De = !1;
    const be = new Set,
      ve = new Set;

    function ne() {
      return Ke
    }

    function Ae() {
      return Ze
    }

    function ae() {
      return De
    }

    function oe() {
      return (0, Ee.z)() && !De
    }

    function we(ee) {
      let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ee !== De) {
        De = ee;
        for (const ee of [...ve]) ee(De);
        Me && xe()
      }
    }

    function Je(ee) {
      return ve.add(ee), () => {
        ve.delete(ee)
      }
    }

    function Xe() {
      (0, Qe.h)(Ne.A.Menu, (0, Ee.z)() ? 0 : Ne.A.Menu)
    }

    function le() {
      Ze = !1, Se = 0, Xe(), xe()
    }

    function Ge(ee) {
      return be.add(ee), () => {
        be.delete(ee)
      }
    }

    function Ve(ee) {
      ke = !1, ee !== Ke && (Ke = ee, de = !1, clearTimeout(Ue), ie = !Ke && Ie, Ke ? (ue = !1, Ze = !1, Se = 0) : oe() && !Ie && (Ze = !0), Ie = !1, Ke && !oe() && ce(), se(), ie && xe())
    }

    function ye(ee) {
      ee !== ue && (ue = ee, ee || xe())
    }

    function Le() {
      ke = !1, de || !0 !== (0, ge.i)() || (de = !0, clearTimeout(Ue), Ue = setTimeout(We, me))
    }

    function Ce() {
      return (!ke || performance.now() - Re > Oe) && (ke = (0, Fe.G)().lockPointer(), Re = performance.now()), ke
    }

    function We() {
      Ye() && Te() && Ce()
    }

    function Ye() {
      return oe() && !Ke && !ue && !(0, Be.j)()
    }

    function Te() {
      return ie && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, ge.e)()
    }

    function xe() {
      oe() ? Ye() && !Ze && Te() && Ce() : Ke && !Ie && ce()
    }

    function He() {
      Ze ? (0, ge.f)() ? pe() : Se = re : xe()
    }

    function qe() {
      Se > 0 && 0 === --Se && pe()
    }

    function ze() {
      Se = 0
    }

    function pe() {
      Ye() && !0 === (0, ge.i)() && Ce()
    }

    function ce() {
      Ie = !0, (0, Fe.G)().unlockPointer()
    }

    function je() {
      ke = !1, ie = !1, de = !1, clearTimeout(Ue), ue = !1, Ze = !1, Se = 0, Ie = !1;
      const ee = Ke;
      Ke = !1, ee && se()
    }

    function se() {
      for (const ee of [...be]) ee(Ke);
      fe.i.cU("pointerLockUpdate", Ke)
    }
  },
  43683: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke,
      g: () => Qe,
      k: () => Ke,
      m: () => ge,
      p: () => Ne,
      q: () => Ue,
      t: () => Fe
    });
    let Be = null,
      fe = null,
      Ee = null;

    function Ne(ee) {
      Be = ee
    }

    function Qe() {
      return Be
    }

    function Fe(ee) {
      fe = ee
    }

    function ge() {
      return fe
    }

    function Ue(ee) {
      Ee = ee
    }

    function Ke() {
      return Ee
    }

    function ke() {
      var ee, Me;
      return !0 === (null === (ee = fe) || void 0 === ee || null === (Me = ee.currentViewer) || void 0 === Me ? void 0 : Me.inPlayback)
    }
  },
  43634: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe
    });
    var Be = Pe(42422),
      fe = Pe(39265);

    function Ee(ee) {
      return {
        current: () => ee,
        watch: () => () => {}
      }
    }

    function Ne() {}
    const Qe = Object.freeze([0, 0, 0]),
      Fe = {
        states: {
          health: Ee({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Ee({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Ee({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Ee({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Ee({}),
          creativeVisibility: Ee({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Ee(null),
          heldItemAim: Ee({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Ee(!1),
          gliderBoostFuel: Ee(0),
          flight: Ee({
            canFly: !1,
            flying: !1
          }),
          crafting: Ee({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Ee({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Ee({}),
          fullInventory: Ee(!1),
          crosshairTarget: Ee({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Ee(!0),
          freeCamera: Ee({
            allowed: !1,
            movesFly: !1
          }),
          replay: Ee(null),
          replayEdits: Ee(null),
          replayRecorder: Ee(fe.b),
          replayVideoExporting: Ee(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: Ne,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ne,
          setInventoryOpen: Ne,
          changeIronChestPasskey: Ne,
          dragReplayCamera: Ne,
          applyTemporaryThirdPerson: Ne,
          holdEmoteWheel: Ne,
          recordFlyingMiddleText: Ne,
          focusCrafting: Ne,
          craftRecipe: () => ({
            JQ: 0,
            dN: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ne,
          setShopOpen: Ne,
          buyShopItem: Ne,
          lobbyManage: Ne,
          sendChatMessage: () => !1,
          ignorePlayer: Ne,
          reportPlayer: Ne,
          reportWorldCodeChat: Ne,
          requestDiscordReportKey: Ne,
          reportLobbyOrGame: Ne,
          playEmote: Ne,
          updateMyCosmetic: Ne,
          writeOnBoard: Ne,
          writeBook: Ne,
          writeNameTag: Ne,
          setCustomLobbyBlock: Ne,
          openIronChest: Ne,
          sendCodeCollab: Ne,
          clickCodeBlock: Ne,
          bindCustomButtonKeys: Ne,
          pressCustomButton: Ne,
          moveReplayFreecam: Ne,
          holdReplayFreecamVertical: Ne,
          respawn: Ne,
          wakeUp: Ne,
          requestLeaderboard: Ne,
          completeTask: Ne,
          setServerCookie: Ne,
          achievementRequest: Ne,
          answerUiRequest: Ne,
          chooseRewardedAd: Ne,
          setCameraZoom: Ne,
          setFreeCameraMovesFly: Ne,
          setBlockHighlight: Ne,
          setCrosshairInteractPrompt: Ne,
          setLookSensitivity: Ne,
          replayAction: Ne,
          setReplayPlaying: Ne,
          seekReplay: Ne,
          setReplayCameraMode: Ne,
          syncReplayCameraMode: Ne,
          setReplayCameraKeyframe: Ne,
          moveReplayCameraKeyframe: Ne,
          deleteReplayCameraKeyframes: Ne,
          setReplayPlaybackMark: Ne,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ne,
          exportReplayVideo: Ne,
          toggleRecording: Ne,
          saveClip: Ne,
          setRecorderPrefs: Ne,
          setReplayViewerOpen: Ne
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Be.d,
          worldCodeAiGameState: () => Be.h
        },
        lookups: {
          localPos: () => Qe,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  43636: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      g: () => Ee,
      k: () => fe
    });
    let Be = null;

    function fe(ee) {
      Be = ee
    }

    function Ee(ee) {
      Be === ee && (Be = null)
    }

    function Ne() {
      var ee;
      null === (ee = Be) || void 0 === ee || ee()
    }
  },
  39130: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue,
      c: () => ke,
      g: () => Re,
      h: () => ge
    });
    var Be = Pe(24),
      fe = Pe(3501),
      Ee = Pe(3506),
      Ne = Pe(3511),
      Qe = Pe(3645),
      Fe = Pe(26);

    function ge(ee, Me) {
      return (!(0, Ne.c)() || 0 === ee && 0 === Me) && (0, Ee.y)(fe.g.Joystick, 0, ee, Me, 0)
    }
    const Ue = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Ke(ee) {
      return ee.classList.contains("TouchKeyHit") && ie() ? null : ee.firstElementChild
    }

    function ke(ee) {
      return ee.classList.contains("TouchKeyHit") && !ee.classList.contains("CanvasZone") ? {
        whole: !ie(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: de(Ke(ee))
      }
    }

    function ie() {
      return document.documentElement.classList.contains(Qe.l)
    }

    function de(ee) {
      return !(ee instanceof HTMLElement) || ee.offsetWidth <= 0 || ee.offsetHeight <= 0 ? null : {
        width: ee.offsetWidth,
        height: ee.offsetHeight
      }
    }

    function me(ee, Me) {
      const Pe = ee => Math.min(65535, Math.round(4 * ee));
      return (Pe(ee) | Pe(Me) << 16) >>> 0
    }

    function Oe(ee) {
      return {
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2,
        radius: Math.min(ee.width, ee.height) / 2
      }
    }
    const Re = new class {
      constructor(ee) {
        this.write = ee, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Me ? this.elements.set(ee, {
          element: Me,
          hidden: Pe
        }) : this.elements.delete(ee), this.measureOne(ee)
      }
      measure() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ee.left, this.canvasTop = ee.top;
        for (const Me of this.elements.keys()) this.measureOne(Me)
      }
      hitZone(ee, Me) {
        let Pe = null,
          Be = 1;
        for (const fe of this.elements.keys()) {
          const Ee = this.shown(fe);
          if (!Ee) continue;
          const {
            rect: Ne,
            element: Qe
          } = Ee, Fe = Oe(Ne), ge = Math.max(0, Ne.width / 2 - Fe.radius), Ue = Math.max(0, Ne.height / 2 - Fe.radius), ke = Math.max(0, Math.abs(ee - Fe.x) - ge), ie = Math.max(0, Math.abs(Me - Fe.y) - Ue), me = Qe.firstElementChild;
          let Re = Math.hypot(ke, ie) / Fe.radius;
          const ue = de(Ke(Qe));
          ue && (Re = Math.min(Re, Math.max(2 * Math.abs(ee - Fe.x) / ue.width, 2 * Math.abs(Me - Fe.y) / ue.height))), Re < Be && (Pe = {
            code: fe,
            element: Qe,
            key: me,
            ...Fe
          }, Be = Re)
        }
        return Pe
      }
      measureOne(ee) {
        const Me = this.shown(ee);
        if (!Me) return void this.write(fe.g.TouchZone, ee, 0, 0, 0);
        const {
          rect: Pe,
          element: Be
        } = Me, Ee = Oe(Pe);
        this.write(fe.g.TouchZone, ee, Ee.x - this.canvasLeft, Ee.y - this.canvasTop, me(Pe.width, Pe.height));
        const Ne = de(Ke(Be));
        this.write(fe.g.TouchZone, 256 | ee, 0, 0, Ne ? me(Ne.width, Ne.height) : 0)
      }
      shown(ee) {
        const Me = this.elements.get(ee),
          Pe = Be.d.get("worldPanelHud");
        if (!Me || Me.hidden || "none" === Pe) return null;
        const fe = Me.element.getBoundingClientRect();
        return fe.width <= 0 || fe.height <= 0 ? null : {
          rect: fe,
          element: Me.element
        }
      }
    }(Ee.y);
    (0, Fe.j)(Qe.h, (() => {
      Re.measure()
    }))
  },
  43685: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Fe,
      f: () => ge
    });
    var Be = Pe(43687),
      fe = Pe(41639),
      Ee = Pe(38984),
      Ne = Pe(38569),
      Qe = Pe(38719);
    const Fe = Be.c.timeForPlayerToConnect - 1e4;
    async function ge(ee, Me, Pe, Be) {
      let Fe;
      try {
        Fe = await ee.getTrafficCode()
      } catch (de) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", de), new Qe.v(de)
      }
      const {
        gameNameWithVariation: ge,
        lobbyName: Ue
      } = Me, Ke = () => {
        const Me = (0, Ee.f)(ee, ge, Ue, Fe, (ee => {
          var Me;
          return null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.isUsingCustomGameTexturePack(ee)) && void 0 !== Me && Me
        }));
        Me.joinOptions.wasmClient = !0;
        const fe = (0, Ne.C)();
        return null !== fe && (Me.joinOptions.renderBackend = fe), Me.joinOptions.joinAdHold = Be, Me
      }, {
        roomName: ke,
        joinOptions: ie
      } = Ke();
      return {
        endpoint: Me.endpoint,
        roomName: ke,
        joinOptions: ie,
        session: {
          gameNameWithVariation: ge,
          lobbyName: Ue,
          playerDbId: ee.whamm
        },
        optionsAfterRefusal: async Me => await (0, fe.d)(ee, Me) ? Ke().joinOptions : null
      }
    }
  },
  6220: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return Ne(ee, Me)
    }

    function fe(ee, Me) {
      return Ne(Ee(ee), Ee(Me))
    }

    function Ee(ee) {
      var Me, Pe, Be, fe, Ee;
      return {
        textureOverrides: null !== (Me = ee.textureOverrides) && void 0 !== Me ? Me : {},
        modelOverrides: null !== (Pe = ee.modelOverrides) && void 0 !== Pe ? Pe : {},
        skyBoxes: null !== (Be = ee.skyBoxes) && void 0 !== Be ? Be : {},
        customCss: null !== (fe = ee.customCss) && void 0 !== fe ? fe : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ee = ee.animations) && void 0 !== Ee ? Ee : {}
      }
    }

    function Ne(ee, Me) {
      if (ee === Me) return !0;
      if ("object" !== typeof ee || "object" !== typeof Me || null === ee || null === Me || Array.isArray(ee) !== Array.isArray(Me)) return !1;
      const Pe = ee,
        Be = Me,
        fe = Object.keys(Pe);
      return fe.length === Object.keys(Be).length && fe.every((ee => Object.prototype.hasOwnProperty.call(Be, ee) && Ne(Pe[ee], Be[ee])))
    }
    Pe.d(Me, {
      d: () => fe,
      e: () => Be
    })
  },
  43735: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ie,
      h: () => Se,
      j: () => me,
      m: () => de
    });
    var Be = Pe(2150),
      fe = Pe(1378),
      Ee = Pe(41635),
      Ne = Pe(7661),
      Qe = Pe(38733),
      Fe = Pe(38719);
    const ge = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      Ue = 3,
      Ke = [500, 1500];

    function ke(ee) {
      const Me = new URL(ee);
      return {
        secure: "https:" === Me.protocol || "wss:" === Me.protocol,
        host: Me.host,
        pathname: Me.pathname.replace(/\/+$/, ""),
        search: Me.searchParams.toString()
      }
    }

    function ie(ee, Me, Pe) {
      const {
        secure: Be,
        host: fe,
        pathname: Ee,
        search: Ne
      } = ke(ee);
      return `${Be?"https":"http"}://${fe}${Ee}/matchmake/${Me}/${encodeURIComponent(Pe)}${Ne?`?${Ne}`:""}`
    }

    function de(ee, Me) {
      var Pe;
      const Be = null !== (Pe = Me.protocol) && void 0 !== Pe ? Pe : "ws";
      if ("ws" !== Be) throw new Error(`seat reservation asks for the ${Be} transport`);
      const {
        secure: fe,
        host: Ee,
        pathname: Ne,
        search: Qe
      } = ke(ee), Fe = new URLSearchParams(Qe);
      Fe.append("sessionId", Me.sessionId), Me.reconnectionToken && Fe.append("reconnectionToken", Me.reconnectionToken);
      return `${fe?"wss":"ws"}://${Me.room.publicAddress||`${Ee}${Ne}`}/${Me.room.processId}/${Me.room.roomId}?${Fe.toString()}`
    }
    async function me(ee, Me, Pe) {
      var Qe;
      let ge = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ke = null !== (Qe = ge.sleep) && void 0 !== Qe ? Qe : Be.b,
        de = new fe.e(ge.signal),
        me = new Ne.e((() => {
          (0, fe.j)(de.controller, new Ne.i("seat"))
        })),
        {
          signal: Ze
        } = de;
      try {
        const Be = await (0, Ee.c)((() => async function(ee, Me, Pe, Be) {
          var Ee;
          const {
            signal: Ne,
            sleep: Qe
          } = Be, ge = ie(ee, "joinOrCreate", Me), ke = JSON.stringify(Pe);
          let de = null;
          for (let ie = 0; ie < Ue; ie++) {
            var me;
            if (ie > 0) await Qe(null !== (me = Ke[ie - 1]) && void 0 !== me ? me : 1500, Ne);
            let ee;
            (0, fe.u)(Ne);
            try {
              ee = await Re(ge, ke, Be)
            } catch (Ze) {
              (0, fe.u)(Ne), de = Oe(Ze);
              continue
            }
            const {
              response: Me,
              answer: Pe,
              refusal: Ee,
              lost: Ue
            } = ee;
            if (null === Ue) {
              if (null !== Ee) throw ue(Ee, Pe);
              if (Me.ok && null !== Pe && De(Pe)) return Pe;
              de = new Fe.r(`seat request answered HTTP ${Me.status}${null===Pe?" without JSON":" without a seat"}`, !1, void 0, Me.status)
            } else de = Oe(Ue.error)
          }
          throw null !== (Ee = de) && void 0 !== Ee ? Ee : new Fe.r("seat request made no attempt", !1)
        }(ee, Me, Pe, {
          ...ge,
          signal: Ze,
          sleep: ke
        })), Ze, ke);
        return me.answered(), Be
      } finally {
        me.stop(), de.unfollow()
      }
    }

    function Oe(ee) {
      return new Fe.r(ee instanceof Error ? ee.message : String(ee), !0, ee)
    }
    async function Re(ee, Me, Pe) {
      var Be;
      const {
        signal: Ee
      } = Pe, Ne = null !== (Be = Pe.fetch) && void 0 !== Be ? Be : fetch, Qe = await Ne(ee, {
        method: "POST",
        headers: {
          ...ge,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Me,
        credentials: "include",
        signal: Ee
      }), {
        answer: Fe,
        lost: Ue
      } = await async function(ee) {
        try {
          const Me = await ee.json();
          return {
            answer: "object" === typeof Me && null !== Me ? Me : null,
            lost: null
          }
        } catch (Me) {
          return {
            answer: null,
            lost: Me instanceof SyntaxError ? null : {
              error: Me
            }
          }
        }
      }(Qe), Ke = null !== Fe && "string" === typeof Fe.error ? Fe.error : null;
      var ke;
      null !== Ke && (null === (ke = Pe.onRefusal) || void 0 === ke || ke.call(Pe));
      return (0, fe.u)(Ee), {
        response: Qe,
        answer: Fe,
        refusal: Ke,
        lost: Ue
      }
    }

    function ue(ee, Me) {
      return new Fe.j(ee, "number" === typeof(null === Me || void 0 === Me ? void 0 : Me.code) ? Me.code : 0, (0, Qe.i)(ee).text)
    }
    class Ze extends Error {
      constructor(ee, Me) {
        super(ee), this.code = Me, this.name = "SeatHttpError"
      }
    }
    async function Se(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: fe,
        answer: Ee,
        refusal: Ne,
        lost: Qe
      } = await Re(ie(ee, "reconnect", Me), JSON.stringify({
        reconnectionToken: Pe
      }), Be);
      if (null !== Qe) throw Qe.error;
      if (!fe.ok) {
        const ee = null !== Ee && "number" === typeof Ee.code && 0 !== Ee.code ? Ee.code : fe.status;
        throw new Ze(`the seat's reconnect was refused: ${null!==Ne&&void 0!==Ne?Ne:`HTTP ${fe.status}`}`, ee)
      }
      if (null !== Ne) throw ue(Ne, Ee);
      if (null === Ee || !De(Ee)) throw new Error("the seat's reconnect answered " + (null === Ee ? "without JSON" : "without a seat"));
      return {
        ...Ee,
        reconnectionToken: Pe
      }
    }
    const re = 10;

    function Ie(ee) {
      if (ee.byteLength < 2 || ee[0] !== re) return null;
      const Me = 2 + ee[1];
      return Me > ee.byteLength ? null : (new TextDecoder).decode(ee.subarray(2, Me))
    }

    function De(ee) {
      const Me = ee.room;
      return "string" === typeof ee.sessionId && "object" === typeof Me && null !== Me && "string" === typeof Me.roomId && "string" === typeof Me.processId && "string" === typeof Me.name
    }
  },
  43593: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => Oe,
      C: () => ne,
      F: () => Je,
      J: () => de,
      N: () => Ge,
      Q: () => ue,
      S: () => Re,
      U: () => Ze,
      Y: () => Ie,
      c: () => fe,
      f: () => le,
      g: () => Xe,
      h: () => we,
      i: () => ie,
      k: () => me,
      l: () => ae,
      o: () => be,
      p: () => Ae,
      r: () => ve,
      s: () => De,
      v: () => oe,
      x: () => Se,
      y: () => re
    });
    var Be = Pe(3103);
    const fe = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Ee(ee, Me) {
      return !ArrayBuffer.isView(ee) || ee instanceof DataView ? Array.isArray(ee) ? ee.map((ee => Me(ee))) : ee : Array.from(ee, (ee => Me(ee)))
    }

    function Ne(ee) {
      if ("string" !== typeof ee) return ee;
      for (let Me = 0; Me < ee.length; Me++) {
        const Pe = ee.charCodeAt(Me);
        if (Pe >= 55296 && Pe <= 57343) return Fe.decode(Qe.encode(ee))
      }
      return ee
    }
    const Qe = new TextEncoder,
      Fe = new TextDecoder;

    function ge(ee) {
      return ee
    }
    let Ue;

    function Ke(ee) {
      return null === ee || "object" !== typeof ee ? ee : [Ne(ee.policy), Ne(ee.Xg)]
    }

    function ke(ee) {
      return null === ee || "object" !== typeof ee ? ee : [Ee(ee.jB, ge), Ee(ee.iQ, ge)]
    }

    function ie(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.lN), Ne(Me.GN)];
      var Me
    }

    function de(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Me.id, Me.fU];
      var Me
    }

    function me(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Me.EE, Ne(Me.NE), Me.QE, Ne(Me.UE), Me.dE, Me.mE, Me.QU, Ne(Me.FU), Ne(Me.gU)];
      var Me
    }

    function Oe(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ee(Me.DQ, ge), Me.bQ];
      var Me
    }

    function Re(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ee(Me.wN, (ee => Ne(ee))), Ne(Me.JN), Me.XN];
      var Me
    }

    function ue(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ee(Me.VN, ge), Ne(Me.yN), Ne(Me.LN), Me.CN];
      var Me
    }

    function Ze(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.lE), Ne(Me.GE)];
      var Me
    }

    function Se(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.XU)];
      var Me
    }

    function re(ee) {
      return Ne(ee)
    }

    function Ie(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.AU), Ne(Me.aU), Ne(Me.policy), Ne(Me.Xg), Ee(Me.oU, (ee => Ne(ee)))];
      var Me
    }

    function De(ee) {
      return Ke(ee)
    }

    function be(ee) {
      return Ke(ee)
    }

    function ve(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.YU)];
      var Me
    }

    function ne(ee) {
      return ee
    }

    function Ae(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.lU), Ne(Me.GU)];
      var Me
    }

    function ae(ee) {
      return Ne(ee)
    }

    function oe(ee) {
      return ke(ee)
    }

    function we(ee) {
      return ke(ee)
    }

    function Je(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.KN)];
      var Me
    }

    function Xe(ee) {
      return (Ue ??= (0, Be.f)().map((ee => ee.name)), Ue).map((Me => {
        return "string" === typeof(Pe = ee[Me]) ? Ne(Pe) : Ee(Pe, ge);
        var Pe
      }))
    }

    function le(ee) {
      return Ne(ee)
    }

    function Ge(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Me.vQ, Me.nQ, Me.AQ];
      var Me
    }
  },
  6211: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      g: () => Qe
    });
    var Be = Pe(2535),
      fe = Pe(6220);
    let Ee = null;

    function Ne(ee) {
      Ee = {
        pack: ee.metaData.id === Be.b ? null : ee
      }
    }

    function Qe(ee) {
      return !(null === Ee || !(0, fe.e)(Ee.pack, ee)) && (Ee = null, !0)
    }
  },
  35943: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      i: () => Be
    });
    const Be = "bloxd-wasm-joined",
      fe = "bloxd-wasm-first-view"
  },
  43680: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      followPageUiPack: () => Bk,
      loadGameAheadOfCode: () => jg,
      packForGame: () => Pk,
      playWasmGame: () => mk,
      prefetchWasmPreviews: () => Yg,
      setGamePackConfirm: () => NK,
      startWasmPlay: () => Fk,
      startWasmPreviews: () => Wg
    });
    var Be = Pe(219),
      fe = Pe(1411),
      Ee = Pe(177),
      Ne = Pe(41652),
      Qe = Pe(2269),
      Fe = Pe(26),
      ge = Pe(5754),
      Ue = Pe(1540),
      Ke = Pe(2003),
      ke = Pe(1551),
      ie = Pe(36286),
      de = Pe(1471),
      me = Pe(10458),
      Oe = Pe(207),
      Re = Pe(4164),
      ue = Pe(2139),
      Ze = Pe(4193);
    let Se = null,
      re = null,
      Ie = null,
      De = !1,
      be = "previews",
      ve = null,
      ne = !1,
      Ae = 0;

    function ae(ee) {
      be = ee
    }

    function oe(ee) {
      var Me;
      const Pe = ee instanceof Error ? ee.name : null;
      return null !== (Me = Oe.d.find((ee => ee === Pe))) && void 0 !== Me ? Me : "other"
    }

    function we() {
      Se ??= performance.now()
    }

    function Je(ee) {
      re ??= performance.now(), ve = ee, Ae > 0 && Xe()
    }

    function Xe() {
      null !== re && null !== ve && (0, de.F)("wasm_loaded", re, `${ve}:${(0,Re.m)()}`)
    }
    const le = {
      ready: () => {
        ue.e.markAdmissionAwaited()
      },
      adEnded: () => {
        ue.e.markJoinAdEnded()
      },
      admitted: () => {
        ue.e.markAdmitted()
      }
    };
    var Ge = Pe(41843),
      Ve = Pe(41760),
      ye = Pe(38992),
      Le = Pe(1754),
      Ce = Pe(41635),
      We = Pe(10404),
      Ye = Pe(7661),
      Te = Pe(43683),
      xe = Pe(5934),
      He = Pe(38712),
      qe = Pe(43634),
      ze = Pe(43593);
    const pe = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function ce(ee) {
      const Me = {
        ...qe.c[ee]
      };
      for (const Pe of Object.keys(pe[ee])) delete Me[Pe];
      return Me
    }

    function je() {
      var ee, Me;
      return null === (ee = null === (Me = (0, He.e)()) || void 0 === Me ? void 0 : Me.localPlayerAlive()) || void 0 === ee || ee
    }

    function se() {
      var ee, Me;
      return null !== (ee = null === (Me = (0, He.e)()) || void 0 === Me ? void 0 : Me.localDeaths()) && void 0 !== ee ? ee : null
    }
    const he = {
        current: je,
        watch: ee => {
          let Me = je(),
            Pe = se();
          return (0, xe.r)((() => {
            const Be = je(),
              fe = se(),
              Ee = null !== fe && null !== Pe && fe !== Pe;
            Pe = fe, Ee ? (Me || ee(!0), ee(!1), Be && ee(!0), Me = Be) : Be !== Me && (Me = Be, ee(Be))
          }))
        }
      },
      te = {
        states: {
          ...ce("states"),
          localPlayerAlive: he
        },
        events: {
          ...ce("events"),
          localPlayerAliveSet: {
            watch: he.watch
          }
        },
        commands: {
          ...ce("commands"),
          respawn: () => {
            var ee;
            null === (ee = (0, He.e)()) || void 0 === ee || ee.respawn()
          },
          playEmote: ee => {
            var Me;
            null === (Me = (0, He.e)()) || void 0 === Me || Me.send(ze.c.PlayEmote, (0, ze.x)({
              XU: ee
            }))
          },
          applyTemporaryThirdPerson: ee => {
            var Me;
            let {
              durationMs: Pe
            } = ee;
            null === (Me = (0, He.e)()) || void 0 === Me || Me.thirdPersonFor(Pe)
          },
          bindCustomButtonKeys: ee => {
            var Me;
            null === (Me = (0, He.e)()) || void 0 === Me || Me.bindCustomButtonKeys(ee)
          },
          pressCustomButton: ee => {
            var Me;
            let {
              id: Pe,
              down: Be
            } = ee;
            null === (Me = (0, He.e)()) || void 0 === Me || Me.pressCustomButton(Pe, Be)
          },
          setLookSensitivity: () => {},
          wakeUp: ee => {
            const Me = (0, ze.F)({
                KN: ee
              }),
              Pe = () => {
                const ee = (0, He.e)();
                return !(null !== ee && void 0 !== ee && ee.isSessionLive) || ee.send(ze.c.StopSleeping, Me)
              };
            if (!Pe()) {
              const ee = (0, xe.r)((() => {
                Pe() && ee()
              }))
            }
          },
          setCameraZoom: ee => {
            var Me;
            null === (Me = (0, He.e)()) || void 0 === Me || Me.setCameraZoom(ee)
          }
        },
        queries: ce("queries"),
        lookups: {
          ...ce("lookups"),
          cameraZoom: () => {
            var ee, Me;
            return null !== (ee = null === (Me = (0, He.e)()) || void 0 === Me ? void 0 : Me.cameraZoom()) && void 0 !== ee ? ee : 0
          }
        }
      };
    var eM = Pe(38733),
      MM = Pe(38719),
      PM = Pe(38722),
      BM = Pe(43685),
      fM = Pe(1424),
      EM = Pe(121),
      NM = Pe(5509),
      QM = Pe(2652),
      FM = Pe(1319);
    const gM = {
      eU: () => (0, fM.c)(),
      inbuiltOverwritten: () => NM.h,
      reflectApplyHit: () => FM.b,
      definerHit: () => EM.currentUrl.c,
      emitReplaced: () => (0, Fe.c)(),
      confirmMesh: () => (0, QM.e)(),
      confirmMeshHitStack: () => (0, QM.g)()
    };
    var UM = Pe(38742),
      KM = Pe(43693);
    var kM = Pe(24),
      iM = Pe(2273),
      dM = Pe(2329),
      mM = Pe(2373),
      OM = Pe(1355),
      RM = Pe(1415),
      uM = Pe(38550);

    function ZM() {
      return RM.e.get().getCurrentLanguageCode()
    }

    function SM(ee) {
      const Me = () => {
        ee({
          translate: (ee, Me) => (0, OM.u)(ZM(), ee, Me),
          keyBindingText: ee => {
            const Me = (0, dM.p)(ee, kM.d.get("isTouchScreen"));
            return null !== Me ? (0, OM.v)(ZM(), Me.translationKey, Me.params) : (0, dM.m)((0, dM.o)(ee))
          },
          socialBadge: mM.h,
          hiddenNames: iM.c.shown,
          loadsFontRest: (0, uM.d)(ZM())
        })
      };
      let Pe = !1;
      const Be = () => {
        const ee = ZM();
        (0, OM.h)(ee).then((() => {
          Pe || ee !== ZM() || Me()
        }))
      };
      let fe = (0, mM.k)();
      Me(), Be();
      const Ee = [(0, RM.h)((() => {
        Me(), Be()
      })), (0, Fe.j)("customBindingsChanged", Me), (0, Fe.j)("appManagerUpdated|isTouchScreen", Me), (0, mM.d)((() => {
        const ee = (0, mM.k)();
        ee !== fe && (fe = ee, Me())
      })), iM.c.subscribe(Me)];
      return () => {
        Pe = !0;
        for (const ee of Ee) ee()
      }
    }
    var rM = Pe(1360),
      IM = Pe(5428),
      DM = Pe(38774);
    const bM = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: rM.wasmScreens
    };
    let vM = null;

    function nM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === vM ? function(ee) {
        var Me, Pe;
        let Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [fe, Ee] = ee.split(":"), Ne = null !== (Me = null === (Pe = bM[fe]) || void 0 === Pe ? void 0 : Pe[Ee]) && void 0 !== Me ? Me : ee;
        return Ne.replace(/\{\{(\w+)\}\}/g, ((ee, Me) => {
          var Pe;
          return null !== (Pe = Be[Me]) && void 0 !== Pe ? Pe : ee
        }))
      }(ee, Me) : vM(ee, Me)
    }

    function AM(ee, Me) {
      (0, IM.b)();
      const Pe = document.createElement("div");
      Pe.setAttribute("role", "alertdialog"), Pe.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const Be = document.createElement("div");
      Be.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const fe = document.createElement("h2");
      fe.textContent = nM(ee.title);
      const Ee = document.createElement("p");
      if (Ee.textContent = nM(ee.help, ee.helpValues), Ee.style.whiteSpace = "pre-line", Be.append(fe, Ee), ee.discordLink) {
        const ee = document.createElement("a");
        ee.href = DM.c, ee.target = "_blank", ee.rel = "noreferrer", ee.style.color = "#8ab4ff", ee.textContent = nM("wasmScreens:reportOnDiscord"), Be.append(ee)
      }
      const Ne = document.createElement("div");
      return Ne.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", Be.append(Ne), Pe.append(Be), document.body.append(Pe), new Promise((Be => {
        const fe = ee => {
            null === Me || void 0 === Me || Me.removeEventListener("abort", Ee), Pe.remove(), Be(ee)
          },
          Ee = () => {
            fe(!1)
          };
        null === Me || void 0 === Me || Me.addEventListener("abort", Ee, {
          once: !0
        });
        const Qe = (ee, Me) => {
          const Pe = document.createElement("button");
          Pe.textContent = nM(ee), Pe.style.cssText = "padding:0.5rem 1.25rem;font:inherit", Pe.addEventListener("click", (() => {
            fe(Me)
          })), Ne.append(Pe)
        };
        null !== ee.cancel && Qe(ee.cancel, !1), Qe(ee.confirm, !0)
      }))
    }
    var aM = Pe(10391),
      oM = Pe(669),
      wM = Pe(1211),
      JM = Pe(2298),
      XM = Pe(340),
      lM = Pe(2610),
      GM = Pe(38390),
      VM = Pe(2614),
      yM = Pe(41334),
      LM = Pe(5785),
      CM = Pe(43655),
      WM = Pe(740),
      YM = Pe(696),
      TM = Pe(734),
      xM = Pe(4200),
      HM = Pe(2293),
      qM = Pe(2655),
      zM = Pe(4728);
    let pM = null;
    var cM = Pe(1363),
      jM = Pe(1378),
      sM = Pe(2150),
      hM = Pe(5343),
      tM = Pe(5413),
      eP = Pe(4900),
      MP = Pe(55),
      PP = Pe(336),
      BP = Pe(767),
      fP = Pe(333),
      EP = Pe(36013),
      NP = Pe(322),
      QP = Pe(43698),
      FP = Pe(5936),
      gP = Pe(5362);
    var UP = Pe(5375),
      KP = Pe(36);

    function kP(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var Pe;
        const Be = Me(),
          fe = ee ? Be.getContext("webgl") : Be.getContext("webgl2");
        return null !== fe && (null === (Pe = fe.getExtension("WEBGL_lose_context")) || void 0 === Pe || Pe.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var iP = Pe(1924);
    var dP = Pe(40179),
      mP = Pe(43705);
    class OP {
      constructor(ee, Me, Pe) {
        this.showView = ee, this.holdForAd = Me, this.render = Pe
      }
      pointerUnlockRequestsChanged() {
        (0, QP.D)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, QP.s)())
        }]
      }
      setGameViewShown(ee) {
        this.showView(ee)
      }
      setGameView(ee) {
        (0, mP.i)(ee)
      }
      videoAdHold(ee, Me) {
        this.holdForAd(ee, Me)
      }
      gameRender() {
        return this.render()
      }
    }
    class RP {
      leave(ee) {
        ! function(ee) {
          if (null !== (0, ke.c)().websocketUrl) try {
            (0, xe.G)().leaveGame(ee)
          } finally {
            (0, ke.q)({
              websocketUrl: null
            })
          }
        }(ee)
      }
      isReplay() {
        return !1
      }
    }
    class uP {
      constructor(ee) {
        this.workMs = ee
      }
      watchFrameStarts(ee) {
        return (0, xe.m)(ee)
      }
      watchFrames(ee) {
        return (0, xe.l)(ee)
      }
      watchTicks(ee) {
        return (0, xe.r)(ee)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var ZP = Pe(38781),
      SP = Pe(1560),
      rP = Pe(43714);

    function IP(ee) {
      return ee >= 0 ? Math.min(1, ee) : 0
    }

    function DP(ee, Me) {
      const {
        fade: Pe
      } = ee;
      return null === Pe || Me - Pe.at >= Pe.ms ? ee.volume : Pe.from + (ee.volume - Pe.from) * Math.max(0, (Me - Pe.at) / Pe.ms)
    }

    function bP(ee) {
      const Me = Object.entries(ee),
        Pe = new Uint32Array(Me.length);
      let Be = 0;
      for (const [Ne, [, Qe]] of Me.entries()) Pe[Ne] = Qe.length, Be += Qe.length;
      const fe = new Float64Array(3 * Be);
      let Ee = 0;
      for (const [, Ne] of Me)
        for (const ee of Ne) fe.set(ee, Ee), Ee += 3;
      return {
        blocks: Me.map((ee => {
          let [Me] = ee;
          return Me
        })).join("\0"),
        counts: Pe,
        values: fe
      }
    }
    class vP {
      constructor(ee, Me) {
        this.core = ee, this.warn = Me, this.latest = 0
      }
      async feed() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP;
        const Me = ++this.latest;
        let Pe;
        try {
          Pe = await ee()
        } catch (Be) {
          return void(this.core.isStopped || Me !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", Be))
        }
        Me === this.latest && (this.core.setBlockColours(Pe) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function nP() {
      return bP((await Pe.e(249).then((() => Pe(36333)))).averageColors)
    }
    var AP = Pe(5944),
      aP = Pe(5949),
      oP = Pe(38676),
      wP = Pe(4683),
      JP = Pe(38350),
      XP = Pe(38635),
      lP = Pe(663),
      GP = Pe(39514),
      VP = Pe(659),
      yP = Pe(349),
      LP = Pe(38577);
    const CP = [3e4, 12e4, 3e5];
    class WP extends Error {}
    const YP = {
      mobTypes: lP.p,
      vehicleTypes: GP.d,
      mobAiStates: lP.m,
      playerPoses: VP.n
    };
    var TP = Pe(38573),
      xP = Pe(38592),
      HP = Pe(38667),
      qP = Pe(1478),
      zP = Pe(4162),
      pP = Pe(43718),
      cP = Pe(43727),
      jP = Pe(2672),
      sP = Pe(41621),
      hP = Pe(5964),
      tP = Pe(3501);
    const eB = tP.A.KeysDisabled | tP.A.LookFrozen | tP.A.ClicksSuppressed,
      MB = jP.g;
    var PB = (0, cP.b)("resumingConn");
    class BB {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ee, this.now = Me, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, PB, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new sP.e({
          reconnect: ee => this.reconnect(ee),
          isLive: () => ee.isLive(),
          onReconnected: Me => {
            this.landed = Me, ee.onReconnected(Me), this.landIfResumed()
          },
          onGaveUp: (Me, Pe) => {
            this.abortAttempt(), ee.onGaveUp(Me, Pe)
          },
          freeze: Me => {
            ee.Wy(Me), (0, hP.h)(eB, Me ? eB : 0, "reconnectFreeze")
          },
          releaseSeat: ee => {
            this.releaseSeat(ee)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, pP.c)(this, PB)[PB]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ee) {
        let {
          conn: Me,
          graceMs: Pe,
          sessionBased: Be,
          replayOffer: fe
        } = ee;
        this.session.onInitialInfo(Pe, Be), this.isResuming() && (this.initialInfoConn = Me, this.initialInfoOffer = fe, this.landIfResumed())
      }
      onResumeComplete(ee) {
        0 !== ee && (ee === (0, pP.c)(this, PB)[PB] ? ((0, pP.c)(this, PB)[PB] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ee))
      }
      onDropped(ee) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, pP.c)(this, PB)[PB] = 0, this.session.onConnectionLost(ee)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, pP.c)(this, PB)[PB] = 0, this.session.end()
      }
      reconnect(ee) {
        const Me = this.attempt;
        if (null !== Me && this.awaitingJoinRoom(Me)) return Me.result;
        this.abortAttempt();
        const Pe = new AbortController,
          Be = this.drops,
          fe = {
            attachedAt: null
          },
          Ee = this.shell.reconnect(ee, Pe.signal, (() => {
            fe.attachedAt = this.now()
          })).then((ee => {
            if (this.clearAttempt(Ne), this.drops !== Be) throw new Error("the resumed room dropped before its attempt settled");
            return ee
          }), (ee => {
            throw this.clearAttempt(Ne), ee
          })),
          Ne = {
            abort: Pe,
            socket: fe,
            result: Ee
          };
        return this.attempt = Ne, Ee
      }
      clearAttempt(ee) {
        this.attempt === ee && (this.attempt = null)
      }
      abortAttempt() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Me = this.attempt;
        this.attempt = null, null === Me || void 0 === Me || Me.abort.abort(ee)
      }
      awaitingJoinRoom(ee) {
        const Me = ee.socket.attachedAt;
        return null !== Me && this.now() - Me < MB
      }
      releaseSeat(ee) {
        const Me = this.attempt,
          Pe = null !== Me && this.awaitingJoinRoom(Me);
        this.abortAttempt(new MM.o), Pe || this.shell.releaseSeat(ee)
      }
      landIfResumed() {
        const ee = this.landed;
        if (null !== ee && ee.conn === this.initialInfoConn) {
          const Me = this.initialInfoOffer && this.completedEarlyConn !== ee.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Me) return void this.session.onResumed();
          (0, pP.c)(this, PB)[PB] = ee.conn, this.session.onResuming()
        }
      }
    }
    var fB = Pe(41629),
      EB = Pe(43735),
      NB = Pe(38610),
      QB = Pe(38601),
      FB = Pe(2535),
      gB = Pe(2239),
      UB = Pe(5213),
      KB = Pe(38640),
      kB = Pe(6211);

    function iB(ee) {
      let {
        pack: Me,
        gameSource: Pe
      } = ee;
      if (null !== Pe && "" !== Pe) return `game:${Pe}`;
      if (null === Me) return "default";
      const {
        id: Be,
        version: fe
      } = Me.metaData;
      if (Be !== FB.o.CUSTOM) return `${Be}@${fe}`;
      const Ee = [];
      for (const Ne of [Me.textureOverrides, Me.modelOverrides, Me.animations])
        for (const [ee, Me] of Object.entries(null !== Ne && void 0 !== Ne ? Ne : {})) Ee.push(`${ee}:${Me.length}`);
      return `${Be}:${(0,gB.w)(Ee.join())}`
    }
    var dB = Pe(5401),
      mB = Pe(4704),
      OB = Pe(43737),
      RB = Pe(698),
      uB = Pe(4711),
      ZB = Pe(105),
      SB = Pe(4248),
      rB = Pe(4217),
      IB = Pe(4235),
      DB = Pe(4222),
      bB = Pe(5486),
      vB = Pe(5228),
      nB = Pe(38703),
      AB = Pe(38699);
    var aB = Pe(4889),
      oB = Pe(3506),
      wB = Pe(1901),
      JB = Pe(1938),
      XB = Pe(1465),
      lB = Pe(776),
      GB = Pe(126),
      VB = Pe(303),
      yB = Pe(41650),
      LB = Pe(3511),
      CB = Pe(5959),
      WB = Pe(4115),
      YB = Pe(43742);
    const TB = 1e3 / 72,
      xB = 1e3,
      HB = {
        look: 1 / 0,
        press: 1 / 0
      };
    let qB = null,
      zB = !1;

    function pB(ee, Me) {
      if (!zB) return;
      null !== qB && qB[Me ? "lookStamps" : "pressStamps"]++;
      const Pe = Me ? "look" : "press";
      ee < HB[Pe] && (HB[Pe] = ee)
    }

    function cB(ee, Me, Pe, Be) {
      if ("mid_frames" !== Me) return ee;
      const {
        parts: fe,
        overridden: Ee
      } = (0, DB.g)();
      if (!fe.has("transfer")) return console.info(`[mid frames] parts ${[...fe].join(",")||"none"}: no transfer`), ee;
      Ee && console.info(`[mid frames] parts ${[...fe].join(",")}`);
      const Ne = Pe ? Be ? function() {
        var ee;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Me = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Me || void 0 === Me || null === (ee = Me.getExtension("WEBGL_lose_context")) || void 0 === ee || ee.loseContext(), null !== Me
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Ne ? (console.info(`[mid frames] none this session: ${Ne}`), ee) : ee.transferControlToOffscreen()
    }
    class jB {
      constructor() {
        this.element = null
      }
      set(ee) {
        if (ee === (null !== this.element)) return;
        var Me;
        if (!ee) return null === (Me = this.element) || void 0 === Me || Me.remove(), void(this.element = null);
        const Pe = document.createElement("div");
        Pe.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(Pe), Pe.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = Pe
      }
    }
    class sB {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = ee, this.sumMs = 0, this.count = 0
      }
      add(ee) {
        this.sumMs += ee, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * ee) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class hB {
      constructor(ee, Me, Pe) {
        var Be, fe;
        this.arm = ee, this.offscreen = Me, this.host = Pe, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new jB, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, WB.o)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new sB(null === (Be = this.lagSamples) || void 0 === Be ? void 0 : Be.raf), this.lagMid = new sB(null === (fe = this.lagSamples) || void 0 === fe ? void 0 : fe.mid), this.parts = void 0, this.partsOverridden = void 0;
        const {
          parts: Ee,
          overridden: Ne
        } = (0, DB.g)();
        this.parts = Ee, this.partsOverridden = Ne, this.since = performance.now(), zB = !0, HB.look = 1 / 0, HB.press = 1 / 0, null !== this.lagSamples && (qB = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ee, Me, Pe, Be) {
          window.__bloxdMidFrameLag = () => ({
            arm: ee,
            offscreen: Me,
            raf: tB(Pe.raf),
            mid: tB(Pe.mid),
            counts: {
              ...Be
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, qB))
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer")
      }
      holds(ee, Me) {
        return (this.partsOverridden ? "mid_frames" === this.arm : this.drawsMids) && this.parts.has("hold") && ee && !(0, YB.f)(xB, Me)
      }
      animationFrame(ee) {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null, this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ee - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ee
      }
      afterAnimationFrame(ee, Me, Pe) {
        const Be = performance.now();
        "drawn" === Me && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, Be, !0));
        const fe = this.host.inGame();
        if (this.hold.set(this.holds(fe, Be)), Be - this.since >= 6e4 && this.BK(Be), !this.drawsMids) return;
        const Ee = this.intervalMs(),
          Ne = this.skipWhy(fe, Ee, Me, Be - Pe, Be);
        null === Ne ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ee + Ee / 2 - Be))) : this.skip(Ne)
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.hold.set(!1), zB = !1, this.BK(performance.now())
      }
      skipWhy(ee, Me, Pe, Be, fe) {
        return ee ? document.hidden ? "hidden" : (0, YB.f)(xB, fe) ? "projected" : Me >= TB && Me <= 20 ? "paced" === Pe ? "gpu_paced" : Math.max(Be, this.midCostMs) > Me / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, YB.f)(xB, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ee = performance.now(),
          Me = this.host.runMid(ee);
        switch (this.midCostMs = performance.now() - ee, Me) {
          case AP.Eb.Drawn:
            this.midDrawn++, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case AP.Eb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case AP.Eb.NotDrawn:
            this.skip("not_drawn");
            break;
          case AP.Eb.Refused:
            this.skip("refused"), this.countRefusal(ee)
        }
      }
      intervalMs() {
        var ee;
        const Me = [...this.intervals].sort(((ee, Me) => ee - Me));
        return 0 === Me.length ? Number.NaN : null !== (ee = Me[Me.length >> 1]) && void 0 !== ee ? ee : Number.NaN
      }
      skip(ee) {
        var Me;
        this.skips.set(ee, (null !== (Me = this.skips.get(ee)) && void 0 !== Me ? Me : 0) + 1), null !== this.lagSamples && this.count(`skip_${ee}`)
      }
      countRefusal(ee) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Me = this.host.midRefusal(ee);
        0 === Me && this.count("refused_unexplained");
        for (let Pe = 0; Pe < 32; Pe++) Me & 1 << Pe && this.count(`refused_bit_${Pe}`)
      }
      count(ee) {
        var Me;
        null !== this.lagSamples && null !== qB && (qB[ee] = (null !== (Me = qB[ee]) && void 0 !== Me ? Me : 0) + 1)
      }
      drew(ee, Me, Pe) {
        const Be = Pe ? Math.min(HB.look, HB.press) : HB.look;
        Be !== 1 / 0 && ee.add(Me - Be), HB.look = 1 / 0, Pe && (HB.press = 1 / 0)
      }
      BK(ee) {
        var Me, Pe;
        const Be = (ee - this.since) / 1e3;
        if (0 === this.rafDrawn || Be <= 0) return void(this.since = ee);
        const fe = this.intervalMs(),
          Ee = {
            seconds: Math.round(Be),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / Be * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(fe) ? Math.round(10 * fe) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count
          };
        for (const [Ne, Qe] of this.skips) Ee[`skip_${Ne}`] = Qe;
        (0, qP.logClientMeasurement)("mid_frames", Ee, {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }), this.since = ee, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new sB(null === (Me = this.lagSamples) || void 0 === Me ? void 0 : Me.raf), this.lagMid = new sB(null === (Pe = this.lagSamples) || void 0 === Pe ? void 0 : Pe.mid)
      }
    }

    function tB(ee) {
      const Me = [...ee].sort(((ee, Me) => ee - Me)),
        Pe = ee => {
          var Pe;
          return 0 === Me.length ? null : null !== (Pe = Me[Math.min(Me.length - 1, Math.ceil(ee * Me.length) - 1)]) && void 0 !== Pe ? Pe : null
        };
      return {
        n: Me.length,
        p50: Pe(.5),
        p90: Pe(.9),
        p99: Pe(.99)
      }
    }
    const ef = new Set([AP.mb.KeyDown, AP.mb.MouseMove, AP.mb.MouseDown, AP.mb.Wheel, AP.mb.TouchStart, AP.mb.TouchMove]);

    function Mf(ee) {
      return (ee.shiftKey ? AP.Fb.Shift : 0) | (ee.ctrlKey ? AP.Fb.Ctrl : 0) | (ee.altKey ? AP.Fb.Alt : 0) | (ee.metaKey ? AP.Fb.Meta : 0) | ("repeat" in ee && ee.repeat ? AP.Fb.Repeat : 0) | (ee.isTrusted ? 0 : AP.Fb.Untrusted | function(ee) {
        try {
          const {
            editable: Me,
            outsideView: Pe
          } = (0, yB.e)(ee.target);
          return (Me ? AP.Fb.UntrustedEditable : 0) | (Pe ? AP.Fb.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ee))
    }

    function Pf(ee) {
      return "touchOnly" !== (0, GB.b)() && "function" === typeof ee.requestPointerLock && !(0, lB.d)(navigator.userAgent)
    }

    function Bf(ee) {
      return 0 === ee.button ? ee.altKey ? CB.n["Alt+Left Click"] : CB.n.Mouse1 : 1 === ee.button ? CB.n.Mouse2 : CB.n.Mouse3
    }
    const ff = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Ef = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Nf = 32768,
      Qf = 1;

    function Ff(ee) {
      return Math.min(Math.max(Math.round(ee), 0), 65535)
    }

    function gf(ee, Me, Pe) {
      const Be = [],
        fe = (ee, Me, Pe, fe) => {
          const Ee = ee => {
            (0, JB.v)(ee) || Pe(ee)
          };
          ee.addEventListener(Me, Ee, fe), Be.push((() => {
            ee.removeEventListener(Me, Ee, fe)
          }))
        },
        Ee = {
          capture: !0,
          passive: !0
        },
        Ne = (ee, Pe, Be, fe, Ee) => (!(0, LB.c)() || !ef.has(ee)) && (Me(ee, Pe, Be, fe, Ee), !0),
        Qe = () => document.pointerLockElement === ee,
        Fe = (0, VB.c)(),
        ge = ee => {
          ee.ctrlKey && Pe.ctrlCombosAreGames() && !(0, hP.f)(ee.target) && ee.preventDefault()
        },
        Ue = (ee, Be, fe) => {
          Pe.inspect(ee, Be, !1), Me(AP.mb.KeyUp, Be, 0, 0, (0, oB.q)(fe, ee.timeStamp)), Pe.keyReleased(Be)
        },
        Ke = new Map,
        ke = (ee, Me, Pe) => ee[Pe] || ("AltRight" === Me || "ControlLeft" === Me) && ee.getModifierState("AltGraph"),
        ie = new Map,
        de = () => {
          Ke.clear(), ie.clear()
        },
        me = ee => {
          if (ee.isTrusted && document.hasFocus())
            for (const [Me, Pe] of ie) ie.delete(Me), ke(ee, Me, Pe) || (Ke.delete(Me), Ue(ee, CB.n[Me], Mf(ee)))
        };
      ee.tabIndex = -1;
      let Oe = 0,
        Re = 0;
      const ue = () => {
        const Me = ee.getBoundingClientRect();
        Oe = Me.left, Re = Me.top
      };
      let Ze = "mouse";
      const Se = () => !Qe() && ("mouse" === Ze || !Pe.touchUiShown()),
        re = (ee, Me, Pe) => {
          const Be = (Ff(ee.clientX - Oe) | Ff(ee.clientY - Re) << 16) >>> 0;
          Ne(AP.mb.MouseMove, AP.Ib.Point, Me, Pe, Be)
        };
      let Ie = !1,
        De = 0;
      const be = () => {
        Ie && (Ie = !1, Pe.viewShown() && (0, QP.X)())
      };
      Be.push((() => {
        clearTimeout(De)
      })), fe(window, "keydown", (ee => {
        "Escape" === ee.key ? (0, QP.L)(!0) : ee.repeat || (0, hP.f)(ee.target) || (Ie = !0, clearTimeout(De), De = window.setTimeout(be, 0))
      }), Ee), fe(window, "keydown", (ee => {
        be(), ge(ee), me(ee);
        const Me = CB.n[ee.code];
        if ("number" !== typeof Me || !Pe.viewShown()) return;
        const Be = (0, hP.f)(ee.target);
        Be || !Pe.prevents(Me) && !ff.has(ee.code) || ee.preventDefault(), ee.repeat || Pe.inspect(ee, Me, !0), Ne(AP.mb.KeyDown, Me, 0, 0, (0, oB.q)(Mf(ee), ee.timeStamp)) && Ke.set(ee.code, Me), Be || Pe.keyPressed(Me)
      }), {
        capture: !1,
        passive: !1
      }), fe(window, "keyup", (ee => {
        "Escape" === ee.key && (0, QP.L)(!1), ge(ee), Ke.delete(ee.code), ie.delete(ee.code), me(ee);
        const Me = CB.n[ee.code];
        "number" === typeof Me && Ue(ee, Me, Mf(ee))
      }), {
        capture: !0,
        passive: !1
      }), fe(window, "mousemove", (ee => {
        "mouse" === Ze && Se() ? re(ee, ee.movementX, ee.movementY) : Qe() ? (pB(ee.timeStamp, !0), Ne(AP.mb.MouseMove, AP.Ib.Stamped, ee.movementX, ee.movementY, (0, oB.q)(0, ee.timeStamp))) : Ne(AP.mb.MouseMove, 0, ee.movementX, ee.movementY, 0)
      }), Ee);
      let ve = 0,
        ne = 0;
      const Ae = [];
      let ae = !1,
        oe = !1;
      fe(ee, "mousedown", (ee => {
        if ((0, LB.c)()) return;
        me(ee);
        const Be = 1 << ee.button;
        if (!Qe() && (0, QP.V)() && (0, QP.g)() && (oe = !0, !ae)) return void(ve |= Be);
        ve &= ~Be;
        const fe = ee.button <= 2 ? Bf(ee) : void 0;
        void 0 !== fe && (Ae[ee.button] = fe, Pe.inspect(ee, fe, !0)), Se() && re(ee, 0, 0), Me(AP.mb.MouseDown, ee.button, ee.clientX, ee.clientY, (0, oB.q)(Mf(ee), ee.timeStamp)), ne |= Be, void 0 !== fe && Pe.keyPressed(fe)
      }), Ee), fe(window, "mouseup", (ee => {
        var Be;
        me(ee);
        const fe = 1 << ee.button,
          Ee = 0 !== (ve & ~ne & fe);
        if (ve &= ~fe, ne &= ~fe, Ee) return;
        const Ne = ee.button <= 2 ? null !== (Be = Ae[ee.button]) && void 0 !== Be ? Be : Bf(ee) : void 0;
        void 0 !== Ne && Pe.inspect(ee, Ne, !1), Me(AP.mb.MouseUp, ee.button, ee.clientX, ee.clientY, (0, oB.q)(Mf(ee), ee.timeStamp)), void 0 !== Ne && Pe.keyReleased(Ne)
      }), Ee), fe(ee, "contextmenu", (ee => {
        ee.preventDefault()
      }), {
        passive: !1
      });
      const we = ee => {
        (Qe() || (0, QP.r)() && (0, XB.z)()) && (ee.ctrlKey || Fe && !document.fullscreenElement) && ee.preventDefault()
      };
      fe(ee, "wheel", (ee => {
        we(ee), me(ee), Ne(AP.mb.Wheel, ee.deltaMode, ee.deltaX, ee.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const Je = {
          capture: !0,
          passive: !1
        },
        Xe = ee => {
          ee ? window.addEventListener("wheel", we, Je) : window.removeEventListener("wheel", we, Je)
        };
      Xe((0, QP.r)()), Be.push((0, QP.x)(Xe)), Be.push((() => {
        Xe(!1)
      }));
      const le = new Map,
        Ge = new Set,
        Ve = ee => {
          const Me = "stylus" === ee.touchType;
          for (const Pe of le.values())
            if (!Pe.touched && (Me || Math.abs(ee.clientX - Pe.x) <= Qf && Math.abs(ee.clientY - Pe.y) <= Qf)) return Pe.touched = !0, !0;
          return !1
        },
        ye = ee => 32767 & ee,
        Le = new Set,
        Ce = ee => Pe => {
          pB(Pe.timeStamp, ee === AP.mb.TouchMove);
          const Be = (0, oB.q)(Mf(Pe), Pe.timeStamp);
          ee !== AP.mb.TouchStart && ee !== AP.mb.TouchMove || ((ee, Pe) => {
            const Be = ee.touches;
            if (Be)
              for (const fe of Le) {
                let ee = !1;
                for (let Me = 0; Me < Be.length && !ee; Me++) ee = ye(Be[Me].identifier) === fe;
                ee || (Le.delete(fe), Me(AP.mb.TouchCancel, fe, 0, 0, Pe))
              }
          })(Pe, Be);
          const fe = Pe.changedTouches;
          for (let Me = 0; Me < fe.length; Me++) {
            const Pe = fe[Me];
            if (ee === AP.mb.TouchStart && Ve(Pe) && Ge.add(Pe.identifier), Ge.has(Pe.identifier)) {
              ee !== AP.mb.TouchEnd && ee !== AP.mb.TouchCancel || Ge.delete(Pe.identifier);
              continue
            }
            const Ee = ye(Pe.identifier),
              Qe = Ne(ee, Ee, Pe.clientX - Oe, Pe.clientY - Re, Be);
            ee === AP.mb.TouchStart ? Qe && Le.add(Ee) : ee !== AP.mb.TouchMove && Le.delete(Ee)
          }
        },
        We = Ce(AP.mb.TouchStart);
      fe(ee, "touchstart", (ee => {
        ee.preventDefault(), (0, LB.c)() || (Pe.touchStarting(), We(ee))
      }), {
        passive: !1
      }), fe(ee, "touchmove", Ce(AP.mb.TouchMove), Ee), fe(ee, "touchend", Ce(AP.mb.TouchEnd), Ee), fe(ee, "touchcancel", Ce(AP.mb.TouchCancel), Ee);
      const Ye = ee => Nf | 32767 & ee,
        Te = (ee, Me) => {
          Ne(ee, Ye(Me.pointerId), Me.clientX - Oe, Me.clientY - Re, (0, oB.q)(Mf(Me), Me.timeStamp))
        };
      fe(window, "pointerdown", (Me => {
        Ze = Me.pointerType, "mouse" === Me.pointerType && Me.target !== ee && Pe.viewShown() && (0, QP.Z)()
      }), Ee), fe(ee, "pointerdown", (ee => {
        "pen" === ee.pointerType && 0 === ee.button && (0, QP.r)() && (0, XB.z)() && (ee.preventDefault(), (0, LB.c)() || (le.set(ee.pointerId, {
          x: ee.clientX,
          y: ee.clientY,
          touched: !1
        }), Pe.touchStarting(), Te(AP.mb.TouchStart, ee)))
      }), {
        passive: !1
      }), fe(window, "pointermove", (ee => {
        Ze = ee.pointerType, le.has(ee.pointerId) && Te(AP.mb.TouchMove, ee), "mouse" !== ee.pointerType && Se() && re(ee, 0, 0)
      }), Ee);
      const xe = ee => Me => {
        le.delete(Me.pointerId) && Te(ee, Me)
      };
      fe(window, "pointerup", xe(AP.mb.TouchEnd), Ee), fe(window, "pointercancel", xe(AP.mb.TouchCancel), Ee);
      let He = 0,
        qe = !1;
      const ze = () => {
          He = 0, qe && Pe.coverHeld() || (ue(), Pe.resized())
        },
        pe = () => {
          if (qe && Pe.coverHeld()) return;
          const ee = Pe.sizeCanvas();
          null !== ee && (qe = !0, Me(AP.mb.Resize, 0, ee.cssWidth, ee.cssHeight, (0, oB.j)(ee.renderScale))), ue(), Pe.resized(), 0 === He && (He = requestAnimationFrame(ze))
        };
      fe(window, "resize", pe, Ee), Be.push(Pe.watchRenderScale(pe)), Be.push((() => {
        cancelAnimationFrame(He)
      })), fe(window, "focus", (ee => {
        ee.isTrusted && (Me(AP.mb.Focus, 0, 0, 0, 0), Pe.viewShown() && (0, QP.Z)())
      }), {
        passive: !0
      });
      const ce = () => {
          (0, QP.L)(!1), ve = 0
        },
        je = () => {
          Le.clear(), le.clear(), Ge.clear()
        };
      let se = 0,
        he = 0;
      fe(window, "blur", (Be => {
        ce(), (0, QP.n)();
        for (const ee of Ke.keys()) {
          const Me = Ef.get(ee);
          void 0 !== Me && ie.set(ee, Me)
        }
        Be.isTrusted && ((ee => {
          for (const [Pe, Be] of le) Me(AP.mb.TouchCancel, Ye(Pe), Be.x, Be.y, (0, oB.q)(0, ee));
          le.clear()
        })(Be.timeStamp), Me(AP.mb.Blur, AP.o.KeepTouches, 0, 0, 0)), Fe && Be.isTrusted && (clearTimeout(he), he = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ee of Ke.values()) Ue(Be, ee, 0);
            de()
          }
        }), 0)), clearTimeout(se), se = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, XB.z)() && Pe.viewShown() && ee.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), Be.push((() => {
        clearTimeout(se), clearTimeout(he)
      })), fe(window, "mousedown", (Me => {
        Fe && Me.isTrusted && !document.hasFocus() && (0, XB.z)() && Pe.viewShown() && (window.focus(), ee.focus({
          preventScroll: !0
        }))
      }), Ee), fe(document, "visibilitychange", (() => {
        document.hidden ? (Me(AP.mb.Blur, 0, 0, 0, 0), je()) : document.hasFocus() && Me(AP.mb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), Be.push((0, LB.i)((() => {
        ce(), Me(AP.mb.Blur, AP.o.Release, 0, 0, 0), Pe.keysReleased(), de(), ne = 0, je(), Me(AP.mb.Joystick, 0, 0, 0, 0), document.hasFocus() && Me(AP.mb.Focus, 0, 0, 0, 0)
      })));
      const te = !Pe.canLock(),
        eM = () => te && !(0, QP.r)() ? AP.fc.Lockless : AP.fc.Released,
        MM = () => {
          Qe() && (ae = !1, oe = !1), Me(AP.mb.PointerLock, Qe() ? AP.fc.Locked : eM(), 0, 0, 0), (0, QP.R)(Qe())
        };
      return fe(document, "pointerlockchange", MM, {
        passive: !0
      }), fe(document, "pointerlockerror", (() => {
        ae ||= oe, oe = !1, (0, QP.t)()
      }), {
        passive: !0
      }), te && Be.push((0, QP.x)((() => {
        Me(AP.mb.PointerLock, eM(), 0, 0, 0)
      }))), pe(), Me(document.hasFocus() ? AP.mb.Focus : AP.mb.Blur, 0, 0, 0, 0), MM(), () => {
        for (const ee of Be.splice(0)) ee()
      }
    }
    var Uf = Pe(4582),
      Kf = Pe(36035),
      kf = Pe(36029),
      df = Pe(2333);
    const mf = new Map(CB.e.map(((ee, Me) => [ee, Me]))),
      Of = ["jump", "primary-fire", "alt-fire"],
      Rf = ["primary-fire", "alt-fire"];

    function uf(ee) {
      return `${df.e}${ee}`
    }
    const Zf = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Sf(ee) {
      const Me = [];
      for (const Pe of ee) {
        const ee = "string" === typeof Pe ? CB.n[Pe] : void 0;
        "number" === typeof ee && Me.push(ee)
      }
      return Me
    }
    class rf {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ee, Me] of Object.entries(CB.f)) this.keys.set(ee, Me);
        this.updateKeySets()
      }
      prevents(ee) {
        return this.preventKeys.has(ee)
      }
      moves(ee) {
        return this.movementKeys.has(ee)
      }
      checks(ee, Me) {
        return (Me ? this.checkedDown : this.checkedUp).has(ee)
      }
      sync(ee, Me) {
        for (const [Pe, Be] of this.keys) {
          const fe = ee(uf(Pe)),
            Ee = Array.isArray(fe) ? Sf(fe) : CB.f[Pe];
          (Ee.length !== Be.length || Ee.some(((ee, Me) => ee !== Be[Me]))) && this.bind(Pe, Ee, Me)
        }
      }
      bind(ee, Me, Pe) {
        const Be = mf.get(ee);
        if (void 0 !== Be) {
          Pe(AP.mb.Binding, 0, 0, 0, Be | AP.k.Clear << 8);
          for (const Ee of [...Me, ...null !== (fe = CB.j[ee]) && void 0 !== fe ? fe : []]) {
            var fe;
            Pe(AP.mb.Binding, Ee, 0, 0, Be | AP.k.Add << 8)
          }
          this.keys.set(ee, Me), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const Be of CB.o)
          for (const Me of null !== (ee = this.keys.get(CB.e[Be])) && void 0 !== ee ? ee : []) {
            var ee;
            this.preventKeys.add(Me)
          }
        this.movementKeys.clear();
        for (const Be of Zf)
          for (const ee of null !== (Me = this.keys.get(Be)) && void 0 !== Me ? Me : []) {
            var Me;
            this.movementKeys.add(ee)
          }
        for (const [Be, fe] of [
            [this.checkedDown, Of],
            [this.checkedUp, Rf]
          ]) {
          Be.clear();
          for (const ee of fe)
            for (const Me of null !== (Pe = this.keys.get(ee)) && void 0 !== Pe ? Pe : []) {
              var Pe;
              Be.add(Me)
            }
        }
      }
    }
    var If = Pe(5951),
      Df = Pe(39130);
    const bf = "[bloxd-wasm-client]";

    function vf() {
      return "inGame" === kM.d.get("gameState") && !(0, wB.v)()
    }
    let nf = null;

    function Af(ee, Me) {
      nf && Me.writePendingInput() && nf.push(function(ee, Me) {
        let Pe = "";
        for (const Be of Me) Pe += Be.toString(16).padStart(2, "0");
        return Pe ? `${ee} ${Pe}` : String(ee)
      }(ee, Me.rings.input.written()))
    }
    const af = [];

    function of(ee, Me, Pe, Be) {
      ee === AP.Q.InputAction && Be === AP.ib && af.push(Me.getUint32(Pe, !0))
    }
    var wf = Pe(43749),
      Jf = Pe(38630);
    const Xf = 6e4,
      lf = 3e5;
    var Gf = Pe(5130);
    const Vf = "wasmJoinWarm",
      yf = 8,
      Lf = 64;

    function Cf(ee) {
      return "number" === typeof ee && Number.isInteger(ee) && ee >= 0 && ee <= 4294967295
    }

    function Wf(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const {
        game: Me,
        codes: Pe
      } = ee;
      return "string" === typeof Me && "" !== Me && Array.isArray(Pe) && Pe.every(Cf)
    }

    function Yf(ee) {
      const Me = ee.getItem(Vf);
      return Array.isArray(Me) ? Me.filter(Wf).slice(0, yf) : []
    }

    function Tf(ee) {
      var Me;
      const Pe = Yf(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KP.k),
        Be = null === ee ? Pe[0] : Pe.find((Me => Me.game === ee));
      return Uint32Array.from(null !== (Me = null === Be || void 0 === Be ? void 0 : Be.codes.slice(0, Lf)) && void 0 !== Me ? Me : [])
    }
    var xf = Pe(43756),
      Hf = Pe(11);

    function qf(ee, Me) {
      const Pe = Hf.rb.encode(Me);
      ! function(ee, Me) {
        let Pe = Me >= 0 ? 2 * Me : 2 * -Me - 1;
        for (; Pe >= 128;) ee.push(Pe % 128 | 128), Pe = Math.floor(Pe / 128);
        ee.push(Pe)
      }(ee, Pe.length);
      for (const Be of Pe) ee.push(Be)
    }
    let zf, pf, jf;
    (() => {
      const ee = [0, "r", "e", "resolv", "then", "length", 2, 4, "c", 173, 1, 66, "postCo", "okies", !1, 145, 142, 3, "d", "b", 6, 181, 137, 103, void 0, !0, "a", 57, null, 5, 7, 61, "Block ", "image "];

      function Me() {}
      const Be = (ee[0], Hf[ee[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        fe = (ee[0], Hf[ee[1]])("QkFCWUxPTg=="),
        Ee = (ee[0], Hf[ee[1]])("QW5kZXNpdGU="),
        Ne = (ee[0], Hf[ee[1]])("U21vb3RoIEdyYW5pdGU="),
        Qe = (ee[0], Hf[ee[1]])("RGlvcml0ZQ=="),
        Fe = async (Be, fe, Ee, Ne) => {
          const [{
            clientSideServerUrls: Qe
          }, {
            HttpPayloadType: Fe,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ee[2]]: ge
          }] = await Promise.all([Promise[ee[3] + ee[2]]()[ee[4]]((() => Pe(1363))), Promise[ee[3] + ee[2]]()[ee[4]](((...Be) => (Be[ee[5]] = ee[0], "OlV_hn" in Me && function(...Me) {
            Me[ee[5]] = ee[0]
          }(), Pe(1276))))]), Ue = Qe.getHttpUrlFromWebSocketUrl(Be.endpoint), Ke = Be[ee[12] + ee[13]] === ee[28] ? ee[24] : await Be[ee[12] + ee[13]]();
          await ge("" + Ue + fe, Ee, {
            retries: Ne
          }, Fe.blob, Ke)
        };
      zf = async (Pe, Be) => {
        "iIuVY4R" in Me && (module.exports = async (Me = () => {
          throw new Error("No redacted path provided")
        }) => {
          const Pe = new Set(process.argv.slice(ee[6]));
          if (!Pe.has("--version")) {
            if (Pe.size !== ee[10]) return ee[14];
            if (!Pe.has("-v")) return ee[14]
          }
          return await (async () => void 0 === await Me() ? " (local)" : "")(), ee[25]
        });
        const fe = function(ee, Me, Pe, Be) {
          const fe = [];
          qf(fe, ee), qf(fe, Me), qf(fe, Pe);
          for (const Ee of Be) fe.push(Ee);
          return fe
        }(Pe.game, Pe.lobby, Pe.sessionId, Be);
        try {
          function Ee() {
            console.log((function(...Me) {
              for (Ue(Me[ee[5]] = ee[10], Me[ee[16]] = Me[ee[0]].length, Me[ee[19]] = [], Me[ee[17]] = ee[0], Me[ee[18]] = ee[0], Me[ee[0]].sort(((ee, Me) => ee - Me))), Me[-ee[15]] = ee[0]; Me[-ee[15]] < Me[ee[16]]; Me[-ee[15]]++)
                if (!(Me[-ee[15]] > ee[0] && Me[ee[0]][Me[-ee[15]]] === Me[ee[0]][Me[-ee[15]] - ee[10]]))
                  for (Ue(Me[ee[17]] = Me[-ee[15]] + ee[10], Me[ee[18]] = Me[ee[16]] - ee[10]); Me[ee[17]] < Me[ee[18]];)
                    if (Me[ee[0]][Me[-ee[15]]] + Me[ee[0]][Me[ee[17]]] + Me[ee[0]][Me[ee[18]]] < ee[0]) Me[ee[17]]++;
                    else if (Me[ee[0]][Me[-ee[15]]] + Me[ee[0]][Me[ee[17]]] + Me[ee[0]][Me[ee[18]]] > ee[0]) Me[ee[18]]--;
              else {
                for (Me[ee[19]].push([Me[ee[0]][Me[-ee[15]]], Me[ee[0]][Me[ee[17]]], Me[ee[0]][Me[ee[18]]]]); Me[ee[17]] < Me[ee[18]] && Me[ee[0]][Me[ee[17]]] === Me[ee[0]][Me[ee[17]] + ee[10]];) Me[ee[17]]++;
                for (; Me[ee[17]] < Me[ee[18]] && Me[ee[0]][Me[ee[18]]] === Me[ee[0]][Me[ee[18]] - ee[10]];) Me[ee[18]]--;
                Ue(Me[ee[17]]++, Me[ee[18]]--)
              }
              return Me[ee[19]]
            }))
          }
          "V4t89zt" in Me && Ee(), await Fe(Pe, "/persisted/keep-alive", {
            type: "jU",
            data: fe
          }, ee[17])
        } catch (Qe) {
          console.warn(Qe)
        }
      };
      const ge = (Pe, Be) => ("V_7WKy" in Me && function(...Me) {
        Ue(Me[ee[5]] = ee[0], Me[-ee[23]] = function(...Me) {
          for (Ue(Me[ee[5]] = ee[10], Me[-ee[21]] = Me[ee[0]].length, Me[ee[6]] = [], Me[ee[17]] = ee[0], Me[-ee[22]] = ee[0], Me[ee[0]].sort(((ee, Me) => ee - Me))), Me[-ee[20]] = ee[0]; Me[-ee[20]] < Me[-ee[21]]; Me[-ee[20]]++)
            if (!(Me[-ee[20]] > ee[0] && Me[ee[0]][Me[-ee[20]]] === Me[ee[0]][Me[-ee[20]] - ee[10]]))
              for (Ue(Me[ee[17]] = Me[-ee[20]] + ee[10], Me[-ee[22]] = Me[-ee[21]] - ee[10]); Me[ee[17]] < Me[-ee[22]];)
                if (Me[ee[0]][Me[-ee[20]]] + Me[ee[0]][Me[ee[17]]] + Me[ee[0]][Me[-ee[22]]] < ee[0]) Me[ee[17]]++;
                else if (Me[ee[0]][Me[-ee[20]]] + Me[ee[0]][Me[ee[17]]] + Me[ee[0]][Me[-ee[22]]] > ee[0]) Me[-ee[22]]--;
          else {
            for (Me[ee[6]].push([Me[ee[0]][Me[-ee[20]]], Me[ee[0]][Me[ee[17]]], Me[ee[0]][Me[-ee[22]]]]); Me[ee[17]] < Me[-ee[22]] && Me[ee[0]][Me[ee[17]]] === Me[ee[0]][Me[ee[17]] + ee[10]];) Me[ee[17]]++;
            for (; Me[ee[17]] < Me[-ee[22]] && Me[ee[0]][Me[-ee[22]]] === Me[ee[0]][Me[-ee[22]] - ee[10]];) Me[-ee[22]]--;
            Ue(Me[ee[17]]++, Me[-ee[22]]--)
          }
          return Me[ee[6]]
        }, console.log(Me[-ee[23]]))
      }(), Object.getOwnPropertyDescriptor(Pe, Be));

      function Ue() {
        Ue = function() {}
      }
      pf = () => ((ee[0], Hf.P)(), ge(navigator, Be) !== ee[24] ? Ee : ge(window, fe) === ee[24] ? Ne : Qe), jf = async Be => {
        try {
          const fe = pf(),
            {
              retryTransientHttpFailures: Ne
            } = await Promise[ee[3] + ee[2]]()[ee[4]](((...Be) => (Be[ee[5]] = ee[0], "BYQtFjY" in Me && function() {
              function Me(...Me) {
                Me[ee[5]] = ee[10];
                const Pe = {};
                for (let Be of Me[ee[0]].replace(/[^w]/g, "").toLowerCase()) Pe[Be] = Pe[Be] + ee[10] || ee[10];
                return Pe
              }

              function Pe(Me, Pe) {
                const Be = buildCharMap(Me),
                  fe = buildCharMap(Pe);
                for (let Ee in Be)
                  if (Be[Ee] !== fe[Ee]) return ee[14];
                return Object.keys(Be).length !== Object.keys(fe).length ? ee[14] : ee[25]
              }

              function Be(...Me) {
                Me[ee[5]] = ee[10];
                return fe(Me[ee[0]]) !== 1 / 0
              }

              function fe(Me) {
                if (!Me) return -ee[10];
                const Pe = fe(Me.left),
                  Be = fe(Me.right),
                  Ee = Math.abs(Pe - Be);
                if (Pe === 1 / 0 || Be === 1 / 0 || Ee > ee[10]) return 1 / 0;
                return Math.max(Pe, Be) + ee[10]
              }
              window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: Me,
                isAnagrams: Pe,
                isBalanced: Be,
                getHeightBalanced: fe
              }
            }(), Pe(2126))));
          await Ne(ee[32] + ee[33] + "post", (() => Fe(Be, "/images/" + fe + ".png", {
            block: fe
          }, ee[0])), 8e3)
        } catch (Ee) {
          function ge(...Me) {
            Ue(Me[ee[5]] = ee[0], Me[ee[19]] = function(...Pe) {
              return Ue(Pe[ee[5]] = ee[6], Pe[ee[26]] = [], Pe[ee[17]] = Pe[ee[0]].length, Pe[ee[0]].sort(((ee, Me) => ee - Me)), Me[-ee[27]](Pe[ee[26]], [], ee[0], Pe[ee[17]], Pe[ee[0]], Pe[ee[10]])), Pe[ee[26]]
            }, Me[-ee[27]] = function(...Pe) {
              if (Ue(Pe[ee[5]] = ee[20], Pe[ee[31]] = ee[28]), !(Pe[ee[29]] < ee[0])) {
                if (Pe[ee[29]] === ee[0]) return Pe[ee[0]].push(Pe[ee[10]]);
                for (Pe[ee[30]] = Pe[ee[6]]; Pe[ee[30]] < Pe[ee[17]] && !(Pe[ee[7]][Pe[ee[30]]] > Pe[ee[29]]); Pe[ee[30]]++) Pe[ee[30]] > Pe[ee[6]] && Pe[ee[7]][Pe[ee[30]]] === Pe[ee[7]][Pe[ee[30]] - ee[10]] || Ue(Pe[ee[31]] = Array.from(Pe[ee[10]]), Pe[ee[31]].push(Pe[ee[7]][Pe[ee[30]]]), Me[-ee[27]](Pe[ee[0]], Pe[ee[31]], Pe[ee[30]] + ee[10], Pe[ee[17]], Pe[ee[7]], Pe[ee[29]] - Pe[ee[7]][Pe[ee[30]]]))
              }
            }, console.log(Me[ee[19]]))
          }
          "H6Mq6x2" in Me && ge(), console.error(ee[32] + ee[33] + "post failed:", Ee)
        }
      }
    })();
    var sf = Pe(43687);
    const hf = 1e3 * sf.c.seatReservationSeconds - 3e3;
    class tf {
      constructor(ee) {
        var Me, Pe, Be, fe;
        let Ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Me = Ee.wallNow) && void 0 !== Me ? Me : Date.now, this.monoNow = null !== (Pe = Ee.monoNow) && void 0 !== Pe ? Pe : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (Be = Ee.sleep) && void 0 !== Be ? Be : sM.b, this.follow = new jM.e(Ee.signal);
        const Ne = null !== (fe = Ee.fetch) && void 0 !== fe ? fe : fetch;
        this.seat = (0, EB.j)(ee.endpoint, ee.roomName, ee.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ee, Me) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Ne(ee, Me)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((() => {
          this.follow.unfollow(), this.request = "answered", this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(ee) {
        if ("rematched" === this.use) return;
        (0, jM.u)(ee);
        const Me = "pending" !== this.request,
          Pe = () => {
            this.abort((0, jM.f)(ee))
          };
        let Be;
        null === ee || void 0 === ee || ee.addEventListener("abort", Pe, {
          once: !0
        });
        try {
          Be = await this.seat
        } catch (fe) {
          if ((0, jM.u)(ee), !Me) throw fe;
          return void(this.use = "lost")
        } finally {
          null === ee || void 0 === ee || ee.removeEventListener("abort", Pe)
        }
        if ((0, jM.u)(ee), !(this.ageMs() > hf)) return this.use = "taken", Be;
        this.use = "renewed"
      }
      async reserveInstead(ee, Me) {
        try {
          return await ee()
        } catch (Pe) {
          const fe = this.holdLeftMs();
          if (!(Pe instanceof MM.j) || Pe.code !== Be.c.duplicateLobbyNameError.code || 0 === fe) throw Pe;
          return await this.sleep(fe + 500, Me), ee()
        }
      }
      release() {
        const {
          request: ee,
          use: Me
        } = this, Pe = this.holdsNoSeat();
        return this.abort(), "taken" === Me || Pe ? null : {
          unused: "unused" === Me ? "abandoned" : Me,
          answered: "answered" === ee,
          mC: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ee;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Me = null !== (ee = this.answeredAt) && void 0 !== ee ? ee : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          Pe = Math.max(this.wallNow() - Me.wall, this.monoNow() - Me.mono);
        return Math.max(0, 1e3 * sf.c.seatReservationSeconds - Pe)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ee) {
        (0, jM.j)(this.follow.controller, ee)
      }
    }
    var eE = Pe(43762);
    const ME = new Uint8Array(0);
    class PE {
      constructor(ee) {
        if (this.options = ee, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ee.module) return this.stopped = !0, void ee.fail("no wasm module for the meshing workers");
        ee.loadWorkers().then((ee => {
          if (this.stopped) return;
          const {
            count: Me
          } = ee;
          this.workers = ee;
          for (let Pe = 0; Pe < Me; Pe++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            gone: !1,
            goneFor: null
          });
          for (let Pe = 0; Pe < Me; Pe++) this.start(Pe)
        }), (ee => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ee))
        }))
      }
      take(ee, Me, Pe) {
        const Be = this.slots[Me];
        if (ee === AP.Pd.Retire) return void(Be && !Be.gone && (this.endWorker(Me), Be.started = !1, this.giveUp(Me, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const fe = null === Be || void 0 === Be ? void 0 : Be.worker;
        if (!fe || !Be.started) return;
        const Ee = Pe.byteLength;
        let Ne = null;
        ee === AP.Pd.Mesh && Be.heapRetries > 0 && (Be.heapRetries--, Ne = this.pooled(Ee, !0)), Ne ??= this.buffer(Ee), new Uint8Array(Ne, 0, Ee).set(Pe), fe.postMessage({
          type: "job",
          kind: ee,
          bytes: Ne,
          len: Ee
        }, [Ne])
      }
      takeFailedMeshJobs() {
        const ee = this.failedJobs;
        return this.failedJobs = 0, ee
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let ee = 0; ee < this.slots.length; ee++) {
          const Me = this.slots[ee];
          null !== Me.worker && (this.endWorker(ee), Me.startsWithoutResult = 0, Me.trapsWithoutResult = 0, this.tellLost(ee))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let ee = 0; ee < this.slots.length; ee++) this.start(ee)
        }
      }
      stop() {
        this.stopped = !0;
        for (const Me of this.slots) {
          var ee;
          BE(Me), null === (ee = Me.worker) || void 0 === ee || ee.terminate(), Me.worker = null, Me.started = !1
        }
      }
      start(ee) {
        const Me = this.slots[ee],
          {
            module: Pe
          } = this.options,
          {
            workers: Be
          } = this;
        if (this.stopped || this.resting || Me.gone || null === Pe || null === Be) return;
        if (Me.startsWithoutResult >= 3) return void this.giveUp(ee, "failed to start 3 times in a row", "no meshing worker would start");
        let fe;
        Me.startsWithoutResult++;
        try {
          fe = Be.create()
        } catch (Ee) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ee} did not start`, Ee), void this.start(ee)
        }
        Me.worker = fe, fe.onmessage = Pe => {
          let {
            data: Be
          } = Pe;
          Me.worker === fe && this.onReply(ee, Be)
        }, fe.onmessageerror = () => {
          Me.worker === fe && this.lose(ee, "a reply could not be read")
        }, fe.onerror = Pe => {
          Pe.preventDefault(), Me.worker === fe && this.lose(ee, Pe.message || "its script failed")
        };
        try {
          fe.postMessage({
            type: "start",
            module: Pe,
            maxKeptLightStates: Be.maxKeptLightStates
          })
        } catch (Ee) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ee} could not be sent the module`, Ee), fe.terminate(), Me.worker = null, void this.start(ee)
        }
        Me.watch = new eE.g(eE.e, (Me => {
          this.lose(ee, (0, eE.j)(Me), (() => {
            this.options.onStartTimeout(Me)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ee, Me) {
        const Pe = this.slots[ee];
        switch (Me.type) {
          case "started":
            BE(Pe), Pe.started = !0, this.options.write(0, AP.Ld.WorkerStarted, 0, ee, 0, ME);
            break;
          case "lost":
            this.lose(ee, Me.reason);
            break;
          case "memory":
            var Be, fe;
            null === (Be = (fe = this.options).onMemoryStats) || void 0 === Be || Be.call(fe, ee, Me.stats);
            break;
          case "result": {
            const Be = Me.status === AP.ob.Trapped;
            if (0 !== Me.jobId) {
              if (Be) this.countFailedJob(Me.outOfMemory, "light_trap", Me.trap);
              else if (Pe.startsWithoutResult = 0, Pe.trapsWithoutResult = 0, Me.status === AP.ob.Refused) {
                const Pe = function(ee) {
                  if (ee.byteLength < 32) return "(no reason)";
                  const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength),
                    Pe = Math.min(Me.getUint32(28, !0), ee.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ee.subarray(32, 32 + Pe)).slice(0, 200)
                }(new Uint8Array(Me.bytes, 0, Me.len));
                this.countFailedJob(JP.c.test(Pe), "light_refused_input", Pe), this.logRefusal(ee, Pe)
              }
              Me.status === AP.ob.HeapRefused && (Pe.heapRetries = Math.min(Pe.heapRetries + 1, 4), this.logHeapRefusal(ee))
            }
            if (this.options.write(Me.jobId, AP.Ld.JobResult, Me.status, ee, Me.workerUs, new Uint8Array(Me.bytes, 0, Me.len)), this.recycle(Me.bytes), Me.spare && this.recycle(Me.spare), !Be) break;
            if (Pe.startsWithoutResult = 0, 0 === Me.jobId) {
              this.lose(ee, `the tables trapped its wasm: ${Me.trap}`);
              break
            }
            Pe.trapsWithoutResult++;
            const fe = Pe.trapsWithoutResult > 6;
            Pe.gone ||= fe, this.lose(ee, `a job trapped its wasm: ${Me.trap}`), fe && this.giveUp(ee, `trapped ${Pe.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ee, Me, Pe) {
        if (ee) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Me) || (this.faultsReported.add(Me), this.options.onLightFault(Me, Pe));
        this.failedJobs++
      }
      logRefusal(ee, Me) {
        var Pe;
        !this.refusals.has(Me) && this.refusals.size >= 16 && (Me = "(other reasons)");
        const Be = (null !== (Pe = this.refusals.get(Me)) && void 0 !== Pe ? Pe : 0) + 1;
        this.refusals.set(Me, Be), (0, gB.B)(Be) && console.warn(`[bloxd-wasm-client] meshing worker ${ee} refused a chunk (${Be} so far for this reason): ${Me}`)
      }
      logHeapRefusal(ee) {
        this.heapRefusals++, (0, gB.B)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ee} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ee, Me, Pe) {
        const Be = this.slots[ee];
        if (Be.gone = !0, Be.goneFor = {
            why: Me,
            failure: Pe
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ee} ${Me}: giving up on it`), this.slots.every((ee => ee.gone))) {
          this.stop();
          const ee = new Set(this.slots.map((ee => {
              var Me;
              return null === (Me = ee.goneFor) || void 0 === Me ? void 0 : Me.failure
            }))),
            Me = this.slots.map(((ee, Me) => {
              var Pe, Be;
              return `worker ${Me} ${null!==(Pe=null===(Be=ee.goneFor)||void 0===Be?void 0:Be.why)&&void 0!==Pe?Pe:"went"}`
            }));
          this.options.fail(1 === ee.size ? Pe : `no meshing worker is left (${Me.join(", ")})`)
        }
      }
      lose(ee, Me, Pe) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ee} was lost: ${Me}`), this.endWorker(ee), this.stopped || (Pe ? Pe() : this.options.onWorkerLost(Me), this.tellLost(ee), this.start(ee))
      }
      endWorker(ee) {
        var Me, Pe, Be;
        const fe = this.slots[ee];
        BE(fe), null === (Me = fe.worker) || void 0 === Me || Me.terminate(), fe.worker = null, fe.heapRetries = 0, null === (Pe = (Be = this.options).onMemoryGone) || void 0 === Pe || Pe.call(Be, ee)
      }
      tellLost(ee) {
        const Me = this.slots[ee];
        Me.started && (Me.started = !1, this.options.write(0, AP.Ld.WorkerLost, 0, ee, 0, ME))
      }
      buffer(ee) {
        var Me;
        return null !== (Me = this.pooled(ee)) && void 0 !== Me ? Me : new ArrayBuffer(Math.max(16384, ee))
      }
      pooled(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = -1;
        for (let fe = 0; fe < this.pool.length; fe++) {
          const Be = this.pool[fe].byteLength;
          Be >= ee && (Pe < 0 || (Me ? Be > this.pool[Pe].byteLength : Be < this.pool[Pe].byteLength)) && (Pe = fe)
        }
        if (Pe < 0) return null;
        const Be = this.pool[Pe];
        return this.pool[Pe] = this.pool[this.pool.length - 1], this.pool.pop(), Be
      }
      recycle(ee) {
        this.pool.length < 4 * this.slots.length && ee.byteLength > 0 && ee.byteLength <= 1048576 && this.pool.push(ee)
      }
    }

    function BE(ee) {
      var Me;
      null === (Me = ee.watch) || void 0 === Me || Me.cancel(), ee.watch = null
    }
    var fE = Pe(38624),
      EE = Pe(38647),
      NE = Pe(43771),
      QE = Pe(43773),
      FE = (Pe(38680), Pe(38421)),
      gE = Pe(43779),
      UE = Pe(38765);

    function KE(ee) {
      const Me = new Uint8Array(ee.length >> 2);
      for (let Pe = 0; Pe < Me.length; Pe++) Me[Pe] = ee[4 * Pe + 3];
      return Me
    }
    async function kE(ee) {
      const Me = await (0, gE.k)(ee);
      try {
        const {
          width: ee,
          height: Pe,
          pixels: Be
        } = (0, UE.n)(Me);
        return {
          width: ee,
          height: Pe,
          alpha: KE(Be)
        }
      } finally {
        Me.close()
      }
    }
    class iE {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kE;
        this.session = ee, this.sources = Me, this.warn = Pe, this.load = Be, this.nextPoll = 0, this.Jd = !1, this.warned = new Set
      }
      drain(ee) {
        if (ee < this.nextPoll) return;
        this.nextPoll = ee + 250;
        const Me = this.session.sunShadowWantedTextures();
        if (Me)
          for (let Pe = 0; Pe + 1 < Me.length; Pe += 2) this.hand(Me[Pe], Me[Pe + 1]);
        for (const Pe of this.session.takeSunShadowWarnings()) this.warn(Pe)
      }
      dispose() {
        this.Jd = !0
      }
      async hand(ee, Me) {
        var Pe, Be, fe, Ee, Ne;
        let Qe, Fe = null;
        try {
          if (Fe = await this.sources.blockImageUrl(ee), null === Fe) throw new Error(`block image ${ee} has no URL`);
          Qe = await this.load(Fe)
        } catch (Ue) {
          var ge;
          const Me = null !== (ge = Fe) && void 0 !== ge ? ge : `block image ${ee}`;
          this.warned.has(Me) || (this.warned.add(Me), this.warn(`sun shadow plane texture ${Me} didn't load: its blocks cast no shadow`, Ue))
        }
        this.Jd || this.session.setSunShadowTexture(ee, Me, null !== (Pe = null === (Be = Qe) || void 0 === Be ? void 0 : Be.width) && void 0 !== Pe ? Pe : 0, null !== (fe = null === (Ee = Qe) || void 0 === Ee ? void 0 : Ee.height) && void 0 !== fe ? fe : 0, null === (Ne = Qe) || void 0 === Ne ? void 0 : Ne.alpha)
      }
    }
    var dE = Pe(38534),
      mE = Pe(38748),
      OE = Pe(43784),
      RE = Pe(43786),
      uE = Pe(38757),
      ZE = Pe(38759),
      SE = Pe(36202),
      rE = Pe(35977),
      IE = Pe(43795);
    const DE = 8192,
      bE = new Set;
    const vE = new Set([...rE.e, "sceneDownload"]);
    var nE = Pe(38569),
      AE = Pe(43675);
    const aE = [1e3, 4e3],
      oE = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function wE(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oE,
        Pe = 0,
        Be = !1,
        fe = null,
        Ee = () => {};
      const Ne = () => {
        const Me = new AbortController;
        fe = Me, ee.showScreen(Me.signal).then((ee => {
          Me.signal.aborted || (fe === Me && (fe = null), Be ||= !ee, Ee())
        }))
      };
      let Qe = 0;
      try {
        for (; Qe < Me.length;) {
          null === fe && Ne();
          const Fe = new AbortController;
          if (Ee = () => {
              Fe.abort()
            }, await ee.sleep(Me[Qe], Fe.signal), Be) return {
            picked: null,
            tries: Pe,
            gaveUp: !1
          };
          Fe.signal.aborted || Qe++, Pe++;
          const ge = await ee.repick();
          if (Be) return {
            picked: null,
            tries: Pe,
            gaveUp: !1
          };
          if (null !== ge) return {
            picked: ge,
            tries: Pe,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: Pe,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ee;
          null === (ee = fe) || void 0 === ee || ee.abort(), fe = null
        })()
      }
    }
    var JE = Pe(43801);
    const XE = new Uint8Array(0);
    let lE = null;

    function GE(ee) {
      return {
        aux: AP.Xb.AdStart | (ee ? AP.Xb.PreventMovement : 0),
        payload: XE
      }
    }
    var VE = Pe(35943),
      yE = Pe(4166),
      LE = Pe(296);
    const CE = "__bloxdSceneCapture";
    var WE = Pe(43808);
    class YE {
      constructor(ee) {
        var Me, Pe;
        this.host = ee, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ee => {
          this.landRequest = ee
        })), this.follow = ee => {
          let Me = ee;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ee = null === this.requested && null !== Me;
            var Pe;
            ee && (null === (Pe = Me) || void 0 === Pe || Pe(null));
            const Be = await this.landing;
            var fe;
            null === Be && ee || (null === (fe = Me) || void 0 === fe || fe(Be))
          })), () => {
            Me = null
          }
        }, this.startRead = (Pe = ee.store, Pe.keys().then((ee => ({
          own: ee.includes(mB.e),
          oneShot: ee.includes(mB.f)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ee => {
          let {
            own: Me,
            oneShot: Pe
          } = ee;
          this.oneShotStored = Pe, (Me || Pe) && this.request()
        })), this.channel = (null !== (Me = ee.openChannel) && void 0 !== Me ? Me : mB.v)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ee;
        if (null !== this.requested) return this.requested;
        null === (ee = this.channel) || void 0 === ee || ee.close(), this.channel = null;
        const Me = this.oneShotStored;
        return this.requested = function(ee, Me, Pe) {
          return new Promise((Me => {
            Me(ee())
          })).catch((ee => (null !== Me && (0, mB.p)(Me), Pe(ee), null)))
        }((() => this.host.load(Me).then((ee => (ee.setGamePackConfirm(this.confirm), this.landed = ee, ee)))), Me ? this.host.store : null, this.host.BK), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var ee;
          return null !== (ee = this.requested) && void 0 !== ee ? ee : null
        }))
      }
      setGamePackConfirm(ee) {
        var Me;
        this.confirm = ee, null === (Me = this.landed) || void 0 === Me || Me.setGamePackConfirm(ee)
      }
    }
    var TE = Pe(38615),
      xE = Pe(5506),
      HE = Pe(38826),
      qE = Pe(40435);
    const zE = aP.cb + 1,
      pE = 4096 * zE;
    class cE {
      constructor(ee, Me) {
        this.log = ee, this.take = Me, this.Gg = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ee, Me) {
        const Pe = this.take();
        Pe.length >= aP.ab && Pe[0] > 0 && (0, WB.j)("remesh", `${Pe[0]} core records lost to a full log`);
        const Be = this.Gg;
        for (let fe = aP.ab; fe + aP.cb <= Pe.length; fe += aP.cb) {
          for (let ee = fe; ee < fe + aP.cb; ee++) Be.push(Pe[ee]);
          Be.push(ee)
        }
        if (Me || !(Be.length < pE)) {
          for (let Me = 0; Me < Be.length; Me += zE) this.feed(Me, ee);
          Be.length = 0, Me && this.log.frame(ee)
        }
      }
      feed(ee, Me) {
        var Pe;
        const Be = this.Gg,
          fe = (0, qE.h)(Be[ee + 1], Be[ee + 2], Be[ee + 3]),
          Ee = Be[ee + 4],
          Ne = Be[ee + aP.cb];
        switch (Be[ee]) {
          case aP.Eb.Edit:
            this.log.edit(fe, Ne);
            break;
          case aP.Eb.Sent:
            this.latest.set(fe, Ee), this.log.sent(fe, Ee, Be[ee + 5], Be[ee + 6], Be[ee + 7], null !== (Pe = this.unshown.get(fe)) && void 0 !== Pe ? Pe : qE.e, Ne);
            break;
          case aP.Eb.Done: {
            this.log.received(Ee, Be[ee + 5] / 1e3, Ne);
            const Me = this.unshown.get(fe);
            void 0 === Me ? this.unshown.set(fe, [Ee]) : Me.push(Ee);
            break
          }
          case aP.Eb.Failed: {
            const ee = this.latest.get(fe);
            void 0 !== ee && ee !== Ee ? this.log.reassign(fe, Ee, ee) : this.log.failed(Ee), this.ended(fe, Ee);
            break
          }
          case aP.Eb.Shown:
            this.log.applied(fe, Ee, Me), this.ended(fe, Ee);
            break;
          case aP.Eb.Replaced:
            this.log.reassign(fe, Ee, Be[ee + 5]), this.ended(fe, Ee);
            break;
          case aP.Eb.Emptied:
            this.log.emptied(fe, Me);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${Be[ee]}`)
        }
      }
      ended(ee, Me) {
        this.latest.get(ee) === Me && this.latest.delete(ee);
        const Pe = this.unshown.get(ee);
        if (void 0 === Pe) return;
        const Be = Pe.indexOf(Me);
        Be >= 0 && Pe.splice(Be, 1), 0 === Pe.length && this.unshown.delete(ee)
      }
    }
    let jE = null;
    var sE = Pe(4680),
      hE = Pe(42427);
    const tE = "its script failed",
      eN = "the block and item tables did not load",
      MN = new Uint8Array(0);
    class PN {
      constructor(ee) {
        this.options = ee, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.Gg = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ee.module ? ee.write(0, AP.Ld.WorldgenStarted, 0, 0, MN) : this.giveUp()
      }
      take(ee, Me) {
        if (!(this.gone || null === this.worker && null === this.Gg))
          if (ee === AP.Pd.WorldgenSeed) {
            const ee = 0 === Me.byteLength ? null : this.options.decodeSettings(Me);
            null === ee ? this.release() : function(ee, Me) {
              if ((null === ee || void 0 === ee ? void 0 : ee.byteLength) !== Me.byteLength) return !1;
              for (let Pe = 0; Pe < ee.byteLength; Pe++)
                if (ee[Pe] !== Me[Pe]) return !1;
              return !0
            }(this.seed, Me) || (this.seed = Me.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ee
            }, []), null !== ee ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ee === AP.Pd.Generate) {
          var Pe;
          const ee = new DataView(Me.buffer, Me.byteOffset, AP.Gd),
            Be = null !== (Pe = this.pool.pop()) && void 0 !== Pe ? Pe : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ee.getUint32(0, !0),
            x: ee.getInt32(4, !0),
            y: ee.getInt32(8, !0),
            z: ee.getInt32(12, !0),
            bytes: Be
          }, [Be])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, AP.Ld.WorldgenStarted, 0, 0, MN)))
      }
      stop() {
        var ee;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ee = this.worker) || void 0 === ee || ee.terminate(), this.worker = null
      }
      post(ee, Me) {
        var Pe;
        null !== this.Gg ? this.Gg.push({
          message: ee,
          transfer: Me
        }) : null === (Pe = this.worker) || void 0 === Pe || Pe.postMessage(ee, Me)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.Gg ??= [])
      }
      endWorker() {
        var ee, Me, Pe;
        this.endWatch(), null === (ee = this.worker) || void 0 === ee || ee.terminate(), this.worker = null, null === (Me = (Pe = this.options).onMemoryGone) || void 0 === Me || Me.call(Pe)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((ee => {
          this.createWorker = ee, this.wanted && this.start()
        }), (ee => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(ee))
        })))
      }
      start() {
        const {
          module: ee
        } = this.options, Me = this.createWorker;
        if (this.gone || null === ee || null === Me) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let Pe;
        this.startsWithoutResult++;
        try {
          Pe = Me()
        } catch (fe) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", fe), this.lastLoss = `it did not start (${String(fe)})`, void this.start()
        }
        this.worker = Pe, Pe.onmessage = ee => {
          let {
            data: Me
          } = ee;
          this.worker === Pe && this.onReply(Pe, Me)
        }, Pe.onerror = ee => {
          ee.preventDefault(), this.worker === Pe && this.lose(ee.message || tE)
        };
        try {
          Pe.postMessage({
            type: "start",
            module: ee,
            UK: Be.e.UK
          })
        } catch (fe) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", fe), this.lastLoss = `it could not be sent the module (${String(fe)})`, Pe.terminate(), this.worker = null, void this.start()
        }
        this.watch = new eE.g(eE.f, (ee => {
          this.lose((0, eE.j)(ee), (() => {
            this.options.onStartTimeout(ee)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ee, Me) {
        switch (Me.type) {
          case "started": {
            this.endWatch();
            const Me = this.Gg;
            if (null === Me) {
              this.coreWaits = !1, this.options.write(0, AP.Ld.WorldgenStarted, 0, 0, MN);
              break
            }
            this.Gg = null;
            for (const {
                message: Pe,
                transfer: Be
              }
              of Me) ee.postMessage(Pe, Be);
            break
          }
          case "lost":
            this.lose(Me.reason);
            break;
          case "memory":
            var Pe, Be;
            null === (Pe = (Be = this.options).onMemoryStats) || void 0 === Pe || Pe.call(Be, Me.stats);
            break;
          case "result":
            this.generated = !0, Me.status !== AP.ob.Trapped && (this.startsWithoutResult = 0), this.options.write(Me.ticket, AP.Ld.WorldgenResult, Me.status, Me.workerUs, new Uint8Array(Me.bytes, 0, Me.len)), this.recycle(Me.bytes), Me.spare && this.recycle(Me.spare)
        }
      }
      lose(ee, Me) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ee}`), this.lastLoss = ee, this.endWorker(), this.gone || (Me ? Me() : this.options.onWorkerLost(ee, this.generated), this.dropHeld(), this.Gg = null, this.options.write(0, AP.Ld.WorldgenLost, AP.Rd.Lost, 0, MN), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, AP.Ld.WorldgenLost, AP.Rd.Gone, 0, MN)
      }
      endWatch() {
        var ee;
        null === (ee = this.watch) || void 0 === ee || ee.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.Gg) {
          for (const {
              message: ee
            }
            of this.Gg) "generate" === ee.type && this.recycle(ee.bytes);
          this.Gg.length = 0
        }
      }
      recycle(ee) {
        this.pool.length < 16 && ee.byteLength > 0 && ee.byteLength <= 16384 && this.pool.push(ee)
      }
    }
    var BN = Pe(40222),
      fN = Pe(47),
      EN = Pe(2646),
      NN = Pe(43636),
      QN = Pe(43812),
      FN = Pe(38694);
    const gN = /[(@\s]([^\s(@]+)$/,
      UN = /:\d/;

    function KN(ee, Me) {
      for (let Pe = 0; Pe + Me.length <= ee.length; Pe++) {
        let Be = 0;
        for (; Be < Me.length && ee[Pe + Be] === Me[Be];) Be++;
        if (Be === Me.length) return Pe
      }
      return -1
    }

    function kN(ee) {
      return "(" === ee || ")" === ee || "@" === ee || "," === ee || " " === ee || "\t" === ee
    }

    function iN(ee, Me) {
      let Pe = Me;
      for (; Pe > 0 && !kN(ee[Pe - 1]);) Pe--;
      let Be = Me;
      for (; Be < ee.length && !kN(ee[Be]);) Be++;
      let fe = "";
      for (let Ee = Pe; Ee < Be; Ee++) fe += ee[Ee];
      return fe
    }
    const dN = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      mN = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      ON = ".user.js";
    const RN = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function uN(ee, Me) {
      let Pe = "";
      for (let Be = Me.index + Me[0].length; Be < ee.length; Be++) Pe += ee[Be];
      return Pe
    }

    function ZN(ee, Me) {
      if (function(ee, Me) {
          const Pe = "blob:",
            Be = Me.index - 5;
          let fe = 0;
          for (; Be >= 0 && fe < 5 && ee[Be + fe] === Pe[fe];) fe++;
          return 5 === fe
        }(ee, Me)) return "blob:" + fN.b;
      const Pe = (0, Hf.k)(Hf.ab, RN, [uN(ee, Me)]);
      return fN.b + (null === Pe ? "" : Pe[1])
    }

    function SN(ee, Me) {
      if (0 === KN(Me[0], fN.b)) return ZN(ee, Me);
      let Pe = 0;
      for (; Pe < dN.length && dN[Pe].origin !== Me[0];) Pe++;
      if (Pe === dN.length) return Me[0];
      const Be = (0, Hf.k)(Hf.ab, mN, [uN(ee, Me)]),
        fe = null === Be ? "" : function(ee) {
          let Me = ee.length,
            Pe = 0;
          for (; Pe < 8 && Me > 8 && ee[Me - 8 + Pe] === ON[Pe];) Pe++;
          8 === Pe && (Me -= 8);
          let Be = "",
            fe = !1;
          for (let Ee = 0; Ee < Me; Ee++) {
            let Me = ee[Ee];
            "+" === Me ? Me = " " : "%" === Me && (Me = "2" === ee[Ee + 1] && "0" === ee[Ee + 2] ? " " : "_", Ee += 2), -1 !== KN("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", Me) ? (Be += Me, fe = !1) : fe || (Be += "_", fe = !0)
          }
          return Be
        }(Be[1]);
      return "" === fe ? Me[0] : dN[Pe].tag + " " + fe
    }

    function rN(ee, Me) {
      var Pe;
      const Be = /[^\n]+/g,
        fe = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Ee = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Ne = null,
        Qe = null,
        Fe = (0, Hf.k)(Hf.ab, Be, [ee]);
      for (; null !== Fe;) {
        const Pe = (0, Hf.k)(Hf.ab, fe, [Fe[0]]),
          ge = null === Me ? -1 : KN(Fe[0], Me);
        if (-1 !== ge) {
          if (null !== Pe) return SN(Fe[0], Pe);
          const ee = iN(Fe[0], ge),
            Me = (0, Hf.k)(Hf.ab, gN, [Fe[0]]),
            Be = null !== (0, Hf.k)(Hf.ab, UN, [ee]) ? ee : null === Me ? null : Me[1],
            fe = null === Be ? null : (0, Hf.k)(Hf.ab, Ee, [Be]);
          if (null !== fe && "" !== fe[1]) return fe[1]
        }
        null !== Pe && (null === Ne ? Ne = Pe[0] : null === Qe && Pe[0] !== Ne && (Qe = 0 === KN(Pe[0], fN.b) ? ZN(Fe[0], Pe) : Pe[0])), Fe = (0, Hf.k)(Hf.ab, Be, [ee])
      }
      return null !== (Pe = Qe) && void 0 !== Pe ? Pe : null === Ne ? "none" : "own"
    }
    const IN = /:(\d+):(\d+)\)?$/;

    function DN(ee, Me) {
      const Pe = (0, Hf.k)(Hf.ab, IN, [Me]);
      return null === Pe ? ee : ee + ":" + Pe[1] + ":" + Pe[2]
    }

    function bN(ee) {
      const Me = /[^\n]+/g,
        Pe = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Be = null,
        fe = "",
        Ee = !1,
        Ne = (0, Hf.k)(Hf.ab, Me, [ee]);
      for (; null !== Ne;) {
        const Qe = (0, Hf.k)(Hf.ab, Pe, [Ne[0]]),
          Fe = null === Qe ? (0, Hf.k)(Hf.ab, gN, [Ne[0]]) : null,
          ge = null !== Fe && null !== (0, Hf.k)(Hf.ab, UN, [Fe[1]]) && 0 !== KN(Fe[1], "wasm:") ? Fe[1] : null;
        if (null === Be) null !== Qe ? (Be = Qe[2], fe = Qe[4]) : null !== ge && (Be = "");
        else if (null !== Qe) {
          if (Ee = !0, "" !== Qe[1]) return {
            reader: "inline",
            frame: DN("blob", Ne[0])
          };
          if (Qe[2] !== Be) {
            const ee = "moz-extension" === Qe[3] || "safari-web-extension" === Qe[3];
            let Me = "";
            for (let Pe = 0; Pe < Qe[5].length && Pe < 20; Pe++) Me += Qe[5][Pe];
            return {
              reader: ee ? Qe[3] : Qe[2],
              frame: DN("" === Me ? "-" : Me, Ne[0])
            }
          }
          if (Qe[4] !== fe) return {
            reader: "inline",
            frame: DN("inline", Ne[0])
          }
        } else if (null !== ge) {
          const ee = -1 !== KN(Ne[0], "userscript") || -1 !== KN(Ne[0], ".user.js");
          return {
            reader: ee ? "userscript" : "inline",
            frame: DN(ee ? "userscript" : "eval", Ne[0])
          }
        }
        Ne = (0, Hf.k)(Hf.ab, Me, [ee])
      }
      const Qe = Ee ? "own" : "unknown";
      return {
        reader: Qe,
        frame: Qe
      }
    }
    const vN = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function nN(ee) {
      let Me = "",
        Pe = 0,
        Be = 0;
      for (let fe = 0; fe <= ee.length; fe++)
        if (fe === ee.length || "\n" === ee[fe]) {
          let Ee = "";
          for (let Me = Be; Me < fe; Me++) Ee += ee[Me];
          if (1 === Pe && null !== (0, Hf.k)(Hf.ab, vN, [Ee])) {
            Be = fe + 1;
            continue
          }
          1 === Pe ? Pe = 2 : 0 === Pe && -1 !== KN(Ee, "://") && (Pe = 1), Me += Ee + "\n", Be = fe + 1
        } return Me
    }

    function AN(ee) {
      if ("string" !== typeof ee || 0 === ee.length) return "-";
      let Me = 2166136261;
      const Pe = ee.length < 4096 ? ee.length : 4096;
      for (let fe = 0; fe <= Pe; fe++) Me ^= fe === Pe ? ee.length : (0, Hf.k)(Hf.mb, ee, [fe]), Me = Me + (Me << 1) + (Me << 4) + (Me << 7) + (Me << 8) + (Me << 24) >>> 0;
      let Be = "";
      for (let fe = 28; fe >= 0; fe -= 4) Be += "0123456789abcdef" [Me >>> fe & 15];
      return Be
    }
    const aN = (ee, Me) => ee.includes(Me),
      oN = ee => {
        try {
          return ee()
        } catch {
          return !1
        }
      },
      wN = -1,
      JN = ee => {
        try {
          return ee()
        } catch {
          return wN
        }
      };

    function XN(ee, Me) {
      return {
        probe: (Pe, Be, fe) => {
          try {
            return ((Pe, Be, fe) => {
              switch (Pe) {
                case AP.ic.StackCheck:
                  return Me.stackCheck() ? 1 : 0;
                case AP.ic.ConfirmMesh:
                  return Me.confirmMesh();
                case AP.ic.IndexPassReplaced:
                  return Me.indexPassReplaced() ? 1 : 0;
                case AP.ic.ProductSubChanged:
                  return Me.productSubChanged() ? 1 : 0;
                case AP.ic.RenderStatus:
                  return Me.pN();
                case AP.ic.Held:
                  return Me.Gg();
                case AP.ic.PlayerKilledSubs:
                  return Me.playerKilledSubs();
                case AP.ab: {
                  const Pe = Me.getComplete();
                  return null === Pe ? 0 : (0, Hf.k)(Hf.z, Hf.rb, [Pe, new Hf.d((0, Hf.L)(ee()), Be, fe)]).written
                }
                default:
                  return 0
              }
            })(Pe, Be, fe)
          } catch {
            return AP.bc
          }
        }
      }
    }
    class lN {
      constructor(ee) {
        this.write = ee, this.flagsWritten = 0, this.written = (0, Hf.n)(null)
      }
      IK(ee) {
        let {
          flags: Me,
          values: Pe
        } = ee;
        for (let Be = 0; Be < Pe.length; Be++) this.value(Pe[Be][0], Pe[Be][1]);
        this.setFlags(Me | AP.d.Ready)
      }
      value(ee, Me) {
        this.written[ee] !== Me && this.write(ee, Me, 0) && (this.written[ee] = Me)
      }
      setFlags(ee) {
        const Me = ee & ~this.flagsWritten;
        0 !== Me && this.write(AP.f.Flags, Me, Me) && (this.flagsWritten |= Me)
      }
      originStackHit() {
        return this.write(AP.f.Flags, AP.d.OriginStackHit, AP.d.OriginStackHit)
      }
    }
    const GN = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      VN = 1e3;
    let yN;
    const LN = [1, "length", 2, void 0, null, 3, 0, "r", "cw==", 16, 4, 66, 5, "d", "a", 158, 174, !1, 11, 6, 7, 20, 1e5, "b", 187, 186, "Q", ".", !0, 243, "e", 1023, 240, 106, 65536, 10, 55296, 56320, 12, 63, 128, 76, 195, 192, "Invalid byte index", 255, 224, 31, "Invalid continuation byte", 15, 18, 202, 225, 169, 213, 8, 38, 144, "k", 9, 183, "string", 215, "f", 21, 238, 60, 67, "stack", "name", 85, 54, "C", 245, 33554432, 67108864, 198, "g", 111, 136, 126, "n", 214, 167, 134, 178, 147, 170, 122, 28, 83, "c", 116, 84, 13, 241, 248, 78, "functi", "on", 155, "protot", "ype", "decode", "4", "I=", "p", "eTR5bm", "t", "v", "F", "rd", "s", "chEven", "dispat", "now", 193, "confir", "mMesh", "produc", "u", "i", "player", "Killed", "number", 65535, "toString", "get", "q", "h", "o", "nb", "H", 73, "None", "En", "tOverw", "ritten", "plete"];

    function CN() {}

    function WN() {
      WN = function() {}
    }
    yN = function(ee) {
      let Me = arguments[LN[1]] > LN[0] && arguments[LN[0]] !== LN[3] ? arguments[LN[0]] : () => LN[4],
        Pe = arguments[LN[1]] > LN[2] && arguments[LN[2]] !== LN[3] ? arguments[LN[2]] : LN[4],
        Be = arguments[LN[1]] > LN[5] && arguments[LN[5]] !== LN[3] ? arguments[LN[5]] : "";
      const fe = window,
        Ee = (0, Hf[LN[7]])("RXJyb3" + LN[105]),
        Ne = (0, Hf[LN[7]])("c3RhY2s="),
        Qe = (0, Hf[LN[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        ge = (0, Hf[LN[7]])("c3RhY2tUcmFjZUxpbWl0"),
        Ue = (0, Hf[LN[7]])("bmF0aXZl"),
        Ke = [(0, Hf[LN[7]])("bWFpbi5qcw=="), (0, Hf[LN[7]])("aW5kZXguanM="), (0, Hf[LN[7]])("dXNlcnNjcmlwdA=="), (0, Hf[LN[7]])("Y29udGVudC5q" + LN[8]), (0, Hf[LN[7]])("b3B0aW9ucy5q" + LN[8]), (0, Hf[LN[7]])("cG9wdXAuanM="), (0, Hf[LN[7]])("LnVzZXIuanM="), (0, Hf[LN[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        ke = function(ee) {
          "UDLi0vK" in CN && function(...ee) {
            WN(ee[LN[1]] = LN[6], ee[LN[14]] = function(...Me) {
              return WN(Me[LN[1]] = LN[0], Me[LN[9]] = []), (Me[LN[6]] === LN[0] || Me[LN[6]] >= LN[10]) && ee[LN[0]](Me[LN[9]], [], Me[LN[6]], LN[6]), Me[LN[9]]
            }, ee[LN[0]] = function(...Me) {
              for (Me[LN[1]] = LN[10], Me[-LN[11]] = Me[LN[5]]; Me[-LN[11]] < Me[LN[2]]; Me[-LN[11]]++) {
                if (Me[LN[0]].length !== Me[-LN[11]]) return;
                for (Me[LN[12]] = LN[6]; Me[LN[12]] < Me[LN[2]]; Me[LN[12]]++) ee[LN[2]](Me[LN[0]], [Me[-LN[11]], Me[LN[12]]]) && (WN(Me[LN[0]].push([Me[-LN[11]], Me[LN[12]]]), ee[LN[0]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[-LN[11]] + LN[0])), Me[LN[0]].length === Me[LN[2]] && Me[LN[6]].push(ee[LN[13]](Me[LN[0]])), Me[LN[0]].pop())
              }
            }, ee[LN[13]] = function(...ee) {
              for (WN(ee[LN[1]] = LN[0], ee[LN[14]] = [], ee[-LN[15]] = ee[LN[6]].length), ee[LN[5]] = LN[6]; ee[LN[5]] < ee[-LN[15]]; ee[LN[5]]++)
                for (ee[LN[14]][ee[LN[5]]] = "", ee[-LN[16]] = LN[6]; ee[-LN[16]] < ee[-LN[15]]; ee[-LN[16]]++) ee[LN[14]][ee[LN[5]]] += ee[LN[6]][ee[LN[5]]][LN[0]] === ee[-LN[16]] ? LN[26] : LN[27];
              return ee[LN[14]]
            }, ee[LN[2]] = function(...ee) {
              for (WN(ee[LN[1]] = LN[2], ee[LN[2]] = ee[LN[6]].length), ee[LN[5]] = LN[6]; ee[LN[5]] < ee[LN[2]]; ee[LN[5]]++) {
                if (ee[LN[6]][ee[LN[5]]][LN[6]] === ee[LN[0]][LN[6]] || ee[LN[6]][ee[LN[5]]][LN[0]] === ee[LN[0]][LN[0]]) return LN[17];
                if (Math.abs((ee[LN[6]][ee[LN[5]]][LN[6]] - ee[LN[0]][LN[6]]) / (ee[LN[6]][ee[LN[5]]][LN[0]] - ee[LN[0]][LN[0]])) === LN[0]) return LN[17]
              }
              return LN[28]
            }, console.log(ee[LN[14]]))
          }();
          let Me = arguments[LN[1]] > LN[0] && arguments[LN[0]] !== LN[3] ? arguments[LN[0]] : LN[17];
          const Pe = fe[Ee],
            Be = Pe;
          try {
            function Oe(...ee) {
              WN(ee[LN[1]] = LN[6], ee[LN[21]] = function(...Me) {
                return WN(Me[LN[1]] = LN[2], Me[LN[18]] = [], Me[LN[5]] = Me[LN[6]].length, Me[LN[6]].sort(((ee, Me) => ee - Me)), ee[LN[0]](Me[LN[18]], [], LN[6], Me[LN[5]], Me[LN[6]], Me[LN[0]])), Me[LN[18]]
              }, ee[LN[0]] = function(...Me) {
                if (WN(Me[LN[1]] = LN[19], Me[LN[19]] = LN[4]), !(Me[LN[12]] < LN[6])) {
                  if (Me[LN[12]] === LN[6]) return Me[LN[6]].push(Me[LN[0]]);
                  for (Me[LN[20]] = Me[LN[2]]; Me[LN[20]] < Me[LN[5]] && !(Me[LN[10]][Me[LN[20]]] > Me[LN[12]]); Me[LN[20]]++) Me[LN[20]] > Me[LN[2]] && Me[LN[10]][Me[LN[20]]] === Me[LN[10]][Me[LN[20]] - LN[0]] || WN(Me[LN[19]] = Array.from(Me[LN[0]]), Me[LN[19]].push(Me[LN[10]][Me[LN[20]]]), ee[LN[0]](Me[LN[6]], Me[LN[19]], Me[LN[20]] + LN[0], Me[LN[5]], Me[LN[10]], Me[LN[12]] - Me[LN[10]][Me[LN[20]]]))
                }
              }, console.log(ee[LN[21]]))
            }
            "_rsMkIA" in CN && Oe(), Be[ge] < LN[22] && (Be[ge] = LN[22])
          } catch {
            function Re() {
              var ee, Me, Pe;
              WN(ee = function(...Be) {
                for (Be[LN[1]] = LN[10], Be[LN[14]] = Be[LN[5]]; Be[LN[14]] < Be[LN[2]]; Be[LN[14]]++) {
                  if (Be[LN[0]].length !== Be[LN[14]]) return;
                  for (Be[LN[23]] = LN[6]; Be[LN[23]] < Be[LN[2]]; Be[LN[23]]++) Pe(Be[LN[0]], [Be[LN[14]], Be[LN[23]]]) && (WN(Be[LN[0]].push([Be[LN[14]], Be[LN[23]]]), ee(Be[LN[6]], Be[LN[0]], Be[LN[2]], Be[LN[14]] + LN[0])), Be[LN[0]].length === Be[LN[2]] && Be[LN[6]].push(Me(Be[LN[0]])), Be[LN[0]].pop())
                }
              }, Me = function(...ee) {
                for (WN(ee[LN[1]] = LN[0], ee[-LN[25]] = [], ee[LN[2]] = ee[LN[6]].length), ee[-LN[24]] = LN[6]; ee[-LN[24]] < ee[LN[2]]; ee[-LN[24]]++)
                  for (ee[-LN[25]][ee[-LN[24]]] = "", ee[LN[10]] = LN[6]; ee[LN[10]] < ee[LN[2]]; ee[LN[10]]++) ee[-LN[25]][ee[-LN[24]]] += ee[LN[6]][ee[-LN[24]]][LN[0]] === ee[LN[10]] ? LN[26] : LN[27];
                return ee[-LN[25]]
              }, Pe = function(ee, Me) {
                var Pe, Be = ee.length;
                for (Pe = LN[6]; Pe < Be; Pe++) {
                  if (ee[Pe][LN[6]] === Me[LN[6]] || ee[Pe][LN[0]] === Me[LN[0]]) return LN[17];
                  if (Math.abs((ee[Pe][LN[6]] - Me[LN[6]]) / (ee[Pe][LN[0]] - Me[LN[0]])) === LN[0]) return LN[17]
                }
                return LN[28]
              }, console.log((function(...Me) {
                return WN(Me[LN[1]] = LN[0], Me[LN[0]] = []), (Me[LN[6]] === LN[0] || Me[LN[6]] >= LN[10]) && ee(Me[LN[0]], [], Me[LN[6]], LN[6]), Me[LN[0]]
              })))
            }
            return "UnrG2YS" in CN && Re(), LN[4]
          }
          let Fe = "string" === typeof(Ue = (new Pe)[Ne]) ? Ue : `${Ue}`;
          var Ue;
          const ke = {},
            ie = Be[Qe];
          if (typeof ie === LN[98] + LN[99]) {
            function ue() {
              ! function(ee) {
                var Me, Pe, Be, fe = String.fromCharCode;

                function Ee(...ee) {
                  for (WN(ee[LN[1]] = LN[0], ee[LN[14]] = [], ee[LN[2]] = LN[6], ee[-LN[29]] = ee[LN[6]].length, ee[LN[10]] = LN[3], ee[LN[30]] = LN[3]); ee[LN[2]] < ee[-LN[29]];) WN(ee[LN[10]] = ee[LN[6]].charCodeAt(ee[LN[2]]++), ee[LN[10]] >= LN[36] && ee[LN[10]] <= 56319 && ee[LN[2]] < ee[-LN[29]] ? (ee[LN[30]] = ee[LN[6]].charCodeAt(ee[LN[2]]++), (64512 & ee[LN[30]]) == LN[37] ? ee[LN[14]].push(((ee[LN[10]] & LN[31]) << LN[35]) + (ee[LN[30]] & LN[31]) + LN[34]) : (ee[LN[14]].push(ee[LN[10]]), ee[LN[2]]--)) : ee[LN[14]].push(ee[LN[10]]));
                  return ee[LN[14]]
                }

                function Ne(...ee) {
                  if (ee[LN[1]] = LN[0], ee[LN[6]] >= LN[36] && ee[LN[6]] <= 57343) throw Error("Lone surrogate U+" + ee[LN[6]].toString(LN[9]).toUpperCase() + " is not a scalar value")
                }

                function Qe(...ee) {
                  return ee[LN[1]] = LN[2], fe(ee[LN[6]] >> ee[LN[0]] & LN[39] | LN[40])
                }

                function Fe(...ee) {
                  return ee[LN[1]] = LN[0], (4294967168 & ee[LN[6]]) == LN[6] ? fe(ee[LN[6]]) : (ee[LN[0]] = "", (4294965248 & ee[LN[6]]) == LN[6] ? ee[LN[0]] = fe(ee[LN[6]] >> LN[19] & LN[47] | LN[43]) : (4294901760 & ee[LN[6]]) == LN[6] ? WN(Ne(ee[LN[6]]), ee[LN[0]] = fe(ee[LN[6]] >> LN[38] & LN[49] | LN[46]), ee[LN[0]] += Qe(ee[LN[6]], LN[19])) : (4292870144 & ee[LN[6]]) == LN[6] && WN(ee[LN[0]] = fe(ee[LN[6]] >> LN[50] & LN[20] | LN[32]), ee[LN[0]] += Qe(ee[LN[6]], LN[38]), ee[LN[0]] += Qe(ee[LN[6]], LN[19])), ee[LN[0]] += fe(ee[LN[6]] & LN[39] | LN[40]), ee[LN[0]])
                }

                function ge(...ee) {
                  if (ee[LN[1]] = LN[6], Be >= Pe) throw Error(LN[44]);
                  if (WN(ee[LN[23]] = Me[Be] & LN[45], Be++), (ee[LN[23]] & LN[43]) == LN[40]) return ee[LN[23]] & LN[39];
                  throw Error(LN[48])
                }

                function Ue(...ee) {
                  if (WN(ee[LN[1]] = LN[6], ee[LN[23]] = LN[3], ee[LN[0]] = LN[3], ee[LN[13]] = LN[3], ee[LN[5]] = LN[3], ee[LN[10]] = LN[3]), Be > Pe) throw Error(LN[44]);
                  if (Be == Pe) return LN[17];
                  if (WN(ee[LN[23]] = Me[Be] & LN[45], Be++), (ee[LN[23]] & LN[40]) == LN[6]) return ee[LN[23]];
                  if ((ee[LN[23]] & LN[46]) == LN[43]) {
                    if (WN(ee[LN[0]] = ge(), ee[LN[10]] = (ee[LN[23]] & LN[47]) << LN[19] | ee[LN[0]]), ee[LN[10]] >= LN[40]) return ee[LN[10]];
                    throw Error(LN[48])
                  }
                  if ((ee[LN[23]] & LN[32]) == LN[46]) {
                    if (WN(ee[LN[0]] = ge(), ee[LN[13]] = ge(), ee[LN[10]] = (ee[LN[23]] & LN[49]) << LN[38] | ee[LN[0]] << LN[19] | ee[LN[13]]), ee[LN[10]] >= 2048) return Ne(ee[LN[10]]), ee[LN[10]];
                    throw Error(LN[48])
                  }
                  if ((ee[LN[23]] & LN[96]) == LN[32] && (WN(ee[LN[0]] = ge(), ee[LN[13]] = ge(), ee[LN[5]] = ge(), ee[LN[10]] = (ee[LN[23]] & LN[20]) << LN[50] | ee[LN[0]] << LN[38] | ee[LN[13]] << LN[19] | ee[LN[5]]), ee[LN[10]] >= LN[34] && ee[LN[10]] <= 1114111)) return ee[LN[10]];
                  throw Error("Invalid UTF-8 detected")
                }
                WN(Me = void 0, Pe = void 0, Be = void 0), WN(ee.version = "3.0.0", ee.encode = function(...ee) {
                  for (WN(ee[LN[1]] = LN[0], ee[LN[14]] = Ee(ee[LN[6]]), ee[LN[2]] = ee[LN[14]].length, ee[LN[41]] = -LN[0], ee[LN[13]] = LN[3], ee[-LN[42]] = ""); ++ee[LN[41]] < ee[LN[2]];) WN(ee[LN[13]] = ee[LN[14]][ee[LN[41]]], ee[-LN[42]] += Fe(ee[LN[13]]));
                  return ee[-LN[42]]
                }, ee.decode = function(...ee) {
                  for (WN(ee[LN[1]] = LN[0], Me = Ee(ee[LN[6]]), Pe = Me.length, Be = LN[6], ee[LN[52]] = [], ee[LN[51]] = LN[3]);
                    (ee[LN[51]] = Ue()) !== LN[17];) ee[LN[52]].push(ee[LN[51]]);
                  return function(...ee) {
                    for (WN(ee[LN[1]] = LN[0], ee[LN[32]] = ee[LN[6]].length, ee[LN[2]] = -LN[0], ee[-LN[33]] = LN[3], ee[LN[10]] = ""); ++ee[LN[2]] < ee[LN[32]];) ee[-LN[33]] = ee[LN[6]][ee[LN[2]]], ee[-LN[33]] > LN[125] && WN(ee[-LN[33]] -= LN[34], ee[LN[10]] += fe(ee[-LN[33]] >>> LN[35] & LN[31] | LN[36]), ee[-LN[33]] = LN[37] | ee[-LN[33]] & LN[31]), ee[LN[10]] += fe(ee[-LN[33]]);
                    return ee[LN[10]]
                  }(ee[LN[52]])
                })
              }("undefined" === typeof exports ? this.utf8 = {} : exports)
            }
            "K62QDs0" in CN && ue(), (0, Hf[LN[58]])(ie, Pe, [ke])
          }
          let de = ke[Ne];
          if (Me) {
            function Ze(...ee) {
              WN(ee[LN[1]] = LN[6], ee[-LN[60]] = function(...ee) {
                if (WN(ee[LN[1]] = LN[0], ee[-LN[29]] = ee[LN[6]].length), ee[-LN[29]] < LN[2]) return LN[6];
                if (WN(ee[LN[53]] = Math.max(...ee[LN[6]]), ee[LN[54]] = Math.min(...ee[LN[6]])), ee[LN[53]] === ee[LN[54]]) return LN[6];
                for (WN(ee[LN[57]] = Array(ee[-LN[29]] - LN[0]).fill(Number.MAX_SAFE_INTEGER), ee[LN[12]] = Array(ee[-LN[29]] - LN[0]).fill(Number.MIN_SAFE_INTEGER), ee[LN[56]] = Math.ceil((ee[LN[53]] - ee[LN[54]]) / (ee[-LN[29]] - LN[0])), ee[LN[20]] = LN[6]), ee[LN[55]] = LN[6]; ee[LN[55]] < ee[-LN[29]]; ee[LN[55]]++) ee[LN[6]][ee[LN[55]]] !== ee[LN[54]] && ee[LN[6]][ee[LN[55]]] !== ee[LN[53]] && WN(ee[LN[20]] = Math.floor((ee[LN[6]][ee[LN[55]]] - ee[LN[54]]) / ee[LN[56]]), ee[LN[57]][ee[LN[20]]] = Math.min(ee[LN[57]][ee[LN[20]]], ee[LN[6]][ee[LN[55]]]), ee[LN[12]][ee[LN[20]]] = Math.max(ee[LN[12]][ee[LN[20]]], ee[LN[6]][ee[LN[55]]]));
                for (WN(ee[LN[59]] = Number.MIN_SAFE_INTEGER, ee[LN[35]] = ee[LN[54]]), ee[LN[58]] = LN[6]; ee[LN[58]] < ee[-LN[29]] - LN[0]; ee[LN[58]]++) ee[LN[57]][ee[LN[58]]] === Number.MAX_SAFE_INTEGER && ee[LN[12]][ee[LN[58]]] === Number.MIN_SAFE_INTEGER || WN(ee[LN[59]] = Math.max(ee[LN[59]], ee[LN[57]][ee[LN[58]]] - ee[LN[35]]), ee[LN[35]] = ee[LN[12]][ee[LN[58]]]);
                return ee[LN[59]] = Math.max(ee[LN[59]], ee[LN[53]] - ee[LN[35]]), ee[LN[59]]
              }, console.log(ee[-LN[60]]))
            }
            if ("eZwh5Z" in CN && Ze(), Fe = (0, fN[LN[63]])(Fe), typeof de === LN[61]) {
              function Se(...ee) {
                ee[LN[1]] = LN[6]
              }
              "Aeri981" in CN && Se(), de = (0, fN[LN[63]])(de)
            }
          }
          const me = ee ? Ke[LN[1]] : Ke[LN[1]] - LN[0];
          for (let re = LN[6]; re < me; re++) {
            if (aN(Fe, Ke[re])) return {
              [LN[68]]: Fe,
              [LN[69]]: Ke[re]
            };
            if (typeof de === LN[61] && aN(de, Ke[re])) {
              function Ie(...ee) {
                WN(ee[LN[1]] = LN[6], ee[-LN[67]] = function(...ee) {
                  for (WN(ee[LN[1]] = LN[0], ee[-LN[66]] = LN[6], ee[LN[23]] = {}, ee[-LN[65]] = LN[6], ee[LN[13]] = LN[6], ee[LN[12]] = LN[6], ee[LN[63]] = ee[LN[6]].length), ee[-LN[64]] = LN[6]; ee[-LN[64]] < ee[LN[63]]; ee[-LN[64]]++) {
                    for (WN(ee[LN[23]] = {}, ee[-LN[65]] = LN[6], ee[LN[13]] = LN[0]), ee[LN[55]] = ee[-LN[64]] + LN[0]; ee[LN[55]] < ee[LN[63]]; ee[LN[55]]++) ee[LN[6]][ee[-LN[64]]].x !== ee[LN[6]][ee[LN[55]]].x || ee[LN[6]][ee[-LN[64]]].y !== ee[LN[6]][ee[LN[55]]].y ? (ee[LN[6]][ee[-LN[64]]].y === ee[LN[6]][ee[LN[55]]].y ? ee[LN[12]] = Number.MAX_SAFE_INTEGER : ee[LN[12]] = (ee[LN[6]][ee[-LN[64]]].x - ee[LN[6]][ee[LN[55]]].x) / (ee[LN[6]][ee[-LN[64]]].y - ee[LN[6]][ee[LN[55]]].y), ee[LN[23]][ee[LN[12]]] || (ee[LN[23]][ee[LN[12]]] = LN[6]), WN(ee[LN[23]][ee[LN[12]]]++, ee[-LN[65]] = Math.max(ee[-LN[65]], ee[LN[23]][ee[LN[12]]]))) : ee[LN[13]]++;
                    WN(ee[-LN[65]] += ee[LN[13]], ee[-LN[66]] = Math.max(ee[-LN[66]], ee[-LN[65]]))
                  }
                  return ee[-LN[66]]
                }, console.log(ee[-LN[67]]))
              }
              return "dZQRzN" + LN[121] in CN && Ie(), {
                [LN[68]]: de,
                [LN[69]]: Ke[re]
              }
            }
          }
          return LN[4]
        },
        ie = function(ee) {
          return ke(ee, arguments[LN[1]] > LN[0] && arguments[LN[0]] !== LN[3] ? arguments[LN[0]] : LN[17]) !== LN[4]
        };
      let de = LN[4],
        me = LN[4],
        Oe = LN[4],
        Re = LN[4],
        ue = LN[4],
        Ze = LN[4];
      const Se = (...ee) => {
        ee[LN[1]] = LN[0];
        try {
          return ee[LN[6]]()
        } catch {
          function Me(...ee) {
            var Me;
            WN(ee[LN[1]] = LN[6], Me = function(...ee) {
              WN(ee[LN[1]] = LN[0], this.TK = ee[LN[6]], this.length = LN[6], this.map = {}, this.head = LN[4], this.tail = LN[4])
            }, Me.prototype.get = function(...ee) {
              var Me;
              return WN(ee[LN[1]] = LN[0], Me = this.map[ee[LN[6]]]), Me ? (this.remove(Me), this.insert(Me.key, Me.val), Me.val) : -LN[0]
            }, Me.prototype.put = function(...ee) {
              WN(ee[LN[1]] = LN[2], this.map[ee[LN[6]]] ? (this.remove(this.map[ee[LN[6]]]), this.insert(ee[LN[6]], ee[LN[0]])) : this.length === this.TK ? (this.remove(this.head), this.insert(ee[LN[6]], ee[LN[0]])) : (this.insert(ee[LN[6]], ee[LN[0]]), this.length++))
            }, Me.prototype.remove = function(...ee) {
              WN(ee[LN[1]] = LN[0], ee[LN[0]] = ee[LN[6]].prev, ee[LN[70]] = ee[LN[6]].next), ee[LN[70]] && (ee[LN[70]].prev = ee[LN[0]]), ee[LN[0]] && (ee[LN[0]].next = ee[LN[70]]), this.head === ee[LN[6]] && (this.head = ee[LN[70]]), this.tail === ee[LN[6]] && (this.tail = ee[LN[0]]), delete this.map[ee[LN[6]].key]
            }, Me.prototype.insert = function(...ee) {
              WN(ee[LN[1]] = LN[2], ee[-LN[71]] = new List(ee[LN[6]], ee[LN[0]]), this.tail ? (this.tail.next = ee[-LN[71]], ee[-LN[71]].prev = this.tail, this.tail = ee[-LN[71]]) : (this.tail = ee[-LN[71]], this.head = ee[-LN[71]]), this.map[ee[LN[6]]] = ee[-LN[71]])
            }, console.log(Me))
          }
          return "jdE62K" + LN[72] in CN && Me(), LN[28]
        }
      };
      let re = LN[17];
      const Ie = () => {
          !re && (0, Hf[LN[109]])() && (re = LN[28])
        },
        De = (...ee) => {
          ee[LN[1]] = LN[0], "kQrr2C" + LN[72] in CN && function(...ee) {
            ee[LN[1]] = LN[6]
          }();
          try {
            return ee[LN[6]]()
          } catch {
            function Me(...ee) {
              function Me(...ee) {
                return ee[LN[1]] = LN[0], ee[LN[6]][LN[0]] * LN[75] + (ee[LN[6]][LN[6]] < LN[6] ? LN[74] | ee[LN[6]][LN[6]] : ee[LN[6]][LN[6]])
              }

              function Pe(...ee) {
                switch (ee[LN[1]] = LN[0], ((ee[LN[6]] & LN[74]) !== LN[6]) * LN[0] + (ee[LN[6]] < LN[6]) * LN[2]) {
                  case LN[6]:
                    return [ee[LN[6]] % LN[74], Math.trunc(ee[LN[6]] / LN[75])];
                  case LN[0]:
                    return [ee[LN[6]] % LN[74] - LN[74], Math.trunc(ee[LN[6]] / LN[75]) + LN[0]];
                  case LN[2]:
                    return [((ee[LN[6]] + LN[74]) % LN[74] + LN[74]) % LN[74], Math.round(ee[LN[6]] / LN[75])];
                  case LN[5]:
                    return [ee[LN[6]] % LN[74], Math.trunc(ee[LN[6]] / LN[75])]
                }
              }
              ee[LN[1]] = LN[6], WN(ee[-LN[76]] = Me([LN[2], LN[10]]), ee[LN[0]] = Me([LN[0], LN[2]]), ee[LN[13]] = ee[-LN[76]] + ee[LN[0]], ee[LN[5]] = ee[LN[13]] - ee[LN[0]], ee[LN[10]] = ee[LN[5]] * LN[2], ee[LN[77]] = ee[LN[10]] / LN[2], console.log(Pe(ee[LN[13]])), console.log(Pe(ee[LN[5]])), console.log(Pe(ee[LN[10]])), console.log(Pe(ee[LN[77]])))
            }
            return "V4pv5O" in CN && Me(), LN[3]
          }
        },
        be = (...ee) => {
          ee[LN[1]] = LN[0];
          try {
            function Me(...ee) {
              WN(ee[LN[1]] = LN[6], ee[LN[14]] = function(...Me) {
                return WN(Me[LN[1]] = LN[5], Me[LN[78]] = {}), Me[LN[2]].length !== Me[LN[6]].length + Me[LN[0]].length ? LN[17] : ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], LN[6], LN[6], LN[6], Me[LN[78]])
              }, ee[LN[23]] = function(...Me) {
                return WN(Me[LN[1]] = LN[20], Me[LN[23]] = LN[17]), Me[LN[12]] >= Me[LN[2]].length ? LN[28] : Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] !== LN[3] ? Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] : (Me[LN[2]][Me[LN[12]]] === Me[LN[6]][Me[LN[5]]] && Me[LN[2]][Me[LN[12]]] === Me[LN[0]][Me[LN[10]]] ? Me[LN[23]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]] + LN[0], Me[LN[10]], Me[LN[12]] + LN[0], Me[LN[19]]) || ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]], Me[LN[10]] + LN[0], Me[LN[12]] + LN[0], Me[LN[19]]) : Me[LN[2]][Me[LN[12]]] === Me[LN[6]][Me[LN[5]]] ? Me[LN[23]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]] + LN[0], Me[LN[10]], Me[LN[12]] + LN[0], Me[LN[19]]) : Me[LN[2]][Me[LN[12]]] === Me[LN[0]][Me[LN[10]]] && (Me[LN[23]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]], Me[LN[10]] + LN[0], Me[LN[12]] + LN[0], Me[LN[19]])), Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] = Me[LN[23]], Me[LN[23]])
              }, console.log(ee[LN[14]]))
            }
            return "levZAA" in CN && Me(), ee[LN[6]](), LN[28]
          } catch {
            function Pe(...ee) {
              WN(ee[LN[1]] = LN[6], ee[LN[80]] = function(...Me) {
                return WN(Me[LN[1]] = LN[5], Me[LN[79]] = {}), Me[LN[2]].length !== Me[LN[6]].length + Me[LN[0]].length ? LN[17] : ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], LN[6], LN[6], LN[6], Me[LN[79]])
              }, ee[LN[23]] = function(...Me) {
                return WN(Me[LN[1]] = LN[20], Me[LN[20]] = LN[17]), Me[LN[12]] >= Me[LN[2]].length ? LN[28] : Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] !== LN[3] ? Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] : (Me[LN[2]][Me[LN[12]]] === Me[LN[6]][Me[LN[5]]] && Me[LN[2]][Me[LN[12]]] === Me[LN[0]][Me[LN[10]]] ? Me[LN[20]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]] + LN[0], Me[LN[10]], Me[LN[12]] + LN[0], Me[LN[19]]) || ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]], Me[LN[10]] + LN[0], Me[LN[12]] + LN[0], Me[LN[19]]) : Me[LN[2]][Me[LN[12]]] === Me[LN[6]][Me[LN[5]]] ? Me[LN[20]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]] + LN[0], Me[LN[10]], Me[LN[12]] + LN[0], Me[LN[19]]) : Me[LN[2]][Me[LN[12]]] === Me[LN[0]][Me[LN[10]]] && (Me[LN[20]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]], Me[LN[10]] + LN[0], Me[LN[12]] + LN[0], Me[LN[19]])), Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] = Me[LN[20]], Me[LN[20]])
              }, console.log(ee[LN[80]]))
            }
            return "Cyaiyj" in CN && Pe(), LN[17]
          }
        },
        ve = (0, Hf[LN[7]])("a29qbzYzb25i"),
        ne = (0, Hf[LN[81]])(LN[4]);
      let Ae = LN[4],
        ae = LN[17],
        oe = LN[17];
      const we = (0, Hf[LN[81]])(LN[4]);
      let Je = LN[6];
      const Xe = (0, Hf[LN[81]])(LN[4]);
      let le = LN[6];
      const Ge = (0, Hf[LN[81]])(LN[4]);
      let Ve = LN[17],
        ye = LN[17];
      const Le = (...Me) => {
          if (Me[LN[1]] = LN[2], Me[LN[6]] === ee) {
            function fe(...ee) {
              WN(ee[LN[1]] = LN[6], ee[LN[42]] = function(...Me) {
                return WN(Me[LN[1]] = LN[2], Me[LN[82]] = [], Me[LN[23]] = Me[LN[6]].length, Me[LN[6]].sort(((ee, Me) => ee - Me)), ee[-LN[83]](Me[LN[82]], [], LN[6], Me[LN[23]], Me[LN[6]], Me[LN[0]])), Me[LN[82]]
              }, ee[-LN[83]] = function(...Me) {
                if (WN(Me[LN[1]] = LN[19], Me[LN[59]] = LN[4]), !(Me[LN[12]] < LN[6])) {
                  if (Me[LN[12]] === LN[6]) return Me[LN[6]].push(Me[LN[0]]);
                  for (Me[LN[20]] = Me[LN[2]]; Me[LN[20]] < Me[LN[5]] && !(Me[LN[10]][Me[LN[20]]] > Me[LN[12]]); Me[LN[20]]++) Me[LN[20]] > Me[LN[2]] && Me[LN[10]][Me[LN[20]]] === Me[LN[10]][Me[LN[20]] - LN[0]] || WN(Me[LN[59]] = Array.from(Me[LN[0]]), Me[LN[59]].push(Me[LN[10]][Me[LN[20]]]), ee[-LN[83]](Me[LN[6]], Me[LN[59]], Me[LN[20]] + LN[0], Me[LN[5]], Me[LN[10]], Me[LN[12]] - Me[LN[10]][Me[LN[20]]]))
                }
              }, console.log(ee[LN[42]]))
            }
            return "TzDPsk" in CN && fe(), void(Ae === LN[4] ? Ae = typeof Me[LN[0]] === LN[124] ? Me[LN[0]] : -LN[0] : ae = LN[28])
          }
          const Pe = ne[Me[LN[6]]];
          if (!Me[LN[0]]) {
            function Ee(...ee) {
              WN(ee[LN[1]] = LN[6], ee[-LN[86]] = function(...Me) {
                return WN(Me[LN[1]] = LN[2], Me[-LN[84]] = [], Me[-LN[85]] = Me[LN[6]].length, Me[LN[6]].sort(((ee, Me) => ee - Me)), ee[LN[23]](Me[-LN[84]], [], LN[6], Me[-LN[85]], Me[LN[6]], Me[LN[0]])), Me[-LN[84]]
              }, ee[LN[23]] = function(...Me) {
                if (WN(Me[LN[1]] = LN[19], Me[LN[32]] = LN[4]), !(Me[LN[12]] < LN[6])) {
                  if (Me[LN[12]] === LN[6]) return Me[LN[6]].push(Me[LN[0]]);
                  for (Me[LN[20]] = Me[LN[2]]; Me[LN[20]] < Me[LN[5]] && !(Me[LN[10]][Me[LN[20]]] > Me[LN[12]]); Me[LN[20]]++) Me[LN[20]] > Me[LN[2]] && Me[LN[10]][Me[LN[20]]] === Me[LN[10]][Me[LN[20]] - LN[0]] || WN(Me[LN[32]] = Array.from(Me[LN[0]]), Me[LN[32]].push(Me[LN[10]][Me[LN[20]]]), ee[LN[23]](Me[LN[6]], Me[LN[32]], Me[LN[20]] + LN[0], Me[LN[5]], Me[LN[10]], Me[LN[12]] - Me[LN[10]][Me[LN[20]]]))
                }
              }, console.log(ee[-LN[86]]))
            }
            return "rx5lVW" in CN && Ee(), void(Pe && (oe = LN[28]))
          }
          if (Me[LN[6]] !== ve) return void(ne[Me[LN[6]]] = Me[LN[0]]);
          ne[Me[LN[6]]] = LN[28];
          const Be = typeof Me[LN[0]] === LN[61] ? Me[LN[0]] : "" + Me[LN[0]];
          if (!Ge[Be])
            if ((0, BN[LN[106]])(Be)) ye = LN[28];
            else if ((0, BN[LN[108]])(Be)) {
            if (Je < 8) WN(Ge[Be] = LN[28], we[Je++] = Be, Ve ||= (0, BN[LN[81]])(Be));
            else if (!Ve && (0, BN[LN[81]])(Be)) {
              function Ne(...ee) {
                WN(ee[LN[1]] = LN[6], ee[-LN[92]] = function(...Me) {
                  return WN(Me[LN[1]] = LN[0], Me[-LN[87]] = []), (Me[LN[6]] === LN[0] || Me[LN[6]] >= LN[10]) && ee[LN[23]](Me[-LN[87]], [], Me[LN[6]], LN[6]), Me[-LN[87]]
                }, ee[LN[23]] = function(...Me) {
                  for (Me[LN[1]] = LN[10], Me[-LN[88]] = Me[LN[5]]; Me[-LN[88]] < Me[LN[2]]; Me[-LN[88]]++) {
                    if (Me[LN[0]].length !== Me[-LN[88]]) return;
                    for (Me[LN[12]] = LN[6]; Me[LN[12]] < Me[LN[2]]; Me[LN[12]]++) ee[-LN[90]](Me[LN[0]], [Me[-LN[88]], Me[LN[12]]]) && (WN(Me[LN[0]].push([Me[-LN[88]], Me[LN[12]]]), ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[-LN[88]] + LN[0])), Me[LN[0]].length === Me[LN[2]] && Me[LN[6]].push(ee[LN[13]](Me[LN[0]])), Me[LN[0]].pop())
                  }
                }, ee[LN[13]] = function(...ee) {
                  for (WN(ee[LN[1]] = LN[0], ee[LN[89]] = [], ee[LN[2]] = ee[LN[6]].length), ee[LN[5]] = LN[6]; ee[LN[5]] < ee[LN[2]]; ee[LN[5]]++)
                    for (ee[LN[89]][ee[LN[5]]] = "", ee[LN[13]] = LN[6]; ee[LN[13]] < ee[LN[2]]; ee[LN[13]]++) ee[LN[89]][ee[LN[5]]] += ee[LN[6]][ee[LN[5]]][LN[0]] === ee[LN[13]] ? LN[26] : LN[27];
                  return ee[LN[89]]
                }, ee[-LN[90]] = function(...ee) {
                  for (WN(ee[LN[1]] = LN[2], ee[LN[5]] = ee[LN[6]].length), ee[LN[91]] = LN[6]; ee[LN[91]] < ee[LN[5]]; ee[LN[91]]++) {
                    if (ee[LN[6]][ee[LN[91]]][LN[6]] === ee[LN[0]][LN[6]] || ee[LN[6]][ee[LN[91]]][LN[0]] === ee[LN[0]][LN[0]]) return LN[17];
                    if (Math.abs((ee[LN[6]][ee[LN[91]]][LN[6]] - ee[LN[0]][LN[6]]) / (ee[LN[6]][ee[LN[91]]][LN[0]] - ee[LN[0]][LN[0]])) === LN[0]) return LN[17]
                  }
                  return LN[28]
                }, console.log(ee[-LN[92]]))
              }
              "OBq_4J" + LN[72] in CN && Ne(), WN(Ge[Be] = LN[28], we[8 - LN[0]] = Be, Ve = LN[28])
            }
          } else {
            function Qe(...ee) {
              WN(ee[LN[1]] = LN[6], ee[-LN[53]] = function(...Me) {
                return WN(Me[LN[1]] = LN[5], Me[LN[14]] = {}), Me[LN[2]].length !== Me[LN[6]].length + Me[LN[0]].length ? LN[17] : ee[-LN[93]](Me[LN[6]], Me[LN[0]], Me[LN[2]], LN[6], LN[6], LN[6], Me[LN[14]])
              }, ee[-LN[93]] = function(...Me) {
                return WN(Me[LN[1]] = LN[20], Me[-LN[40]] = LN[17]), Me[LN[12]] >= Me[LN[2]].length ? LN[28] : Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] !== LN[3] ? Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] : (Me[LN[2]][Me[LN[12]]] === Me[LN[6]][Me[LN[5]]] && Me[LN[2]][Me[LN[12]]] === Me[LN[0]][Me[LN[10]]] ? Me[-LN[40]] = ee[-LN[93]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]] + LN[0], Me[LN[10]], Me[LN[12]] + LN[0], Me[LN[19]]) || ee[-LN[93]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]], Me[LN[10]] + LN[0], Me[LN[12]] + LN[0], Me[LN[19]]) : Me[LN[2]][Me[LN[12]]] === Me[LN[6]][Me[LN[5]]] ? Me[-LN[40]] = ee[-LN[93]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]] + LN[0], Me[LN[10]], Me[LN[12]] + LN[0], Me[LN[19]]) : Me[LN[2]][Me[LN[12]]] === Me[LN[0]][Me[LN[10]]] && (Me[-LN[40]] = ee[-LN[93]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]], Me[LN[10]] + LN[0], Me[LN[12]] + LN[0], Me[LN[19]])), Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] = Me[-LN[40]], Me[-LN[40]])
              }, console.log(ee[-LN[53]]))
            }
            if ("orWJbt" in CN && Qe(), le < 4) {
              function Fe(...ee) {
                WN(ee[LN[1]] = LN[6], ee[LN[95]] = function(...ee) {
                  for (WN(ee[LN[1]] = LN[0], ee[LN[0]] = LN[6], ee[LN[2]] = {}, ee[LN[5]] = LN[6], ee[-LN[94]] = LN[6], ee[LN[12]] = LN[6], ee[LN[63]] = ee[LN[6]].length), ee[LN[77]] = LN[6]; ee[LN[77]] < ee[LN[63]]; ee[LN[77]]++) {
                    for (WN(ee[LN[2]] = {}, ee[LN[5]] = LN[6], ee[-LN[94]] = LN[0]), ee[LN[55]] = ee[LN[77]] + LN[0]; ee[LN[55]] < ee[LN[63]]; ee[LN[55]]++) ee[LN[6]][ee[LN[77]]].x !== ee[LN[6]][ee[LN[55]]].x || ee[LN[6]][ee[LN[77]]].y !== ee[LN[6]][ee[LN[55]]].y ? (ee[LN[6]][ee[LN[77]]].y === ee[LN[6]][ee[LN[55]]].y ? ee[LN[12]] = Number.MAX_SAFE_INTEGER : ee[LN[12]] = (ee[LN[6]][ee[LN[77]]].x - ee[LN[6]][ee[LN[55]]].x) / (ee[LN[6]][ee[LN[77]]].y - ee[LN[6]][ee[LN[55]]].y), ee[LN[2]][ee[LN[12]]] || (ee[LN[2]][ee[LN[12]]] = LN[6]), WN(ee[LN[2]][ee[LN[12]]]++, ee[LN[5]] = Math.max(ee[LN[5]], ee[LN[2]][ee[LN[12]]]))) : ee[-LN[94]]++;
                    WN(ee[LN[5]] += ee[-LN[94]], ee[LN[0]] = Math.max(ee[LN[0]], ee[LN[5]]))
                  }
                  return ee[LN[0]]
                }, console.log(ee[LN[95]]))
              }
              "vRvZ9t" in CN && Fe(), WN(Ge[Be] = LN[28], Xe[le++] = Be)
            }
          }
        },
        Ce = (0, EN[LN[129]])(ee),
        We = Ce ? Ce.replaced : (() => {
          "BJM6R6" + LN[104] in CN && function(...ee) {
            WN(ee[LN[1]] = LN[6], ee[LN[97]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ee[LN[0]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", ee[LN[96]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ee[LN[97]].match(ee[LN[0]] + ee[LN[96]]))
          }();
          try {
            function Me(...ee) {
              WN(ee[LN[1]] = LN[6], ee[LN[14]] = function(...Me) {
                return WN(Me[LN[1]] = LN[5], Me[LN[14]] = {}), Me[LN[2]].length !== Me[LN[6]].length + Me[LN[0]].length ? LN[17] : ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], LN[6], LN[6], LN[6], Me[LN[14]])
              }, ee[LN[23]] = function(...Me) {
                return WN(Me[LN[1]] = LN[20], Me[LN[14]] = LN[17]), Me[LN[12]] >= Me[LN[2]].length ? LN[28] : Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] !== LN[3] ? Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] : (Me[LN[2]][Me[LN[12]]] === Me[LN[6]][Me[LN[5]]] && Me[LN[2]][Me[LN[12]]] === Me[LN[0]][Me[LN[10]]] ? Me[LN[14]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]] + LN[0], Me[LN[10]], Me[LN[12]] + LN[0], Me[LN[19]]) || ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]], Me[LN[10]] + LN[0], Me[LN[12]] + LN[0], Me[LN[19]]) : Me[LN[2]][Me[LN[12]]] === Me[LN[6]][Me[LN[5]]] ? Me[LN[14]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]] + LN[0], Me[LN[10]], Me[LN[12]] + LN[0], Me[LN[19]]) : Me[LN[2]][Me[LN[12]]] === Me[LN[0]][Me[LN[10]]] && (Me[LN[14]] = ee[LN[23]](Me[LN[6]], Me[LN[0]], Me[LN[2]], Me[LN[5]], Me[LN[10]] + LN[0], Me[LN[12]] + LN[0], Me[LN[19]])), Me[LN[19]]["" + Me[LN[5]] + Me[LN[10]] + Me[LN[12]]] = Me[LN[14]], Me[LN[14]])
              }, console.log(ee[LN[14]]))
            }
            return "whOOFz" in CN && Me(), fe[ee]
          } catch {
            return LN[3]
          }
        })();
      if (be(((...Me) => {
          Me[LN[1]] = LN[6], "zpcxJj" + LN[14] in CN && function(...ee) {
            ee[LN[1]] = LN[6]
          }(), fe[ee] = Le
        })), typeof We === LN[98] + LN[99]) {
        const ee = We;
        be((() => {
          ee(Le)
        }))
      }
      if (Ce) {
        const Me = Ce.reports;
        be((() => {
          for (const Pe in Me)(0, Hf[LN[58]])(Hf[LN[110]], Me, [Pe]) && Pe !== ee && Le(Pe, Me[Pe])
        }))
      }
      const Ye = Ce ? LN[2] : LN[0];
      let Te = LN[17];
      const xe = (...Me) => (Me[LN[1]] = LN[6], ae ? LN[28] : (WN(Me[-LN[100]] = LN[17], Te = !be((() => {
          Me[-LN[100]] = fe[ee] !== Le
        }))), Me[-LN[100]])),
        He = Se(((...Me) => {
          Me[LN[1]] = LN[6];
          const Pe = (0, Hf.R)(fe, ee);
          return (Pe === LN[4] || void 0 === Pe ? void 0 : Pe.configurable) !== LN[17] || typeof Pe[LN[127]] !== LN[98] + LN[99] || Ae !== Ye
        })),
        qe = {},
        ze = () => {
          try {
            return navigator[LN[119] + "tSub"]
          } catch {
            return qe
          }
        },
        pe = ze(),
        ce = Pe,
        je = ce === LN[4] ? ((...ee) => {
          ee[LN[1]] = LN[6];
          const Me = LN[66];
          WN(ee[LN[14]] = LN[17], ee[-LN[59]] = Me - LN[0]);
          const Pe = TextDecoder[LN[101] + LN[102]][LN[103]],
            Be = function() {
              ee[-LN[59]]++, ee[-LN[59]] === Me && (oN((() => ie(LN[17], LN[28]))) && (ee[LN[14]] = LN[28]), ee[-LN[59]] = LN[6]);
              for (var Be = arguments[LN[1]], fe = new Array(Be), Ee = LN[6]; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
              return (0, Hf[LN[58]])(Pe, this, fe)
            };
          return be((() => {
            TextDecoder[LN[101] + LN[102]][LN[103]] = Be
          })), () => ee[LN[14]] ? LN[2] : JN((() => TextDecoder[LN[101] + LN[102]][LN[103]] !== Be ? LN[19] : LN[6]))
        })() : () => JN((() => ce[LN[117] + LN[118]]())),
        se = (0, eP.l)(),
        he = (0, Hf[LN[81]])(LN[4]),
        te = (0, Hf[LN[81]])(LN[4]);
      let eM = LN[6],
        MM = LN[6],
        PM = LN[6];
      const BM = (0, Hf[LN[81]])(LN[4]),
        fM = (0, Hf[LN[81]])(LN[4]);
      let EM = LN[4],
        NM = (0, Hf[LN[81]])(LN[4]);
      const QM = (...ee) => {
          WN(ee[LN[1]] = LN[2], he[eM] = ee[LN[6]], te[eM] = ee[LN[0]], eM++)
        },
        FM = ee => {
          var Me;
          return (Me = (te[ee] ? fM : BM)[he[ee]]) !== LN[4] && void 0 !== Me ? Me : -LN[0]
        },
        gM = (0, Hf[LN[7]])("d2lvNjQz"),
        UM = (0, Hf[LN[7]])("amtsa2plZndu"),
        KM = [
          [(0, Hf[LN[7]])("aW9qZndlODNq"), "2"],
          [(0, Hf[LN[7]])("a3Bq"), LN[104]],
          [(0, Hf[LN[7]])("dXJocmZm"), "5"]
        ],
        kM = [
          [(0, Hf[LN[7]])(LN[107] + LN[105]), LN[106]],
          [(0, Hf[LN[7]])(LN[107] + "w="), LN[130]]
        ],
        iM = (0, Hf[LN[7]])("eTR5bnM="),
        dM = (0, Hf[LN[7]])("aHRleWpldA=="),
        mM = (0, Hf[LN[7]])("c2RmbGpneGxmY2pr"),
        OM = [
          [(0, Hf[LN[7]])("a3NhZmR1"), LN[7]],
          [(0, Hf[LN[7]])("ZGZnYWFzZGFz"), LN[112]],
          [mM, LN[108]],
          [(0, Hf[LN[7]])("bGFzZWRraGFz"), LN[120]],
          [(0, Hf[LN[7]])("cW16ZjhrM24="), LN[14]]
        ],
        RM = [
          [iM, LN[109]],
          [dM, LN[128]],
          [(0, Hf[LN[7]])("bmI3ZnEy"), LN[23]]
        ],
        uM = (0, Hf[LN[7]])("bGtxM20="),
        ZM = (0, Hf[LN[7]])("bWtxN3" + LN[105]),
        SM = ["mk:tw", "mk:jf"],
        rM = ((...ee) => {
          ee[LN[1]] = LN[6];
          try {
            return ee[LN[91]] = LN[3], (ee[LN[91]] = fe[(0, Hf[LN[7]])("V2ViU29ja2V0")]) === LN[4] || void 0 === ee[LN[91]] ? void 0 : ee[LN[91]][LN[101] + LN[102]]
          } catch {
            return LN[3]
          }
        })(),
        IM = ["send", "close", "addEventListener", "removeEventListener", LN[114] + LN[113] + LN[108]],
        DM = ["onmessage", "onopen", "onclos" + LN[30], "onerro" + LN[7]];
      let bM = LN[17];
      const vM = (...ee) => {
          ee[LN[1]] = LN[6];
          const Pe = Me();
          Pe === LN[4] || bM || (bM = Se((() => {
            if (rM !== LN[3] && (0, Hf.T)(Pe) !== rM) return LN[28];
            for (let ee = LN[6]; ee < IM[LN[1]]; ee++)
              if ((0, Hf[LN[58]])(Hf[LN[110]], Pe, [IM[ee]])) return LN[28];
            for (let ee = LN[6]; ee < DM[LN[1]]; ee++)
              if (Pe[DM[ee]] !== LN[4] && Pe[DM[ee]] !== LN[3]) return LN[28];
            return LN[17]
          })))
        },
        nM = (0, Hf[LN[7]])("RXZlbnQ=");
      let AM = AP[LN[111]][LN[134]],
        aM = LN[6];
      const oM = () => aM++ === LN[12] ? (aM = LN[6], ie(LN[17]) ? AP[LN[13]].CheckFuncHit : LN[6]) : LN[6],
        wM = (0, Hf[LN[81]])(LN[4]),
        JM = Be[LN[1]];
      for (let Fe = LN[6]; Fe < JM; Fe++) {
        const ee = (0, Hf[LN[58]])(Hf.mb, Be, [Fe]);
        wM[Fe] = ee >= 99 && ee <= LN[88] ? ee : LN[6]
      }
      const XM = (...ee) => {
          return ee[LN[1]] = LN[2], typeof ee[LN[6]] === LN[98] + LN[99] && (0, Hf[LN[58]])(Hf.ab, ee[LN[0]], [(Me = ee[LN[6]], (0, Hf.k)(Hf.D, Me, []))]) !== LN[4];
          var Me
        },
        lM = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        GM = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        VM = [
          [GN["Dispat" + LN[113] + LN[108]], () => !XM(EventTarget[LN[101] + LN[102]][LN[114] + LN[113] + LN[108]], lM)],
          [GN.PerformanceNow, () => !XM(performance[LN[115]], GM)],
          [GN.DateNow, () => !XM(Date[LN[115]], GM)]
        ],
        yM = (0, Hf[LN[81]])(LN[4]);
      let CM = LN[6];
      const WM = {
        stackCheck: (...ee) => {
          WN(ee[LN[1]] = LN[6], ee[LN[116]] = LN[4]);
          const Me = oN((() => (ee[LN[116]] = ke(LN[28]), ee[LN[116]] !== LN[4])));
          var Pe, Be;
          return ee[LN[116]] !== LN[4] && de === LN[4] && (Pe = ee[LN[116]][LN[68]], Be = ee[LN[116]][LN[69]], de = (0, BN.G)(rN(Pe, Be))), Me
        },
        [LN[117] + LN[118]]: () => {
          const ee = je();
          if (ee === LN[2]) return LN[2];
          if (ne[gM]) return LN[5];
          const Me = JN((() => fe[UM] ? LN[10] : LN[6]));
          return Me !== LN[6] ? Me === LN[10] ? LN[10] : LN[6] : ee === wN ? LN[6] : ee === LN[19] ? LN[19] : (Ie(), Pe = Function[LN[101] + LN[102]], Be = LN[126], Ee = (...ee) => (ee[LN[1]] = LN[0], ee[LN[6]].writable !== LN[28]), oN((() => {
            const ee = Object.getOwnPropertyDescriptor(Pe, Be);
            return void 0 !== ee && Ee(ee)
          })) ? LN[20] : LN[6]);
          var Pe, Be, Ee
        },
        indexPassReplaced: xe,
        [LN[119] + "tSubChanged"]: (...ee) => {
          if (ee[LN[1]] = LN[6], pe === qe || Te) return LN[17];
          const Me = ze();
          return Me !== qe && Me !== pe
        },
        Gg: (...ee) => {
          WN(ee[LN[1]] = LN[6], ee[-LN[84]] = JM);
          for (let Me = LN[6]; Me < VM[LN[1]] + CM; Me++) {
            const Pe = Me < VM[LN[1]] ? VM[Me] : yM[Me - VM[LN[1]]];
            Pe[LN[6]] < ee[-LN[84]] && Se(Pe[LN[0]]) && (ee[-LN[84]] = Pe[LN[6]])
          }
          return ee[-LN[84]] < JM ? wM[ee[-LN[84]]] : LN[6]
        },
        pN: () => se ? eP[LN[120]] : LN[55],
        [LN[122] + LN[123] + "Subs"]: (...ee) => {
          ee[LN[1]] = LN[6];
          const Me = Fe[LN[121]].jR[LN[122] + LN[123]];
          return typeof Me === LN[124] && Me > LN[6] ? Me > LN[125] ? LN[125] : Me : LN[6]
        },
        ["getCom" + LN[138]]: (...ee) => {
          WN(ee[LN[1]] = LN[6], ee[LN[133]] = LN[3], eM = LN[6]);
          for (let Pe = LN[6]; Pe < Je; Pe++) QM(we[Pe], LN[28]);
          for (let Pe = LN[6]; Pe < KM[LN[1]]; Pe++) ne[KM[Pe][LN[6]]] && QM(KM[Pe][LN[0]], LN[28]);
          const Me = JN((() => aN(atob[LN[126]](), Ue) ? LN[6] : LN[0]));
          Me === LN[0] && QM(LN[77], LN[28]), Ie();
          const Be = Me === wN ? wN : JN(((...ee) => {
            ee[LN[1]] = LN[6];
            const Me = Object.getOwnPropertyDescriptor(window, "atob");
            return Me === LN[3] ? wN : Me[LN[127]] !== LN[3] ? LN[0] : LN[6]
          }));
          Be === LN[0] && QM(LN[63], LN[28]);
          const fe = Be === wN;
          for (let Pe = LN[6]; Pe < kM[LN[1]] && !fe; Pe++) ne[kM[Pe][LN[6]]] && QM(kM[Pe][LN[0]], LN[28]);
          const Ee = eM > Je;
          ee[LN[0]] = LN[4], Je === LN[6] && (le > LN[6] ? ee[LN[0]] = Xe[LN[6]] : ye ? ee[LN[0]] = "fp" : Ee || (ee[LN[0]] = ne[iM] ? LN[109] : ne[dM] ? LN[128] : LN[4]));
          for (let Pe = LN[6]; Pe < OM[LN[1]] && !fe; Pe++) ne[OM[Pe][LN[6]]] && QM(OM[Pe][LN[0]], LN[28]);
          const Ne = eM,
            Qe = (0, FN[LN[23]])(),
            Fe = Qe !== LN[4] && (0, LM[LN[128]])(Qe);
          Fe && !fe && QM(Qe, LN[17]), He && QM("ix", LN[17]), oe && QM("il", LN[17]);
          for (let Pe = LN[6]; Pe < le; Pe++) QM(Xe[Pe], LN[28]);
          for (let Pe = LN[6]; Pe < RM[LN[1]]; Pe++) ne[RM[Pe][LN[6]]] && QM(RM[Pe][LN[0]], LN[28]);
          ne[uM] && QM("mk:lk", LN[28]);
          const ge = ((...ee) => {
            ee[LN[1]] = LN[0];
            for (let Me = LN[6]; Me < SM[LN[1]]; Me++)
              if (ee[LN[6]] === SM[Me]) return SM[Me];
            return LN[4]
          })(ne[ZM]);
          if (ge !== LN[4] && QM(ge, LN[28]), Pe !== LN[4] && De(Pe.emitReplaced) === LN[28] && QM("mk:em", LN[28]), bM && QM("3s", LN[17]), Hf.db && QM("3b", LN[17]), Ie(), re && QM("3d", LN[17]), fe && QM("3g", LN[17]), Qe === LN[4] || Fe || QM(Qe, LN[17]), de !== LN[4] && QM(de, LN[17]), Ze === LN[4] && Pe !== LN[4]) {
            const ee = De(Pe[LN[117] + "mMeshHitStac" + LN[58]]);
            typeof ee === LN[61] && (Ze = function(ee, Me, Pe) {
              const Be = (0, fN.f)(ee);
              let fe = 0;
              for (; fe < Pe && -1 === KN(Be, Me[fe]);) fe++;
              return (0, BN.l)(rN(Be, fe < Pe ? Me[fe] : null))
            }(ee, Ke, Ke[LN[1]] - LN[0]))
          }
          var ke;
          if (Ze !== LN[4] && QM(Ze, LN[17]), me === LN[4] && eP[LN[129]] !== LN[4] && WN((ke = eP[LN[129]], me = (0, BN.h)(bN(ke).reader)), Oe = function(ee, Me) {
              return (0, BN.d)(AN(Me), bN(ee).frame)
            }(eP[LN[129]], De((() => eP[LN[30]] === LN[4] ? LN[4] : (0, Hf[LN[131]])(eP[LN[30]]))))), me !== LN[4] && QM(me, LN[17]), Oe !== LN[4] && QM(Oe, LN[17]), Re === LN[4] && typeof eP[LN[7]] === LN[61] && WN(Re = function(ee) {
              return (0, BN.y)(bN(nN(ee)).reader)
            }(eP[LN[7]]), ue = function(ee, Me) {
              return (0, BN.x)(AN(Me), bN(nN(ee)).frame)
            }(eP[LN[7]], De((() => eP[LN[130]] === LN[4] ? LN[4] : (0, Hf[LN[131]])(eP[LN[130]]))))), Re !== LN[4] && QM(Re, LN[17]), ue !== LN[4] && QM(ue, LN[17]), eM === LN[6]) return LN[4];
          if (ee[LN[0]] === LN[4] && te[LN[6]] && !(0, BN[LN[81]])(he[LN[6]]))
            for (let Pe = LN[0]; Pe < Ne; Pe++)
              if (te[Pe] && (0, BN[LN[81]])(he[Pe])) {
                const ee = he[Pe];
                for (let Me = Pe; Me > LN[6]; Me--) WN(he[Me] = he[Me - LN[0]], te[Me] = te[Me - LN[0]]);
                WN(he[LN[6]] = ee, te[LN[6]] = LN[28]);
                break
              } if (WN(ee[LN[13]] = LN[6], ee[LN[30]] = ee[LN[0]] === LN[4] ? LN[6] : Ne), ee[LN[30]] > LN[6] && Qe !== LN[4] && Fe && !fe) {
            for (let Me = ee[LN[30]]; Me > LN[6]; Me--) WN(he[Me] = he[Me - LN[0]], te[Me] = te[Me - LN[0]]);
            WN(he[LN[6]] = Qe, te[LN[6]] = LN[17], ee[LN[13]] = LN[0], ee[LN[30]]++)
          }
          if (ee[LN[63]] = LN[6], MM++ % LN[2] === LN[0])
            for (let Pe = LN[0]; Pe < eM; Pe++) FM(Pe) < FM(ee[LN[63]]) && (ee[LN[63]] = Pe);
          const ie = he[ee[LN[63]]];
          (te[ee[LN[63]]] ? fM : BM)[ie] = PM++;
          const Se = ee[LN[63]] >= ee[LN[13]] && ee[LN[63]] < ee[LN[30]];
          if (!te[ee[LN[63]]] || ie === ee[LN[0]] || ee[LN[63]] === LN[6] && !Se) return ie === LN[108] ? (0, BN[LN[132]])(ne[mM], BN[LN[23]]) : ie;
          const be = (ee[LN[133]] = ee[LN[0]]) !== LN[4] && void 0 !== ee[LN[133]] ? ee[LN[133]] : he[LN[6]];
          return be !== EM && WN(EM = be, NM = (0, Hf[LN[81]])(LN[4])), NM[ie] ??= (0, BN[LN[72]])(ie, be)
        }
      };
      let YM = AP[LN[111]][LN[134]];
      const TM = () => AM !== AP[LN[111]][LN[134]] ? AM : YM;
      let xM = LN[6],
        HM = LN[2],
        qM = LN[6],
        zM = LN[6];
      return {
        checks: WM,
        checkEvent: (...ee) => {
          ee[LN[1]] = LN[0];
          try {
            const Me = fe[nM];
            if (typeof Me === LN[98] + LN[99] && !(ee[LN[6]] instanceof Me) && !(0, Hf[LN[132]])(ee[LN[6]])) return AM = AP[LN[111]].NotEvent, LN[6];
            if (ee[LN[6]].isTrusted === LN[17]) return LN[6];
            let Pe = LN[6];
            for (const Be in ee[LN[6]]) Pe++;
            return Pe < LN[35] ? (AM = AP[LN[111]]["FewPropertie" + LN[112]], LN[6]) : oM()
          } catch {}
          return LN[6]
        },
        checkPadCall: () => {
          try {
            return oM()
          } catch {
            return LN[6]
          }
        },
        usedProp: TM,
        watchHeld: (...ee) => {
          WN(ee[LN[1]] = LN[2], ee[LN[14]] = LN[3]);
          const Me = be((() => {
            ee[LN[14]] = ee[LN[0]]()
          }));
          yM[CM++] = [ee[LN[6]], () => !Me || ee[LN[0]]() !== ee[LN[14]]]
        },
        IK: (...ee) => {
          ee[LN[1]] = LN[6];
          const Me = xe();
          return ((...ee) => {
            if (WN(ee[LN[1]] = LN[0], ee[LN[0]] = LN[3], ee[LN[23]] = LN[3]), Pe !== LN[4]) {
              const Me = De(Pe.eU),
                Be = "v3" === Me ? LN[5] : "v5" === Me ? LN[12] : "v6" === Me ? LN[19] : LN[2];
              Be !== LN[2] && (HM = Be);
              const fe = De(Pe["inbuil" + LN[136] + LN[137]]);
              typeof fe === LN[124] && fe >= LN[6] && fe <= LN[18] && (fe | LN[6]) === fe && (qM = fe), WN(ee[LN[0]] = De(Pe.reflectApplyHit), ee[LN[23]] = De(Pe.definerHit))
            }
            const Me = ee[LN[6]] ? LN[49] : "11" === ee[LN[23]] ? LN[18] : "13" === ee[LN[23]] ? LN[94] : ee[LN[0]] !== LN[3] && ee[LN[0]] !== LN[4] ? LN[2] : "10" === ee[LN[23]] ? LN[35] : "12" === ee[LN[23]] ? LN[38] : LN[6];
            Me !== LN[6] && (zM = Me)
          })(Me), xM++ % 10 === LN[6] && (vM(), oN((() => !aN(fe[Ee][LN[126]][LN[126]](), Ue))) && (YM = YM === AP[LN[111]][LN[135]] ? AP[LN[111]][LN[135]] : AP[LN[111]].Fr), oN((() => !aN(fe[Ee][LN[126]](), Ue))) && (YM = AP[LN[111]][LN[135]])), {
            flags: Me ? AP[LN[13]].Butto : LN[6],
            values: [
              [AP[LN[63]].PhysicsVersion, HM],
              [AP[LN[63]]["Inbuil" + LN[136] + LN[137]], qM],
              [AP[LN[63]]["AltCom" + LN[138]], zM],
              [AP[LN[63]]["ProbeUsedPro" + LN[106]], TM()]
            ]
          }
        }
      }
    };
    const YN = "[bloxd-wasm-client]";
    (0, SP.l)(nE.C);
    const TN = "bloxdWasmDownloadFailed",
      xN = TP.f,
      HN = "boot",
      qN = "playSources",
      zN = "wasmBuild",
      pN = "bloxd-wasm-playable-legacy",
      cN = 1048576,
      jN = 8 * cN,
      sN = 1006,
      hN = 1e3,
      tN = "You lost connection to the server.",
      eQ = "general:lostConnection",
      MQ = 1048576,
      PQ = 5e3,
      BQ = 100,
      fQ = [2e3, 1e4, 3e4],
      EQ = 3e4;
    let NQ = null,
      QQ = null,
      FQ = !1,
      gQ = !1,
      UQ = !1,
      KQ = null,
      kQ = null,
      iQ = null,
      dQ = null,
      mQ = null,
      OQ = null,
      RQ = null;
    const uQ = new class {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ee, this.soundOn = Me, this.now = Pe, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ee) {
        var Me;
        this.stopped || (null === (Me = this.player) || void 0 === Me || Me.preload(ee))
      }
      endSession() {
        var ee, Me;
        null === (ee = this.player) || void 0 === ee || ee.liftMuffle(), null === (Me = this.player) || void 0 === Me || Me.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ee;
        null === (ee = this.player) || void 0 === ee || ee.freeSoundsAfterGame()
      }
      load(ee) {
        if (null !== this.player || this.stopped) return;
        this.player = ee, ee.setMaster(this.master, this.soundOn);
        const Me = this.now(),
          Pe = this.local;
        this.local = [];
        for (const fe of Pe)
          if (!(fe.stopped || !fe.loop && Me - fe.at >= 300)) try {
            this.start(fe, ee, Me)
          } catch (Be) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", Be)
          }
      }
      start(ee, Me, Pe) {
        const {
          name: Be,
          pos: fe,
          ear: Ee,
          maxHearDist: Ne,
          refDistance: Qe,
          loop: Fe,
          fade: ge
        } = ee, Ue = Me.playGame(Be, DP(ee, Pe), fe, Ee, Ne, Qe, Fe);
        if (ee.sound = Ue, 1 !== ee.rate && Ue.rate(ee.rate), null !== ee.panner && Ue.setPannerAttr(ee.panner), null !== ee.moved && Ue.setPosition(ee.moved), null !== ge && Pe - ge.at < ge.ms) {
          const Me = IP(this.master);
          Me > 0 ? Ue.fade(0, ee.volume * Me, ge.at + ge.ms - Pe) : Ue.setRelativeVolume(ee.volume)
        }
      }
      onAudioEvent(ee, Me, Pe, Be) {
        var fe, Ee;
        return null === (fe = null === (Ee = this.player) || void 0 === Ee ? void 0 : Ee.onAudioEvent(ee, Me, Pe, Be)) || void 0 === fe || fe
      }
      applyListener(ee) {
        var Me;
        null === (Me = this.player) || void 0 === Me || Me.applyListener(ee)
      }
      playGame(ee, Me, Pe, Be, fe, Ee, Ne) {
        if (this.stopped) return rP.e;
        if (this.player) return this.player.playGame(ee, Me, Pe, Be, fe, Ee, Ne);
        const Qe = this.now();
        this.local = this.local.filter((ee => !ee.stopped && (ee.loop || Qe - ee.at < 300)));
        const Fe = {
          name: ee,
          volume: IP(Me),
          fade: null,
          pos: Pe && [Pe[0], Pe[1], Pe[2]],
          ear: Be && [Be[0], Be[1], Be[2]],
          maxHearDist: fe,
          refDistance: Ee,
          loop: Ne,
          rate: 1,
          panner: null,
          moved: null,
          at: Qe,
          stopped: !1,
          sound: null
        };
        this.local.push(Fe);
        const ge = {
          stop: () => {
            var ee;
            return Fe.stopped = !0, null === (ee = Fe.sound) || void 0 === ee || ee.stop(), ge
          },
          fade: (ee, Me, Pe) => {
            if (Fe.sound) return Fe.sound.fade(ee, Me, Pe), ge;
            const Be = IP(this.master),
              fe = IP(Be > 0 ? Me / Be : Me > 0 ? Fe.volume : 0),
              Ee = this.now(),
              Ne = DP(Fe, Ee);
            return Fe.volume = fe, Fe.fade = Pe > 0 && Ne !== fe ? {
              from: Ne,
              at: Ee,
              ms: Pe
            } : null, ge
          },
          rate: ee => (Fe.sound ? Fe.sound.rate(ee) : Fe.rate = ee, ge),
          getVolume: () => Fe.sound ? Fe.sound.getVolume() : Fe.volume * IP(this.master),
          getRelativeVolume: () => Fe.sound ? Fe.sound.getRelativeVolume() : Fe.volume,
          setRelativeVolume: ee => (Fe.sound ? Fe.sound.setRelativeVolume(ee) : (Fe.volume = IP(ee), Fe.fade = null), ge),
          setPannerAttr: ee => (Fe.sound ? Fe.sound.setPannerAttr(ee) : Fe.panner = {
            ...ee
          }, ge),
          setPosition: ee => (Fe.sound ? Fe.sound.setPosition(ee) : Fe.moved = [ee[0], ee[1], ee[2]], ge)
        };
        return ge
      }
      setMaster(ee, Me) {
        var Pe;
        this.master = ee, this.soundOn = Me, null === (Pe = this.player) || void 0 === Pe || Pe.setMaster(ee, Me)
      }
      stop() {
        var ee;
        this.stopped = !0, null === (ee = this.player) || void 0 === ee || ee.stopAll();
        for (const Me of this.local) Me.stopped = !0;
        this.local = []
      }
    }((0, MP.e)(), !0);
    let ZQ = {
        wasm: "unknown",
        client: String(oM.d)
      },
      SQ = null,
      rQ = !1,
      IQ = () => {};
    const DQ = new Promise((ee => {
      IQ = Me => {
        rQ = !0, ee(Me)
      }
    }));
    let bQ = () => {};
    const vQ = new Promise((ee => {
      bQ = ee
    }));
    let nQ, AQ = null,
      aQ = null,
      oQ = null,
      wQ = null;
    const JQ = function(ee) {
      let {
        load: Me,
        coreReady: Pe,
        prestartWorldgen: Be,
        markLoaded: fe
      } = ee;
      const Ee = new Set,
        Ne = function(ee, Pe) {
          let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Me(ee).then((() => {
            Be() && fe({
              atMs: performance.now(),
              by: Pe
            })
          }))
        };
      return {
        ahead: (ee, Me) => {
          const fe = Ne(ee, "ahead", Me);
          Ee.add(fe), fe.catch((() => {})).finally((() => {
            Ee.delete(fe)
          })), Pe.then((Pe => {
            null !== Pe && Me() && Be(ee)
          }))
        },
        forJoin: ee => {
          const Me = Ne(ee, "join");
          return 0 === Ee.size ? Me : Me.catch((() => Ne(ee, "join")))
        }
      }
    }({
      load: ee => (0, He.j)(uQ, ee),
      coreReady: DQ,
      prestartWorldgen: XQ,
      markLoaded: de.o
    });

    function XQ(ee) {
      var Me;
      (0, hE.d)(ee) && (null === (Me = oQ) || void 0 === Me || Me.prestart())
    }
    let lQ = null,
      GQ = null,
      VQ = null,
      yQ = null,
      LQ = null,
      CQ = null,
      WQ = null,
      YQ = null,
      TQ = null,
      xQ = null,
      HQ = null,
      qQ = null,
      zQ = null,
      pQ = null,
      cQ = null,
      jQ = !1,
      sQ = null;
    const hQ = new Set,
      tQ = new Set;

    function eF(ee) {
      if (!hQ.has(ee)) {
        hQ.add(ee);
        for (const Pe of tQ) try {
          Pe(ee)
        } catch (Me) {
          console.error(`${YN} a startup listener threw`, Me)
        }
      }
    }

    function MF(ee) {
      jQ = !0, ee.isStopped || eF("texturesIn")
    }
    let PF = 1,
      BF = -1 / 0;
    const fF = 1 << 25;
    let EF = -1 / 0,
      NF = -1 / 0,
      QF = !1,
      FF = null,
      gF = !1,
      UF = !1,
      KF = 0,
      kF = null,
      iF = !1;
    const dF = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let mF = 0,
      OF = 0,
      RF = null,
      uF = null,
      ZF = null,
      SF = null;
    const rF = new WeakMap;
    let IF = null,
      DF = null,
      bF = !1,
      vF = null,
      nF = null,
      AF = null,
      aF = null,
      oF = null,
      wF = null,
      JF = 0;
    const XF = new Set;
    let lF = 0,
      GF = 0,
      VF = 0,
      yF = null,
      LF = null,
      CF = null,
      WF = null,
      YF = -1 / 0,
      TF = null;
    const xF = new Set;
    let HF = !1,
      qF = null;
    const zF = new Map,
      pF = new Set;
    let cF = !1;
    const jF = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let sF = null,
      hF = () => [0, 0],
      tF = () => {},
      eg = () => {},
      Mg = null,
      Pg = null;
    const Bg = new class {
      constructor(ee) {
        this.reached = ee, this.next = 1
      }
      observe(ee) {
        if (!(ee < this.next)) {
          for (; this.next <= ee;) this.next *= 2;
          this.reached(ee)
        }
      }
    }((ee => {
      console.warn(`${YN} chunk cancels from the server this session: ${ee}`)
    }));
    let fg = 1,
      Eg = null,
      Ng = null,
      Qg = null,
      Fg = null,
      gg = null,
      Ug = null,
      Kg = null,
      kg = !1,
      ig = !1,
      dg = 0,
      mg = null,
      Og = !1,
      Rg = null,
      ug = null;
    const Zg = new AB.b(new zP.b);
    let Sg = "",
      rg = null;
    const Ig = new class {
      constructor(ee) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ee
      }
      get watching() {
        return null !== this.game
      }
      joined(ee) {
        this.firstSeen ? ee !== this.game && (this.game = null) : null !== ee && (this.firstSeen = !0, this.game = ee)
      }
      frame(ee, Me) {
        const Pe = this.game;
        return null === Pe ? null : ee === Pe ? (this.game = null, null) : function(ee) {
          const Me = aP.Q.PlayerBound | aP.U.PlayerChunk;
          return (ee & Me) === Me
        }(Me) ? (this.game = null, Pe) : null
      }
    }(aB.f);
    let Dg = null,
      bg = !1;
    const vg = new class {
      constructor(ee) {
        this.cU = ee, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.Gg = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(ee, Me, Pe) {
        (0, FP.b)(ee) && (this.lossPending = !1);
        const Be = Pe - this.lastFrameMs;
        this.lastFrameMs = Pe, this.lossPending && Me && (0, FP.d)(ee) ? (null === this.undrawnSinceMs || Be > 1e3) && (this.undrawnSinceMs = Pe) : this.undrawnSinceMs = null, this.show(this.Gg || null !== this.undrawnSinceMs && Pe - this.undrawnSinceMs >= 2e3)
      }
      hold(ee) {
        this.Gg = ee, this.show(ee || this.shown)
      }
      stop() {
        this.Gg = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(ee) {
        ee !== this.shown && (this.shown = ee, this.cU(ee))
      }
    }((ee => {
      Fe.i.cU(de.n, ee)
    }));
    let ng = !1;
    const Ag = new class {
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iP.l;
          this.cU = ee, this.hidden = Me, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(ee) {
          this.end(), this.countdown = new iP.e(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !ee()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var ee;
          null === (ee = this.countdown) || void 0 === ee || ee.stop(), this.countdown = null, this.show(null)
        }
        show(ee) {
          ee !== this.stuck && (this.stuck = ee, this.cU(ee))
        }
      }((ee => {
        Fe.i.cU(de.e, ee)
      })),
      ag = new class {
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.BK = ee, this.now = Me, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ee, Me) {
          this.watched.has(ee) || (this.watched.add(ee), ee.addEventListener("webglcontextlost", (() => {
            Me() && this.contextLost()
          })), ee.addEventListener("webglcontextrestored", (() => {
            Me() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ee, Me) {
          (0, FP.d)(ee) && Me && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ee) {
          const Me = this.lastRestore;
          return null !== Me && ee - Me.atMs < 3e4 ? Me : null
        }
        contextRestored() {
          const ee = this.take();
          if (null === ee) this.lastRestore = null;
          else {
            var Me, Pe;
            const Be = this.unheldRestore(ee.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Me = null === Be || void 0 === Be ? void 0 : Be.firstLostAtMs) && void 0 !== Me ? Me : ee.lostAtMs,
              asked: null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.asked) && void 0 !== Pe && Pe || ee.asked
            };
            const fe = ee.asked ? "restore_context" : "natural";
            this.BK(`webgl_restored_${fe}_${ee.delay}`, `WebGL2 context restored (${fe}, wasm)`)
          }
        }
        gaveUp() {
          const ee = this.take();
          if (null !== ee) {
            var Me;
            const Pe = this.unheldRestore(ee.lostAtMs),
              Be = null === Pe ? ee.delay : (0, gP.f)(this.now() - Pe.firstLostAtMs),
              fe = ee.asked || null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.asked) && void 0 !== Me && Me ? "restore_tried" : "restore_untried";
            this.BK(`webgl_rejoin_${fe}_${Be}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ee = this.lostAtMs;
          return null === ee ? null : (this.lostAtMs = null, {
            lostAtMs: ee,
            delay: (0, gP.f)(this.now() - ee),
            asked: this.asked
          })
        }
      }(KB.reportRenderRecovery),
      og = new class {
        constructor(ee) {
          var Me, Pe, Be, fe;
          this.deps = ee, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Me = ee.storage) && void 0 !== Me ? Me : KP.l, this.now = null !== (Pe = ee.now) && void 0 !== Pe ? Pe : performance.now.bind(performance), this.wallNow = null !== (Be = ee.wallNow) && void 0 !== Be ? Be : Date.now, this.setTimer = null !== (fe = ee.setTimer) && void 0 !== fe ? fe : (ee, Me) => {
            setTimeout(ee, Me)
          }
        }
        watch(ee, Me) {
          this.watched.has(ee) || (this.watched.add(ee), ee.addEventListener("webglcontextlost", (() => {
            Me() && this.lost()
          })), ee.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const ee = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = ee, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = ee, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const ee = this.now(),
            Me = ++this.generation;
          this.setTimer((() => {
            Me === this.generation && this.end("restored", ee)
          }), 3e4)
        }
        reload(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Me ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ee();
          this.heldReload = ee, this.deps.hold(!0);
          const Pe = ++this.generation,
            Be = () => this.lastLostAtMs + fP.b + 5e3,
            fe = () => {
              this.setTimer(Ee, Math.max(0, Math.min(5e3, Be() - this.now())))
            },
            Ee = () => {
              Pe === this.generation && (this.deps.probe() ? this.release("cleared_reload", ee) : this.now() >= Be() ? this.release("gave_up", ee) : fe())
            };
          fe()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const Me = (0, UP.d)(this.storage);
          null !== Me && this.writeMarker(ee ? {
            lostAt: Me.lostAt
          } : {
            ...Me,
            leftAt: this.wallNow()
          })
        }
        release(ee, Me) {
          this.end(ee), Me()
        }
        end(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const Pe = this.firstLostAtMs;
          if (this.clear(), null !== Pe) {
            const {
              code: Be,
              message: fe
            } = (0, UP.h)(ee, Me - Pe);
            this.deps.BK(Be, fe)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(UP.b)
        }
        writeMarker(ee) {
          this.storage.setItem(UP.b, ee)
        }
      }({
        BK: KB.reportRenderRecovery,
        probe: () => kP("rust_webgl1" === (0, nE.C)()),
        hold: ee => {
          vg.hold(ee)
        }
      });
    let wg = !1,
      Jg = !0,
      Xg = null,
      lg = !1,
      Gg = !1;

    function Vg() {
      if (null === Eg) return null;
      const {
        canvas: ee,
        element: Me,
        backend: Pe
      } = Eg, Be = {
        canvas: Me,
        renderer: ZP.e[Pe]
      };
      return ee === Me ? Be : {
        ...Be,
        contextEvents: ee,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ee
      }
    }

    function yg() {
      return iQ ??= Promise.all([Pe.e(177), Pe.e(95), Pe.e(236), Pe.e(256), Pe.e(160), Pe.e(159), Pe.e(98), Pe.e(97), Pe.e(235), Pe.e(53), Pe.e(258), Pe.e(76)]).then((() => Pe(54928))).then((ee => (kQ = ee, Object.assign(globalThis, {
        bloxdPreviewPage: ee.pagePreviews()
      }), ee)), (ee => {
        throw iQ = null, ee
      })), iQ
    }

    function Lg() {
      return KQ ??= Pe.e(74).then((() => Pe(56291))).catch((ee => {
        throw KQ = null, new He.b(ee)
      })), KQ
    }
    class Cg {
      constructor() {
        this.host = null
      }
      open(ee) {
        return null !== this.host ? ee(this.host) : yg().then((Me => (this.host ??= new Me.WasmPreviewHost(Me.pagePreviews()), ee(this.host))))
      }
      openMob(ee) {
        return this.open((Me => Me.openMob(ee)))
      }
      openPet(ee) {
        return this.open((Me => Me.openPet(ee)))
      }
      openMobLineup(ee) {
        return this.open((Me => Me.openMobLineup(ee)))
      }
      openCharacter(ee, Me) {
        return this.open((Pe => Pe.openCharacter(ee, Me)))
      }
    }

    function Wg() {
      UQ || (UQ = !0, SE.j.setHost(new Cg), (0, mB.o)(), OE.f.setFollower(tU), Object.assign(globalThis, {
        bloxdPreviews: SE.j
      }))
    }

    function Yg() {
      yg().then((ee => {
        ee.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Tg() {
      let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (gQ) return;
      gQ = !0, wg = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Jg = !wg, console.info(`${YN} starting`), FQ || (FQ = !0, (0, de.jb)(new OP(kU, SU, Vg)), (0, ke.n)(new RP), (0, de.hb)(new uP((() => performance.now() - BF))), (0, de.Z)()), wg && Fe.i.subscribe("appManagerUpdated|gameState", KU), Wg(), (0, KB.setCrashScreen)(VK), (0, EE.h)(), (0, eP.l)();
      let Me = null;
      try {
        Me = yN("ld8scpe1uzf", (() => {
          var ee, Me;
          return null !== (ee = null === (Me = AQ) || void 0 === Me ? void 0 : Me.ws) && void 0 !== ee ? ee : null
        }), ee, "jutdkcnvgx")
      } catch (fe) {
        console.error(`${YN} probes`, fe)
      }
      const Be = function() {
        const ee = (0, Gf.k)(),
          Me = (0, Gf.g)();
        let Pe = !1;
        return Be => {
          ee && !Pe && (Pe = !0, (0, KB.reportStaleBuildReload)(ee, Me, Be))
        }
      }();
      MK(), wg || function() {
        const ee = function(ee) {
          var Me;
          const Pe = new URLSearchParams(ee),
            Be = Pe.get("game");
          return Be ? {
            game: Be,
            lobby: null !== (Me = Pe.get("lobby")) && void 0 !== Me ? Me : null
          } : null
        }(window.location.search);
        if (ee) return (0, wM.m)(ee.game) && MK().request(), void qg(ee.game, ee.lobby);
        const Me = new URLSearchParams(window.location.search).get("ws");
        if (!Me) return;
        DQ.then((ee => {
          ee && async function(ee, Me) {
            try {
              await (0, He.g)(ee), vF = vU(new WebSocket(Me)), null !== vF && RE.d.setGame(null), xg()
            } catch (fe) {
              console.error(`${YN} ?ws=${Me} did not attach`, fe)
            }
          }(ee, Me)
        }))
      }(), async function(ee) {
        var Me, Be, Ee, Ne, Qe, ge;
        if ("undefined" === typeof WebAssembly) return YU("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const Ue = (0, nE.T)();
        let ke = await (0, nE.K)();
        if (xU(ke) && function() {
            const ee = Date.now();
            return !(0, TM.r)((0, TM.u)(), qU, ee, TM.e) && (0, TM.p)(qU, ee, TM.e)
          }()) {
          const ee = zU(ke, Ue),
            Me = await async function(ee) {
              let {
                decline: Me,
                detail: Pe,
                details: Be
              } = ee;
              console.warn(`${YN} ${Pe}: waiting for a WebGL context`);
              const fe = performance.now(),
                Ee = await wE({
                  sleep: (ee, Me) => (0, sM.b)(ee, Me).catch((() => {})),
                  repick: async () => {
                    const ee = await (0, nE.W)();
                    return xU(ee) ? null : {
                      ki: ee
                    }
                  },
                  showScreen: ee => {
                    const Pe = (0, DM.i)("blockedAfterLoss" === Me ? "graphicsLost" : "noContext");
                    return AM({
                      ...Pe,
                      cancel: wg ? Pe.cancel : null
                    }, ee)
                  }
                }),
                Ne = String(Math.round(performance.now() - fe));
              if (null === Ee.picked) {
                const ee = Ee.gaveUp ? "waited" : "left";
                return (0, KB.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: Ee.tries,
                  detail: `${Pe}; ${ee}`,
                  details: {
                    ...Be,
                    waitedMs: Ne
                  }
                }), Ee.gaveUp ? {
                  gaveUp: !0
                } : ((0, KM.i)("/"), null)
              }
              const {
                ki: Qe
              } = Ee.picked;
              if (!(0, TP.p)(Qe)) {
                var Fe;
                const ee = null !== (Fe = null === Qe || void 0 === Qe ? void 0 : Qe.backend) && void 0 !== Fe ? Fe : "none";
                (0, KB.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: Ee.tries,
                  detail: Pe,
                  details: {
                    ...Be,
                    backend: ee,
                    waitedMs: Ne
                  }
                }), null !== Qe && (0, nE.Q)(Qe.backend)
              }
              return Ee.picked
            }(ee);
          if (null === Me) return null;
          if ("gaveUp" in Me) return (0, KB.setCrashBackend)("unsupported"), YU("browser", ee.decline, ee.detail, {
            ...ee.details,
            afterWait: "true"
          }), null;
          ke = Me.ki
        }
        const ie = await async function(ee, Me) {
          const Pe = (0, TP.p)(ee) ? zU(ee, Me) : null;
          if (null === Pe || void 0 === Pe || !Pe.retries) return ee;
          console.warn(`${YN} ${Pe.detail}: picking again in ${TU} ms`), await new Promise((ee => {
            setTimeout(ee, TU)
          }));
          const Be = await (0, nE.W)();
          if (!(0, TP.p)(Be)) {
            var fe;
            (0, KB.reportNoBackendRetry)("reprobed", Pe.decline, Pe.detail, {
              ...Pe.details,
              backend: null !== (fe = null === Be || void 0 === Be ? void 0 : Be.backend) && void 0 !== fe ? fe : "none"
            }), null !== Be && (0, nE.Q)(Be.backend)
          }
          return Be
        }(ke, Ue);
        if ((0, KB.setCrashBackend)((0, TP.p)(ie) ? "unsupported" : null !== (Me = null === ie || void 0 === ie ? void 0 : ie.backend) && void 0 !== Me ? Me : "none"), (0, TP.p)(ie)) return function(ee) {
          let {
            decline: Me,
            detail: Pe,
            details: Be,
            retries: fe
          } = ee;
          if (fe && (0, YM.q)()) return (0, KB.reportNoBackendRetry)("reload", Me, Pe, Be), void pU(`${Pe}, again after ${TU} ms`);
          YU("browser", Me, Pe, fe ? {
            ...Be,
            afterReload: String(YM.A)
          } : Be)
        }(zU(ie, Ue)), null;
        if ((0, WB.o)("render")) try {
          const {
            startRenderDebug: ee
          } = await Promise.all([Pe.e(95), Pe.e(60)]).then((() => Pe(5757)));
          ee(ie)
        } catch (nM) {
          console.warn("The render debug topic didn't load", nM)
        }
        if ((0, WB.o)("renderlite")) try {
          const {
            startRenderLite: ee
          } = await Promise.all([Pe.e(319), Pe.e(61)]).then((() => Pe(56301)));
          Fg = ee(ie)
        } catch (nM) {
          console.warn("The renderlite debug topic didn't load", nM)
        }
        if ((0, WB.o)("stall")) try {
          const {
            startStallDebug: ee
          } = await Pe.e(69).then((() => Pe(56304)));
          gg = ee()
        } catch (nM) {
          console.warn("The stall debug topic didn't load", nM)
        }
        if ((0, WB.o)("renderprobe")) try {
          const {
            startRenderProbe: ee
          } = await Pe.e(62).then((() => Pe(56311)));
          ee(ie)
        } catch (nM) {
          console.warn("The renderprobe debug topic didn't load", nM)
        }
        if ("webgl" === (null === ie || void 0 === ie ? void 0 : ie.backend) && wg && "address" !== YM.v.reason) {
          const ee = (0, Jf.e)(ie);
          null !== ee && (0, xM.i)(ee)
        }
        const me = null !== (Be = null === ie || void 0 === ie ? void 0 : ie.backend) && void 0 !== Be ? Be : null;
        jF.adapter = null !== (Ee = null === ie || void 0 === ie ? void 0 : ie.adapter) && void 0 !== Ee ? Ee : null, jF.boundAtMs = null, jF.indirectHangs = null, jF.restoresSkipped = null;
        const Oe = !(0, TP.eb)();
        null === ie || (0, TP.F)(ie.reason) || console.info(`${YN} drawing with ${ie.backend}: ${ie.reason}`);
        const Re = (0, nE.z)();
        ae("previews"), bQ(!0), (0, He.o)((ee => {
          try {
            null !== me && (Mg = ee.startSkyFeed, sU(), function(ee) {
              var Me, Pe;
              hF = ee.rasterText, AF = ee.setTextLocalPlayer, ee.setTextLocalPlayer(null !== (Me = null === (Pe = nF) || void 0 === Pe ? void 0 : Pe.info.playerDbId) && void 0 !== Me ? Me : null), tF = ee.drainTextRerasters, eg = ee.loadTextIcons, ee.warmText((() => kg)), ee.textChanged(), kg && setTimeout(eg, 0)
            }(ee), Pg = ee.startShellAnalytics, QK())
          } finally {
            Gg || (Ug = ee.followMenuPrefs({
              setSoundPrefs: IU,
              setEnvPrefs: DU,
              setUiPrefs: rU,
              setLookPrefs: bU
            }))
          }
        })), (0, He.i)(uQ).catch((ee => {
          console.warn(`${YN} the game code did not load: a join asks again`, ee)
        }));
        const ue = (0, nE.i)(ie);
        let Ze, Se;
        ue.catch((() => {}));
        const Ie = (0, DB.b)();
        "loading" === (0, lM.z)() && (we(), ae("load"));
        try {
          const ee = null === me ? null : await (await yg()).pagePreviews().beginSession();
          Ze = function(ee) {
              const Me = null !== ee && void 0 !== ee ? ee : document.createElement("canvas");
              Me.id = "wasm-game-canvas", (0, LE.h)();
              const Pe = (0, mP.d)(),
                Be = (0, mP.e)(Pe);
              Me.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, yE.f)(Me, Be), (0, mP.b)(Me, Pe), Me.width = Be.bufferWidth, Me.height = Be.bufferHeight;
              const fe = document.createElement("div");
              return fe.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", fe.append(Me), iU(fe, Jg), Xg = fe, document.body.append(fe), Me
            }(ee), Se = cB(Ze, Ie, "webgl" === me, null === ee && null === (0, nE.G)()), ag.watch(Se, XK), og.watch(Se, XK),
            function(ee) {
              if (WK.has(ee)) return;
              WK.add(ee), ee.addEventListener("webglcontextlost", (() => {
                var ee;
                const Me = null !== SF && AK(),
                  Pe = null === (ee = window.bloxdRenderDebug) || void 0 === ee ? void 0 : ee.vaos;
                setTimeout((() => {
                  var ee, Be, fe, Ee, Ne;
                  null === (ee = Fg) || void 0 === ee || ee.glContextLost(Me, Pe, null !== (Be = null !== (fe = !1 === (null === (Ee = dQ) || void 0 === Ee ? void 0 : Ee.isStopped) ? dQ.addDistanceInUse() : null) && void 0 !== fe ? fe : null === (Ne = CK()) || void 0 === Ne ? void 0 : Ne.horizontal) && void 0 !== Be ? Be : null)
                }), 0)
              }))
            }(Se)
        } catch (fe) {
          return Je("fetch"), await ek({
            site: zN,
            error: fe
          }, (() => {
            (0, KB.showUnsupported)((0, DM.p)("fetch"), sE.g.fetch, `the previews did not load: ${String(fe)}`)
          })), null
        }
        let De;
        we(), ae("loading" === (0, lM.z)() ? "load" : "build");
        try {
          De = await ue
        } catch (fe) {
          return Je("fetch"), await ek({
            site: zN,
            error: fe
          }, (() => {
            (0, KB.showUnsupported)((0, DM.p)("fetch"), sE.g.fetch, `the ${null!==me&&void 0!==me?me:"client"} build did not load: ${String(fe)}`)
          })), null
        }
        const be = (0, nE.e)(),
          ve = !be && !0 !== KP.l.getItem(TN),
          ne = !be && "loading" === (0, lM.z)();
        ae("load"), await (0, AE.e)(De, {
          reloadFailedDownload: ve
        }), ne && !(0, lM.V)() && await (0, AE.e)(De, {
          reloadFailedDownload: ve
        });
        let Ae = !1,
          Xe = !1;
        const le = (0, lM.o)();
        if (!(0, lM.V)() && ("compile" === le || "instantiate" === le) && (0, lM.Q)()) {
          const ee = (0, lM.i)();
          console.warn(`${YN} the wasm client did not ${le} here (${ee}): loading it again`);
          const Me = await async function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aE,
              Pe = !1,
              Be = 0;
            for (const fe of Me) {
              if (!ee.retryable()) break;
              if (ee.outOfMemory() && (Pe = !0, "spent" === ee.stepDownMemory())) return {
                recovered: !1,
                tries: Be,
                outOfMemory: Pe,
                spent: !0
              };
              if (await ee.sleep(fe), Be++, await ee.retry()) return {
                recovered: !0,
                tries: Be,
                outOfMemory: Pe,
                spent: !1
              }
            }
            return Pe ||= ee.outOfMemory(), {
              recovered: !1,
              tries: Be,
              outOfMemory: Pe,
              spent: !1
            }
          }({
            sleep: ee => (0, sM.b)(ee),
            outOfMemory: () => (0, wP.b)((0, lM.m)()),
            retryable: lM.Q,
            stepDownMemory: () => "instantiate" !== (0, lM.o)() || !cU() || (0, QB.s)() ? "none" : "halve" === (0, QB.o)() ? "halved" : "spent",
            retry: AE.i
          });
          Ae = Me.outOfMemory, Xe = Me.spent;
          const {
            tries: Pe,
            recovered: Be
          } = Me, fe = Be ? ee : (0, lM.i)();
          (0, KB.reportLoadRecovery)({
            step: "load",
            stage: le,
            oom: Ae,
            outcome: Be ? "recovered" : "gaveUp",
            tries: Pe,
            detail: fe
          })
        }
        re ??= performance.now();
        const Ge = ZQ;
        if (!(0, lM.V)()) {
          (0, lM.S)() && "compile" !== le && "instantiate" !== le && KP.l.setItem(TN, !0);
          const ee = (0, lM.o)();
          if (Je("instantiate" === ee || null === ee ? `instantiate_${oe((0,lM.m)())}` : ee), "call" === ee) GK({
            site: HP.H,
            error: (0, lM.m)(),
            header: null
          }, Ge);
          else {
            const Me = null !== ee && void 0 !== ee ? ee : "instantiate",
              Pe = () => {
                (0, KB.showUnsupported)((0, DM.p)(Me), sE.g[Me], (0, lM.i)())
              },
              Be = "compile" === le || "instantiate" === le ? le : ee;
            if ("compile" === Be || "instantiate" === Be) {
              const ee = Ae || (0, wP.b)((0, lM.m)());
              if (wg && (ee && cU() ? !Xe && "spent" !== (0, QB.o)(Date.now(), !0) : (0, YM.q)())) {
                const Me = (0, lM.i)();
                return (0, KB.reportLoadReload)((0, DM.p)(Be), sE.g[Be], Me), pU(`the wasm client ${ee?"ran out of memory to":"did not"} ${Be} here (${Me})`), null
              }(0, KB.showUnsupported)(ee ? "memory" : (0, DM.p)(Be), sE.g[Be], (0, lM.i)())
            } else if ("fetch" === Me) {
              const ee = [De.url().href, CM.f.url().href];
              await ek({
                site: zN,
                error: (0, lM.i)(),
                urls: ee
              }, (() => {
                Pe()
              }))
            } else Pe()
          }
          return null
        }(0, VM.I)(De.url()) && (0, KB.reportUnstreamedCoreLoad)();
        const Ve = (0, lM.C)();
        let ye, Le = Ge;
        ae("core");
        try {
          Le = {
            ...Ge,
            wasm: Ve.CK()
          };
          const {
            hO: ee
          } = De.bindings, Me = ee.REe();
          if (Me !== AP.u) return Je("core_other"), GK({
            site: HP.e,
            error: `core ABI ${Me}, page ABI ${AP.u}`,
            header: null
          }, Le), null;
          const [Pe, Be] = (0, AP.je)();
          ye = new ee(Pe, Be)
        } catch (fe) {
          return Je(`core_${oe(fe)}`), GK({
            site: HP.e,
            error: fe,
            header: null
          }, Le), null
        }
        Je("ok"), ZQ = Le, SQ = De.bindings;
        const Ce = new HP.l(ye, lM.v, {
          onCrash: ee => {
            var Me;
            null === (Me = Fg) || void 0 === Me || Me.crashed(ee),
              function(ee, Me, Pe, Be) {
                if ("webgpu" !== Me || (0, nE.b)()) return !1;
                const fe = function(ee) {
                  if (ee.site === HP.h && (0, TP.r)(ee.error)) return "frames_refused";
                  return ee.site === xN && (0, TP.u)(ee.error) ? "start_failed" : null
                }(ee);
                if (null === fe) return !1;
                if (null !== (0, TP.db)(fe, Be, (0, xP.e)(ee.error))) return (0, KB.countRenderLost)(fe, ee.error, jF), !1;
                return fP.E.reloaded(null, !1), (0, KB.reportRenderReload)("webgpu", "start_failed" === fe ? 0 : 1, Pe, {
                  cause: fe,
                  error: ee.error,
                  context: jF,
                  session: YK(null)
                }), dK(), !0
              }(ee, me, Le, Oe) || GK(ee, Le)
          },
          onNetEvent: KK,
          onReconnectGrace: LU,
          onJoinPreloadEnded: yU,
          onCoreErrors: (ee, Me) => {
            var Pe, Be;
            ee.some((ee => {
              let {
                code: Me
              } = ee;
              return Me === AP.B.RenderDeviceLost
            })) && ((0, nE.v)(), (0, EP.h)(), vg.deviceLost(), "webgpu" === me && ((0, xP.f)(sF), fP.E.lost())), null === (Pe = Fg) || void 0 === Pe || Pe.coreErrors(ee);
            const fe = () => {
              (0, KB.reportCoreErrors)(ee, Me, Le, ((ee, Me) => {
                var Pe;
                return ee === AP.B.EnvUnknownSky ? (0, KB.unknownSkyWords)(HM.e.get("skyBox")) : ee === AP.B.RenderDeviceLost ? (0, KB.deviceLossWords)(Me, jF.boundAtMs) : null === (Pe = sF) || void 0 === Pe ? void 0 : Pe.uEe(ee, Me)
              }))
            };
            ee.some((ee => {
              let {
                code: Me
              } = ee;
              return Me === AP.B.EnvUnknownSky
            })) ? queueMicrotask(fe) : fe(), null === (Be = sQ) || void 0 === Be || Be.coreErrors(ee)
          },
          onRenderReload: (ee, Me, Pe) => {
            ! function(ee, Me, Pe, Be, fe, Ee) {
              var Ne;
              if ((0, nE.b)()) return;
              const Qe = Me === AP.Mc.WEBGPU,
                Fe = Be === AP.Mc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                ge = Be === AP.Mc.RESTORE_LOST,
                Ue = Qe && (0, fP.o)(jF.adapter, Pe, "lost" === Fe, ge),
                ke = (0, xP.m)(sF);
              null === (Ne = Fg) || void 0 === Ne || Ne.reload(Qe, Pe, Fe, null === ke || void 0 === ke ? void 0 : ke.message);
              const ie = Qe ? (0, TP.db)(Fe, fe, ke) : null;
              if (null !== ie) {
                (0, KB.countRenderLost)(Fe, ke, jF);
                const Me = void 0 === ke ? "" : ` (${ke.message})`;
                return void ee.crash(KB.RENDER_RELOAD_SITE, new Error(`${(0,KB.renderReloadMessage)("webgpu",Fe,Pe)} and ${ie}${Me}`))
              }
              const de = Qe ? "webgpu" : "webgl1" === Ee ? "webgl1" : "webgl";
              "lost" === Fe && (0, nE.v)();
              if (!Qe) {
                if (ag.gaveUp(), !(0, YM.q)()) {
                  (0, KB.countRenderLost)(Fe, ke, jF);
                  const Me = void 0 === ke ? "" : ` (${ke.message})`;
                  return void ee.crash(KB.RENDER_RELOAD_SITE, new KB.GraphicsLostError(`${(0,KB.renderReloadMessage)(de,Fe,Pe)} and ${YM.f}${Me}`))
                }
                console.warn(`${YN} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, KB.reportRenderReload)(de, Pe, ZQ, {
                from: "game",
                cause: Fe,
                restoreLost: ge,
                adapterRemembered: Ue,
                error: ke,
                context: jF,
                session: YK(ee.sunShadowsHeld())
              }), (0, nE.p)();
              const me = (0, Ke.f)();
              let Oe = !1;
              const Re = () => {
                Oe || (Oe = !0, Qe && "lost" !== Fe ? dK() : og.reload(dK, Qe))
              };
              let ue = null;
              const Ze = (0, Ke.q)((() => {
                null !== ue && clearTimeout(ue), me ? setTimeout(Re, iK) : Re()
              }));
              !Oe && me && (ue = setTimeout((() => {
                Ze(), Re()
              }), kK))
            }(Ce, ee, Me, Pe, Oe, me)
          },
          onEnvEvent: ee => {
            var Me;
            ee.kind === AP.Q.SkyImages ? null === (Me = qQ) || void 0 === Me || Me.onEvent(ee.payload) : ee.kind === AP.Q.EnvLighting && (zQ = 1 === ee.payload[0])
          },
          onImages: ee => {
            var Me;
            null === (Me = pQ) || void 0 === Me || Me.onEvent(ee)
          },
          onModelRequest: ee => {
            var Me;
            null === (Me = TQ) || void 0 === Me || Me.request(ee)
          },
          onModelTaken: (ee, Me) => {
            var Pe;
            null === (Pe = TQ) || void 0 === Pe || Pe.taken(ee, Me)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ee, Me) {
                const Pe = RQ;
                if (null === Pe || ee.isStopped) return;
                Pe.restore((ee => {
                  (0, KB.reportTerrainTextureFailure)(ee, Me)
                })).then((Me => {
                  !1 !== Me || ee.isStopped ? !0 === Me && console.info(`${YN} terrain textures handed over again after the renderer lost them`) : console.warn(`${YN} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ce, Le)
            }))
          },
          onKeepAlive: ee => {
            const Me = null === SF ? void 0 : rF.get(SF);
            void 0 !== Me && zf(Me, ee)
          },
          onSends: () => {
            ! function(ee) {
              const Me = performance.now();
              if (ee.forEachNetOut(wK), nK(ee), (0, HP.Y)(ee, {
                  worldgen: oQ,
                  mesh: lQ
                }), null !== Ng) try {
                Ng.sendsWent(ee, Me, performance.now())
              } catch (fe) {
                UK(fe)
              }
            }(Ce)
          }
        }, "webgpu" === me);
        if (dQ = Ce, null === (Ne = dP.d.wasmNetReady) || void 0 === Ne || Ne.call(dP.d, (() => Ce.isStopped ? 0 : Ce.netKeptFrames)), null !== ee) {
          Ce.setAntiCheatProbes(XN(lM.v, ee.checks)), ee.watchHeld(GN.CoreFrame, (() => Ce.frame)), ee.watchHeld(GN.GlueFrame, (() => ye.frame));
          const Me = function(ee, Me) {
            const Pe = new lN(Me);
            let Be = !1;
            Pe.IK(ee.IK());
            const fe = (0, Hf.gb)((() => {
              Pe.IK(ee.IK())
            }), VN);
            let Ee = 6 * (0, Hf.W)() | 0;
            const Ne = () => {
              ++Ee < 6 || (Ee = 0, ee.checks.stackCheck() && (Be = !0))
            };
            (0, QN.h)(Ne);
            const Qe = () => {
              const Me = ee.checkPadCall();
              0 !== Me && Pe.setFlags(Me)
            };
            return (0, NN.k)(Qe), {
              onSend: Ne,
              beforeFrame: () => {
                Be && Pe.originStackHit() && (Be = !1)
              },
              onEvent: Me => {
                const Be = ee.checkEvent(Me);
                Pe.value(AP.f.ProbeUsedProp, ee.usedProp()), 0 !== Be && Pe.setFlags(Be)
              },
              stop: () => {
                (0, Hf.ib)(fe), (0, QN.e)(Ne), (0, NN.g)(Qe)
              }
            }
          }(ee, ((ee, Me, Pe) => {
            let Be = !1;
            return zK(Ce, (() => {
              Be = Ce.rings.input.writeRecord(AP.mb.AntiCheat, ee, Me, Pe, 0)
            })), Be
          }));
          Ce.isStopped ? Me.stop() : WQ = Me
        }
        NQ = (ee, Me, Pe) => Ce.rings.cmd.writeCmd(ee, Me, Pe), QQ = ee => Ce.rings.cmd.growForCmd(ee), iF = !1, sU(), (0, He.s)(Ce, {
          core: ye,
          memory: lM.v,
          staleOr: (ee, Me, Pe, Be) => ek({
            site: ee,
            error: Me
          }, Pe, Be),
          reportReplayFault: (ee, Me) => {
            (0, KB.reportReplayFault)(ee, Me, ZQ)
          },
          reportCameraFault: ee => {
            (0, KB.reportCameraDirectorFault)(ee, ZQ)
          },
          audio: uQ,
          options: HM.e,
          onNetEvent: KK,
          sessionInfo: ee => {
            var Me;
            return (null === (Me = nF) || void 0 === Me ? void 0 : Me.conn) === ee ? nF.info : null
          },
          onEventOverflow: gU,
          replayShaderPack: ee => {
            var Me;
            null === (Me = sQ) || void 0 === Me || Me.replay(ee)
          },
          hasPackModel: ee => {
            var Me, Pe;
            return null !== (null !== (Me = null === (Pe = hU()) || void 0 === Pe ? void 0 : Pe.modelUrl(ee)) && void 0 !== Me ? Me : null)
          },
          beforeWrite: () => (!gF && Ce.rings.net.cursor > 0 && RK(Ce, !1, "all"), !Ce.isStopped),
          beforeOp: () => (!gF && Ce.netWrittenSinceFrame > 0 && RK(Ce, !1, "budget"), !Ce.isStopped)
        }), (0, xe.D)({
          lockPointer: () => {
            if (!Pf(Ze)) return !1;
            try {
              Promise.resolve(Ze.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, IM.b)()
          },
          leaveGame: () => {
            FU()
          },
          canvas: () => Ze
        }), YQ = (0, xe.r)((() => {
          var ee;
          const Me = (0, He.e)();
          null === (ee = (0, He.k)()) || void 0 === ee || ee.followCursorAim(!0 === (null === Me || void 0 === Me ? void 0 : Me.isSessionLive) ? Me : null)
        })), RF && Ce.setUiPrefs(RF);
        uF && Ce.setEnvPrefs(uF);
        ZF && Ce.setLookPrefs(ZF);
        const We = lE ? GE(lE.preventMovement) : null;
        We && ZU(We);
        const Ye = (0, QB.j)(),
          Te = (0, QB.c)(Ce, Ye);
        LQ = Ye.basis, (0, bB.k)((0, OB.d)(null === Te ? null : (0, NB.r)(Te), (0, OB.i)())), yQ = Te;
        const qe = (0, yM.c)();
        let ze = 1 / 0,
          pe = !0,
          ce = Ye.shedFootprintBytes;
        const je = new fE.c(qe, (() => ye.iR()), (ee => {
          Ce.crash(HP.w, ee)
        }));
        GQ = je, VQ = je, (0, uB.j)(HK), null !== Te && je.setCeiling(Math.min((0, fE.l)(Te), ze, (0, QB.l)()));
        if (pe) {
          je.setShed((ee => {
            const Me = Ce.shedMemory("joinReserve" !== ee && "gcPressure" !== ee);
            return null !== Me && (null === yQ || Me < yQ) && (yQ = Me, (0, bB.k)((0, OB.d)((0, NB.r)(Me), (0, OB.i)()))), Me
          }), ((ee, Me, Pe) => {
            1 === Me ? (0, KB.reportMemoryShed)(ee, Pe, ZQ) : console.warn(`${YN} wasm memory: shed again (${ee}): shed ${Me}`, Pe.wasmMemoryShed)
          }), (() => Ce.addDistanceInUse()));
          const ee = (0, TP.Q)(Ve);
          je.setFootprint(new TE.d(ce, {
            storedChunks: () => ye.ZEe(),
            gpuBytes: () => {
              var Me;
              return null !== (Me = null === ee || void 0 === ee ? void 0 : ee.SEe()) && void 0 !== Me ? Me : 0
            },
            jsHeapBytes: TE.h,
            jsHeapFloorBytes: (0, TE.g)((0, rB.d)())
          })), (0, IB.j)("wasm", je, (() => {
            uQ.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          GQ === je && (je.refreshStats(), qK(je))
        })), document.addEventListener("visibilitychange", IK), window.addEventListener("pagehide", DK), window.addEventListener("pagehide", mK), window.addEventListener("pagehide", OK), !1;
        const [se, he] = (0, dB.e)();
        Kg = (0, OB.k)((ee => {
          const Me = (0, OB.s)(ee, (0, OB.i)());
          return Ce.setChunkAddDistance(Me.horizontal, Me.vertical)
        }), {
          horizontal: se,
          vertical: he
        }), Ce.setAmbientOcclusion(!0 !== KP.k.getItem("disableAmbientOcclusion")), Ce.setPoseLod(!0 !== KP.k.getItem(XM.Y)), Ce.setDebugLog(AP.I.Look, !0), Ce.setDebugLog(AP.I.CameraSet, !0), (0, HE.startLookDebug)("wasm", {
          look: () => Ce.takeDebugLog(AP.I.Look),
          cameraSets: () => Ce.takeDebugLog(AP.I.CameraSet)
        }), (0, WB.o)("remesh") && (Ce.setDebugLog(AP.I.Remesh, !0), te = () => Ce.takeDebugLog(AP.I.Remesh), jE = new cE((0, qE.k)(), te));
        var te;
        const eM = function(ee, Me, Pe, Be) {
          const fe = new rf,
            Ee = ee => KP.k.getItem(ee);
          fe.sync(Ee, Me), (0, QP.bb)();
          const Ne = (0, Fe.j)("customBindingsChanged", (() => {
            fe.sync(Ee, Me)
          }));
          (0, oB.o)(Me);
          const Qe = new Set,
            ge = (0, xe.r)((() => {
              var ee;
              Qe.size > 0 && vf() && !0 === (null === (ee = (0, He.e)()) || void 0 === ee ? void 0 : ee.localPlayerAlive()) && Fe.i.cU("usedKeyboard")
            })),
            Ue = Kf.e.heldSizer((() => (0, mP.l)(ee))),
            Ke = gf(ee, Me, {
              prevents: ee => fe.prevents(ee) && !(0, wB.D)(),
              keyPressed: ee => {
                fe.moves(ee) && (Qe.add(ee), vf() ? Fe.i.cU("usedKeyboard") : aB.f && (0, kM.i)(kM.d.get("gameState")) && !(0, wB.v)() && Fe.i.cU(de.J))
              },
              keyReleased: ee => {
                Qe.delete(ee)
              },
              keysReleased: () => {
                Qe.clear()
              },
              resized: () => {
                Df.g.measure(ee.getBoundingClientRect()), (0, kf.k)()
              },
              sizeCanvas: Ue,
              watchRenderScale: Me => {
                const Pe = (0, mP.p)(ee, Me),
                  Be = Kf.e.onRelease(Me),
                  fe = Uf.c.onRelease(Me);
                return () => {
                  Pe(), Be(), fe()
                }
              },
              coverHeld: () => Uf.c.isHeld(),
              touchStarting: () => {
                Df.g.measure(ee.getBoundingClientRect())
              },
              viewShown: Pe,
              touchUiShown: () => kM.d.get("isTouchScreen"),
              ctrlCombosAreGames: vf,
              inspect: (ee, Me, Pe) => {
                fe.checks(Me, Pe) && Be(ee)
              },
              canLock: () => Pf(ee)
            }),
            ke = (0, hP.d)(Me);
          return () => {
            Ne(), ge(), (0, oB.o)(null), ke(), Ke()
          }
        }(Ze, ((ee, Me, Pe, Be, fe) => {
          zK(Ce, (() => {
            Ce.rings.input.writeRecord(ee, Me, Pe, Be, fe)
          })), !UF && (0, wf.d)(ee, fe) && (0, wf.c)((() => {
            dQ !== Ce || Gg || Ce.isStopped || !aK() || RK(Ce, !1, "budget", !1)
          }))
        }), (() => Jg), (ee => {
          var Me;
          null === (Me = WQ) || void 0 === Me || Me.onEvent(ee)
        }));
        if (Ce.isStopped) return eM(), null;
        aQ = eM;
        const MM = () => !Ce.isStopped && !lg;
        if (Ce.isStopped) return null;
        (0, lM.Z)((() => {
          "call" === (0, lM.o)() && Ce.crash(HP.H, (0, lM.m)())
        }));
        const PM = (0, HP._)(Ce.rings.worker, (() => {
          RK(Ce, !1, document.hidden ? "all" : "budget")
        }));
        oQ = function(ee, Me, Pe) {
          return pK().then((ee => {
            let {
              prefetchWorldgenWorker: Me
            } = ee;
            Me()
          }), (() => {})), new PN({
            module: (0, lM.x)(),
            decodeSettings: ee => {
              const Me = (0, He.k)();
              if (null === Me) throw new Error("no game code to decode the world-gen seed with");
              return Me.decodeMapSettings(ee)
            },
            loadWorker: cK,
            onMapWithoutWorldgen: () => {
              jK((ee => {
                let {
                  stopWorldgenWorkerPrefetch: Me
                } = ee;
                Me()
              }))
            },
            onLoadFailed: ee => {
              (0, KB.reportWorldgenLoadFailure)(ee, ZQ)
            },
            onWorkerLost: (ee, Me) => {
              !async function(ee, Me, Pe) {
                const Be = ee === tE || ee.startsWith(eN);
                if (!Be || Me) return void Pe.BK(Be);
                const fe = () => {
                  Pe.BK(!0)
                };
                let Ee;
                try {
                  Ee = await Pe.scriptUrl()
                } catch {
                  return void fe()
                }
                await Pe.staleOr({
                  site: HP.R,
                  error: new Error(`a world-gen worker's load failed (${ee}): ${Ee}`),
                  urls: [Ee]
                }, fe)
              }(ee, Me, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ee
                  } = await pK();
                  return ee()
                },
                staleOr: (ee, Me) => ek(ee, Me, {
                  stillWanted: Pe
                }),
                BK: Me => {
                  (0, KB.reportWorldgenWorkerLost)(ee, Me, ZQ, {
                    build: (0, Gf.g)(),
                    ageMs: (0, RB.C)()
                  })
                }
              })
            },
            onStartTimeout: ee => {
              (0, KB.reportWorkerStartTimeout)(HP.R, ee, ZQ)
            },
            onGaveUp: ee => {
              (0, KB.reportWorldgenGaveUp)(ee, ZQ)
            },
            onMemoryStats: ee => {
              var Me;
              null === (Me = GQ) || void 0 === Me || Me.noteWorldgen(ee)
            },
            onMemoryGone: () => {
              var ee;
              null === (ee = GQ) || void 0 === ee || ee.worldgenGone()
            },
            write: (Pe, Be, fe, Ee, Ne) => {
              zK(ee, (() => {
                ee.rings.worker.writeWorkerRecord(Pe, Be, fe, 0, Ee, Ne) || ee.crash(HP.R, `a world-gen record of kind ${Be} did not fit the worker-in ring`)
              })), Me()
            }
          })
        }(Ce, PM, MM), lQ = function(ee, Me) {
          return new PE({
            module: (0, lM.x)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ee
              }, Me] = await Promise.all([Pe.e(52).then((() => Pe(56352))), Promise.resolve().then((() => Pe(105))).then((ee => {
                let {
                  isMobile: Me
                } = ee;
                return Me()
              }), (() => !1))]);
              return {
                create: ee,
                count: (0, tM.g)(Me),
                maxKeptLightStates: Me || (0, hM.i)() ? 1 : void 0
              }
            },
            write: (Pe, Be, fe, Ee, Ne, Qe) => {
              (0, kf.h)(), zK(ee, (() => {
                ee.rings.worker.writeWorkerRecord(Pe, Be, fe, Ee, Ne, Qe) || ee.crash(HP.A, `a meshing record of kind ${Be} did not fit the worker-in ring`)
              })), Me()
            },
            onWorkerLost: ee => {
              (0, KB.reportWorkerLost)(HP.A, ee, ZQ)
            },
            onLightFault: (ee, Me) => {
              (0, KB.reportLightFault)(ee, Me, ZQ)
            },
            onStartTimeout: ee => {
              (0, KB.reportWorkerStartTimeout)(HP.A, ee, ZQ)
            },
            onMemoryStats: (ee, Me) => {
              var Pe;
              null === (Pe = GQ) || void 0 === Pe || Pe.noteMeshWorker(ee, Me)
            },
            onMemoryGone: ee => {
              var Me;
              null === (Me = GQ) || void 0 === Me || Me.meshWorkerGone(ee)
            },
            fail: (Me, Pe) => {
              const Be = () => {
                ee.crash(HP.A, void 0 === Pe ? Me : new Error(Me, {
                  cause: Pe
                }))
              };
              void 0 !== Pe ? ek({
                site: HP.A,
                error: Pe
              }, Be) : Be()
            }
          })
        }(Ce, PM), KU();
        const BM = (0, uE.q)(cM.clientSideServerUrls.staticUrl, {
            onTableFailed: ee => {
              ek({
                site: KB.MODEL_FEED_SITE,
                error: ee
              }, (() => {}), {
                stillWanted: MM
              })
            },
            packUrl: ee => {
              var Me, Pe;
              return null !== (Me = null === (Pe = hU()) || void 0 === Pe ? void 0 : Pe.modelUrl(ee)) && void 0 !== Me ? Me : null
            }
          }),
          fM = function(ee, Me, Pe) {
            const Be = Pe => {
              var Be, fe;
              return null !== (Be = null === (fe = Me()) || void 0 === fe ? void 0 : fe.drawnUrl(Pe)) && void 0 !== Be ? Be : ee.url(Pe)
            };
            return (0, OE.k)((0, NE.i)(Be), Pe)
          }(BM, (() => TQ), hU),
          EM = new NE.d(fM, (ee => {
            console.warn(`${YN} image ${ee.key.kind}:${ee.key.index}:${ee.key.word} failed`, ee.error)
          }));
        pQ = EM, cQ = new iE(Ce, fM, ((ee, Me) => {
          void 0 === Me ? console.warn(`${YN} ${ee}`) : eK(ee, Me)
        }));
        const NM = new mE.g(BM, function(ee, Me) {
          let Be = !1,
            fe = null,
            Ee = null;
          const Ne = {
              onUnavailable: (Pe, Be) => {
                Ee ??= ek({
                  site: KB.MODEL_POOL_SITE,
                  error: Pe,
                  urls: Be
                }, (() => {
                  (0, KB.reportModelPoolFailure)(Pe, ee)
                }), {
                  stillWanted: Me
                })
              },
              onWorkerLost: Me => {
                (0, KB.reportWorkerLost)(KB.MODEL_POOL_SITE, Me, ee)
              },
              onModuleRetry: (Me, Pe) => {
                (0, KB.reportModelsModuleRetry)(Me, Pe, ee)
              }
            },
            Qe = Pe.e(54).then((() => Pe(56358))).then((ee => {
              let {
                pageModelPool: Me
              } = ee;
              if (Be) return null;
              const Pe = Me(Ne);
              return fe = Pe.unlisten, xQ = Pe.pool, KU(), Pe.pool
            }), (ee => (Be || Ne.onUnavailable(ee, void 0), null)));
          return HQ = () => {
            var ee;
            Be = !0, null === (ee = fe) || void 0 === ee || ee(), xQ = null
          }, (ee, Me) => Qe.then((Pe => {
            var Be;
            return null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.build(ee, Me)) && void 0 !== Be ? Be : (0, ZE.r)(ee, "the model workers did not load")
          })).then((ee => null !== Ee && (0, ZE.j)(ee) ? Ee.then((() => ee)) : ee))
        }(Le, MM), (ee => {
          ee.startup ? (lK(), ek({
            site: KB.MODEL_FEED_SITE,
            error: ee.error,
            urls: "" === ee.url ? void 0 : [ee.url]
          }, (() => {
            (0, KB.reportModelFailure)(ee, Le)
          }))) : (0, KB.reportModelFailure)(ee, Le)
        }), {
          onWritten: (ee, Me) => {
            EM.glbWritten(ee, Me)
          },
          onTaken: (ee, Me) => {
            EM.glbTaken(ee, Me)
          },
          onPackFileFailed: (ee, Me) => {
            console.warn(`${YN} the texture pack's model file ${ee} failed: the shipped one loads`, Me)
          }
        });
        TQ = NM;
        const QM = new UE.h(Ce);
        RQ = QM, QM.swap((ee => {
          const Me = () => {
            (0, KB.reportTerrainTextureFailure)(ee, Le)
          };
          if (kg) return void Me();
          const Pe = () => !kg,
            Be = null === ee.url ? void 0 : [ee.url];
          ek({
            site: HP.N,
            error: ee.error,
            urls: Be
          }, Me, {
            stillWanted: Pe
          })
        })).then((ee => {
          null !== ee && (ee || Ce.isStopped || console.warn(`${YN} the core refused the terrain textures: terrain draws untextured`), MF(Ce))
        }));
        const FM = new vP(Ce, ((ee, Me) => {
          console.warn(`${YN} ${ee}`, ...void 0 === Me ? [] : [Me])
        }));
        FM.feed(), null !== me && function(ee, Me, Be, fe, Ee, Ne) {
          let Qe = null,
            ge = null,
            Ue = !1;
          const Ke = {
            textures: null,
            stop: () => {
              var ee, Me;
              Ue = !0, null === (ee = ge) || void 0 === ee || ee(), null === (Me = Qe) || void 0 === Me || Me(), RE.d.setSettled(null), null !== SQ && Hg.clear(SQ)
            }
          };
          OQ = Ke, ge = MK().follow((ge => {
            null !== ge && Promise.all([Pe.e(246), Pe.e(57)]).then((() => Pe(56313))).then((Pe => {
              let {
                PackTextures: ke
              } = Pe;
              if (Ue || ee.isStopped) return;
              const ie = new ke({
                feed: ge,
                terrain: Me,
                backend: Be,
                stopped: () => ee.isStopped,
                landed: () => {
                  MF(ee)
                },
                packSwapped: () => {
                  (0, OE.i)(fe), Ne.feed((() => async function(ee) {
                    const Me = null === ee ? null : await ee.averageColours;
                    return null === Me ? nP() : bP(Me)
                  }(ie.assets))), (0, dE.l)(ie.files()), Ee.refresh().then((ee => {
                    null !== ee && console.info(`${YN} texture pack models: ${ee.resent} of ${ee.delivered} files written again, ${ee.refetched} refetched`)
                  }))
                },
                settled: (ee, Me, Pe) => {
                  var Be;
                  (RE.d.setSettled({
                    state: ee,
                    files: Me
                  }), function(ee, Me, Pe) {
                    const Be = null === ee.gameSource && (0, kB.g)(ee.pack);
                    if (null === Me) return;
                    const fe = (0, UB.j)(Me.error),
                      Ee = Be ? "settings" : Me.source;
                    Fe.i.cU(UB.e, {
                      failure: fe,
                      source: Ee,
                      pack: iB(ee)
                    }), (0, KB.reportTexturePackKeptOut)(Ee, fe, Me.error, Pe)
                  }(ee, Pe, ZQ), null === Pe) && function(ee) {
                    const Me = SQ;
                    null !== Me && Hg.apply(Me, ee).then((Me => {
                      Me && ee && console.info(`${YN} the texture pack's animations are in (${Object.keys(ee).length} files)`)
                    }))
                  }(null === (Be = ee.pack) || void 0 === Be ? void 0 : Be.animations)
                },
                settling: () => {
                  RE.d.setSettled(null)
                },
                warn: eK,
                maxTextureSize: () => Promise.resolve((0, TP.kb)(document.createElement("canvas")))
              });
              Ke.textures = ie, Qe = ie.start()
            }), (ee => {
              console.warn(`${YN} the texture pack's terrain didn't load: the built atlas stays`, ee)
            }))
          }))
        }(Ce, QM, me, EM, NM, FM);
        const gM = () => {
            Ce.setTextureLayers("")
          },
          iM = ee => {
            (pM ??= Pe.e(70).then((() => Pe(56365))).then((ee => {
              let {
                TEXTURE_NAMES: Me
              } = ee;
              return Me
            }), (ee => {
              throw pM = null, ee
            })), pM).then((ee => {
              Ce.setTextureLayers(ee) || Ce.isStopped || (console.warn(`${YN} the core refused the texture names: textured Boxes draw textureNotFound`), gM())
            }), (Me => {
              if (Ce.isStopped) return;
              const [Pe, ...Be] = ee;
              void 0 === Pe ? ek({
                site: KB.TEXTURE_NAMES_SITE,
                error: Me
              }, (() => {
                console.warn(`${YN} the texture names didn't load, so textured Boxes draw textureNotFound`, Me), gM()
              }), {
                stillWanted: MM
              }) : setTimeout((() => {
                iM(Be)
              }), Pe)
            }))
          };
        if (iM(fQ), null !== me && !await async function(ee, Me, Pe, Be, Ee, Ne) {
            var Qe;
            const Fe = (0, TP.Q)(Pe);
            if (null === Fe) return ee.crash(xN, new Error(`this ${Be} build has no openRenderer`)), !1;
            let ge;
            sF = Fe;
            try {
              var Ue, Ke, ke, ie;
              const fe = null !== (Ue = null === (Ke = kQ) || void 0 === Ke ? void 0 : Ke.pagePreviews()) && void 0 !== Ue ? Ue : null,
                Qe = null !== (ke = null === (ie = kQ) || void 0 === ie ? void 0 : ie.previewModule(Pe)) && void 0 !== ke ? ke : null;
              if (null === fe || null === Qe) {
                null === fe || void 0 === fe || fe.endSession(!1), ge = (0, mP.d)().sampleCount, await (0, TP.i)(Me, Fe, Ne, jU, ge, await Ee), BP.d.noteOpened();
                const ee = (0, TP.l)(Pe);
                null === ee && console.warn(`${YN} this ${Be} build has no image registry: sky and model images won't show`), (0, gE.g)(ee)
              } else {
                (0, nE.b)() && await (0, KM.o)();
                const Pe = (0, nE.D)();
                if (null !== Pe) {
                  const Me = (0, xP.m)(Fe),
                    Be = `${Pe.why}${void 0===Me?"":` (${Me.message})`}`;
                  return ee.crash(KB.RENDER_RELOAD_SITE, Pe.webgpu ? new Error(Be) : new KB.GraphicsLostError(Be)), !1
                }
                ge = await fe.bindSession(Qe, Me, (async ee => (0, TP.x)(Fe, xN, Ne, ee, jU, await Ee)))
              }
            } catch (fe) {
              return ee.crash(xN, fe), !1
            }(function(ee, Me) {
              const Pe = ee,
                {
                  requestCapture: Be,
                  takeCapture: fe
                } = Pe;
              if ("function" !== typeof Be || "function" !== typeof fe) return;
              const Ee = {
                request() {
                  Be.call(Pe, Me)
                },
                take() {
                  var ee;
                  return null !== (ee = fe.call(Pe)) && void 0 !== ee ? ee : null
                }
              };
              window[CE] = Ee
            })(Me, ge), fg = ge, cF = !0;
            const de = performance.now();
            return jF.boundAtMs = null !== (Qe = (0, nE.G)()) && void 0 !== Qe ? Qe : de, jF.indirectHangs = (0, nE.y)(), jF.restoresSkipped = (0, nE.I)(), console.info(`${YN} ${Be} renderer bound at ${Math.round(de)} ms`), !ee.isStopped
          }(Ce, ye, Ve, me, Re, Se)) return null;
        null !== me && null !== Ie && (Qg = new hB(Ie, Se !== Ze, {
          runMid: ee => Gg || UF ? AP.Eb.Refused : Ce.renderMid(ee),
          midRefusal: ee => Gg || UF ? fF : Ce.midRefusal(ee),
          inGame: () => Jg && AK() && gK()
        }));
        if (null !== me) {
          var dM, mM, OM;
          (0, LM.K)(me);
          const ee = () => !Ce.isStopped && AK();
          Pe.e(232).then((() => Pe(35973))).then((Me => {
            let {
              devTools: Pe
            } = Me;
            Ce.isStopped || Pe.setHost(function(ee) {
              return {
                tools: vE,
                async downloadScene(Me, Pe) {
                  let {
                    width: Be,
                    height: fe,
                    colouring: Ee
                  } = Pe;
                  "screenshot" === Me && null === Ee ? await (0, IE.g)(ee, Be, fe) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (Me, Pe, Be) => (0, IE.e)(ee, Me, Pe, Be),
                snapshotNextFrame: () => (0, IE.i)(ee)
              }
            }(function(ee, Me, Pe) {
              return {
                canvas: Me,
                maxTextureSize: DE,
                mK: Pe,
                resize: (ee, Me, Pe) => {
                  (0, oB.y)(AP.mb.Resize, 0, ee / Pe, Me / Pe, (0, oB.j)(Pe))
                },
                restoreSize: () => {
                  const Me = (0, mP.l)(ee);
                  null !== Me && (0, oB.y)(AP.mb.Resize, 0, Me.cssWidth, Me.cssHeight, (0, oB.j)(Me.renderScale))
                },
                onFrameDrawn: ee => (bE.add(ee), () => {
                  bE.delete(ee)
                })
              }
            }(Ze, Se, ee)))
          }), (ee => {
            console.warn(`${YN} the developer tools didn't load: no captures this session`, ee)
          }));
          const Me = "webgpu" === me && null !== (dM = null === ie || void 0 === ie || null === (mM = ie.adapter) || void 0 === mM ? void 0 : mM.vendor) && void 0 !== dM ? dM : null;
          Eg = {
            backend: me,
            canvas: Se,
            element: Ze,
            fallbackReason: null !== (OM = null === ie || void 0 === ie ? void 0 : ie.reason) && void 0 !== OM ? OM : null,
            adapterVendor: Me
          }, QK();
          try {
            (0, kf.z)(me, Se, Me)
          } catch (fe) {
            (0, kf.D)(), console.error(`${YN} the quality steps didn't start`, fe)
          }
        }
        const {
          storagePullBreaks: RM,
          splitPassBreaks: uM
        } = await Re;
        uM && console.warn(`${YN} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const ZM = (0, UM.f)(ie, (0, fP.k)(), (0, NP.h)());
        if ((0, WB.o)("webgpuloss")) {
          var SM, rM;
          const ee = {
            backend: me,
            reason: null !== (SM = null === ie || void 0 === ie ? void 0 : ie.reason) && void 0 !== SM ? SM : null,
            source: null !== (rM = null === ie || void 0 === ie ? void 0 : ie.source) && void 0 !== rM ? rM : null,
            storagePullBreaks: RM,
            noWebGpu: ZM.messageKey
          };
          (0, xE.c)((Me => {
            Me.noteWasmPick(ee)
          }))
        }
        const bM = "webgpu" === me;
        if (sQ = (0, UM.g)(bM ? Ce : null, bM && null !== (Qe = null === (ge = kQ) || void 0 === ge ? void 0 : ge.pagePreviews().rd) && void 0 !== Qe ? Qe : null, ZM, eK), Gg) return null;
        if (je.reserveAtJoin((0, fE.j)(null !== Te && void 0 !== Te ? Te : NB.i)), Ce.isStopped) return null;
        const vM = ee => {
          var Me, Pe;
          if (NF = performance.now(), null === (Me = Qg) || void 0 === Me || Me.animationFrame(ee), QF = !1, null !== Ng) try {
            Ng.animationFrame(ee)
          } catch (fe) {
            UK(fe)
          }
          if (function(ee, Me) {
              return Me && !Gg && !UF && aK() && AK() && ee.framePaces(performance.now())
            }(Ce, Jg)) {
            var Be;
            if (Zg.animationFrame(NF, "paced", Jg), Ce.writePendingInput(), (0, xe.c)(ee, uK), FK(!1, ee), null !== Ng) try {
              Ng.framePaced()
            } catch (fe) {
              UK(fe)
            }
            return null === (Be = Qg) || void 0 === Be || Be.afterAnimationFrame(ee, "paced", NF), void requestAnimationFrame(vM)
          }
          RK(Ce, Jg, "budget") && (Zg.animationFrame(NF, Ce.lastFrameKind, Jg), (0, FP.d)(Ce.lastFrameKind) && AK() && (0, xe.c)(ee, uK), FK(Jg && bg, ee), vg.frame(Ce.lastFrameKind, Jg && AK(), ee), ag.frame(Ce.lastFrameKind, Jg && AK()), (0, FP.b)(Ce.lastFrameKind) && fP.E.drew(), LK(Ce), je.afterFrame(), null === (Pe = Qg) || void 0 === Pe || Pe.afterAnimationFrame(ee, Ce.lastFrameKind, NF), requestAnimationFrame(vM))
        };
        requestAnimationFrame(vM), Ce.warmBeforeJoin(Tf(null), HP.s.Home);
        return function(ee) {
          if (ee.has("inputLog") && (0, If.k)((ee => {
              let {
                action: Me,
                down: Pe,
                press: Be
              } = ee;
              console.info(`${bf} input ${Me} ${Pe?"down":"up"} press ${Be} at ${performance.now().toFixed(1)}`)
            })), ee.has("inputDump")) {
            const ee = [];
            nf = ee, Object.assign(window, {
              bloxdInputDump: () => ee.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), CQ = function(ee) {
          let Me = null;
          const Pe = () => {
              null !== Me && (clearInterval(Me), Me = null)
            },
            Be = () => {
              document.hidden ? Me ??= setInterval((() => {
                hK(ee) || Pe()
              }), BQ) : Pe()
            };
          return document.addEventListener("visibilitychange", Be), Be(), () => {
            Pe(), document.removeEventListener("visibilitychange", Be)
          }
        }(Ce), Ce
      }(Me).then((ee => {
        var Me;
        (Be(ZQ), bQ(null !== ee), null !== ee && (Ie = performance.now()), IQ(ee), null === ee) ? null === (Me = kQ) || void 0 === Me || Me.pagePreviews().endSession(null === (0, lM.o)()): eF("booted")
      }), (ee => {
        Be(ZQ), bQ(!1), IQ(null), GK({
          site: HN,
          error: ee,
          header: null
        }, ZQ)
      }))
    }

    function xg() {
      const ee = SQ;
      null !== ee && yg().then((Me => {
        let {
          pageBuiltInAnimationPack: Pe
        } = Me;
        Pe().provide(ee)
      }), (ee => {
        console.warn(`${YN} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ee)
      }))
    }
    const Hg = new class {
      constructor(ee) {
        this.deps = ee, this.latest = 0, this.Gg = null
      }
      apply(ee, Me) {
        return this.load(ee, Me, 0)
      }
      async load(ee, Me, Pe) {
        var Be;
        const fe = ++this.latest,
          Ee = this.deps.compiler;
        if (void 0 === Me || null === Me || "object" !== typeof Me || 0 === Object.keys(Me).length || null === Ee) return this.drop(ee), !1;
        if ((null === (Be = this.Gg) || void 0 === Be ? void 0 : Be.module) === ee && (0, yP.ke)(this.Gg.files, Me)) return !1;
        try {
          const [Pe, Be] = await Promise.all([Ee(), this.deps.builtIns()]);
          if (fe !== this.latest) return !1;
          const Ne = await Pe(Me, YP, {
            builtIns: Be
          });
          if (fe !== this.latest) return !1;
          const Qe = this.call(ee, Ne);
          if (void 0 === Qe) throw new WP("the compiled animations didn't read against the built-in pack");
          return this.Gg = {
              module: ee,
              files: Me
            },
            function(ee) {
              for (let Me = 0; Me + 2 < ee.length; Me += 3) {
                ("error" === ee[Me] ? console.error : console.warn)(`Animation for the texture pack: ${ee[Me+1]}: ${ee[Me+2]}`)
              }
            }(Qe), !0
        } catch (Qe) {
          var Ne;
          if (fe !== this.latest) return !1;
          this.drop(ee), 0 === Pe && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", Qe);
          const Be = (null !== (Ne = this.deps.retryAfterMs) && void 0 !== Ne ? Ne : CP)[Pe];
          return void 0 === Be || Qe instanceof WP || (0, LP.l)(ee) || setTimeout((() => {
            fe === this.latest && this.load(ee, Me, Pe + 1)
          }), Be), !1
        }
      }
      call(ee, Me) {
        try {
          return ee.mEe(Me)
        } catch (Pe) {
          throw (0, LP.p)(ee, Pe), Pe
        }
      }
      clear(ee) {
        this.latest++, this.drop(ee)
      }
      drop(ee) {
        const Me = this.Gg;
        if (this.Gg = null, (null === Me || void 0 === Me ? void 0 : Me.module) === ee && !(0, LP.l)(ee)) try {
          this.call(ee, null)
        } catch {}
      }
    }({
      compiler: XP.b,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ee
        } = await yg();
        return ee().whenSet()
      },
      warn: eK
    });
    async function qg(ee, Me) {
      let Be = !1;
      await zg({
        matchmake: async () => {
          const {
            guestJoinTarget: fe,
            guestJoinWithPack: Ee
          } = await Pe.e(130).then((() => Pe(56294)));
          return Be ? fe(ee, Me, BK()) : (Be = !0, Ee(ee, Me, (Me => fK(ee, Me)), BK))
        },
        onFailure: ee => {
          (0, KB.showJoinFailure)(ee, ZQ)
        },
        rejoin: dU,
        invalidateTrafficCode: mU
      })
    }
    async function zg(ee) {
      let {
        matchmake: Me,
        onFailure: Pe,
        rejoin: fe,
        invalidateTrafficCode: Ee,
        pageReady: Ne,
        signal: Qe
      } = ee;
      const Fe = () => !0 === (null === Qe || void 0 === Qe ? void 0 : Qe.aborted);
      let ge;
      const Ue = RE.d.rejoinHold();
      DF = null, (0, SB.f)();
      const Ke = (0, RB.X)("wasm", xK);
      let ke = !1,
        ie = performance.now();
      try {
        if (!await vQ) return {
          kind: "stopped"
        };
        if (Fe()) return {
          kind: "Le"
        };
        Lg().catch((() => {}));
        let ee = await Me();
        var me, Oe;
        if (ie = performance.now(), !Fe()) TK(null !== (me = null === (Oe = ee.target.session) || void 0 === Oe ? void 0 : Oe.gameNameWithVariation) && void 0 !== me ? me : null);
        const Pe = () => performance.now() - ee.matchedAt <= ee.freshMs,
          Be = cg(ee.target).catch((() => {}));
        Pe() && !Fe() && (ge = new tf(ee.target, {
          signal: Qe
        }));
        const Ee = performance.now();
        let Ue = () => {};
        Fe() || (Ue = function(ee, Me) {
          Xe(), ee || ne || null !== ve && "ok" !== ve || (ne = !0, (0, de.F)("wasm_boot_wait", performance.now(), `${be}:${Me()}:${(0,Re.m)()}`)), Ae++;
          let Pe = !1;
          return () => {
            Pe || (Pe = !0, Ae--)
          }
        }(rQ, GM.i), null === Qe || void 0 === Qe || Qe.addEventListener("abort", Ue, {
          once: !0
        }));
        const Ke = await DQ;
        if (Ue(), null === Qe || void 0 === Qe || Qe.removeEventListener("abort", Ue), null === Ke) return {
          kind: "stopped"
        };
        var ae;
        if (function(ee) {
            var Me, Pe;
            if (ue.e.markGameEngineConstructed(), De) return;
            De = !0;
            const Be = Math.max(ee, null !== (Me = Se) && void 0 !== Me ? Me : ee);
            (0, Ze.i)("ready", Math.max(0, (null !== (Pe = re) && void 0 !== Pe ? Pe : Be) - Be) / 1e3)
          }(Ee), Fe() || (null !== re && null !== Ie ? (0, de.F)("wasm_core_ready", Ie) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ee.target.session && XQ(ee.target.session.gameNameWithVariation)), await Be, !Pe() && !Fe()) null === (ae = ge) || void 0 === ae || ae.rematched(), ee = await Me(), ie = performance.now();
        if (Fe()) return {
          kind: "Le"
        };
        const oe = await async function(ee) {
          var Me, Pe, Be;
          let {
            signal: fe,
            rejoin: Ee = null,
            early: Ne,
            pageReady: Qe
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== fe && void 0 !== fe && fe.aborted) throw new DOMException("the join was left", "AbortError");
          const Fe = (ge = LF, Ue = performance.now(), null !== ge && Ue - ge < Xf);
          var ge, Ue;
          LF = null;
          const Ke = new AbortController,
            ke = null !== (Me = null === (Pe = ee.session) || void 0 === Pe ? void 0 : Pe.gameNameWithVariation) && void 0 !== Me ? Me : null;
          TK(ke), tg({
            controller: Ke,
            game: ke
          }), CF = null, null === (Be = TF) || void 0 === Be || Be.abort(), TF = null, HF = !1, qF = null, zF.clear();
          const ie = () => {
            (0, jM.j)(Ke, (0, jM.f)(fe))
          };
          null === fe || void 0 === fe || fe.addEventListener("abort", ie, {
            once: !0
          });
          try {
            var me, Oe, Re, ue, Ze, Se;
            const Me = await DQ;
            if (null === Me || Me.isStopped || Gg) throw new Error("no core is running to join a game with");
            if (Me.warmBeforeJoin(Tf(null !== (me = null === (Oe = ee.session) || void 0 === Oe ? void 0 : Oe.gameNameWithVariation) && void 0 !== me ? me : null), HP.s.Play), ee.session && null !== sQ) {
              const Me = await sg(sQ.join(ee.session.gameNameWithVariation), Ke.signal);
              if ((0, WB.o)("webgpuloss")) {
                const Pe = ee.session.gameNameWithVariation,
                  Be = sQ.couldntRunInJoinedGame();
                (0, xE.c)((ee => ee.noteWasmJoin(Pe, Me, Be)))
              }
              if (null !== Me) throw new UM.b(Me)
            }
            const [, , , {
              joinRoom: Pe
            }] = await sg(Promise.all([(0, He.g)(Me), cg(ee), null === Qe || void 0 === Qe ? void 0 : Qe(), Lg()]), Ke.signal), Be = ee.session, fe = Be ? {
              ...uU,
              attachSocket: Me => {
                const Pe = vU(Me, ee.endpoint);
                var fe;
                null !== Pe && (nF = {
                  conn: Pe,
                  info: Be
                }, null === (fe = AF) || void 0 === fe || fe(Be.playerDbId));
                return Pe
              }
            } : uU, ge = await Pe(fe, ee, {
              signal: Ke.signal,
              early: Ne
            }).catch((ee => {
              throw function(ee) {
                if (!(ee instanceof MM.c)) return ee;
                if ("roomError" === ee.stage && null !== qF) return pg(new MM.c(ee.message, ee.stage, ee.code, qF), ee);
                const Me = "closed" === ee.stage && null !== WF ? zF.get(WF.conn) : void 0;
                return void 0 === Me ? ee : pg(new MM.c(ee.message, ee.stage, Me.code, null, ee.socketOpened), ee)
              }(ee)
            }));
            if (IF !== Ke) throw ge.leave(), new DOMException("the join was left", "AbortError");
            EU(ge), null === (Re = lQ) || void 0 === Re || Re.newGame();
            const Ue = function(ee, Me) {
              var Pe, Be;
              const {
                session: fe
              } = ee, Ee = void 0 === fe ? ee.joinOptions.lobbyName : fe.lobbyName;
              return {
                endpoint: ee.endpoint,
                game: null !== (Pe = null === fe || void 0 === fe ? void 0 : fe.gameNameWithVariation) && void 0 !== Pe ? Pe : ee.roomName,
                lobby: String(null !== Ee && void 0 !== Ee ? Ee : null),
                sessionId: Me,
                postCookies: null !== (Be = ee.postCookies) && void 0 !== Be ? Be : null
              }
            }(ee, ge.seat.sessionId);
            rF.set(ge, Ue), jf(Ue);
            const ke = performance.now(),
              ie = {
                conn: ge.conn,
                rejoin: Ee,
                game: null !== (ue = null === (Ze = ee.session) || void 0 === Ze ? void 0 : Ze.gameNameWithVariation) && void 0 !== ue ? ue : "",
                joinedAt: ke,
                rejoinedAt: Fe ? ke : null,
                overflow: null
              };
            aF = ie,
              function(ee, Me) {
                lU();
                const Pe = {
                  endpoint: Me,
                  roomId: ee.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new BB({
                    reconnect: (ee, Me, Be) => async function(ee, Me, Pe, Be) {
                      const {
                        roomId: fe,
                        roomToken: Ee
                      } = VU(ee, Me), Ne = dQ;
                      if (null === Ne || Ne.isStopped || Gg) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: Qe
                      } = await sg(Lg(), Pe), Fe = {
                        ...uU,
                        attachSocket: Me => oF !== ee || 0 === ee.heldConn ? (Me.close(), null) : vU(Me, ee.endpoint, !0)
                      };
                      return Qe(Fe, ee.endpoint, fe, Ee, {
                        signal: Pe,
                        onAttached: Be
                      })
                    }(Pe, ee, Me, Be),
                    releaseSeat: ee => {
                      !async function(ee, Me) {
                        const {
                          roomId: Pe,
                          roomToken: Be
                        } = VU(ee, Me);
                        try {
                          const {
                            leaveHeldSeat: Me
                          } = await Lg();
                          await Me(ee.endpoint, Pe, Be)
                        } catch (fe) {
                          console.warn(`${YN} the held seat of a game left while it reconnected couldn't be released`, fe)
                        }
                      }(Pe, ee)
                    },
                    isLive: () => oF === Pe && null !== aF && !Gg,
                    Wy: ee => {
                      yF = ee, XU()
                    },
                    onReconnected: ee => {
                      ! function(ee) {
                        const Me = SF;
                        if (null !== Me && Me !== ee) {
                          const Pe = rF.get(Me);
                          void 0 !== Pe && rF.set(ee, Pe), rg === Me && (rg = ee), Me.detach()
                        }
                        EU(ee)
                      }(ee)
                    },
                    onGaveUp: (ee, Me) => {
                      ! function(ee, Me, Pe) {
                        var Be, fe;
                        console.warn(`${YN} gave up reconnecting (${Pe.reason}, ${Pe.attempts} attempts)`, Pe.lastError), (0, KB.reportReconnectGaveUp)(Pe, ZQ);
                        const Ee = null !== (Be = null === (fe = aF) || void 0 === fe ? void 0 : fe.rejoin) && void 0 !== Be ? Be : null;
                        GU(ee, "gaveUp"), QU();
                        const Ne = {
                          code: ee.dropCode,
                          name: null,
                          reason: tN,
                          canReconnect: !Me,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        RU(Ne, Me ? null : Ee, !1, {
                          reasonKey: eQ,
                          canPlayAgain: Me
                        })
                      }(Pe, ee, Me)
                    }
                  })
                };
                oF = Pe, null !== wF && wF.conn === ee.conn && Pe.resume.onInitialInfo(wF)
              }(ge, ee.endpoint), performance.mark(VE.i), null === (Se = gg) || void 0 === Se || Se.joined(), (0, de.F)("wasm_joined", ke), Me.warmBeforeJoin(new Uint32Array, HP.s.Joined), setTimeout((() => {
                SF === ge && (0, de.q)()
              }), 0), xg(), console.info(`${YN} joined ${ee.roomName} as ${ge.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const re = CF;
            CF = null, null !== re && UU(ie, re.mask, re.frames);
            const Ie = zF.get(ge.conn);
            return zF.clear(), void 0 !== Ie && (EU(null), OU(ge.conn, Ie.code, Ie.reason)), ge
          } finally {
            var re;
            null === fe || void 0 === fe || fe.removeEventListener("abort", ie), IF === Ke && fU(SF, null), (null === (re = WF) || void 0 === re ? void 0 : re.join) === Ke && (WF = null)
          }
        }(ee.target, {
          signal: Qe,
          rejoin: fe(ee.target),
          early: ge,
          pageReady: Ne
        });
        return ke = !0, {
          kind: "joined",
          game: oe
        }
      } catch (we) {
        if (we instanceof DOMException && "AbortError" === we.name || Fe()) return {
          kind: "Le"
        };
        if (Gg) return {
          kind: "stopped"
        };
        if (HF && (HF = !1, await Ee().catch((ee => {
            console.warn(`${YN} the cached traffic code could not be dropped`, ee)
          }))), null === await DQ) return {
          kind: "stopped"
        };
        if (we instanceof UM.b) return Pe(we, performance.now() - ie), {
          kind: "failed",
          error: we,
          reloading: !1
        };
        const ee = we instanceof MM.c && we.code === Be.c.wasmClientNotAllowed.code,
          Me = we instanceof MM.c && we.code === Be.c.outdatedVersion.code,
          fe = () => null === SF,
          Ne = await ek({
            site: KB.JOIN_SITE,
            error: we,
            outdated: Me
          }, (() => {
            ee && (0, YM.D)(), Pe(we, performance.now() - ie)
          }), {
            stillWanted: fe
          });
        return {
          kind: "failed",
          error: we,
          reloading: Ne
        }
      } finally {
        var oe;
        ke || Ke.end(), RE.d.releaseHold(Ue);
        const ee = null === (oe = ge) || void 0 === oe ? void 0 : oe.release();
        ee && (0, KB.reportUnusedSeat)(ee, ZQ)
      }
    }

    function pg(ee, Me) {
      return ee.stack = Me.stack, ee
    }

    function cg(ee) {
      return ee.session ? JQ.forJoin(ee.session.gameNameWithVariation) : Promise.resolve()
    }

    function jg(ee, Me) {
      JQ.ahead(ee, Me)
    }

    function sg(ee, Me) {
      return (0, jM.u)(Me), new Promise(((Pe, Be) => {
        const fe = () => {
          Be((0, jM.f)(Me))
        };
        Me.addEventListener("abort", fe, {
          once: !0
        }), ee.then((ee => {
          Me.removeEventListener("abort", fe), Pe(ee)
        }), (ee => {
          Me.removeEventListener("abort", fe), Be(ee)
        }))
      }))
    }

    function hg() {
      tg(null)
    }

    function tg(ee) {
      var Me, Pe, Be;
      (rK(null === ee ? "left" : "replaced"), function() {
        const ee = oF;
        null !== ee && GU(ee, "left")
      }(), null === AQ || AQ.left) || (AQ.left = !0, null === (Be = (0, He.e)()) || void 0 === Be || Be.socketLeft(), (0, ke.q)({
        websocketUrl: null
      }));
      IF && (0, jM.j)(IF, new DOMException("the join was left", "AbortError")), QU(null !== ee), null === (Me = sQ) || void 0 === Me || Me.leave();
      const fe = SF;
      null !== ee && RE.d.setGame(ee.game), fU(null, null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.controller) && void 0 !== Pe ? Pe : null), null === fe || void 0 === fe || fe.leave(), null === ee && (PU = !0, BU()), NU(0), (0, qM.d)()
    }

    function eU() {
      return null !== dQ && 0 !== (dQ.headerWord(aP.D.LoadSteps) & aP.Q.PlayerBound) && aK() && !vg.isShown()
    }

    function MU() {
      return performance.now() - YF >= jP.c
    }
    let PU = !1;

    function BU() {
      const ee = dQ;
      !PU || UF || Jg || (PU = !1, Gg || null === ee || ee.isStopped || ee.releaseLeftGame())
    }

    function fU(ee, Me) {
      null !== Me && Me !== IF && (ng = document.hidden), null === ee ? Ag.end() : null === SF && Ag.join(eU), SF = ee, IF = Me, Ig.joined(ee), null === SF && null === IF || (PU = !1), null === SF && null === IF && RE.d.setGame(void 0)
    }

    function EU(ee) {
      fU(ee, IF)
    }

    function NU(ee) {
      const Me = dQ;
      return null !== NQ && !Gg && null !== Me && !Me.isStopped && (!!NQ(MM.f, 0, (0, MM.w)(ee)) && (iF = !0, 0 === ee || UF || RK(Me, !1, "all"), !0))
    }

    function QU() {
      var ee, Me;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, RB.g)();
      const Pe = null !== (ee = null === (Me = aF) || void 0 === Me ? void 0 : Me.overflow) && void 0 !== ee ? ee : null;
      aF = null, null !== Pe && (0, KB.reportEventOverflow)(Pe, ZQ)
    }

    function FU() {
      null !== SF || null !== IF ? hg() : nU()
    }

    function gU(ee, Me) {
      console.warn(`${YN} the event buffer refused records in ${Me} frames (categories ${ee})`), Gg || (null !== aF ? UU(aF, ee, Me) : null !== IF && function(ee, Me, Pe) {
        var Be;
        const fe = function(ee, Me) {
          return null === ee ? "drop" : ee.activated ? "keep" : 0 !== (Me & aP.u.NetSession) ? "fail" : "drop"
        }((null === (Be = WF) || void 0 === Be ? void 0 : Be.join) === ee ? WF : null, Me);
        "keep" === fe ? CF = {
          mask: Me,
          frames: Pe
        } : "fail" === fe && (0, jM.j)(ee, new Error("the join's net session was lost to an event overflow"))
      }(IF, ee, Me))
    }

    function UU(ee, Me, Pe) {
      const Be = ee.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      Be.frames += Pe, Be.acks++, Be.mask |= Me;
      const fe = function(ee, Me, Pe) {
        if (0 === (ee & aP.u.NetSession)) return "none";
        const Be = null !== Me.rejoinedAt && Pe - Me.rejoinedAt < lf;
        return null === Me.rejoin || Be ? "fail" : "rejoin"
      }(Me, ee, performance.now());
      "none" !== fe && queueMicrotask((() => {
        if (aF !== ee) return;
        const Me = "rejoin" === fe && MU();
        Be.outcome = Me ? "rejoined" : "failed", RU(function(ee, Me) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ee,
            automaticallyReconnect: Me,
            requiresRefresh: !1
          }
        }(null !== ee.rejoin, Me), ee.rejoin, Me), hg(), Me && (LF = performance.now())
      }))
    }

    function KU() {
      wg && function(ee, Me) {
        let {
          mesh: Pe,
          worldgen: Be,
          modelPool: fe
        } = ee;
        "landingPage" === Me ? (null === Pe || void 0 === Pe || Pe.stopWorkers(), null === Be || void 0 === Be || Be.stopWorker(), null === fe || void 0 === fe || fe.stopWorkers()) : ((0, kM.i)(Me) || "inGame" === Me) && (null === Pe || void 0 === Pe || Pe.restartWorkers(), null === fe || void 0 === fe || fe.startWorkers())
      }({
        mesh: lQ,
        worldgen: oQ,
        modelPool: xQ
      }, kM.d.get("gameState"))
    }

    function kU(ee) {
      Jg = ee, Xg && iU(Xg, ee), BU()
    }

    function iU(ee, Me) {
      ee.style.visibility = Me ? "visible" : "hidden"
    }

    function dU(ee) {
      var Me;
      const Pe = ee.roomName,
        Be = null !== (Me = ee.joinOptions.lobbyName) && void 0 !== Me ? Me : null;
      return () => {
        qg(Pe, Be)
      }
    }

    function mU() {
      return Pe.e(130).then((() => Pe(56294))).then((ee => {
        let {
          invalidateGuestTrafficCode: Me
        } = ee;
        return Me()
      })).catch((ee => {
        console.warn(`${YN} the cached traffic code could not be dropped`, ee)
      }))
    }

    function OU(ee, Me, Pe) {
      var fe, Ee, Ne;
      let Qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Gg) return;
      if ((null === (fe = aF) || void 0 === fe ? void 0 : fe.conn) !== ee) return void(null !== IF && zF.set(ee, {
        code: Me,
        reason: Pe
      }));
      rK("lost");
      const Fe = (null === (Ee = rg) || void 0 === Ee ? void 0 : Ee.conn) !== ee,
        {
          rejoin: ge,
          game: Ue,
          joinedAt: Ke
        } = aF;
      QU(), lU();
      const ke = (0, eM.f)(Me, (0, xf.c)(ee));
      if (console.info(`${YN} the game's connection closed with code ${Me} (${null!==(Ne=ke.name)&&void 0!==Ne?Ne:"unrecognised"})`), Me === Be.c.gameOrPluginKick.code || Qe || (0, KB.reportDisconnect)(ke, ZQ, {
          closeReason: Pe,
          sinceJoinedMs: performance.now() - Ke,
          game: Ue
        }), ke.requiresRefresh) {
        const ee = "outdatedVersion" === ke.name,
          Pe = new Error(`the game's connection closed with code ${Me}`),
          Be = () => null === aF && null === IF;
        return void ek({
          site: KB.JOIN_SITE,
          error: Pe,
          outdated: ee
        }, (() => {
          Be() && RU(ke, null, !1)
        }), {
          stillWanted: Be
        })
      }
      const ie = ke.canReconnect ? ge : null,
        de = null !== ie && (ke.automaticallyReconnect || Fe && ng && "inactivity" === ke.name) && MU();
      RU(ke, ie, de)
    }

    function RU(ee, Me, Pe) {
      var Be;
      let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (lg) return;
      RE.d.unwantedLeave(Pe && null !== Me && 0 === xF.size), null === (Be = TF) || void 0 === Be || Be.abort();
      const Ee = new AbortController;
      TF = Ee;
      const Ne = null === Me ? null : () => {
        Ee.signal.aborted || (Ee.abort(), Me())
      };
      if (Pe && null !== Ne) {
        YF = performance.now();
        const ee = new iP.e(jP.b, (() => {
          YF = performance.now(), Ne()
        }));
        Ee.signal.addEventListener("abort", (() => {
          ee.stop()
        }))
      }
      const Qe = {
        code: ee.code,
        name: ee.name,
        reason: ee.reason,
        reasonKey: fe.reasonKey,
        reconnect: Ne,
        reconnecting: Pe,
        requiresRefresh: ee.requiresRefresh,
        canPlayAgain: fe.canPlayAgain
      };
      if (xF.size > 0)
        for (const ge of [...xF]) try {
          ge(Qe)
        } catch (Fe) {
          console.error(`${YN} an unwanted-leave listener threw`, Fe)
        } else AM((0, DM.g)(ee, null !== Ne, Pe), Ee.signal).then((Me => {
          Me && (null !== Ne ? Ne() : ee.requiresRefresh && (0, KM.k)())
        }))
    }
    const uU = {
      attachSocket: ee => vU(ee),
      onConnection: ee => (pF.add(ee), () => {
        pF.delete(ee)
      }),
      sendRaw: (ee, Me) => {
        const Pe = AQ;
        return null !== Pe && Pe.conn === ee && JK(Pe, Me)
      },
      leaveRoom: NU,
      closeSocket: ee => {
        var Me;
        (null === (Me = AQ) || void 0 === Me ? void 0 : Me.conn) === ee && nU()
      },
      flushNet: AU
    };

    function ZU(ee) {
      var Me;
      let {
        aux: Pe,
        payload: Be
      } = ee;
      null === (Me = dQ) || void 0 === Me || Me.queueOptions(Pe, Be)
    }

    function SU(ee, Me) {
      ZU(function(ee, Me) {
        return lE = ee ? {
          preventMovement: Me
        } : null, ee ? GE(Me) : {
          aux: AP.Xb.AdEnd,
          payload: XE
        }
      }(ee, Me))
    }

    function rU(ee) {
      var Me;
      RF = ee, null === (Me = dQ) || void 0 === Me || Me.setUiPrefs(ee)
    }

    function IU(ee, Me) {
      uQ.setMaster(ee, Me)
    }

    function DU(ee) {
      var Me;
      uF = ee, null === (Me = dQ) || void 0 === Me || Me.setEnvPrefs(ee)
    }

    function bU(ee) {
      var Me;
      ZF = ee, null === (Me = dQ) || void 0 === Me || Me.setLookPrefs(ee)
    }

    function vU(ee) {
      var Me;
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ee.url).origin,
        Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ee.readyState === WebSocket.CLOSING || ee.readyState === WebSocket.CLOSED) return console.warn(`${YN} a closing or closed socket can't be attached`), null;
      const fe = dQ;
      if (!fe || fe.isStopped) return console.warn(`${YN} no core is running to attach a socket to`), ee.close(), null;
      if (null === (0, He.e)()) return console.warn(`${YN} the game has not started to attach a socket to`), ee.close(), null;
      if (PF > AP.s) return console.warn(`${YN} this core has attached all the sockets it can; reload to play on`), ee.close(), null;
      if (iF && !UF && (RK(fe, !1, "all"), fe.isStopped || Gg)) return ee.close(), null;
      nU();
      const Ee = PF++;
      if (!WU(fe, "open", Ee, Be ? AP.Tb.Resume : 0)) return ee.close(), null;
      Be || HM.e.reset(), WF = null === IF ? null : {
        join: IF,
        conn: Ee,
        activated: !1
      }, ee.binaryType = "arraybuffer";
      const Ne = new fB.e((() => {
          ! function(ee, Me) {
            if (AQ !== Me || ee.isStopped || null === wU(Me, sN)) return;
            Me.detach(), AQ = null, oU(ee, Me, sN, "", !0), Me.ws.close()
          }(fe, Qe)
        })),
        Qe = {
          ws: ee,
          conn: Ee,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: Be,
          token: null,
          detach: () => {
            Ne.dispose(), ee.removeEventListener("message", Fe), ee.removeEventListener("open", ge), ee.removeEventListener("close", Ue)
          }
        },
        Fe = ee => {
          if (ee.data instanceof ArrayBuffer) {
            var Me;
            const Pe = new Uint8Array(ee.data);
            Ne.heard(), Qe.token = null !== (Me = (0, EB.d)(Pe)) && void 0 !== Me ? Me : Qe.token,
              function(ee, Me, Pe) {
                zK(ee, (() => {
                  ee.rings.net.writeFrame(Me, Pe) || ee.crash(HP.D, `a socket frame of ${Pe.byteLength} bytes did not fit the net-in ring`)
                }));
                const Be = ee.rings.net.cursor >= jN;
                !sK() && (Be || ee.netWrittenSinceFrame >= cN) && RK(ee, !1, document.hidden ? "all" : "budget");
                tK(ee)
              }(fe, Ee, Pe)
          }
        },
        ge = () => {
          Be || (0, de.F)("wasm_socket_open", performance.now());
          for (const Me of Qe.pending.splice(0)) ee.send(Me);
          Qe.pendingBytes = 0
        },
        Ue = ee => {
          if (AQ === Qe && fe.rings.net.cursor > 0 && RK(fe, !1, "all"), AQ === Qe) {
            if (Qe.detach(), AQ = null, oU(fe, Qe, ee.code, ee.reason) || aU(fe, Qe)) return;
            WU(fe, "close", Ee), JU(Ee, Qe.left), OU(Ee, ee.code, ee.reason)
          }
        };
      return ee.addEventListener("message", Fe), ee.addEventListener("open", ge), ee.addEventListener("close", Ue), AQ = Qe, null === (Me = (0, He.e)()) || void 0 === Me || Me.socketAttached(Ee), (0, ke.q)({
        websocketUrl: Pe
      }), Ee
    }

    function nU() {
      const ee = AQ;
      if (!ee) return;
      const Me = dQ,
        Pe = ee.resume;
      Pe && (AU(), AQ !== ee) || (AQ = null, ee.detach(), ee.ws.close(), null !== Me && (aU(Me, ee) || Pe && oU(Me, ee, hN)) || (null !== Me && WU(Me, "close", ee.conn), JU(ee.conn, ee.left)))
    }

    function AU() {
      const ee = dQ;
      null !== ee && !ee.isStopped && !Gg && !UF && ee.rings.net.cursor > 0 && RK(ee, !1, "all")
    }

    function aU(ee, Me) {
      var Pe;
      if (!Me.resume) return !1;
      const Be = oF;
      return null !== Be && null !== Me.token && "" !== Me.token && (Be.pendingHold = {
        conn: Me.conn,
        token: `${Be.roomId}:${Me.token}`
      }), WU(ee, "close", Me.conn), null === (Pe = (0, He.e)()) || void 0 === Pe || Pe.socketDetached(Me.conn), !0
    }

    function oU(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const Ee = wU(Me, Pe);
      if (null === Ee) return !1;
      const {
        Gg: Ne,
        token: Qe,
        game: Fe,
        joinedAt: ge
      } = Ee;
      if (!WU(ee, "close", Me.conn, AP.w.Held)) return !0;
      console.warn(`${YN} the game's connection ${fe?"went silent":`dropped with code ${Pe}`}, holding it`);
      const Ue = {
        closeReason: Be,
        sinceJoinedMs: performance.now() - ge,
        game: Fe
      };
      return (0, KB.reportDisconnect)((0, eM.f)(Pe), ZQ, Ue, fe ? "silent" : void 0), Ne.heldConn = Me.conn, Ne.dropCode = Pe, Ne.pendingHold = {
        conn: Me.conn,
        token: `${Ne.roomId}:${Qe}`
      }, UF || RK(ee, !1, "all"), !0
    }

    function wU(ee, Me) {
      const Pe = oF,
        fe = aF,
        Ee = ee.token;
      return null === Pe || null === fe || Gg || ee.left || fe.conn !== ee.conn || null === Ee || "" === Ee ? null : (0, Be.i)(Me) && Pe.resume.canHoldSeat() ? {
        Gg: Pe,
        token: Ee,
        game: fe.game,
        joinedAt: fe.joinedAt
      } : null
    }

    function JU(ee, Me) {
      var Pe;
      null === (Pe = (0, He.e)()) || void 0 === Pe || Pe.closeGame(ee), (0, JE.d)().close(ee), Me || (0, ke.q)({
        websocketUrl: null
      })
    }

    function XU() {
      const ee = yF;
      if (null === ee) return;
      const Me = (0, He.e)();
      Gg || null === Me || Me.Wy(ee) ? yF = null : performance.now() - dF.pause >= PQ && (dF.pause = performance.now(), console.warn(`${YN} the cmd ring had no room for SetPaused(${ee}): written before the next frame`))
    }

    function lU() {
      const ee = oF;
      oF = null, null === ee || void 0 === ee || ee.resume.dispose()
    }

    function GU(ee, Me) {
      var Pe, Be;
      const {
        heldConn: fe
      } = ee, Ee = ee.resume.resumingConn;
      ee.heldConn = 0, ee.pendingHold = null, oF === ee && (oF = null), "left" === Me ? ee.resume.leave() : ee.resume.dispose(), 0 === VF || (null === (Pe = AQ) || void 0 === Pe ? void 0 : Pe.conn) !== VF || "left" === Me && (null === (Be = SF) || void 0 === Be ? void 0 : Be.conn) === VF || CU(VF), "gaveUp" === Me && 0 !== Ee && CU(Ee), 0 !== fe && "refused" !== Me && (console.info(`${YN} the game held through its drop ${"left"===Me?"was left":"is given up"}`), null === dQ || dQ.isStopped || WU(dQ, "close", fe), JU(fe, !1))
    }

    function VU(ee, Me) {
      const Pe = Me.indexOf(":");
      return {
        roomId: Pe < 0 ? ee.roomId : Me.slice(0, Pe),
        roomToken: Me.slice(Pe + 1)
      }
    }

    function yU(ee) {
      (0, qP.logClientMeasurement)("join_preload", ee, {
        client: "wasm"
      })
    }

    function LU(ee) {
      var Me;
      wF = ee;
      const Pe = ee.replayOffer && GF !== ee.conn;
      lF = Pe ? ee.conn : 0, JF = Pe || XF.has(ee.conn) ? 0 : ee.conn, le.admitted(), ee.conn === VF && (VF = 0);
      const Be = oF;
      null !== Be && (null === (Me = aF) || void 0 === Me ? void 0 : Me.conn) === ee.conn && Be.resume.onInitialInfo(ee)
    }

    function CU(ee) {
      var Me;
      const Pe = AQ;
      (null === Pe || void 0 === Pe ? void 0 : Pe.conn) === ee && (Pe.left = !0, null === (Me = (0, He.e)()) || void 0 === Me || Me.socketLeft(), (0, ke.q)({
        websocketUrl: null
      }), NU(ee) ? setTimeout((() => {
        AQ === Pe && nU()
      }), MM.e) : nU())
    }

    function WU(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fe = !1;
      return zK(ee, (() => {
        const {
          net: Ee
        } = ee.rings;
        fe = "open" === Me ? Ee.writeOpen(Pe, Be) : Ee.writeClose(Pe, Be), fe || ee.crash(HP.D, `a socket ${Me} did not fit the net-in ring`)
      })), fe
    }

    function YU(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const fe = "noContext" === Me ? "noContext" : "blockedAfterLoss" === Me ? "graphicsLost" : ee;
      (0, KB.showUnsupported)(fe, "unsupported", Pe, {
        ...Be,
        decline: Me
      })
    }
    const TU = 1500;

    function xU(ee) {
      return (0, TP.p)(ee) && HU(ee)
    }

    function HU(ee) {
      return 1 === ee.missing.length && ee.missing[0] === TP.b
    }
    const qU = "wasmNoContextWaited";

    function zU(ee, Me) {
      const Pe = HU(ee),
        Be = Pe ? (0, TP.ib)() : "",
        fe = Me || (0, TP.$)(Be) ? "blockedAfterLoss" : Pe ? "noContext" : "unsupported",
        Ee = `No WebGPU or WebGL2, and WebGL1 lacks ${ee.missing.join(", ")}`;
      return {
        decline: fe,
        detail: "" === Be ? Ee : `${Ee}; ${Be}`,
        details: {
          missing: ee.missing.join(",")
        },
        retries: "unsupported" !== fe && wg
      }
    }

    function pU(ee) {
      console.warn(`${YN} ${ee}: reloading once more onto the wasm client`), (0, nE.p)(), (0, KB.flushCrashReports)(KM.e).then(KM.k, KM.k)
    }

    function cU() {
      return wg && "address" !== YM.v.reason
    }

    function jU(ee, Me, Pe, Be) {
      return hF(ee, Me, Pe, Be)
    }

    function sU() {
      null === Mg || null === dQ || dQ.isStopped || Gg || null !== qQ || null === NQ || (qQ = Mg(NQ, eK, MK().follow))
    }

    function hU() {
      var ee, Me, Pe;
      return null !== (ee = null === (Me = OQ) || void 0 === Me || null === (Pe = Me.textures) || void 0 === Pe ? void 0 : Pe.files()) && void 0 !== ee ? ee : null
    }

    function tU(ee) {
      MK().follow((Me => {
        null !== Me && Promise.all([Promise.all([Pe.e(246), Pe.e(57)]).then((() => Pe(56331))), (0, nE.K)()]).then((ee => {
          let [{
            followPagePackFiles: Pe
          }, Be] = ee;
          const fe = null === Be || (0, TP.p)(Be) ? "webgl" : Be.backend;
          Pe(Me, OE.f, fe, (ee => {
            OE.f.setPageFiles(ee)
          }), eK)
        }), (Me => {
          console.warn(`${YN} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Me), ee()
        }))
      }))
    }

    function eK(ee, Me) {
      console.warn(`${YN} ${ee}`, Me)
    }

    function MK() {
      return mQ ??= new YE({
        load: ee => Promise.all([Pe.e(246), Pe.e(71)]).then((() => Pe(56336))).then((Me => {
          let {
            startPageTexturePackFeed: Pe
          } = Me;
          return Pe(eK, ee)
        })),
        store: KP.g,
        BK: ee => {
          DQ.then((() => {
            (0, KB.reportTexturePackFeedLoadFailure)(ee, ZQ)
          }))
        }
      }), mQ
    }
    const PK = ee => MK().follow(ee);

    function BK() {
      return MK().loaded()
    }
    const fK = function(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          fe = 0;
        return async function(Ee, Ne) {
          let Qe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Fe = ++fe,
            ge = Be() + Me,
            Ue = await
          function(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((Be => {
              const fe = setTimeout((() => {
                Be(null), ee.then((ee => {
                  null !== ee && (ee.joinedWithout(), Pe(ee))
                }))
              }), Me);
              ee.then((ee => {
                clearTimeout(fe), Be(ee)
              }))
            }))
          }(ee(Ee), Me, (ee => {
            Fe === fe && Qe() && Ne(ee, Be() + Me).catch((ee => {
              Pe("the texture pack step after the join failed", ee)
            }))
          }));
          return null === Ue ? null : Ne(Ue, ge)
        }
      }((ee => (0, wM.m)(ee) ? MK().request() : MK().forJoin()), WE.e, eK),
      EK = function(ee, Me) {
        let Pe = !1;
        return {
          setGamePackConfirm: ee => {
            Pe = null !== ee, Me(ee)
          },
          packStep: (Me, Be, fe) => ee(Me, Be, (() => Pe && fe()))
        }
      }(fK, (ee => {
        MK().setGamePackConfirm(ee)
      }));

    function NK(ee) {
      EK.setGamePackConfirm(ee)
    }

    function QK() {
      if (Gg || null !== Ng || null === Pg || null === Eg) return;
      const {
        backend: ee,
        canvas: Me,
        fallbackReason: Pe,
        adapterVendor: Be
      } = Eg, fe = Pg;
      Pg = null;
      try {
        Ng = fe({
          backend: ee,
          canvas: Me,
          fallbackReason: Pe,
          adapterVendor: Be,
          joinedGame: () => Gg ? null : SF,
          canSend: () => !Gg && null !== SF && SF.conn === JF,
          inGame: gK,
          shaderPackReach: () => {
            var ee, Me;
            return null !== (ee = null === (Me = sQ) || void 0 === Me ? void 0 : Me.reachInJoinedGame()) && void 0 !== ee ? ee : null
          },
          jm: () => zQ,
          msaa: () => fg > 1,
          writeCmd: (ee, Me, Pe) => null !== NQ && NQ(ee, Me, Pe),
          takeFailedMeshJobs: () => {
            var ee, Me;
            return null !== (ee = null === (Me = lQ) || void 0 === Me ? void 0 : Me.takeFailedMeshJobs()) && void 0 !== ee ? ee : 0
          },
          readLoadCounts: ee => {
            var Me, Pe;
            return null !== (Me = null === (Pe = dQ) || void 0 === Pe ? void 0 : Pe.readLoadCounts(ee)) && void 0 !== Me && Me
          },
          mainStalled: (ee, Me, Pe, Be) => {
            (0, KB.reportMainStall)(ee, Me, Pe, Be, ZQ)
          },
          Sy: ee => {
            var Me, Pe, Be;
            return null !== (Me = null === (Pe = sF) || void 0 === Pe || null === (Be = Pe.Sy) || void 0 === Be ? void 0 : Be.call(Pe, ee)) && void 0 !== Me ? Me : -1
          }
        })
      } catch (Ee) {
        console.error(`${YN} the frame telemetry didn't start`, Ee)
      }
    }

    function FK(ee, Me) {
      try {
        var Pe, Be, fe;
        const Ee = cF && null !== (Pe = null === (Be = dQ) || void 0 === Be || null === (fe = Be.lastHeader) || void 0 === fe ? void 0 : fe.renderPending) && void 0 !== Pe ? Pe : 0;
        (0, kf.d)(Me, ee, gK() && !(null !== lE), Ee)
      } catch (Ee) {
        (0, kf.D)(), console.error(`${YN} the quality steps stopped`, Ee)
      }
    }

    function gK() {
      return null !== SF && rg === SF && !Gg
    }

    function UK(ee) {
      const Me = Ng;
      Ng = null;
      try {
        null === Me || void 0 === Me || Me.stop()
      } catch {}
      console.error(`${YN} the frame telemetry threw: it stops`, ee)
    }

    function KK(ee) {
      var Me, Pe, Be, fe;
      if ((0, JE.d)().fire(ee), "message" === ee.type) {
        if (KF++, ee.lN === AP.Dc.ERROR && null !== IF) {
          var Ee;
          const {
            text: Me,
            dropsCache: Pe
          } = (0, eM.i)((new TextDecoder).decode(ee.payload));
          HF ||= Pe, (null === (Ee = WF) || void 0 === Ee ? void 0 : Ee.conn) === ee.conn && (qF = Me)
        } else if (ee.lN === aP.kc.ResumeComplete) {
          var Ne;
          GF = ee.conn, ee.conn === lF && (lF = 0, JF = XF.has(ee.conn) ? 0 : ee.conn), null === (Ne = oF) || void 0 === Ne || Ne.resume.onResumeComplete(ee.conn)
        }
        return
      }
      ee.phase === AP.x.Left ? kF = ee.conn : ee.phase === AP.x.Activated && (null === (Me = WF) || void 0 === Me ? void 0 : Me.conn) === ee.conn ? WF.activated = !0 : ee.phase === AP.x.Resumed ? function(ee) {
        var Me, Pe;
        VF = ee;
        const Be = oF;
        if (null === Be || 0 === Be.heldConn || (null === (Me = AQ) || void 0 === Me ? void 0 : Me.conn) !== ee || !AQ.resume || null === aF) return;
        console.info(`${YN} the game resumed on conn ${ee}, waiting for its InitialInfo`);
        const fe = Be.heldConn;
        Be.heldConn = 0, AQ.resume = !1, aF.conn = ee, (null === (Pe = nF) || void 0 === Pe ? void 0 : Pe.conn) === fe && (nF = {
          conn: ee,
          info: nF.info
        }), HM.e.apply({
          shopInfo: null,
          _shopVersion: JM.c
        })
      }(ee.conn) : ee.phase === AP.x.Held ? function(ee) {
        var Me;
        const Pe = oF,
          Be = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.pendingHold) && void 0 !== Me ? Me : null;
        if (null !== Pe && null !== Be && Be.conn === ee) return Pe.pendingHold = null, Pe.heldConn = ee, VF = 0, console.warn(`${YN} the core holds the game, reconnecting`), void Pe.resume.onDropped(Be.token);
        if (ee === VF) {
          VF = 0;
          const Me = dQ;
          null === Me || Me.isStopped || (console.info(`${YN} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), WU(Me, "close", ee))
        }
      }(ee.conn) : ee.phase === AP.x.Closed && (null === (Pe = oF) || void 0 === Pe || null === (Be = Pe.pendingHold) || void 0 === Be ? void 0 : Be.conn) === ee.conn && (oF.heldConn === ee.conn ? function(ee) {
        const Me = ee.heldConn,
          Pe = ee.dropCode;
        GU(ee, "refused"), console.info(`${YN} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          JU(Me, !1), OU(Me, Pe, "", !0)
        }))
      }(oF) : oF.pendingHold = null), ee.phase !== AP.x.Held && ee.phase !== AP.x.Left && ee.phase !== AP.x.Closed || (XF.add(ee.conn), ee.conn === JF && (JF = 0));
      const Qe = Object.keys(AP.x).find((Me => AP.x[Me] === ee.phase)),
        Fe = 0 === ee.code ? "" : ` (code ${ee.code})`;
      console.info(`${YN} conn ${ee.conn}: ${null!==Qe&&void 0!==Qe?Qe:ee.phase}${Fe}, ${KF} raw messages so far`), (null === (fe = SF) || void 0 === fe ? void 0 : fe.conn) !== ee.conn || ee.phase !== AP.x.Left && ee.phase !== AP.x.Closed || EU(null), vF !== ee.conn || ee.phase !== AP.x.Left && ee.phase !== AP.x.Closed || (vF = null, null === SF && null === IF && RE.d.setGame(void 0));
      for (const Ue of [...pF]) try {
        Ue(ee.conn, ee.phase, ee.code)
      } catch (ge) {
        (0, oP.o)(ge, `${YN} a connection listener threw`)
      }
    }
    const kK = 9e4,
      iK = 1e3;

    function dK() {
      (0, nE.p)(), og.forget(), null === SF && null === IF || (0, vB.f)(), queueMicrotask((() => {
        try {
          lK()
        } catch (ee) {
          console.warn(`${YN} stopping before the reload threw`, ee)
        }(0, KB.flushCrashReports)(KM.e).then(KM.k, KM.k)
      }))
    }

    function mK() {
      const ee = dQ;
      null === ee || ee.isStopped || null === AQ || UF || !ee.hasPendingCommands() || RK(ee, !1, "budget")
    }

    function OK(ee) {
      var Me;
      const Pe = SF;
      ee.persisted || null === Pe || (null === (Me = AQ) || void 0 === Me ? void 0 : Me.conn) !== Pe.conn || AQ.left || Pe.leave()
    }

    function RK(ee, Me, Be) {
      let fe = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ee = UF;
      UF = !0;
      try {
        const Ee = ee.rings.net.cursor >= jN;
        Ee && "all" !== Be && !document.hidden && yK("backlog", `a shown tab's net-in is ${ee.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ee, Me, Be, fe) {
          var Ee, Ne, Qe, Fe, ge;
          if (Gg) return !1;
          if (zK(ee, ZK), Gg || ee.isStopped) return !1;
          oK() && eF("modelsIn");
          XU(), BF = performance.now(), kF = null, iF = !1, (0, xe.K)(), null === (Ee = WQ) || void 0 === Ee || Ee.beforeFrame(), Af(BF, ee), (0, xe.C)(BF, SK), gF = !0;
          const Ue = Me && aK();
          let Ke;
          try {
            Ke = ee.frame(BF, Ue, Be)
          } finally {
            gF = !1
          }
          if (!Ke) return !1;
          Bg.observe(null !== (Ne = null === (Qe = ee.lastHeader) || void 0 === Qe ? void 0 : Qe.chunksCancelled) && void 0 !== Ne ? Ne : 0);
          const ke = ee.lastFrameKind,
            ie = (0, FP.b)(ke);
          (function(ee) {
            null !== jE && jE.afterFrame(performance.now(), ee)
          })(ie), null === (Fe = Fg) || void 0 === Fe || Fe.frame(ee, BF, ke), null === (ge = gg) || void 0 === ge || ge.frame(ee, BF), Me && (bg = ie);
          ie && ((0, PP.e)(BF), Zg.frame(BF), Ag.end());
          if (null !== Ng) try {
            Ng.frameRan(ee, BF, performance.now(), ke)
          } catch (Re) {
            UK(Re)
          }
          "drawn" === ke && AK() && function() {
            for (const ee of [...bE]) ee()
          }();
          ee.forEachNetOut(wK);
          const me = AQ;
          null !== kF && (null === me || void 0 === me ? void 0 : me.conn) === kF && JK(me, MM.h);
          nK(ee), Ig.watching && function(ee) {
            const Me = Ig.frame(rg, ee.headerWord(aP.D.LoadSteps));
            if (null === Me) return;
            setTimeout((() => {
              SF === Me && rg !== Me && (0, de.x)()
            }), 0)
          }(ee);
          (function(ee) {
            const Me = 0 !== (ee.headerWord(aP.D.LoadSteps) & aP.Q.JoinPreload);
            Me !== bF && (bF = Me, (0, KB.setCrashAdPreload)(Me), (0, RB.M)())
          })(ee), Me && (! function(ee) {
            var Me, Be, fe, Ee;
            if (null === SF || !aK()) return;
            const Ne = ee.headerWord(aP.D.LoadSteps);
            null === ug || rg === SF && !ug.frame(BF, 0 !== (Ne & aP.U.TerrainDrawn)) || (ug = null);
            if (0 === (Ne & aP.Q.PlayerBound)) return;
            const Qe = ee.lastHeader,
              Fe = !cF || 0 === (null === Qe || void 0 === Qe ? void 0 : Qe.renderPending);
            !ig && Fe && (ig = !0, performance.mark(pN));
            if (rg === SF) return;
            const ge = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.firstView) && void 0 !== Me ? Me : AP.U.NotYet;
            if (cF && ge === AP.U.NotYet) return;
            if (kg && (!0 !== (null === (Be = (0, He.e)()) || void 0 === Be ? void 0 : Be.isSessionLive) || !Fe)) return;
            var Ue;
            rg = SF, Ag.shown(), cF && null !== aF && function(ee, Me) {
              let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KP.k;
              const Be = Array.from(Me).filter(Cf).slice(0, Lf);
              if ("" === ee || 0 === Be.length) return;
              const fe = Yf(Pe).filter((Me => Me.game !== ee));
              Pe.setItem(Vf, [{
                game: ee,
                codes: Be
              }, ...fe].slice(0, yf))
            }(aF.game, null !== (Ue = ee.firstViewTerrainCodes()) && void 0 !== Ue ? Ue : []);
            const Ke = SF;
            if (setTimeout((() => {
                SF === Ke && (0, de.u)()
              }), 0), null === (fe = sQ) || void 0 === fe || fe.playable(), function() {
                clearTimeout(nQ), nQ = setTimeout((() => {
                  gK() && jK((ee => {
                    let {
                      prefetchWorldgenWorker: Me
                    } = ee;
                    Me()
                  }))
                }), EQ)
              }(), kg) return;
            kg = !0, Zg.shown(), performance.mark(VE.e), null === (Ee = gg) || void 0 === Ee || Ee.view(), (0, WB.o)("render") && Promise.all([Pe.e(95), Pe.e(60)]).then((() => Pe(5757))).then((ee => {
              let {
                renderDebugPlayable: Me
              } = ee;
              Me()
            }), (ee => {
              console.warn("The render debug topic didn't load", ee)
            }));
            const ke = Math.round(performance.now()),
              ie = ee.readViewQueuedPrograms();
            null !== ie && (0, de.F)("wasm_view_links", ke, (0, Oe.Ob)(ie));
            const me = null === Rg || null === mg ? 0 : Math.max(0, mg - Rg),
              Re = null === Rg ? 0 : Math.max(0, ke - Rg),
              ue = cF ? ee.readFirstViewWait(me, Re) : null;
            null !== ue && (0, de.C)(ue);
            if (cF && ge !== AP.U.Drawn) {
              const Me = ge === AP.U.HeldBackstop ? "held_draws" : "long",
                {
                  cause: Pe
                } = bK(ee);
              if (console.warn(`${YN} playable at ${ke} ms on the first view's ${Me} backstop, ${Pe}: it wasn't drawn whole in time`), (0, de.F)("wasm_view_backstop", ke, `${Me}:${Pe}`), "long" === Me) {
                var Ze, Se;
                const Me = null !== (Ze = null === (Se = aF) || void 0 === Se ? void 0 : Se.game) && void 0 !== Ze ? Ze : "";
                ug = new nB.c((() => {
                  const {
                    cause: Pe,
                    census: Be
                  } = bK(ee);
                  (0, KB.reportFirstViewNoTerrain)(Me, Pe, Be, ZQ), (0, WM.w)("noTerrain")
                }))
              }
            } else console.info(`${YN} playable at ${ke} ms${cF?"":" (no renderer)"}`);
            setTimeout(eg, 0), (0, zM.g)().catch((ee => {
              console.error(`${YN} item sprites didn't load, so item particles show the missing texture`, ee)
            })), QE.e.warm()
          }(ee), ie && null !== SF && 0 !== (ee.headerWord(aP.D.LoadSteps) & aP.U.MeshLanded) && (Dg = SF), (0, FE.f)(null !== SF && Dg === SF && rg !== SF), (0, FE.h)(null !== SF));
          (0, HP.Y)(ee, {
            worldgen: oQ,
            mesh: lQ
          }),
          function(ee) {
            ee.forEachEvent(of);
            for (const Me of af) try {
              (0, If.e)(Me)
            } catch (Re) {
              if ((0, oP.k)(Re)) {
                ee.crashOn(HP.o, Re);
                break
              }
              console.error(`${bf} an input action listener threw`, Re)
            }
            af.length = 0
          }(ee), fe && (0, QP.c)();
          return !ee.isStopped
        }(ee, Me, "all" === Be || Ee, fe)
      } finally {
        UF = Ee, Ee || (EF = performance.now(), BU())
      }
    }

    function uK(ee) {
      console.error(`${YN} a frame-start listener threw`, ee)
    }

    function ZK() {
      var ee, Me, Pe, Be;
      null === (ee = TQ) || void 0 === ee || ee.drain(NQ, QQ), null === (Me = pQ) || void 0 === Me || Me.drain(NQ), null === (Pe = cQ) || void 0 === Pe || Pe.drain(performance.now()), tF(NQ), null === (Be = qQ) || void 0 === Be || Be.drain()
    }

    function SK(ee) {
      console.error(`${YN} a before-frame listener threw`, ee)
    }

    function rK(ee) {
      var Me, Pe;
      const Be = dQ;
      if (null === Be) return;
      if (Be.isStopped || Gg || (0, nE.b)()) return void Zg.shown();
      const fe = Zg.end(ee, performance.now());
      if (null === fe) return;
      const {
        cause: Ee,
        census: Ne,
        loadSteps: Qe
      } = bK(Be), Fe = {
        cause: Ee,
        bound: 0 !== (Qe & aP.Q.PlayerBound),
        preload: 0 !== (Qe & aP.Q.JoinPreload),
        startupLoaded: aK(),
        renderPending: null !== (Me = null === (Pe = Be.lastHeader) || void 0 === Pe ? void 0 : Pe.renderPending) && void 0 !== Me ? Me : 0,
        wait: Be.readFirstViewWait(0, 0),
        canvasEmpty: null !== Eg && (0, AB.d)(Eg.element, Eg.canvas)
      };
      Fe.bound && null === Fe.wait && console.warn(`${YN} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, KB.reportFirstViewUnshown)(Sg, fe, Fe, Ne, ZQ), "hidden" !== ee && "pagehide" !== ee || (0, KB.flushCrashReports)(KM.e)
    }

    function IK() {
      document.hidden ? (ng = !0, rK("hidden")) : Zg.pageShown(performance.now())
    }

    function DK() {
      rK(document.hidden ? "hidden" : "pagehide")
    }

    function bK(ee) {
      const Me = (0, He.e)(),
        Pe = (0, He.k)(),
        Be = null === Me || null === Pe ? null : Pe.readDrawCensus(Me.api),
        fe = ee.headerWord(aP.D.LoadSteps);
      return {
        cause: (0, nB.k)(fe, Be),
        census: Be,
        loadSteps: fe
      }
    }
    const vK = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function nK(ee) {
      var Me;
      if (kg) return;
      if (null === mg && aK() && (mg = performance.now()), null === SF || 0 === (ee.headerWord(aP.D.LoadSteps) & aP.Q.PlayerBound) ? Rg = null : Rg ??= performance.now(), null === IF && null === SF) return;
      null === mg || Og || (Og = !0, (0, de.F)("wasm_startup_loaded", mg));
      let Pe = 0;
      null !== SF ? Pe = -1 : !0 === (null === (Me = WF) || void 0 === Me ? void 0 : Me.activated) && (Pe = ~aP.U.TerrainDrawn);
      const Be = ee.headerWord(aP.D.LoadSteps) & Pe & ~dg;
      if (0 === Be) return;
      dg |= Be;
      const fe = performance.now();
      var Ee, Ne, Qe;
      0 !== (Be & aP.U.PlayerChunk) && (Zg.playerChunk(fe, document.hidden), Sg = null !== (Ee = null !== (Ne = null === (Qe = aF) || void 0 === Qe ? void 0 : Qe.game) && void 0 !== Ne ? Ne : DF) && void 0 !== Ee ? Ee : "", (0, KB.warmCrashCounts)());
      for (const [Fe, ge] of Object.entries(vK)) 0 !== (Be & aP.U[Fe]) && (0, de.F)(ge, fe)
    }

    function AK() {
      return cF && aK()
    }

    function aK() {
      return jQ && oK()
    }

    function oK() {
      return null === TQ || TQ.startupDone
    }

    function wK(ee, Me) {
      const Pe = AQ;
      (null === Pe || void 0 === Pe ? void 0 : Pe.conn) === ee ? JK(Pe, Me) : OF++
    }

    function JK(ee, Me) {
      const {
        ws: Pe
      } = ee;
      return Pe.readyState === WebSocket.OPEN ? (Pe.send(Me), !0) : Pe.readyState === WebSocket.CONNECTING && ee.pendingBytes + Me.byteLength <= MQ ? (ee.pending.push(Me.slice()), ee.pendingBytes += Me.byteLength, !0) : (OF++, !1)
    }

    function XK() {
      return null !== SF && AK()
    }

    function lK() {
      var ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re;
      Gg = !0, vg.stop(), Ag.end(), (0, HE.endLookDebugTake)(), jE = null, lU(), (0, xe.G)().unlockPointer(), (0, xe.D)(null), null === (ee = YQ) || void 0 === ee || ee(), YQ = null, null === (Me = (0, He.k)()) || void 0 === Me || Me.followCursorAim(null), (0, QP.H)(), (0, He.d)(), uQ.stop(), null === (Pe = Ug) || void 0 === Pe || Pe(), Ug = null, null === (Be = Kg) || void 0 === Be || Be(), Kg = null, null === (fe = Ng) || void 0 === fe || fe.stop(), Ng = null, null === (Ee = Qg) || void 0 === Ee || Ee.stop(), Qg = null, (0, oB.o)(null), null === (Ne = aQ) || void 0 === Ne || Ne(), aQ = null, null === (Qe = oQ) || void 0 === Qe || Qe.stop(), oQ = null, null === (Fe = lQ) || void 0 === Fe || Fe.stop(), lQ = null, null !== (ge = OQ) && void 0 !== ge && null !== (Ue = ge.textures) && void 0 !== Ue && Ue.assets && (0, dE.l)(null), null === (Ke = OQ) || void 0 === Ke || Ke.stop(), OQ = null, RQ = null;
      const ue = GQ;
      GQ = null, ue && (ue.stop(), qK(ue)), null === (ke = pQ) || void 0 === ke || ke.dispose(), pQ = null, null === (ie = cQ) || void 0 === ie || ie.dispose(), cQ = null, TQ = null, null === (de = HQ) || void 0 === de || de(), HQ = null, null === (me = CQ) || void 0 === me || me(), CQ = null, null !== FF && (clearTimeout(FF), FF = null), null === (Oe = WQ) || void 0 === Oe || Oe.stop(), WQ = null, hg(), RE.d.release(), nU();
      const Ze = qQ;
      qQ = null;
      try {
        null === Ze || void 0 === Ze || Ze.dispose()
      } catch (Se) {
        console.warn(`${YN} the sky's images didn't release`, Se)
      }(0, gE.g)(null), null === (Re = kQ) || void 0 === Re || Re.pagePreviews().endSession(null === (0, lM.o)())
    }

    function GK(ee, Me) {
      var Pe, Be;
      const fe = null !== (Pe = null === (Be = GQ) || void 0 === Be ? void 0 : Be.details()) && void 0 !== Pe ? Pe : {},
        Ee = ee.site === xN || ee.site === HN || ee.site === KB.RENDER_RELOAD_SITE || ee.site === qN ? ee.error instanceof WebAssembly.RuntimeError || ee.error instanceof LP.e : !(0, TP.r)(ee.error) && (0, HP.T)(ee);
      Ee && ee.error instanceof Error && (0, lM.X)(ee.error);
      const Ne = Ee || ee.site === HP.H ? (0, KB.readTrap)(ee.error) : null,
        Qe = null !== Ne && (0, JP.e)(Ne.kind, Ne.refusedBytes) ? Ne.refusedBytes : 0,
        Fe = (0, QB.l)(),
        ge = null === VQ ? (0, fE.p)(function() {
          try {
            return (0, lM.v)().buffer.byteLength
          } catch {
            return 0
          }
        }(), Qe, Fe) : VQ.ceilingMayRefuse(Qe, Fe),
        Ue = Qe > 0 && !ge && cU() && !(0, nE.b)() ? (0, QB.o)() : void 0;
      var Ke;
      if (lK(), (0, nE.b)()) return og.releaseNow(), console.warn(`${YN} the session stopped at ${ee.site} as the page reloads`, ee.error), void((0, TP.r)(ee.error) || (null === (Ke = ee.header) || void 0 === Ke ? void 0 : Ke.lastError) === AP.B.CoreBusy || (0, KB.reportStoppedCore)(ee, Me, Ne, {
        memoryDetails: fe,
        memoryStep: Ue
      }));
      (0, KB.showCrash)(ee, Me, Ne, {
        memoryDetails: fe,
        memoryStep: Ue
      })
    }

    function VK(ee) {
      var Me, Pe;
      let {
        text: Be,
        reload: fe,
        stillBlocked: Ee
      } = ee;
      if (lg) return;
      lg = !0, (0, RB.Y)(), null === (Me = TF) || void 0 === Me || Me.abort(), TF = null, RE.d.release();
      const Ne = wg ? null !== (Pe = Be.cancel) && void 0 !== Pe ? Pe : "general:back" : null;
      !async function(ee, Me, Pe) {
        let Be = ee;
        for (; await AM(Be) && Me;) {
          if (null === Pe || kP(!1) || kP(!0)) return void(0, KM.k)();
          Be = Pe
        }
        wg && (0, KM.i)("/")
      }({
        ...Be,
        cancel: Ne
      }, fe, null === Ee ? null : {
        ...Ee,
        cancel: Ne
      })
    }

    function yK(ee, Me) {
      const Pe = performance.now();
      return !(Pe - dF[ee] < PQ) && (dF[ee] = Pe, console.warn(`${YN} ${Me}`), !0)
    }

    function LK(ee) {
      const {
        input: Me,
        net: Pe,
        worker: Be
      } = ee.rings, fe = ee.optionsDropped, Ee = Me.dropped + fe + Pe.dropped + Be.dropped + OF;
      Ee !== mF && yK("dropped", `${Ee} records dropped so far (input ${Me.dropped}, options ${fe}, net ${Pe.dropped}, worker ${Be.dropped}, net-out ${OF})`) && (mF = Ee)
    }

    function CK() {
      var ee, Me;
      const Pe = (0, OB.h)();
      if (null === Pe) return null;
      const Be = (0, bB.o)(Pe);
      return {
        ...Be,
        horizontal: Math.min(Be.horizontal, null !== (ee = null === (Me = GQ) || void 0 === Me ? void 0 : Me.shedDistanceInUse()) && void 0 !== ee ? ee : 1 / 0)
      }
    }
    const WK = new WeakSet;

    function YK(ee) {
      var Me, Pe;
      return {
        samples: cF ? fg : null,
        sunShadows: ee,
        renderDistance: null !== (Me = null === (Pe = CK()) || void 0 === Pe ? void 0 : Pe.horizontal) && void 0 !== Me ? Me : null
      }
    }

    function TK(ee) {
      DF = ee, (0, RB.M)()
    }

    function xK() {
      var ee, Me, Pe;
      const Be = CK();
      return {
        ...null === (ee = GQ) || void 0 === ee ? void 0 : ee.pageKillSnapshot(),
        renderDistance: null !== (Me = null === Be || void 0 === Be ? void 0 : Be.horizontal) && void 0 !== Me ? Me : null,
        renderDistanceVertical: null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.vertical) && void 0 !== Pe ? Pe : null,
        chunkCap: yQ,
        budgetBasis: LQ,
        renderBackend: (0, nE.C)(),
        adPreload: bF,
        ...(0, uB.c)(DF)
      }
    }

    function HK() {
      var ee, Me, Pe, Be;
      if (null === GQ) return {};
      const fe = null !== (ee = null === (Me = Eg) || void 0 === Me ? void 0 : Me.canvas) && void 0 !== ee ? ee : null;
      return {
        ...GQ.pageKillSnapshot(),
        renderBackend: (0, nE.C)(),
        canvasW: null !== (Pe = null === fe || void 0 === fe ? void 0 : fe.width) && void 0 !== Pe ? Pe : null,
        canvasH: null !== (Be = null === fe || void 0 === fe ? void 0 : fe.height) && void 0 !== Be ? Be : null,
        canvasMP: null === fe ? null : Math.round(fe.width * fe.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === fe ? null : fg
      }
    }

    function qK(ee) {
      var Me;
      console.info(`${YN} wasm memory at the session's end`, ee.details());
      const {
        wasmMainMiB: Pe,
        wasmWorkersMiB: Be,
        peakStoredChunks: fe
      } = ee.pageKillSnapshot(), Ee = navigator.deviceMemory;
      (0, qP.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: Pe,
        wasmWorkersMiB: Be,
        peakStoredChunks: fe
      }, {
        client: "wasm",
        renderBackend: null !== (Me = (0, nE.C)()) && void 0 !== Me ? Me : "none",
        os: (0, ZB.getOperatingSystem)(),
        deviceMemory: String(null !== Ee && void 0 !== Ee ? Ee : "unreported")
      })
    }

    function zK(ee, Me) {
      if (!ee.isStopped) try {
        Me()
      } catch (Pe) {
        ee.crash(HP.I, Pe)
      }
    }

    function pK() {
      return wQ ??= Pe.e(88).then((() => Pe(56343))).catch((ee => {
        throw wQ = null, ee
      })), wQ
    }
    async function cK() {
      const {
        createWorldgenWorker: ee,
        worldgenWorkerReady: Me
      } = await pK();
      return await Me(), ee
    }

    function jK(ee) {
      var Me;
      null === (Me = wQ) || void 0 === Me || Me.then(ee, (() => {}))
    }

    function sK() {
      return performance.now() - Math.max(EF, NF) >= BQ
    }

    function hK(ee) {
      const Me = document.hidden || QF ? "all" : "budget";
      QF = !0;
      const Pe = RK(ee, !1, Me);
      var Be;
      Pe && (LK(ee), null === (Be = GQ) || void 0 === Be || Be.afterFrame());
      return Pe
    }

    function tK(ee) {
      ee.isStopped || 0 === ee.rings.net.cursor || sK() && !hK(ee) || ee.rings.net.cursor > 0 && performance.now() - NF >= BQ / 2 && function(ee) {
        FF ??= setTimeout((() => {
          FF = null, tK(ee)
        }), BQ)
      }(ee)
    }

    function ek(ee, Me) {
      return async function(ee, Me, Pe) {
        let {
          stop: Be,
          stillWanted: fe,
          beforeReload: Ee
        } = Pe;
        const Ne = await (0, Gf.i)(ee, {
          stillWanted: fe,
          beforeReload: async () => {
            Be(), await Promise.all([(0, KB.flushCrashReports)(KM.e), null === Ee || void 0 === Ee ? void 0 : Ee()])
          },
          reload: KM.k
        });
        return Ne || Me(), Ne
      }(ee, Me, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: lK
      })
    }
    let Mk = !1;

    function Pk() {
      return Mk = !0, async function(ee, Me, Be) {
        const {
          gamePackSource: fe
        } = await Pe.e(131).then((() => Pe(43853)));
        await EK.packStep(ee, ((Pe, Ee) => Pe.packForGame(ee, fe(Me), Ee, Be)), Be)
      }(...arguments)
    }

    function Bk(ee) {
      ! function(ee, Me) {
        ee((ee => {
          null === ee || void 0 === ee || ee.subscribe((ee => {
            let {
              pack: Pe,
              gameSource: Be
            } = ee;
            Me(null === Be || null === Pe ? null : {
              pack: Pe,
              source: "" === Be ? null : Be
            })
          }))
        }))
      }(PK, ee)
    }
    let fk = !1,
      Ek = null,
      Nk = !1,
      Qk = !1;

    function Fk() {
      var ee;
      fk || (fk = !0, vM = (ee, Me) => (0, OM.v)(RM.e.get().getCurrentLanguageCode(), ee, Me), Tg("play", gM), (0, ke.n)(new Sk), Qe.gameBridge.attach(te), dk().catch((() => {})), (0, He.o)((ee => {
        SM(ee.setTextHost)
      })), ee = Kk, xF.add(ee), function(ee) {
        for (const Me of hQ) ee(Me);
        tQ.add(ee)
      }((ee => {
        Uk(gk[ee])
      })))
    }
    const gk = {
      booted: Ee.m.INITIALISE_NOA,
      texturesIn: Ee.m.REGISTRATION,
      modelsIn: Ee.m.SETUP_LIFEFORMS
    };

    function Uk(ee) {
      Fe.i.cU("matchmakeAndPlayStepCompleted", {
        step: ee,
        totalSubSteps: 1
      })
    }

    function Kk(ee) {
      if (!Nk) return;
      const {
        gameNameWithVariation: Me,
        lobbyName: Pe
      } = (0, ke.c)();
      if (ee.code === Be.c.serverUpdating.code) return (new Sk).leaveLive(), void ik(Me, Pe);
      Le.e.leftGame(Me, ee.code), Fe.i.cU("unwantedLeftGame", {
        reason: kk(ee),
        requiresRefresh: ee.requiresRefresh,
        canReconnect: null !== ee.reconnect,
        automaticallyReconnect: ee.reconnecting,
        canPlayAgain: ee.canPlayAgain,
        gameNameWithVariation: Me,
        lobbyName: Pe
      }), (new Sk).leaveLive()
    }

    function kk(ee) {
      return null !== ee.reasonKey ? {
        translationKey: ee.reasonKey
      } : "gameOrPluginKick" === ee.name ? (0, aM.d)(ee.reason) : `You have disconnected from the server.\n${ee.reason}`
    }

    function ik(ee, Me) {
      var Be;
      Be = (0, ge.s)(ee, Me), Promise.resolve().then((() => Pe(1769))).then((ee => {
        let {
          navigatePreserveSearch: Me
        } = ee;
        Me(Be)
      })).catch((ee => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ee), (0, KM.i)(Be)
      }))
    }

    function dk() {
      return Ek ??= Promise.all([Pe.e(89), Pe.e(93), Pe.e(90), Pe.e(91), Pe.e(92), Pe.e(112), Pe.e(109), Pe.e(319), Pe.e(222), Pe.e(292), Pe.e(259), Pe.e(245), Pe.e(58)]).then((() => Pe(43820))).then((ee => {
        try {
          ee.attachPlayGameSources()
        } catch (Me) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Me),
            function(ee) {
              DQ.then((Me => {
                null === Me || Me.isStopped || Gg ? console.warn(`${YN} the play sources threw as they attached, after the client stopped`, ee) : GK({
                  site: qN,
                  error: ee,
                  header: null
                }, ZQ)
              }))
            }(Me), Me
        }
      }), (ee => {
        throw Ek = null, new He.b(ee)
      })), Ek
    }
    async function mk(ee, Me) {
      Fk(), Mk = !0, Nk = !0;
      let Pe = {
          place: ee.place,
          matchedAt: ee.matchedAt
        },
        Ne = ee.place.gameNameWithVariation;
      const Qe = (0, Ke.f)();
      let Fe = null;
      const ge = await zg({
        matchmake: async () => {
          let Me = Pe;
          if (Pe = null, null === Me) {
            const Pe = await ee.rematch();
            if (Pe.isError()) throw Fe = Pe.asError().forward(), new Error(Pe.asError().message);
            Me = {
              place: Pe.getValue(),
              matchedAt: performance.now()
            }
          }
          Ne = Me.place.gameNameWithVariation, await (0, me.c)();
          return {
            target: await (0, BM.f)(ee.userContext, Me.place, BK(), Qe),
            matchedAt: Me.matchedAt,
            freshMs: BM.d
          }
        },
        pageReady: dk,
        onFailure: (ee, Me) => {
          null === Fe && function(ee, Me) {
            (0, KB.reportPageJoinFailure)(ee, ZQ, Me)
          }(ee, {
            sinceJoinStartMs: Me,
            game: Ne
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ee.userContext.invalidateTrafficCode(),
        signal: Me
      });
      switch (ge.kind) {
        case "joined":
          if (Qe) {
            setTimeout((() => {
              le.ready()
            }), 0);
            const {
              game: ee
            } = ge;
            (0, Ke.q)((() => {
              ee.endJoinAd() && ((0, de.B)(), le.adEnded())
            }))
          }
          return Qk || (Qk = !0, (0, Ve.b)()), Nk ? (Uk(Ee.m.CONNECT_TO_GAME_SERVER), Uk(Ee.m.SHADER_PACK), function() {
            var ee, Me;
            return null !== (ee = null === (Me = sQ) || void 0 === Me ? void 0 : Me.runsInJoinedGame()) && void 0 !== ee && ee
          }() && (0, Ge.h)(ee.userContext, Ne).catch((ee => {
            console.error("Failed to report the shader pack session", ee)
          })), function() {
            const ee = function() {
              var ee, Me;
              return null !== (ee = null === (Me = sQ) || void 0 === Me ? void 0 : Me.couldntRunInJoinedGame()) && void 0 !== ee ? ee : null
            }();
            null !== ee && (0, Ge.e)(ee)
          }(), fe.e.value(void 0)) : Zk("The server ended the game as it joined");
        case "failed":
          if (!ge.reloading) {
            if (null !== Fe) return Fe;
            if ((ge.error instanceof MM.j || ge.error instanceof MM.c) && ge.error.code === Be.c.serverUpdating.code) {
              if (Me.aborted) return Zk("Left the game while it loaded");
              const {
                gameNameWithVariation: ee,
                lobbyName: Pe
              } = (0, ke.c)();
              return ik(ee, Pe), Zk("The server is updating")
            }
            return ge.error instanceof UM.b ? fe.e.errorWithCode(ge.error.messageKey, Ee.m.SHADER_PACK, {
              severity: "medium"
            }) : fe.e.errorWithCode(function(ee) {
              if (ee instanceof MM.v || ee instanceof Ye.i) return ee.message;
              if (Ok(ee)) return (0, eM.h)(ee.code, ee.serverText);
              return eM.d
            }(ge.error), Ee.m.CONNECT_TO_GAME_SERVER, {
              error: Rk(ge.error) ? ge.error : void 0,
              severity: uk(ge.error),
              gameServerUnreachable: (0, PM.c)(ge.error),
              joinFailure: (0, PM.f)(ge.error),
              rematch: (0, Ce.b)(ge.error),
              gameRefused: (0, We.c)(ge.error)
            })
          }
          return Zk("Reloading into the new build");
        case "stopped":
          return Zk("The game client stopped, and shows why");
        case "Le":
          return Zk("Left the game while it loaded")
      }
    }

    function Ok(ee) {
      return ee instanceof MM.j || ee instanceof MM.c && "attach" !== ee.stage
    }

    function Rk(ee) {
      return !(ee instanceof MM.v) && !Ok(ee) && void 0 === (0, PM.c)(ee)
    }

    function uk(ee) {
      return Ok(ee) ? ee instanceof MM.c && (0, eM.f)(ee.code).requiresRefresh ? "medium" : "low" : Rk(ee) || ee instanceof MM.v ? "medium" : "low"
    }

    function Zk(ee) {
      return fe.e.errorWithCode(ee, Ee.m.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        Le: !0
      })
    }
    class Sk {
      leave(ee) {
        if ((0, Te.c)()) {
          var Me, Pe;
          if ((0, Ne.e)()) return;
          (0, ie.b)(!0 === (null === (Me = (0, Te.m)()) || void 0 === Me || null === (Pe = Me.currentViewer) || void 0 === Pe ? void 0 : Pe.unsavedChanges), ee)
        } else this.leaveLive()
      }
      leaveLive() {
        var ee;
        Mk && (null === (ee = BK()) || void 0 === ee || ee.endGamePack());
        if (!Nk) return;
        Nk = !1, (0, ye.f)();
        try {
          var Me;
          null === (Me = (0, He.k)()) || void 0 === Me || Me.clearWasmCameraScreen()
        } catch (Be) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", Be)
        }
        const {
          gameNameWithVariation: Pe
        } = (0, ke.c)();
        try {
          FU()
        } finally {
          (0, ke.q)({
            websocketUrl: null
          }), Fe.i.cU("leaveGame", {
            gameNameWithVariation: Pe
          }), (0, Ue.M)()
        }
      }
      isReplay() {
        return (0, Te.c)()
      }
    }
  },
  43762: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Be,
      g: () => Qe,
      j: () => Ne
    });
    const Be = 12e4,
      fe = 3e4,
      Ee = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ee => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        })
      };

    function Ne(ee) {
      return `it sent no start within ${Math.round(ee)} ms`
    }
    class Qe {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ee;
        this.timeoutMs = ee, this.onTimeout = Me, this.now = Pe, this.visibility = Be, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = Be.listen((() => {
          this.onVisibility()
        })), Be.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const ee = this.step;
        return null === ee ? 0 : Math.min(this.now() - ee.at, ee.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const ee = this.timeoutMs - this.counted;
        if (ee <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const Me = Math.min(ee, 5e3);
        this.step = {
          at: this.now(),
          ms: Me
        }, this.arm(Me, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ee, Me) {
        this.timer = setTimeout((() => {
          this.timer = null, Me()
        }), ee)
      }
    }
  },
  42427: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe
    });
    var Be = Pe(349),
      fe = Pe(1211);
    const Ee = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Ne = new Set(["creativeFlat", "skyGrid"]);

    function Qe(ee) {
      const Me = (0, Be.Sb)(ee);
      return "greenville" === Me ? !(0, Be.Mb)(ee) : "classic" !== Me ? Ee.has(Me) : !(0, fe.m)(ee) && !Ne.has((0, Be.Mb)(ee))
    }
  },
  40222: (ee, Me, Pe) => {
    function Be(ee) {
      return "string" !== typeof ee || 2 !== ee.length && ":" !== ee[2] ? null : ee[0] + ee[1]
    }
    Pe.d(Me, {
      C: () => Fe,
      G: () => Ze,
      H: () => Re,
      b: () => ue,
      d: () => Ae,
      h: () => ve,
      l: () => oe,
      n: () => Qe,
      p: () => Ne,
      t: () => Ee,
      x: () => ae,
      y: () => ne
    });
    const fe = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Ee(ee) {
      if (function(ee) {
          for (let Me = 0; Me < fe.length; Me++)
            if (ee === fe[Me]) return !0;
          return !1
        }(ee)) return !1;
      const Me = Be(ee);
      return "op" === Me || "ep" === Me || "wi" === Me || "pp" === Me || "fp:call" === ee || "fp:t" === ee
    }

    function Ne(ee) {
      return "fp" === Be(ee) && !Ee(ee)
    }

    function Qe(ee) {
      if ("string" !== typeof ee) return !1;
      return "o" === ee[0] && "p" === ee[1] && (2 === ee.length || ":" === ee[2]) || "fp:call" === ee || "2" === ee || "t" === ee || "a" === ee
    }

    function Fe(ee, Me) {
      return `~${function(ee){return ee.length<2?ee:":"===ee[1]?ee[0]:ee[0]+ee[1]}(Me)}~${ee}`
    }
    const ge = 200;

    function Ue(ee) {
      let Me = ee.length - 1;
      for (let Pe = 0; Pe < 2; Pe++) {
        const Pe = Me;
        for (; Me >= 0 && ee[Me] >= "0" && ee[Me] <= "9";) Me--;
        if (Me < 0 || Me === Pe || ":" !== ee[Me]) return -1;
        Me--
      }
      return Me + 1
    }

    function Ke(ee) {
      return "unknown" === ee || Ue(ee) >= 0
    }

    function ke(ee, Me) {
      return ee[Me] >= "\ud800" && ee[Me] <= "\udbff" && Me + 1 < ee.length && ee[Me + 1] >= "\udc00" && ee[Me + 1] <= "\udfff" ? 2 : 1
    }

    function ie(ee, Me, Pe) {
      return 2 === Pe ? 4 : ee[Me] <= "\x7f" ? 1 : ee[Me] <= "\u07ff" ? 2 : 3
    }

    function de(ee, Me, Pe) {
      let Be = 0;
      for (; Be < Me;) {
        const Me = ke(ee, Be),
          fe = ie(ee, Be, Me);
        if (fe > Pe) break;
        Pe -= fe, Be += Me
      }
      return Be
    }

    function me(ee, Me) {
      let Pe = Me + 8;
      if (Me < ee.length && "-" === ee[Me]) Pe = Me + 1;
      else
        for (let Be = Me; Be < Pe; Be++)
          if (Be >= ee.length || !(ee[Be] >= "0" && ee[Be] <= "9" || ee[Be] >= "a" && ee[Be] <= "f")) return -1;
      return Pe < ee.length && " " === ee[Pe] ? Pe + 1 : -1
    }

    function Oe(ee, Me) {
      const Pe = me(ee, Me),
        Be = Pe < 0 ? -1 : me(ee, Pe);
      return Be < 0 ? null : {
        script: Pe,
        where: Be
      }
    }

    function Re(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ee) return "t";
      const Pe = Oe(ee, 0);
      if (null === Pe || ee.length - Pe.where > ge) return "t";
      let Be = "";
      for (let ge = Pe.where; ge < ee.length; ge++) Be += ee[ge];
      if (!Ke(Be)) return "t";
      let fe = 2;
      for (let ge = 0; ge < ee.length;) {
        const Me = ke(ee, ge);
        fe += ie(ee, ge, Me), ge += Me
      }
      if (fe <= Me) return `t ${ee}`;
      const Ee = Ue(ee),
        Ne = Me - 2 - (ee.length - Ee);
      if (Ne < Pe.where) return "t";
      const Qe = de(ee, Ee, Ne);
      let Fe = "t ";
      for (let ge = 0; ge < Qe; ge++) Fe += ee[ge];
      for (let ge = Ee; ge < ee.length; ge++) Fe += ee[ge];
      return Fe
    }
    const ue = 62;

    function Ze(ee) {
      let Me = "so:";
      const Pe = de(ee, ee.length, ue - Me.length);
      for (let Be = 0; Be < Pe; Be++) Me += ee[Be];
      return Me
    }
    const Se = "BABYLON ",
      re = "DECODE ",
      Ie = "BABYLON@ ",
      De = "BABYLON~ ",
      be = "BABYLON~@ ";

    function ve(ee) {
      return Ze(Se + ee)
    }

    function ne(ee) {
      return Ze(De + ee)
    }

    function Ae(ee, Me) {
      return Ze(Ie + ee + " " + Me)
    }

    function ae(ee, Me) {
      return Ze(be + ee + " " + Me)
    }

    function oe(ee) {
      return Ze(re + ee)
    }
  },
  43687: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be
    });
    const Be = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  },
  41334: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(2610);
    const fe = ["none", "idle", "now"];

    function Ee() {
      const ee = () => (0, Be.C)();
      return {
        memoryBytes: () => (0, Be.v)().buffer.byteLength,
        reserveUpFront: Me => ee().aK(Me),
        reserveAhead: Me => ee().AK(Me),
        setCeiling: Me => {
          ee().oK(Me)
        },
        lowWater: () => fe[ee().wg()] ?? "none",
        stats: () => function(ee) {
          const Me = new Uint32Array((0, Be.v)().buffer, ee, 17),
            Pe = ee => Me[ee] ?? 0,
            fe = ee => ({
              upFront: Pe(ee),
              ahead: Pe(ee + 1),
              onDemandInFrame: Pe(ee + 2),
              onDemand: Pe(ee + 3)
            });
          return {
            memoryBytes: Pe(0),
            initialBytes: Pe(1),
            liveBytes: Pe(2),
            peakLiveBytes: Pe(3),
            headroomBytes: Pe(4),
            unusedBytes: Pe(5),
            ceilingBytes: Pe(6),
            reservesRefused: Pe(7),
            grows: fe(8),
            grownBytes: fe(12),
            allocationsRefused: Pe(16)
          }
        }(ee().wK()),
        takeBallast: () => ee().JK(),
        takePressure: () => ee().XK()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);