export const id = 85;
export const ids = [85];
export const modules = {
  43857: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      h: () => Me
    });
    const le = "The world isn't loaded, so no blocks can be seen.",
      Me = "The world isn't loaded, so nothing in it can be seen."
  },
  6644: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe
    });
    var le = je(20),
      Me = je(28),
      ae = je(1521),
      Re = je(4462);
    const ne = 3e4,
      Ye = 1e3;

    function re() {
      return "visible" === document.visibilityState && "inGame" === le.d.get("gameState") && (0, ae.s)()
    }

    function oe(ee, Qe) {
      (0, Re.z)() || function(ee, Qe, je) {
        let le = 0;
        const Me = setInterval((() => {
          Qe() && (le += Ye, le >= ee && (clearInterval(Me), je()))
        }), Ye)
      }(ne, re, (() => {
        Qe().then((() => {
          ee(`saved for the player after ${ne/1e3} s of play`), (0, Re.L)(), Me.i.iK("chat", {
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
  36927: (ee, Qe, je) => {
    function le(ee, Qe) {
      return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Qe * ee.length))]
    }

    function Me(ee) {
      return ee.toFixed(1)
    }
    je.d(Qe, {
      e: () => Me,
      h: () => le
    })
  },
  41820: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re,
      d: () => oe,
      e: () => ce,
      i: () => pe,
      m: () => me
    });
    var le = je(6644),
      Me = je(36927),
      ae = je(4462);
    const Re = 20,
      ne = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];

    function Ye(ee) {
      return [...ee].sort(((ee, Qe) => ee - Qe))
    }
    const re = [];

    function oe(ee, Qe, je) {
      return `${ee},${Qe},${je}`
    }
    class Ke {
      constructor() {
        this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ee, Qe) {
        var je;
        const le = null !== (je = this.pending.get(ee)) && void 0 !== je ? je : [];
        le.push({
          editAt: Qe,
          meshJobId: 0
        }), this.pending.set(ee, le)
      }
      frame(ee) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ee - this.lastFrameAt)), this.lastFrameAt = ee, this.frames++, ee - this.windowStart >= 1e3 && this.summarise(ee)
      }
      sent(ee, Qe, je, le, Me, ae, Re) {
        this.jobs.set(Qe, {
          sentAt: Re,
          receivedAt: 0,
          ahead: je,
          inFlight: le,
          capacity: Me,
          jobMs: 0
        }), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, je), this.maxCapacity = Math.max(this.maxCapacity, Me);
        for (const Ye of null !== (ne = this.pending.get(ee)) && void 0 !== ne ? ne : []) {
          var ne;
          ae.includes(Ye.meshJobId) || (Ye.meshJobId = Qe)
        }
      }
      received(ee, Qe, je) {
        const le = this.jobs.get(ee);
        void 0 !== le && (this.roundTrips.push(je - le.sentAt), le.receivedAt = je, le.jobMs = Qe)
      }
      failed(ee) {
        this.jobs.delete(ee)
      }
      reassign(ee, Qe, je) {
        this.jobs.delete(Qe);
        for (const Me of null !== (le = this.pending.get(ee)) && void 0 !== le ? le : []) {
          var le;
          Me.meshJobId === Qe && (Me.meshJobId = je)
        }
      }
      applied(ee, Qe, je) {
        const le = this.jobs.get(Qe);
        this.jobs.delete(Qe), void 0 !== le && this.show(ee, le, je, (ee => ee.meshJobId === Qe))
      }
      emptied(ee, Qe) {
        const je = {
          sentAt: Qe,
          receivedAt: Qe,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ee, je, Qe, (() => !0))
      }
      show(ee, Qe, je, le) {
        const Me = this.pending.get(ee);
        if (!Me) return;
        const ae = Me.filter((Me => !le(Me) || (this.record(ee, Me.editAt, Qe, je), !1)));
        ae.length > 0 ? this.pending.set(ee, ae) : this.pending.delete(ee)
      }
      cK(ee) {
        this.reported += ee, this === Ae && this.reported >= Re && null !== we && (we(), we = null)
      }
      record(ee, Qe, je, le) {
        const Me = {
          totalMs: le - Qe,
          slotMs: je.sentAt - Qe,
          workerMs: je.receivedAt - je.sentAt,
          applyMs: le - je.receivedAt,
          ahead: je.ahead,
          inFlight: je.inFlight,
          capacity: je.capacity,
          jobMs: je.jobMs
        };
        if (this.edits[this.nextEdit] = Me, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Me.totalMs), this.cK(1), Me.totalMs < 100 || ++this.outliers > 5) return;
        const Re = ee => Math.round(ee);
        (0, ae.p)("remesh", `slow edit (${ee}) shown in ${Re(Me.totalMs)} ms: slot ${Re(Me.slotMs)}, worker ${Re(Me.workerMs)} (${Me.ahead} ahead, ${Me.inFlight}/${Me.capacity} in flight; job ${Re(Me.jobMs)}), apply ${Re(Me.applyMs)}`)
      }
      summarise(ee) {
        const Qe = (ee - this.windowStart) / 1e3;
        for (const [je, le] of this.pending) {
          const Qe = le.filter((Qe => ee - Qe.editAt <= 1e4));
          this.gaveUp += le.length - Qe.length, this.cK(le.length - Qe.length), Qe.length > 0 ? this.pending.set(je, Qe) : this.pending.delete(je)
        }
        for (const [je, le] of this.jobs) ee - le.sentAt > (le.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(je);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0) {
          const ee = Ye(this.roundTrips),
            je = Ye(this.windowEdits),
            le = Math.max(0, this.outliers - 5);
          (0, ae.p)("remesh", `${Math.round(this.frames/Qe)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Me.h)(ee,.5))} max ${Math.round((0,Me.h)(ee,1))} ms | ${je.length} edits shown, p50 ${Math.round((0,Me.h)(je,.5))} max ${Math.round((0,Me.h)(je,1))} ms${le>0?`, ${le} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}`)
        }
        this.windowStart = ee, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ee = ne.map((ee => {
          const Qe = Ye(this.edits.map((Qe => Qe[ee])));
          return `${ee}: p50 ${Math.round((0,Me.h)(Qe,.5))} p90 ${Math.round((0,Me.h)(Qe,.9))} max ${Math.round((0,Me.h)(Qe,1))}`
        }));
        return [`${this.edits.length} edits`, ...ee].join("\n")
      }
      dump() {
        const ee = this.edits.map((ee => ne.map((Qe => Math.round(10 * ee[Qe]) / 10)).join(",")));
        return [this.stats(), ne.join(","), ...ee].join("\n")
      }
    }
    class ie {
      constructor(ee, Qe) {
        this.log = ee, this.xi = Qe
      }
      edit(ee, Qe, je) {
        const [le, Me, ae] = this.xi.dK.hRe(ee, Qe, je), Re = this.xi.dK.bf.df(le, Me, ae);
        Re && Re.Hf && this.log.edit(oe(le, Me, ae), performance.now())
      }
      sent(ee, Qe, je, le, Me) {
        this.log.sent(oe(ee.i, ee.j, ee.k), Qe, je, le, Me, re, performance.now())
      }
      received(ee) {
        this.log.received(ee.meshJobId, ee.jobMs, performance.now())
      }
      failed(ee) {
        this.log.failed(ee)
      }
      applied(ee, Qe) {
        this.log.applied(oe(ee.i, ee.j, ee.k), Qe, performance.now())
      }
    }
    let Ae = null,
      we = null,
      fe = !1,
      Ne = null;

    function Pe() {
      return new Promise((ee => {
        null !== Ae && Ae.reported >= Re ? ee() : we = ee
      }))
    }

    function me() {
      const ee = new Ke;
      return Ae = ee, (0, ae.l)("remesh", (() => ee.dump())), (0, ae.e)("remeshStats", (() => {
        console.log(ee.stats())
      })), fe || (fe = !0, (0, le.e)((ee => {
        (0, ae.p)("remesh", ee)
      }), Pe)), ee
    }

    function pe(ee) {
      const Qe = me();
      Ne = new ie(Qe, ee), ee.jT.meshProbe = Ne, ee.on("beforeRender", (() => {
        Qe.frame(performance.now())
      }))
    }

    function ce(ee, Qe, je) {
      var le;
      null === (le = Ne) || void 0 === le || le.edit(ee, Qe, je)
    }
  },
  37185: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    const le = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Me = {
        ...le,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ae = {
        player: le,
        store: Me,
        showcase: {
          ...Me,
          target: [0, 1.9, 0]
        }
      }
  },
  36959: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = new Set(["chunkBorders"])
  },
  40581: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => le
    });
    const le = 3,
      Me = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  37182: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      f: () => re
    });
    var le = je(1902),
      Me = je(37185);

    function ae(ee) {
      var Qe;
      return {
        ...Me.d.store,
        yaw: Me.d.store.yaw + (null !== (Qe = le.d[ee].previewYaw) && void 0 !== Qe ? Qe : 0)
      }
    }

    function Re(ee, Qe) {
      ee instanceof Promise ? ee.then(Qe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Qe(ee)
    }
    class ne {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Re(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Qe;
        this.view = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.show(ee)
      }
      resize(ee, Qe) {
        var je;
        this.size = {
          width: ee,
          height: Qe
        }, null === (je = this.opened) || void 0 === je || je.resize(ee, Qe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class Ye {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Re(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Qe, je] of this.cosmetics) ee.setCosmetic(Qe, je);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.opened) || void 0 === Qe ? void 0 : Qe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Qe) {
        var je;
        this.cosmetics.set(ee, Qe), null === (je = this.opened) || void 0 === je || je.setCosmetic(ee, Qe)
      }
      setNametag(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.setNametag(ee)
      }
      playEmote(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.playEmote(ee)
      }
      setArmour(ee) {
        var Qe;
        this.armour = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setArmour(ee)
      }
      setParked(ee) {
        var Qe;
        this.parked = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setParked(ee)
      }
      setStill(ee) {
        var Qe;
        this.still = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setStill(ee)
      }
      setOrbit(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      async untilDrawn(ee) {
        var Qe;
        await this.ready, await (null === (Qe = this.opened) || void 0 === Qe ? void 0 : Qe.untilDrawn(ee))
      }
      resize() {
        for (var ee, Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        this.size = je, null === (ee = this.opened) || void 0 === ee || ee.resize(...je)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const re = new class {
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
        return new ne(this.current().openMob(ee))
      }
      openPet(ee) {
        return new ne(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new ne(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Qe) {
        return new Ye(this.current().openCharacter(ee, Qe))
      }
    }
  },
  43241: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      reportShaderPackCouldntRun: () => Ke,
      reportShaderPackFailedInGame: () => ie,
      reportShaderPackSession: () => Ae
    });
    var le = je(713),
      Me = je(856),
      ae = je(1832),
      Re = je(2174),
      ne = je(1837),
      Ye = je(40175),
      re = je(1039),
      oe = je(4973);

    function Ke(ee) {
      (0, Re.reportClientError)("matchmake_failed", ee, le.p[le.p.SHADER_PACK])
    }

    function ie() {
      Ke("shaderPack:failedToCompile"), oe.shaderPackPage.loadActive().then((async ee => {
        if (null !== ee && void 0 !== ee && ee.presetCopy) {
          const {
            turnOffFailedPreset: Qe
          } = await je.e(163).then((() => je(8691)));
          await Qe(ee.presetCopy)
        }
      })).catch((ee => {
        console.error("Failed to turn off the shader pack preset", ee)
      }))
    }
    async function Ae(ee, Qe) {
      var je;
      const le = null === (je = await oe.shaderPackPage.preload()) || void 0 === je ? void 0 : je.listing,
        Re = (0, Ye.b)();
      le && null !== Re && await ne.b.reportShaderPackSession(ee, {
        packId: le.packId,
        sourceHash: le.sourceHash,
        game: (0, ae.e)(Qe, Me.s, "other"),
        playSessionId: Re,
        visitSessionId: (0, re.getVisitSessionId)()
      })
    }
  },
  37024: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(1539);

    function Me() {
      var ee, Qe;
      return null !== (ee = null === (Qe = screen.orientation) || void 0 === Qe ? void 0 : Qe.type) && void 0 !== ee ? ee : innerWidth > innerHeight ? "landscape" : "portrait"
    }
    const ae = new class {
      constructor() {
        this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
          document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
        }
      }
      isHeld() {
        return this.holding && Me() !== this.heldOrientation && (this.holding = !1), this.holding
      }
      hold() {
        this.heldOrientation = Me(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
          this.holding && (0, le.Ef)(new Error("Game view size held for 60 s"))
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
        let Qe = !1;
        return () => {
          if (Qe && this.isHeld()) return null;
          const je = ee();
          return Qe ||= null !== je, je
        }
      }
      onRelease(ee) {
        return this.resizers.add(ee), () => {
          this.resizers.delete(ee)
        }
      }
    }
  },
  11360: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      f: () => Me
    });
    let le = Promise.resolve();

    function Me(ee) {
      le = ee
    }

    function ae() {
      return le
    }
  },
  40181: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      f: () => Re
    });
    let le = 0;
    const Me = new Set;

    function ae(ee) {
      le++;
      const Qe = () => {
        if (le--, 0 === le)
          for (const ee of [...Me]) ee()
      };
      return ee.then(Qe, Qe), ee
    }

    function Re(ee) {
      return new Promise((Qe => {
        let je = !1;
        const ae = () => {
            je || (je = !0, clearTimeout(Re), Me.delete(ae), setTimeout(Qe, 0))
          },
          Re = setTimeout(ae, ee);
        0 !== le ? Me.add(ae) : ae()
      }))
    }
  },
  40151: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      e: () => ae
    });
    const le = 2;

    function Me(ee) {
      var Qe;
      return !0 !== (null === ee || void 0 === ee ? void 0 : ee.saveData) && !/2g$/.test(null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.effectiveType) && void 0 !== Qe ? Qe : "")
    }

    function ae() {
      return Me(navigator.connection)
    }

    function Re() {
      return ee = navigator.connection, Qe = navigator.hardwareConcurrency, void 0 !== ee && Me(ee) && "cellular" !== ee.type && void 0 !== Qe && Qe > 0 && Qe <= le;
      var ee, Qe
    }
  },
  45257: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => re,
      k: () => Ye
    });
    var le = je(2132);
    const Me = 33177600,
      ae = 3e4;
    let Re = !1;

    function ne(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: ne = 1,
        type: Ye = "image/png",
        quality: re
      } = le;
      return ee.UK() ? Re ? Promise.reject(new Error("A screenshot is already being taken")) : (Re = !0, new Promise(((le, oe) => {
        let Ke, ie = 2,
          Ae = null;
        const we = () => {
          var Qe;
          Re = !1, null === (Qe = Ae) || void 0 === Qe || Qe(), clearTimeout(Ke);
          try {
            ee.restoreSize()
          } catch (je) {
            console.error("A screenshot couldn't size the canvas back", je)
          }
        };
        Ke = setTimeout((() => {
          we(), oe(new Error("No frame was drawn to capture"))
        }), ae);
        try {
          const le = function(ee, Qe, je) {
            const le = Math.max(1, ee),
              ae = Math.max(1, Qe),
              Re = Math.min(1, je / Math.max(le, ae), Math.sqrt(Me / (le * ae)));
            return {
              width: Math.max(1, Math.floor(le * Re)),
              height: Math.max(1, Math.floor(ae * Re))
            }
          }(Qe, je, ee.maxTextureSize);
          ee.resize(le.width, le.height, ne * le.width / Math.max(1, Qe))
        } catch (fe) {
          return we(), void oe(fe)
        }
        Ae = ee.onFrameDrawn((() => {
          if (ie--, ie > 0) return;
          const {
            canvas: Qe
          } = ee, je = {
            width: Qe.width,
            height: Qe.height
          };
          try {
            "toBlob" in Qe ? Qe.toBlob((ee => {
              ee ? le({
                blob: ee,
                ...je
              }) : oe(new Error("The canvas gave no image"))
            }), Ye, re) : Qe.convertToBlob({
              type: Ye,
              quality: re
            }).then((ee => {
              le({
                blob: ee,
                ...je
              })
            }), oe)
          } catch (fe) {
            oe(fe)
          } finally {
            we()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function Ye(ee) {
      return ee.UK() ? new Promise(((Qe, je) => {
        let le;
        const Me = ee.onFrameDrawn((() => {
          Me(), clearTimeout(le), createImageBitmap(ee.canvas).then(Qe, je)
        }));
        le = setTimeout((() => {
          Me(), je(new Error("No frame was drawn to take"))
        }), ae)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function re(ee, Qe, je) {
      try {
        const Me = await ne(ee, Qe, je);
        (0, le.c)(Me.blob, `bloxd-screenshot-${Me.width}x${Me.height}-${Date.now()}.png`)
      } catch (Me) {
        console.error("Error taking screenshot:", Me)
      }
    }
  },
  41529: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    const le = {
      noaReady: null,
      chunkRequested: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    }
  },
  43203: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re
    });
    var le = je(439),
      Me = je(799),
      ae = je(42);

    function Re() {
      ae.i.setItem(le.Rb, ae.i.getItem(le.Rb) + 1), (0, Me.is99NightsCrazyGamesBundle)() && ae.i.setItem(le.Ob, ae.i.getItem(le.Ob) + 1)
    }
  },
  36992: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      h: () => Me
    });
    let le = null;

    function Me() {
      le = performance.now()
    }

    function ae() {
      return le
    }
  },
  45174: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => Ce,
      F: () => Le,
      H: () => We,
      I: () => ze,
      L: () => ke,
      P: () => de,
      S: () => Ue,
      c: () => Oe,
      e: () => Ie,
      f: () => te,
      g: () => Xe,
      k: () => Be,
      m: () => ge,
      p: () => ye,
      r: () => Te,
      t: () => Je,
      w: () => qe,
      z: () => Ve
    });
    var le = je(1704),
      Me = je(28),
      ae = je(1521),
      Re = je(3845),
      ne = je(6856),
      Ye = je(6823),
      re = je(5591);
    let oe, Ke = !1,
      ie = !1,
      Ae = !1,
      we = !1;
    const fe = 1300,
      Ne = 3e3;
    let Pe = 0,
      me = !1,
      pe = !1,
      ce = 0;
    const ve = 2;
    let Se = !1,
      he = !1;
    const Ge = new Set,
      Fe = new Set;

    function ge() {
      return Ke
    }

    function te() {
      return pe
    }

    function Be() {
      return he
    }

    function ze() {
      return (0, ae.s)() && !he
    }

    function Le(ee) {
      let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ee !== he) {
        he = ee;
        for (const ee of [...Fe]) ee(he);
        Qe && de()
      }
    }

    function Te(ee) {
      return Fe.add(ee), () => {
        Fe.delete(ee)
      }
    }

    function Ue() {
      (0, ne.i)(Re.B.Menu, (0, ae.s)() ? 0 : Re.B.Menu)
    }

    function qe() {
      pe = !1, ce = 0, Ue(), de()
    }

    function Je(ee) {
      return Ge.add(ee), () => {
        Ge.delete(ee)
      }
    }

    function We(ee) {
      ie = !1, ee !== Ke && (Ke = ee, we = !1, clearTimeout(oe), Ae = !Ke && Se, Ke ? (me = !1, pe = !1, ce = 0) : ze() && !Se && (pe = !0), Se = !1, Ke && !ze() && Ee(), ue(), Ae && de())
    }

    function Ce(ee) {
      ee !== me && (me = ee, ee || de())
    }

    function ye() {
      ie = !1, we || !0 !== (0, re.h)() || (we = !0, clearTimeout(oe), oe = setTimeout(He, fe))
    }

    function Ie() {
      return (!ie || performance.now() - Pe > Ne) && (ie = (0, Ye.Q)().lockPointer(), Pe = performance.now()), ie
    }

    function He() {
      se() && be() && Ie()
    }

    function se() {
      return ze() && !Ke && !me && !(0, le.k)()
    }

    function be() {
      return Ae && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, re.e)()
    }

    function de() {
      ze() ? se() && !pe && be() && Ie() : Ke && !Se && Ee()
    }

    function ke() {
      pe ? (0, re.g)() ? xe() : ce = ve : de()
    }

    function Oe() {
      ce > 0 && 0 === --ce && xe()
    }

    function Xe() {
      ce = 0
    }

    function xe() {
      se() && !0 === (0, re.h)() && Ie()
    }

    function Ee() {
      Se = !0, (0, Ye.Q)().unlockPointer()
    }

    function Ve() {
      ie = !1, Ae = !1, we = !1, clearTimeout(oe), me = !1, pe = !1, ce = 0, Se = !1;
      const ee = Ke;
      Ke = !1, ee && ue()
    }

    function ue() {
      for (const ee of [...Ge]) ee(Ke);
      Me.i.iK("pointerLockUpdate", Ke)
    }
  },
  43967: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      d: () => ne,
      f: () => Ke,
      i: () => re,
      j: () => Re,
      m: () => oe,
      p: () => Ye
    });
    let le = null,
      Me = null,
      ae = null;

    function Re(ee) {
      le = ee
    }

    function ne() {
      return le
    }

    function Ye(ee) {
      Me = ee
    }

    function re() {
      return Me
    }

    function oe(ee) {
      ae = ee
    }

    function Ke() {
      return ae
    }

    function ie() {
      var ee, Qe;
      return !0 === (null === (ee = Me) || void 0 === ee || null === (Qe = ee.currentViewer) || void 0 === Qe ? void 0 : Qe.inPlayback)
    }
  },
  45099: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye
    });
    var le = je(43857),
      Me = je(40581);

    function ae(ee) {
      return {
        current: () => ee,
        watch: () => () => {}
      }
    }

    function Re() {}
    const ne = Object.freeze([0, 0, 0]),
      Ye = {
        states: {
          health: ae({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: ae({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: ae({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: ae({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: ae({}),
          creativeVisibility: ae({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: ae(null),
          heldItemAim: ae({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: ae(!1),
          gliderBoostFuel: ae(0),
          flight: ae({
            canFly: !1,
            flying: !1
          }),
          crafting: ae({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: ae({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: ae({}),
          fullInventory: ae(!1),
          crosshairTarget: ae({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: ae(!0),
          freeCamera: ae({
            allowed: !1,
            movesFly: !1
          }),
          replay: ae(null),
          replayEdits: ae(null),
          replayRecorder: ae(Me.c),
          replayVideoExporting: ae(!1)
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
          selectHotbarSlot: Re,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Re,
          setInventoryOpen: Re,
          changeIronChestPasskey: Re,
          dragReplayCamera: Re,
          applyTemporaryThirdPerson: Re,
          holdEmoteWheel: Re,
          recordFlyingMiddleText: Re,
          focusCrafting: Re,
          craftRecipe: () => ({
            ko: 0,
            ZR: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Re,
          setShopOpen: Re,
          buyShopItem: Re,
          saveBedwarsQuickBuy: Re,
          lobbyManage: Re,
          sendChatMessage: () => !1,
          ignorePlayer: Re,
          reportPlayer: Re,
          reportWorldCodeChat: Re,
          requestDiscordReportKey: Re,
          reportLobbyOrGame: Re,
          playEmote: Re,
          updateMyCosmetic: Re,
          writeOnBoard: Re,
          writeBook: Re,
          writeNameTag: Re,
          setCustomLobbyBlock: Re,
          openIronChest: Re,
          sendCodeCollab: Re,
          clickCodeBlock: Re,
          bindCustomButtonKeys: Re,
          pressCustomButton: Re,
          moveReplayFreecam: Re,
          holdReplayFreecamVertical: Re,
          respawn: Re,
          wakeUp: Re,
          requestLeaderboard: Re,
          completeTask: Re,
          setServerCookie: Re,
          achievementRequest: Re,
          answerUiRequest: Re,
          chooseRewardedAd: Re,
          setCameraZoom: Re,
          setFreeCameraMovesFly: Re,
          setBlockHighlight: Re,
          setCrosshairInteractPrompt: Re,
          setLookSensitivity: Re,
          replayAction: Re,
          setReplayPlaying: Re,
          seekReplay: Re,
          setReplayCameraMode: Re,
          syncReplayCameraMode: Re,
          setReplayCameraKeyframe: Re,
          moveReplayCameraKeyframe: Re,
          deleteReplayCameraKeyframes: Re,
          setReplayPlaybackMark: Re,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Re,
          exportReplayVideo: Re,
          toggleRecording: Re,
          saveClip: Re,
          setRecorderPrefs: Re,
          setReplayViewerOpen: Re
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => le.d,
          worldCodeAiGameState: () => le.h
        },
        lookups: {
          localPos: () => ne,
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
  6842: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => ae,
      i: () => ne
    });
    var le = je(3845),
      Me = je(6849);

    function ae(ee) {
      let {
        action: Qe,
        flags: je
      } = ee;
      return "mid-fire" === Qe && 0 !== (je & le.c.AltLeftClick)
    }
    const Re = new Set;

    function ne(ee) {
      return Re.add(ee), () => {
        Re.delete(ee)
      }
    }

    function Ye(ee) {
      const Qe = Me.b[255 & ee];
      if (void 0 === Qe) return;
      const je = ee >>> 8 & 255,
        ae = {
          action: Qe,
          down: 0 !== (je & le.c.Down),
          flags: je,
          press: ee >>> 16
        };
      for (const le of Re) le(ae)
    }
  },
  40422: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      i: () => ie,
      m: () => Pe,
      q: () => re
    });
    var le = je(20),
      Me = je(3845),
      ae = je(3852),
      Re = je(3861),
      ne = je(4005),
      Ye = je(28);

    function re(ee, Qe) {
      return (!(0, Re.c)() || 0 === ee && 0 === Qe) && (0, ae.z)(Me.h.Joystick, 0, ee, Qe, 0)
    }
    const oe = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Ke(ee) {
      return ee.classList.contains("TouchKeyHit") && Ae() ? null : ee.firstElementChild
    }

    function ie(ee) {
      return ee.classList.contains("TouchKeyHit") && !ee.classList.contains("CanvasZone") ? {
        whole: !Ae(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: we(Ke(ee))
      }
    }

    function Ae() {
      return document.documentElement.classList.contains(ne.k)
    }

    function we(ee) {
      return !(ee instanceof HTMLElement) || ee.offsetWidth <= 0 || ee.offsetHeight <= 0 ? null : {
        width: ee.offsetWidth,
        height: ee.offsetHeight
      }
    }

    function fe(ee, Qe) {
      const je = ee => Math.min(65535, Math.round(4 * ee));
      return (je(ee) | je(Qe) << 16) >>> 0
    }

    function Ne(ee) {
      return {
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2,
        radius: Math.min(ee.width, ee.height) / 2
      }
    }
    const Pe = new class {
      constructor(ee) {
        this.write = ee, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Qe ? this.elements.set(ee, {
          element: Qe,
          hidden: je
        }) : this.elements.delete(ee), this.measureOne(ee)
      }
      measure() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ee.left, this.canvasTop = ee.top;
        for (const Qe of this.elements.keys()) this.measureOne(Qe)
      }
      hitZone(ee, Qe) {
        let je = null,
          le = 1;
        for (const Me of this.elements.keys()) {
          const ae = this.shown(Me);
          if (!ae) continue;
          const {
            rect: Re,
            element: ne
          } = ae, Ye = Ne(Re), re = Math.max(0, Re.width / 2 - Ye.radius), oe = Math.max(0, Re.height / 2 - Ye.radius), ie = Math.max(0, Math.abs(ee - Ye.x) - re), Ae = Math.max(0, Math.abs(Qe - Ye.y) - oe), fe = ne.firstElementChild;
          let Pe = Math.hypot(ie, Ae) / Ye.radius;
          const me = we(Ke(ne));
          me && (Pe = Math.min(Pe, Math.max(2 * Math.abs(ee - Ye.x) / me.width, 2 * Math.abs(Qe - Ye.y) / me.height))), Pe < le && (je = {
            code: Me,
            element: ne,
            key: fe,
            ...Ye
          }, le = Pe)
        }
        return je
      }
      measureOne(ee) {
        const Qe = this.shown(ee);
        if (!Qe) return void this.write(Me.h.TouchZone, ee, 0, 0, 0);
        const {
          rect: je,
          element: le
        } = Qe, ae = Ne(je);
        this.write(Me.h.TouchZone, ee, ae.x - this.canvasLeft, ae.y - this.canvasTop, fe(je.width, je.height));
        const Re = we(Ke(le));
        this.write(Me.h.TouchZone, 256 | ee, 0, 0, Re ? fe(Re.width, Re.height) : 0)
      }
      shown(ee) {
        const Qe = this.elements.get(ee),
          je = le.d.get("worldPanelHud");
        if (!Qe || Qe.hidden || "none" === je) return null;
        const Me = Qe.element.getBoundingClientRect();
        return Me.width <= 0 || Me.height <= 0 ? null : {
          rect: Me,
          element: Qe.element
        }
      }
    }(ae.z);
    (0, Ye.k)(ne.e, (() => {
      Pe.measure()
    }))
  },
  45154: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      f: () => re
    });
    var le = je(45159),
      Me = je(43078),
      ae = je(40171),
      Re = je(39583),
      ne = je(39742);
    const Ye = le.d.timeForPlayerToConnect - 1e4;
    async function re(ee, Qe, je, le) {
      let Ye;
      try {
        Ye = await ee.getTrafficCode()
      } catch (we) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", we), new ne.y(we)
      }
      const {
        gameNameWithVariation: re,
        lobbyName: oe
      } = Qe, Ke = () => {
        const Qe = (0, ae.i)(ee, re, oe, Ye, (ee => {
          var Qe;
          return null !== (Qe = null === je || void 0 === je ? void 0 : je.isUsingCustomGameTexturePack(ee)) && void 0 !== Qe && Qe
        }));
        Qe.joinOptions.wasmClient = !0;
        const Me = (0, Re.H)();
        return null !== Me && (Qe.joinOptions.renderBackend = Me), Qe.joinOptions.joinAdHold = le, Qe
      }, {
        roomName: ie,
        joinOptions: Ae
      } = Ke();
      return {
        endpoint: Qe.endpoint,
        roomName: ie,
        joinOptions: Ae,
        session: {
          gameNameWithVariation: re,
          lobbyName: oe,
          playerDbId: ee.whamm
        },
        optionsAfterRefusal: async Qe => await (0, Me.c)(ee, Qe) ? Ke().joinOptions : null
      }
    }
  },
  39413: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => me,
      g: () => Ke,
      j: () => fe,
      n: () => Ae,
      o: () => ie,
      r: () => pe,
      s: () => Ne,
      t: () => Pe,
      u: () => we
    });
    const le = 30,
      Me = 4;
    let ae = 0,
      Re = [],
      ne = !1,
      Ye = !1,
      re = Number.NEGATIVE_INFINITY,
      oe = [];

    function Ke() {
      0 === ae && (ne = !1, Ye = !1), ae++;
      let ee = !1;
      return () => {
        ee || (ee = !0, ae--)
      }
    }

    function ie() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : le;
      ae + Re.length === 0 && (ne = !1);
      const Qe = {
        fps: ee
      };
      return Re.push(Qe), () => {
        const ee = Re.indexOf(Qe);
        ee >= 0 && Re.splice(ee, 1)
      }
    }

    function Ae(ee) {
      ee && (Ye = !0)
    }

    function we() {
      return Ye
    }

    function fe(ee) {
      ne = ee
    }

    function Ne() {
      return ae > 0
    }

    function Pe(ee) {
      return !(ae + Re.length > 0 && (ne || ee - re < 1e3 / Math.min(ae > 0 ? le : 1 / 0, ...Re.map((ee => ee.fps))) - Me)) && (re = ee, !0)
    }

    function me(ee) {
      return oe.push(ee), () => {
        oe = oe.filter((Qe => Qe !== ee))
      }
    }

    function pe() {
      if (0 === oe.length) return;
      const ee = oe;
      oe = [];
      for (const je of ee) try {
        je()
      } catch (Qe) {
        console.warn("[bloxd-previews] an after-draw callback threw", Qe)
      }
    }
  },
  7104: (ee, Qe, je) => {
    function le(ee, Qe) {
      return Re(ee, Qe)
    }

    function Me(ee, Qe) {
      return Re(ae(ee), ae(Qe))
    }

    function ae(ee) {
      var Qe, je, le, Me, ae;
      return {
        textureOverrides: null !== (Qe = ee.textureOverrides) && void 0 !== Qe ? Qe : {},
        modelOverrides: null !== (je = ee.modelOverrides) && void 0 !== je ? je : {},
        skyBoxes: null !== (le = ee.skyBoxes) && void 0 !== le ? le : {},
        customCss: null !== (Me = ee.customCss) && void 0 !== Me ? Me : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ae = ee.animations) && void 0 !== ae ? ae : {}
      }
    }

    function Re(ee, Qe) {
      if (ee === Qe) return !0;
      if ("object" !== typeof ee || "object" !== typeof Qe || null === ee || null === Qe || Array.isArray(ee) !== Array.isArray(Qe)) return !1;
      const je = ee,
        le = Qe,
        Me = Object.keys(je);
      return Me.length === Object.keys(le).length && Me.every((ee => Object.prototype.hasOwnProperty.call(le, ee) && Re(je[ee], le[ee])))
    }
    je.d(Qe, {
      b: () => Me,
      e: () => le
    })
  },
  45199: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Se,
      e: () => ce,
      f: () => fe,
      h: () => we
    });
    var le = je(2235),
      Me = je(1441),
      ae = je(43072),
      Re = je(8515),
      ne = je(39754),
      Ye = je(39742);
    const re = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      oe = 3,
      Ke = [500, 1500];

    function ie(ee) {
      const Qe = new URL(ee);
      return {
        secure: "https:" === Qe.protocol || "wss:" === Qe.protocol,
        host: Qe.host,
        pathname: Qe.pathname.replace(/\/+$/, ""),
        search: Qe.searchParams.toString()
      }
    }

    function Ae(ee, Qe, je) {
      const {
        secure: le,
        host: Me,
        pathname: ae,
        search: Re
      } = ie(ee);
      return `${le?"https":"http"}://${Me}${ae}/matchmake/${Qe}/${encodeURIComponent(je)}${Re?`?${Re}`:""}`
    }

    function we(ee, Qe) {
      var je;
      const le = null !== (je = Qe.protocol) && void 0 !== je ? je : "ws";
      if ("ws" !== le) throw new Error(`seat reservation asks for the ${le} transport`);
      const {
        secure: Me,
        host: ae,
        pathname: Re,
        search: ne
      } = ie(ee), Ye = new URLSearchParams(ne);
      Ye.append("sessionId", Qe.sessionId), Qe.reconnectionToken && Ye.append("reconnectionToken", Qe.reconnectionToken);
      return `${Me?"wss":"ws"}://${Qe.room.publicAddress||`${ae}${Re}`}/${Qe.room.processId}/${Qe.room.roomId}?${Ye.toString()}`
    }
    async function fe(ee, Qe, je) {
      var ne;
      let re = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const ie = null !== (ne = re.sleep) && void 0 !== ne ? ne : le.e,
        we = new Me.c(re.signal),
        fe = new Re.e((() => {
          (0, Me.l)(we.controller, new Re.h("seat"))
        })),
        {
          signal: pe
        } = we;
      try {
        const le = await (0, ae.g)((() => async function(ee, Qe, je, le) {
          var ae;
          const {
            signal: Re,
            sleep: ne
          } = le, re = Ae(ee, "joinOrCreate", Qe), ie = JSON.stringify(je);
          let we = null;
          for (let Ae = 0; Ae < oe; Ae++) {
            var fe;
            if (Ae > 0) await ne(null !== (fe = Ke[Ae - 1]) && void 0 !== fe ? fe : 1500, Re);
            let ee;
            (0, Me.w)(Re);
            try {
              ee = await Pe(re, ie, le)
            } catch (pe) {
              (0, Me.w)(Re), we = Ne(pe);
              continue
            }
            const {
              response: Qe,
              answer: je,
              refusal: ae,
              lost: oe
            } = ee;
            if (null === oe) {
              if (null !== ae) throw me(ae, je);
              if (Qe.ok && null !== je && he(je)) return je;
              we = new Ye.w(`seat request answered HTTP ${Qe.status}${null===je?" without JSON":" without a seat"}`, !1, void 0, Qe.status)
            } else we = Ne(oe.error)
          }
          throw null !== (ae = we) && void 0 !== ae ? ae : new Ye.w("seat request made no attempt", !1)
        }(ee, Qe, je, {
          ...re,
          signal: pe,
          sleep: ie
        })), pe, ie);
        return fe.answered(), le
      } finally {
        fe.stop(), we.unfollow()
      }
    }

    function Ne(ee) {
      return new Ye.w(ee instanceof Error ? ee.message : String(ee), !0, ee)
    }
    async function Pe(ee, Qe, je) {
      var le;
      const {
        signal: ae
      } = je, Re = null !== (le = je.fetch) && void 0 !== le ? le : fetch, ne = await Re(ee, {
        method: "POST",
        headers: {
          ...re,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: Qe,
        credentials: "include",
        signal: ae
      }), {
        answer: Ye,
        lost: oe
      } = await async function(ee) {
        try {
          const Qe = await ee.json();
          return {
            answer: "object" === typeof Qe && null !== Qe ? Qe : null,
            lost: null
          }
        } catch (Qe) {
          return {
            answer: null,
            lost: Qe instanceof SyntaxError ? null : {
              error: Qe
            }
          }
        }
      }(ne), Ke = null !== Ye && "string" === typeof Ye.error ? Ye.error : null;
      var ie;
      null !== Ke && (null === (ie = je.onRefusal) || void 0 === ie || ie.call(je));
      return (0, Me.w)(ae), {
        response: ne,
        answer: Ye,
        refusal: Ke,
        lost: oe
      }
    }

    function me(ee, Qe) {
      return new Ye.l(ee, "number" === typeof(null === Qe || void 0 === Qe ? void 0 : Qe.code) ? Qe.code : 0, (0, ne.l)(ee).text)
    }
    class pe extends Error {
      constructor(ee, Qe) {
        super(ee), this.code = Qe, this.name = "SeatHttpError"
      }
    }
    async function ce(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: Me,
        answer: ae,
        refusal: Re,
        lost: ne
      } = await Pe(Ae(ee, "reconnect", Qe), JSON.stringify({
        reconnectionToken: je
      }), le);
      if (null !== ne) throw ne.error;
      if (!Me.ok) {
        const ee = null !== ae && "number" === typeof ae.code && 0 !== ae.code ? ae.code : Me.status;
        throw new pe(`the seat's reconnect was refused: ${null!==Re&&void 0!==Re?Re:`HTTP ${Me.status}`}`, ee)
      }
      if (null !== Re) throw me(Re, ae);
      if (null === ae || !he(ae)) throw new Error("the seat's reconnect answered " + (null === ae ? "without JSON" : "without a seat"));
      return {
        ...ae,
        reconnectionToken: je
      }
    }
    const ve = 10;

    function Se(ee) {
      if (ee.byteLength < 2 || ee[0] !== ve) return null;
      const Qe = 2 + ee[1];
      return Qe > ee.byteLength ? null : (new TextDecoder).decode(ee.subarray(2, Qe))
    }

    function he(ee) {
      const Qe = ee.room;
      return "string" === typeof ee.sessionId && "object" === typeof Qe && null !== Qe && "string" === typeof Qe.roomId && "string" === typeof Qe.processId && "string" === typeof Qe.name
    }
  },
  7097: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      g: () => ne
    });
    var le = je(2740),
      Me = je(7104);
    let ae = null;

    function Re(ee) {
      ae = {
        pack: ee.metaData.id === le.b ? null : ee
      }
    }

    function ne(ee) {
      return !(null === ae || !(0, Me.e)(ae.pack, ee)) && (ae = null, !0)
    }
  },
  41557: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ue,
      h: () => qe,
      l: () => te,
      n: () => Je,
      o: () => ye,
      s: () => Ie,
      u: () => ge
    });
    var le = je(41565),
      Me = je(56),
      ae = je(10);

    function Re(ee, Qe) {
      for (let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; je + Qe.length <= ee.length; je++) {
        let le = 0;
        for (; le < Qe.length && ee[je + le] === Qe[le];) le++;
        if (le === Qe.length) return je
      }
      return -1
    }
    const ne = ["chrome-extension", "extension"],
      Ye = ["http", "https", "ws", "wss", "ftp"],
      re = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      oe = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Ke(ee) {
      const Qe = Re("ABCDEFGHIJKLMNOPQRSTUVWXYZ", ee);
      return -1 === Qe ? ee : "abcdefghijklmnopqrstuvwxyz" [Qe]
    }

    function ie(ee, Qe, je, le) {
      for (let Me = 0; Me < le.length; Me++)
        if (je - Qe === le[Me].length && Re(ee, le[Me], Qe) === Qe) return !0;
      return !1
    }

    function Ae(ee, Qe) {
      const je = Re(ee, "://");
      if (-1 === je) return ee;
      let le = "";
      for (let Re = 0; Re < je; Re++) le += Ke(ee[Re]);
      const Me = le + "://";
      let ae = "";
      for (let Re = je + 3; Re < ee.length && (":" !== ee[Re] || "[" === ae[0]); Re++) ae += Ke(ee[Re]);
      if ("" === ae) return Me;
      if (function(ee, Qe) {
          for (let je = Re(ee, Qe); - 1 !== je; je = Re(ee, Qe, je + 1))
            for (let le = je + Qe.length; le < ee.length; le++) {
              const Qe = ee[le];
              if ("@" === Qe) return !0;
              if ("/" === Qe || "\n" === Qe || " " === Qe || "?" === Qe || "#" === Qe) break
            }
          return !1
        }(Qe, ee)) return Me + "-";
      const Ae = ie(le, 0, le.length, Ye);
      if (Ae && "[" === ae[0]) return Me + "ip";
      for (let Re = 0; Re < ae.length; Re++)
        if (!((we = ae[Re]) >= "a" && we <= "z" || we >= "0" && we <= "9" || "." === we || "-" === we || "_" === we)) return Me + "-";
      var we;
      return ie(le, 0, le.length, ne) ? Me + ae : Me + (Ae ? function(ee) {
        let Qe = ee.length;
        Qe > 0 && "." === ee[Qe - 1] && Qe--;
        let je = 0,
          le = -1,
          Me = -1;
        for (let ne = 0; ne < Qe; ne++) "." === ee[ne] && (Me = le, le = je, je = ne + 1);
        let ae = je < Qe;
        for (let ne = je; ne < Qe; ne++) ae = ae && ee[ne] >= "0" && ee[ne] <= "9";
        if (ae || Qe - je > 2 && "0" === ee[je] && "x" === ee[je + 1]) return "ip";
        if (-1 === le || ie(ee, je, Qe, re)) return "local";
        let Re = "";
        for (let ne = Qe - je === 2 && ie(ee, le, je - 1, oe) && -1 !== Me ? Me : le; ne < Qe; ne++) Re += ee[ne];
        return Re
      }(ae) : "-")
    }
    const we = /[(@\s]([^\s(@]+)$/,
      fe = /:\d/;

    function Ne(ee) {
      return "(" === ee || ")" === ee || "@" === ee || "," === ee || " " === ee || "\t" === ee
    }

    function Pe(ee, Qe) {
      let je = Qe;
      for (; je > 0 && !Ne(ee[je - 1]);) je--;
      let le = Qe;
      for (; le < ee.length && !Ne(ee[le]);) le++;
      let Me = "";
      for (let ae = je; ae < le; ae++) Me += ee[ae];
      return Me
    }
    const me = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      pe = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      ce = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      ve = ".user.js";
    const Se = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function he(ee, Qe) {
      let je = "";
      for (let le = Qe.index + Qe[0].length; le < ee.length; le++) je += ee[le];
      return je
    }

    function Ge(ee, Qe) {
      return 0 === Re(Qe[0], Me.b) ? function(ee, Qe) {
        if (function(ee, Qe) {
            const je = "blob:",
              le = Qe.index - 5;
            let Me = 0;
            for (; le >= 0 && Me < 5 && ee[le + Me] === je[Me];) Me++;
            return 5 === Me
          }(ee, Qe)) return "blob:" + Me.b;
        const je = (0, ae.q)(ae.R, Se, [he(ee, Qe)]);
        return Me.b + (null === je ? "" : je[1])
      }(ee, Qe) : Ae(Qe[0], ee)
    }

    function Fe(ee, Qe) {
      let je = 0;
      for (; je < me.length && me[je].origin !== Qe[0];) je++;
      if (je === me.length) return Ge(ee, Qe);
      const le = (0, ae.q)(ae.R, pe, [he(ee, Qe)]),
        Me = null === le ? "" : function(ee) {
          let Qe = ee.length,
            je = 0;
          for (; je < ve.length && Qe > ve.length && ee[Qe - ve.length + je] === ve[je];) je++;
          je === ve.length && (Qe -= ve.length);
          let le = "",
            Me = !1;
          for (let ae = 0; ae < Qe; ae++) {
            let Qe = ee[ae];
            "+" === Qe ? Qe = " " : "%" === Qe && (Qe = "2" === ee[ae + 1] && "0" === ee[ae + 2] ? " " : "_", ae += 2), -1 !== Re(ce, Qe) ? (le += Qe, Me = !1) : Me || (le += "_", Me = !0)
          }
          return le
        }(le[1]);
      return "" === Me ? Qe[0] : me[je].tag + " " + Me
    }

    function ge(ee, Qe) {
      return (0, le.y)(Be(ee, Qe))
    }

    function te(ee, Qe, je) {
      const ae = (0, Me.e)(ee);
      let ne = 0;
      for (; ne < je && -1 === Re(ae, Qe[ne]);) ne++;
      return (0, le.j)(Be(ae, ne < je ? Qe[ne] : null))
    }

    function Be(ee, Qe) {
      var je;
      const le = /[^\n]+/g,
        Me = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        ne = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let Ye = null,
        re = null,
        oe = (0, ae.q)(ae.R, le, [ee]);
      for (; null !== oe;) {
        const je = (0, ae.q)(ae.R, Me, [oe[0]]),
          Ke = null === Qe ? -1 : Re(oe[0], Qe);
        if (-1 !== Ke) {
          if (null !== je) return Fe(oe[0], je);
          const ee = Pe(oe[0], Ke),
            Qe = (0, ae.q)(ae.R, we, [oe[0]]),
            le = null !== (0, ae.q)(ae.R, fe, [ee]) ? ee : null === Qe ? null : Qe[1],
            Me = null === le ? null : (0, ae.q)(ae.R, ne, [le]);
          if (null !== Me && "" !== Me[1]) return Me[1]
        }
        null !== je && (null === Ye ? Ye = je[0] : null === re && je[0] !== Ye && (re = Ge(oe[0], je))), oe = (0, ae.q)(ae.R, le, [ee])
      }
      return null !== (je = re) && void 0 !== je ? je : null === Ye ? "none" : "own"
    }
    const ze = /:(\d+):(\d+)\)?$/;

    function Le(ee, Qe) {
      const je = (0, ae.q)(ae.R, ze, [Qe]);
      return null === je ? ee : ee + ":" + je[1] + ":" + je[2]
    }

    function Te(ee) {
      const Qe = /[^\n]+/g,
        je = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let le = null,
        Me = "",
        ne = !1,
        Ye = (0, ae.q)(ae.R, Qe, [ee]);
      for (; null !== Ye;) {
        const re = (0, ae.q)(ae.R, je, [Ye[0]]),
          oe = null === re ? (0, ae.q)(ae.R, we, [Ye[0]]) : null,
          Ke = null !== oe && null !== (0, ae.q)(ae.R, fe, [oe[1]]) && 0 !== Re(oe[1], "wasm:") ? oe[1] : null;
        if (null === le) null !== re ? (le = re[2], Me = re[4]) : null !== Ke && (le = "");
        else if (null !== re) {
          if (ne = !0, "" !== re[1]) return {
            reader: "inline",
            frame: Le("blob", Ye[0])
          };
          if (re[2] !== le) {
            const ee = "moz-extension" === re[3] || "safari-web-extension" === re[3];
            let Qe = "";
            for (let je = 0; je < re[5].length && je < 20; je++) Qe += re[5][je];
            return {
              reader: ee ? re[3] : re[2],
              frame: Le("" === Qe ? "-" : Qe, Ye[0])
            }
          }
          if (re[4] !== Me) return {
            reader: "inline",
            frame: Le("inline", Ye[0])
          }
        } else if (null !== Ke) {
          const ee = -1 !== Re(Ye[0], "userscript") || -1 !== Re(Ye[0], ".user.js");
          return {
            reader: ee ? "userscript" : "inline",
            frame: Le(ee ? "userscript" : "eval", Ye[0])
          }
        }
        Ye = (0, ae.q)(ae.R, Qe, [ee])
      }
      const re = ne ? "own" : "unknown";
      return {
        reader: re,
        frame: re
      }
    }

    function Ue(ee) {
      return (0, le.h)(Ae(Te(ee).reader, ee))
    }

    function qe(ee, Qe) {
      return (0, le.f)(He(Qe), Te(ee).frame)
    }

    function Je(ee, Qe) {
      if (null === ee) return null;
      let je = "";
      for (let le = Re(ee, "://") + 3; le < ee.length && "/" !== ee[le]; le++) je += ee[le];
      return (0, le.m)(je, Qe)
    }
    const We = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function Ce(ee) {
      let Qe = "",
        je = 0,
        le = 0;
      for (let Me = 0; Me <= ee.length; Me++)
        if (Me === ee.length || "\n" === ee[Me]) {
          let ne = "";
          for (let Qe = le; Qe < Me; Qe++) ne += ee[Qe];
          if (1 === je && null !== (0, ae.q)(ae.R, We, [ne])) {
            le = Me + 1;
            continue
          }
          1 === je ? je = 2 : 0 === je && -1 !== Re(ne, "://") && (je = 1), Qe += ne + "\n", le = Me + 1
        } return Qe
    }

    function ye(ee) {
      const Qe = Ce(ee);
      return (0, le.t)(Ae(Te(Qe).reader, Qe))
    }

    function Ie(ee, Qe) {
      return (0, le.s)(He(Qe), Te(Ce(ee)).frame)
    }

    function He(ee) {
      if ("string" !== typeof ee || 0 === ee.length) return "-";
      let Qe = 2166136261;
      const je = ee.length < 4096 ? ee.length : 4096;
      for (let Me = 0; Me <= je; Me++) Qe ^= Me === je ? ee.length : (0, ae.q)(ae.ab, ee, [Me]), Qe = Qe + (Qe << 1) + (Qe << 4) + (Qe << 7) + (Qe << 8) + (Qe << 24) >>> 0;
      let le = "";
      for (let Me = 28; Me >= 0; Me -= 4) le += "0123456789abcdef" [Qe >>> Me & 15];
      return le
    }
  },
  39455: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  36932: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      g: () => le
    });
    const le = "bloxd-wasm-joined",
      Me = "bloxd-wasm-first-view"
  },
  45151: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      followPageUiPack: () => ii,
      loadGameAheadOfCode: () => jo,
      packForGame: () => Ki,
      playWasmGame: () => gi,
      prefetchWasmPreviews: () => xr,
      setGamePackConfirm: () => AK,
      startWasmPlay: () => Pi,
      startWasmPreviews: () => Xr
    });
    var le = je(862),
      Me = je(1465),
      ae = je(713),
      Re = je(43091),
      ne = je(2379),
      Ye = je(28),
      re = je(6401),
      oe = je(1616),
      Ke = je(2095),
      ie = je(1624),
      Ae = je(37277),
      we = je(1532),
      fe = je(11360),
      Ne = je(856),
      Pe = je(5103),
      me = je(2220),
      pe = je(5141);
    let ce = null,
      ve = null,
      Se = null,
      he = !1,
      Ge = "previews",
      Fe = null,
      ge = !1,
      te = 0;

    function Be(ee) {
      Ge = ee
    }

    function ze(ee) {
      var Qe;
      const je = ee instanceof Error ? ee.name : null;
      return null !== (Qe = Ne.c.find((ee => ee === je))) && void 0 !== Qe ? Qe : "other"
    }

    function Le() {
      ce ??= performance.now()
    }

    function Te(ee) {
      ve ??= performance.now(), Fe = ee, te > 0 && Ue()
    }

    function Ue() {
      null !== ve && null !== Fe && (0, we.M)("wasm_loaded", ve, `${Fe}:${(0,Pe.r)()}`)
    }
    const qe = {
      ready: () => {
        me.e.markAdmissionAwaited()
      },
      adEnded: () => {
        me.e.markJoinAdEnded()
      },
      admitted: () => {
        me.e.markAdmitted()
      }
    };
    var Je = je(43241),
      We = je(43203),
      Ce = je(40175),
      ye = je(1837),
      Ie = je(43072),
      He = je(11305),
      se = je(8515),
      be = je(43967),
      de = je(6823),
      ke = je(39735),
      Oe = je(45099),
      Xe = je(45036);
    const xe = {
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
        saveBedwarsQuickBuy: !0,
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

    function Ee(ee) {
      const Qe = {
        ...Oe.d[ee]
      };
      for (const je of Object.keys(xe[ee])) delete Qe[je];
      return Qe
    }

    function Ve() {
      var ee, Qe;
      return null === (ee = null === (Qe = (0, ke.k)()) || void 0 === Qe ? void 0 : Qe.localPlayerAlive()) || void 0 === ee || ee
    }

    function ue() {
      var ee, Qe;
      return null !== (ee = null === (Qe = (0, ke.k)()) || void 0 === Qe ? void 0 : Qe.localDeaths()) && void 0 !== ee ? ee : null
    }
    const Ze = {
        current: Ve,
        watch: ee => {
          let Qe = Ve(),
            je = ue();
          return (0, de.B)((() => {
            const le = Ve(),
              Me = ue(),
              ae = null !== Me && null !== je && Me !== je;
            je = Me, ae ? (Qe || ee(!0), ee(!1), le && ee(!0), Qe = le) : le !== Qe && (Qe = le, ee(le))
          }))
        }
      },
      De = {
        states: {
          ...Ee("states"),
          localPlayerAlive: Ze
        },
        events: {
          ...Ee("events"),
          localPlayerAliveSet: {
            watch: Ze.watch
          }
        },
        commands: {
          ...Ee("commands"),
          respawn: () => {
            var ee;
            null === (ee = (0, ke.k)()) || void 0 === ee || ee.respawn()
          },
          playEmote: ee => {
            var Qe;
            null === (Qe = (0, ke.k)()) || void 0 === Qe || Qe.send(Xe.e.PlayEmote, (0, Xe.L)({
              sR: ee
            }))
          },
          applyTemporaryThirdPerson: ee => {
            var Qe;
            let {
              durationMs: je
            } = ee;
            null === (Qe = (0, ke.k)()) || void 0 === Qe || Qe.thirdPersonFor(je)
          },
          bindCustomButtonKeys: ee => {
            var Qe;
            null === (Qe = (0, ke.k)()) || void 0 === Qe || Qe.bindCustomButtonKeys(ee)
          },
          pressCustomButton: ee => {
            var Qe;
            let {
              id: je,
              down: le
            } = ee;
            null === (Qe = (0, ke.k)()) || void 0 === Qe || Qe.pressCustomButton(je, le)
          },
          setLookSensitivity: () => {},
          wakeUp: ee => {
            const Qe = (0, Xe.W)({
                oo: ee
              }),
              je = () => {
                const ee = (0, ke.k)();
                return !(null !== ee && void 0 !== ee && ee.isSessionLive) || ee.send(Xe.e.StopSleeping, Qe)
              };
            if (!je()) {
              const ee = (0, de.B)((() => {
                je() && ee()
              }))
            }
          },
          setCameraZoom: ee => {
            var Qe;
            null === (Qe = (0, ke.k)()) || void 0 === Qe || Qe.setCameraZoom(ee)
          }
        },
        queries: Ee("queries"),
        lookups: {
          ...Ee("lookups"),
          cameraZoom: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = (0, ke.k)()) || void 0 === Qe ? void 0 : Qe.cameraZoom()) && void 0 !== ee ? ee : 0
          }
        }
      };
    var eQ = je(39754),
      QQ = je(39742),
      jQ = je(39747),
      lQ = je(45154),
      MQ = je(1480),
      aQ = je(127),
      RQ = je(6142),
      nQ = je(3045),
      YQ = je(1374);
    const rQ = {
      mR: () => (0, MQ.h)(),
      inbuiltOverwritten: () => RQ.d,
      reflectApplyHit: () => YQ.b,
      definerHit: () => aQ.currentUrl.c,
      emitReplaced: () => (0, Ye.b)(),
      confirmMesh: () => (0, nQ.c)(),
      confirmMeshHitStack: () => (0, nQ.d)()
    };
    var oQ = je(39759),
      KQ = je(45168);
    var iQ = je(20),
      AQ = je(2388),
      wQ = je(2342),
      fQ = je(2438),
      NQ = je(1412),
      PQ = je(1474),
      mQ = je(39563);

    function pQ() {
      return PQ.h.get().getCurrentLanguageCode()
    }

    function cQ(ee) {
      const Qe = () => {
        ee({
          translate: (ee, Qe) => (0, NQ.x)(pQ(), ee, Qe),
          keyBindingText: ee => {
            const Qe = (0, wQ.q)(ee, iQ.d.get("isTouchScreen"));
            return null !== Qe ? (0, NQ.z)(pQ(), Qe.translationKey, Qe.params) : (0, wQ.k)((0, wQ.n)(ee))
          },
          socialBadge: fQ.g,
          hiddenNames: AQ.e.shown,
          loadsFontRest: (0, mQ.e)(pQ())
        })
      };
      let je = !1;
      const le = () => {
        const ee = pQ();
        (0, NQ.q)(ee).then((() => {
          je || ee !== pQ() || Qe()
        }))
      };
      let Me = (0, fQ.k)();
      Qe(), le();
      const ae = [(0, PQ.j)((() => {
        Qe(), le()
      })), (0, Ye.k)("customBindingsChanged", Qe), (0, Ye.k)("appManagerUpdated|isTouchScreen", Qe), (0, fQ.b)((() => {
        const ee = (0, fQ.k)();
        ee !== Me && (Me = ee, Qe())
      })), AQ.e.subscribe(Qe)];
      return () => {
        je = !0;
        for (const ee of ae) ee()
      }
    }
    var vQ = je(1418),
      SQ = je(6051),
      hQ = je(39811);
    const GQ = {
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
      wasmScreens: vQ.wasmScreens
    };
    let FQ = null;

    function gQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === FQ ? function(ee) {
        var Qe, je;
        let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [Me, ae] = ee.split(":"), Re = null !== (Qe = null === (je = GQ[Me]) || void 0 === je ? void 0 : je[ae]) && void 0 !== Qe ? Qe : ee;
        return Re.replace(/\{\{(\w+)\}\}/g, ((ee, Qe) => {
          var je;
          return null !== (je = le[Qe]) && void 0 !== je ? je : ee
        }))
      }(ee, Qe) : FQ(ee, Qe)
    }

    function tQ(ee, Qe) {
      (0, SQ.c)();
      const je = document.createElement("div");
      je.setAttribute("role", "alertdialog"), je.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const le = document.createElement("div");
      le.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const Me = document.createElement("h2");
      Me.textContent = gQ(ee.title);
      const ae = document.createElement("p");
      if (ae.textContent = gQ(ee.help, ee.helpValues), ae.style.whiteSpace = "pre-line", le.append(Me, ae), ee.discordLink) {
        const ee = document.createElement("a");
        ee.href = hQ.d, ee.target = "_blank", ee.rel = "noreferrer", ee.style.color = "#8ab4ff", ee.textContent = gQ("wasmScreens:reportOnDiscord"), le.append(ee)
      }
      const Re = document.createElement("div");
      return Re.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", le.append(Re), je.append(le), document.body.append(je), new Promise((le => {
        const Me = ee => {
            null === Qe || void 0 === Qe || Qe.removeEventListener("abort", ae), je.remove(), le(ee)
          },
          ae = () => {
            Me(!1)
          };
        null === Qe || void 0 === Qe || Qe.addEventListener("abort", ae, {
          once: !0
        });
        const ne = (ee, Qe) => {
          const je = document.createElement("button");
          je.textContent = gQ(ee), je.style.cssText = "padding:0.5rem 1.25rem;font:inherit", je.addEventListener("click", (() => {
            Me(Qe)
          })), Re.append(je)
        };
        null !== ee.cancel && ne(ee.cancel, !1), ne(ee.confirm, !0)
      }))
    }
    var BQ = je(11301),
      zQ = je(742),
      LQ = je(746),
      TQ = je(2412),
      UQ = je(439),
      qQ = je(2999),
      JQ = je(39373),
      WQ = je(3003),
      CQ = je(42716),
      yQ = je(6669),
      IQ = je(45124),
      HQ = je(1065),
      sQ = je(1019),
      bQ = je(1050),
      dQ = je(5149),
      kQ = je(2407),
      OQ = je(3050),
      XQ = je(40181),
      xQ = je(918);
    var EQ = je(5415);
    let VQ = null;
    var uQ = je(1426),
      ZQ = je(1441),
      DQ = je(2235),
      ej = je(5953),
      Qj = je(6034),
      jj = je(5596),
      lj = je(64),
      Mj = je(991),
      aj = je(1057),
      Rj = je(988),
      nj = je(36992),
      Yj = je(976),
      rj = je(45174),
      oj = je(6827),
      Kj = je(5969);
    var ij = je(5977),
      Aj = je(42);

    function wj(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var je;
        const le = Qe(),
          Me = ee ? le.getContext("webgl") : le.getContext("webgl2");
        return null !== Me && (null === (je = Me.getExtension("WEBGL_lose_context")) || void 0 === je || je.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var fj = je(39375),
      Nj = je(1539),
      Pj = je(40151);
    const mj = "[bloxd-wasm-client]",
      pj = [6e4, 12e4];
    let cj, vj = null;

    function Sj(ee, Qe) {
      clearTimeout(cj), vj = ee;
      const je = (ee, le, Me) => {
        cj = setTimeout((() => {
          const {
            due: Me,
            filledBefore: ae
          } = (0, fj.e)(), Re = function(ee, Qe, je) {
            if (!(0, Pj.b)()) return "gate";
            const le = ee.joined();
            return null === le ? "no-game" : le !== vj ? "other-game" : ee.halted() ? "halted" : Qe > 0 ? null : je > 0 ? "filled-before" : "none-listed"
          }(Qe, Me, ae);
          if ((0, Nj.logClientMeasurement)("wasm_cache_fill", {
              due: Me,
              filledBefore: ae,
              atS: le / 1e3
            }, {
              result: null !== Re && void 0 !== Re ? Re : "filling"
            }), null === Re) {
            console.info(`${mj} wasm cache fill: downloading ${Me} module(s) for the HTTP cache, ${le/1e3} s after playable`);
            const ee = performance.now();
            return void(0, fj.f)().then((Qe => {
              let {
                downloaded: je,
                failed: le
              } = Qe;
              const Me = (0, fj.e)().due,
                ae = Math.round(performance.now() - ee),
                Re = le > 0 ? "failed" : Me > 0 ? "left" : "filled";
              (0, Nj.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: je,
                failed: le,
                left: Me,
                ms: ae
              }, {
                result: Re
              }), console.info(`${mj} wasm cache fill ${Re}: ${je} downloaded, ${le} failed, ${Me} still due, ${ae} ms`)
            }))
          }
          const ne = "gate" === Re ? void 0 : pj[ee + 1],
            Ye = `${mj} wasm cache fill skipped: ${Re}, ${le/1e3} s after playable, ${`${Me} module(s) due, ${ae} filled before`}${void 0===ne?"":"; checking again later"}`;
          "none-listed" === Re || "filled-before" === Re ? console.info(Ye) : "gate" !== Re && console.warn(Ye), void 0 !== ne && je(ee + 1, ne, ne - le)
        }), Me)
      };
      je(0, pj[0], pj[0])
    }
    var hj = je(1162);
    var Gj = je(41529),
      Fj = je(45178);
    class gj {
      constructor(ee, Qe, je) {
        this.showView = ee, this.holdForAd = Qe, this.render = je
      }
      pointerUnlockRequestsChanged() {
        (0, rj.w)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, rj.m)())
        }]
      }
      setGameViewShown(ee) {
        this.showView(ee)
      }
      setGameView(ee) {
        (0, Fj.m)(ee)
      }
      videoAdHold(ee, Qe) {
        this.holdForAd(ee, Qe)
      }
      gameRender() {
        return this.render()
      }
    }
    class tj {
      leave(ee) {
        ! function(ee) {
          if (null !== (0, ie.d)().websocketUrl) try {
            (0, de.Q)().leaveGame(ee)
          } finally {
            (0, ie.t)({
              websocketUrl: null
            })
          }
        }(ee)
      }
      isReplay() {
        return !1
      }
    }
    class Bj {
      constructor(ee) {
        this.workMs = ee
      }
      watchFrameStarts(ee) {
        return (0, de.v)(ee)
      }
      watchFrames(ee) {
        return (0, de.t)(ee)
      }
      watchTicks(ee) {
        return (0, de.B)(ee)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var zj = je(39820),
      Lj = je(1626),
      Tj = je(45183);

    function Uj(ee) {
      return ee >= 0 ? Math.min(1, ee) : 0
    }

    function qj(ee, Qe) {
      const {
        fade: je
      } = ee;
      return null === je || Qe - je.at >= je.ms ? ee.volume : je.from + (ee.volume - je.from) * Math.max(0, (Qe - je.at) / je.ms)
    }

    function Jj(ee) {
      const Qe = Object.entries(ee),
        je = new Uint32Array(Qe.length);
      let le = 0;
      for (const [Re, [, ne]] of Qe.entries()) je[Re] = ne.length, le += ne.length;
      const Me = new Float64Array(3 * le);
      let ae = 0;
      for (const [, Re] of Qe)
        for (const ee of Re) Me.set(ee, ae), ae += 3;
      return {
        blocks: Qe.map((ee => {
          let [Qe] = ee;
          return Qe
        })).join("\0"),
        counts: je,
        values: Me
      }
    }
    class Wj {
      constructor(ee, Qe) {
        this.core = ee, this.warn = Qe, this.latest = 0
      }
      async feed() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cj;
        const Qe = ++this.latest;
        let je;
        try {
          je = await ee()
        } catch (le) {
          return void(this.core.isStopped || Qe !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", le))
        }
        Qe === this.latest && (this.core.setBlockColours(je) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Cj() {
      return Jj((await je.e(263).then((() => je(37348)))).averageColors)
    }
    var yj = je(6834),
      Ij = je(6839),
      Hj = je(39696),
      sj = je(5378),
      bj = je(39320),
      dj = je(39658),
      kj = je(726),
      Oj = je(40854),
      Xj = je(718),
      xj = je(450),
      Ej = je(39601);
    const Vj = [3e4, 12e4, 3e5];
    class uj extends Error {}
    const Zj = {
      mobTypes: kj.p,
      vehicleTypes: Oj.d,
      mobAiStates: kj.n,
      playerPoses: Xj.p
    };
    var Dj = je(39589),
      el = je(39622),
      Ql = je(39691),
      jl = je(5096),
      ll = je(45192),
      Ml = je(45197),
      al = je(3062),
      Rl = je(43058),
      nl = je(6856),
      Yl = je(3845);
    const rl = Yl.B.KeysDisabled | Yl.B.LookFrozen | Yl.B.ClicksSuppressed,
      ol = al.d;
    var Kl = (0, Ml.e)("resumingConn");
    class il {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = ee, this.now = Qe, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, Kl, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Rl.d({
          reconnect: ee => this.reconnect(ee),
          isLive: () => ee.isLive(),
          onReconnected: Qe => {
            this.landed = Qe, ee.onReconnected(Qe), this.landIfResumed()
          },
          onGaveUp: (Qe, je) => {
            this.abortAttempt(), ee.onGaveUp(Qe, je)
          },
          freeze: Qe => {
            ee.zC(Qe), (0, nl.i)(rl, Qe ? rl : 0, "reconnectFreeze")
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
        return (0, ll.e)(this, Kl)[Kl]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(ee) {
        let {
          conn: Qe,
          graceMs: je,
          sessionBased: le,
          replayOffer: Me
        } = ee;
        this.session.onInitialInfo(je, le), this.isResuming() && (this.initialInfoConn = Qe, this.initialInfoOffer = Me, this.landIfResumed())
      }
      onResumeComplete(ee) {
        0 !== ee && (ee === (0, ll.e)(this, Kl)[Kl] ? ((0, ll.e)(this, Kl)[Kl] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = ee))
      }
      onDropped(ee) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, ll.e)(this, Kl)[Kl] = 0, this.session.onConnectionLost(ee)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, ll.e)(this, Kl)[Kl] = 0, this.session.end()
      }
      reconnect(ee) {
        const Qe = this.attempt;
        if (null !== Qe && this.awaitingJoinRoom(Qe)) return Qe.result;
        this.abortAttempt();
        const je = new AbortController,
          le = this.drops,
          Me = {
            attachedAt: null
          },
          ae = this.shell.reconnect(ee, je.signal, (() => {
            Me.attachedAt = this.now()
          })).then((ee => {
            if (this.clearAttempt(Re), this.drops !== le) throw new Error("the resumed room dropped before its attempt settled");
            return ee
          }), (ee => {
            throw this.clearAttempt(Re), ee
          })),
          Re = {
            abort: je,
            socket: Me,
            result: ae
          };
        return this.attempt = Re, ae
      }
      clearAttempt(ee) {
        this.attempt === ee && (this.attempt = null)
      }
      abortAttempt() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const Qe = this.attempt;
        this.attempt = null, null === Qe || void 0 === Qe || Qe.abort.abort(ee)
      }
      awaitingJoinRoom(ee) {
        const Qe = ee.socket.attachedAt;
        return null !== Qe && this.now() - Qe < ol
      }
      releaseSeat(ee) {
        const Qe = this.attempt,
          je = null !== Qe && this.awaitingJoinRoom(Qe);
        this.abortAttempt(new QQ.s), je || this.shell.releaseSeat(ee)
      }
      landIfResumed() {
        const ee = this.landed;
        if (null !== ee && ee.conn === this.initialInfoConn) {
          const Qe = this.initialInfoOffer && this.completedEarlyConn !== ee.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !Qe) return void this.session.onResumed();
          (0, ll.e)(this, Kl)[Kl] = ee.conn, this.session.onResuming()
        }
      }
    }
    var Al = je(43063),
      wl = je(45199),
      fl = je(39633),
      Nl = je(39628),
      Pl = je(2740),
      ml = je(2311),
      pl = je(5816),
      cl = je(39667),
      vl = je(7097);

    function Sl(ee) {
      let {
        pack: Qe,
        gameSource: je
      } = ee;
      if (null !== je && "" !== je) return `game:${je}`;
      if (null === Qe) return "default";
      const {
        id: le,
        version: Me
      } = Qe.metaData;
      if (le !== Pl.o.CUSTOM) return `${le}@${Me}`;
      const ae = [];
      for (const Re of [Qe.textureOverrides, Qe.modelOverrides, Qe.animations])
        for (const [ee, Qe] of Object.entries(null !== Re && void 0 !== Re ? Re : {})) ae.push(`${ee}:${Qe.length}`);
      return `${le}:${(0,ml.v)(ae.join())}`
    }
    var hl = je(6019),
      Gl = je(5394),
      Fl = je(45201),
      gl = je(1028),
      tl = je(5400),
      Bl = je(117),
      zl = je(5192),
      Ll = je(5164),
      Tl = je(5178),
      Ul = je(5172),
      ql = je(6122),
      Jl = je(5825),
      Wl = je(39727),
      Cl = je(39725);
    const yl = Ij.S.ChunkRequested | Ij.S.ChunkStored | Ij.S.MeshLanded | Ij.S.PlayerChunk;
    var Il = je(5584),
      Hl = je(3852),
      sl = je(1974),
      bl = je(2043),
      dl = je(1521),
      kl = je(4344),
      Ol = je(782),
      Xl = je(824),
      xl = je(6060),
      El = je(43089),
      Vl = je(3861),
      ul = je(6849),
      Zl = je(4462),
      Dl = je(45206);
    const eM = 1e3 / 72;
    class QM {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(ee, Qe, je) {
        if (null !== this.fell) return null;
        if (!je) return this.leftPlay(), null;
        const le = this.lastMs;
        if (this.lastMs = ee, null === le) return null;
        const Me = ee - le;
        if (!(Me > 0) || Me > 5e3) return this.leftPlay(), this.lastMs = ee, null;
        this.started = !0, this.playMs += Me, this.sinceEnteredMs += Me, this.windowMs += Me, this.intervals.push(Me);
        const ae = Me > 25,
          Re = "drawn" !== Qe;
        return this.late += ae ? 1 : 0, this.undrawn += Re ? 1 : 0, this.hitches += ae || Re ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const ee = this.intervals.length,
          Qe = jM(this.intervals),
          je = this.late / ee,
          le = this.undrawn / ee,
          Me = Qe <= 20 && this.hitches / ee >= .2,
          ae = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), ae ? (this.badInRow = Me ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: Qe,
          lateShare: je,
          undrawnShare: le
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function jM(ee) {
      var Qe;
      const je = [...ee].sort(((ee, Qe) => ee - Qe));
      return null !== (Qe = je[je.length >> 1]) && void 0 !== Qe ? Qe : Number.NaN
    }
    const lM = 1e3,
      MM = {
        look: 1 / 0,
        press: 1 / 0
      };
    let aM = null,
      RM = !1;

    function nM(ee, Qe) {
      if (!RM) return;
      null !== aM && aM[Qe ? "lookStamps" : "pressStamps"]++;
      const je = Qe ? "look" : "press";
      ee < MM[je] && (MM[je] = ee)
    }

    function YM(ee, Qe, je, le) {
      if ("mid_frames" !== Qe) return ee;
      const {
        parts: Me,
        overridden: ae
      } = (0, Ul.k)();
      if (!Me.has("transfer")) return console.info(`[mid frames] parts ${[...Me].join(",")||"none"}: no transfer`), ee;
      ae && console.info(`[mid frames] parts ${[...Me].join(",")}`);
      const Re = je ? le ? function() {
        var ee;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const Qe = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === Qe || void 0 === Qe || null === (ee = Qe.getExtension("WEBGL_lose_context")) || void 0 === ee || ee.loseContext(), null !== Qe
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== Re ? (console.info(`[mid frames] none this session: ${Re}`), ee) : ee.transferControlToOffscreen()
    }
    class rM {
      constructor() {
        this.element = null
      }
      set(ee) {
        if (ee === (null !== this.element)) return;
        var Qe;
        if (!ee) return null === (Qe = this.element) || void 0 === Qe || Qe.remove(), void(this.element = null);
        const je = document.createElement("div");
        je.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(je), je.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = je
      }
    }
    class oM {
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
    class KM {
      constructor(ee, Qe, je) {
        var le, Me;
        this.arm = ee, this.offscreen = Qe, this.host = je, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new rM, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, Zl.v)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new oM(null === (le = this.lagSamples) || void 0 === le ? void 0 : le.raf), this.lagMid = new oM(null === (Me = this.lagSamples) || void 0 === Me ? void 0 : Me.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new QM, this.drewMid = !1;
        const {
          parts: ae,
          overridden: Re
        } = (0, Ul.k)();
        this.parts = ae, this.partsOverridden = Re, this.since = performance.now(), RM = !0, MM.look = 1 / 0, MM.press = 1 / 0, null !== this.lagSamples && (aM = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(ee, Qe, je, le) {
          window.__bloxdMidFrameLag = () => ({
            arm: ee,
            offscreen: Qe,
            raf: iM(je.raf),
            mid: iM(je.mid),
            counts: {
              ...le
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, aM))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(ee, Qe) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && ee && !(0, Dl.e)(lM, Qe)
      }
      animationFrame(ee) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(ee - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = ee
      }
      afterAnimationFrame(ee, Qe, je) {
        const le = performance.now();
        "drawn" === Qe && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, le, !0));
        const Me = this.host.inGame(),
          ae = this.fallBackWatch.frame(ee, Qe, Me && !document.hidden);
        if (null !== ae && this.fallBack(ae), this.hold.set(this.holds(Me, le)), le - this.since >= 6e4 && this.cK(le), !this.drawsMids) return;
        const Re = this.intervalMs(),
          ne = this.skipWhy(Me, Re, Qe, le - je, le);
        null === ne ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, ee + Re / 2 - le))) : this.skip(ne)
      }
      fallBack(ee) {
        this.clearTimer(),
          function(ee, Qe, je) {
            (0, Nj.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(ee.playMs / 1e3),
              median_ms: Math.round(10 * ee.medianMs) / 10,
              late_pct: Math.round(100 * ee.lateShare),
              undrawn_pct: Math.round(100 * ee.undrawnShare)
            }, {
              ...je,
              drew: Qe ? "yes" : "no"
            }), (0, we.H)({
              value: Qe ? "midfb_drew" : "midfb_shadow",
              playMs: ee.playMs
            })
          }(ee, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), RM = !1, this.cK(performance.now())
      }
      skipWhy(ee, Qe, je, le, Me) {
        return ee ? document.hidden ? "hidden" : (0, Dl.e)(lM, Me) ? "projected" : Qe >= eM && Qe <= 20 ? "paced" === je ? "gpu_paced" : Math.max(le, this.midCostMs) > Qe / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, Dl.e)(lM, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const ee = performance.now(),
          Qe = this.host.runMid(ee);
        switch (this.midCostMs = performance.now() - ee, Qe) {
          case yj.Mb.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case yj.Mb.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case yj.Mb.NotDrawn:
            this.skip("not_drawn");
            break;
          case yj.Mb.Refused:
            this.skip("refused"), this.countRefusal(ee)
        }
      }
      intervalMs() {
        return jM(this.intervals)
      }
      skip(ee) {
        var Qe;
        this.skips.set(ee, (null !== (Qe = this.skips.get(ee)) && void 0 !== Qe ? Qe : 0) + 1), null !== this.lagSamples && this.count(`skip_${ee}`)
      }
      countRefusal(ee) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const Qe = this.host.midRefusal(ee);
        0 === Qe && this.count("refused_unexplained");
        for (let je = 0; je < 32; je++) Qe & 1 << je && this.count(`refused_bit_${je}`)
      }
      count(ee) {
        var Qe;
        null !== this.lagSamples && null !== aM && (aM[ee] = (null !== (Qe = aM[ee]) && void 0 !== Qe ? Qe : 0) + 1)
      }
      drew(ee, Qe, je) {
        const le = je ? Math.min(MM.look, MM.press) : MM.look;
        le !== 1 / 0 && ee.add(Qe - le), MM.look = 1 / 0, je && (MM.press = 1 / 0)
      }
      cK(ee) {
        var Qe, je;
        const le = (ee - this.since) / 1e3;
        if (0 === this.rafDrawn || le <= 0) return void(this.since = ee);
        const Me = this.intervalMs(),
          ae = {
            seconds: Math.round(le),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / le * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(Me) ? Math.round(10 * Me) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [Re, ne] of this.skips) ae[`skip_${Re}`] = ne;
        (0, Nj.logClientMeasurement)("mid_frames", ae, this.tags), this.since = ee, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new oM(null === (Qe = this.lagSamples) || void 0 === Qe ? void 0 : Qe.raf), this.lagMid = new oM(null === (je = this.lagSamples) || void 0 === je ? void 0 : je.mid)
      }
    }

    function iM(ee) {
      const Qe = [...ee].sort(((ee, Qe) => ee - Qe)),
        je = ee => {
          var je;
          return 0 === Qe.length ? null : null !== (je = Qe[Math.min(Qe.length - 1, Math.ceil(ee * Qe.length) - 1)]) && void 0 !== je ? je : null
        };
      return {
        n: Qe.length,
        p50: je(.5),
        p90: je(.9),
        p99: je(.99)
      }
    }
    const AM = new Set([yj.pb.KeyDown, yj.pb.MouseMove, yj.pb.MouseDown, yj.pb.Wheel, yj.pb.TouchStart, yj.pb.TouchMove]);

    function wM(ee) {
      return (ee.shiftKey ? yj.Ob.Shift : 0) | (ee.ctrlKey ? yj.Ob.Ctrl : 0) | (ee.altKey ? yj.Ob.Alt : 0) | (ee.metaKey ? yj.Ob.Meta : 0) | ("repeat" in ee && ee.repeat ? yj.Ob.Repeat : 0) | (ee.isTrusted ? 0 : yj.Ob.Untrusted | function(ee) {
        try {
          const {
            editable: Qe,
            outsideView: je
          } = (0, El.c)(ee.target);
          return (Qe ? yj.Ob.UntrustedEditable : 0) | (je ? yj.Ob.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(ee))
    }

    function fM(ee) {
      return "touchOnly" !== (0, Ol.c)() && "function" === typeof ee.requestPointerLock && !(0, kl.g)(navigator.userAgent)
    }

    function NM(ee) {
      return 0 === ee.button ? ee.altKey ? ul.i["Alt+Left Click"] : ul.i.Mouse1 : 1 === ee.button ? ul.i.Mouse2 : ul.i.Mouse3
    }

    function PM(ee) {
      return 1 === ee ? 4 : 2 === ee ? 2 : 1 << ee
    }
    const mM = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      pM = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      cM = 32768,
      vM = 1;

    function SM(ee) {
      return Math.min(Math.max(Math.round(ee), 0), 65535)
    }

    function hM(ee, Qe, je) {
      const le = [],
        Me = (ee, Qe, je, Me) => {
          const ae = ee => {
            (0, bl.s)(ee) || je(ee)
          };
          ee.addEventListener(Qe, ae, Me), le.push((() => {
            ee.removeEventListener(Qe, ae, Me)
          }))
        },
        ae = {
          capture: !0,
          passive: !0
        },
        Re = (ee, je, le, Me, ae) => (!(0, Vl.c)() || !AM.has(ee)) && (Qe(ee, je, le, Me, ae), !0),
        ne = () => document.pointerLockElement === ee,
        Ye = (0, Xl.c)(),
        re = ee => {
          ee.ctrlKey && je.ctrlCombosAreGames() && !(0, nl.g)(ee.target) && ee.preventDefault()
        },
        oe = (ee, le, Me) => {
          je.inspect(ee, le, !1), Qe(yj.pb.KeyUp, le, 0, 0, (0, Hl.r)(Me, ee.timeStamp)), je.keyReleased(le)
        },
        Ke = new Map,
        ie = (ee, Qe, je) => ee[je] || ("AltRight" === Qe || "ControlLeft" === Qe) && ee.getModifierState("AltGraph"),
        Ae = new Map,
        we = () => {
          Ke.clear(), Ae.clear()
        },
        fe = ee => {
          if (ee.isTrusted && document.hasFocus())
            for (const [Qe, je] of Ae) Ae.delete(Qe), ie(ee, Qe, je) || (Ke.delete(Qe), oe(ee, ul.i[Qe], wM(ee)))
        };
      ee.tabIndex = -1;
      let Ne = 0,
        Pe = 0;
      const me = () => {
          const Qe = ee.getBoundingClientRect();
          Ne = Qe.left, Pe = Qe.top
        },
        pe = !je.canLock(),
        ce = pe && (0, kl.g)(navigator.userAgent);
      let ve = "mouse";
      const Se = () => !ne() && ("mouse" === ve || !je.touchUiShown()),
        he = (ee, Qe, je) => {
          const le = (SM(ee.clientX - Ne) | SM(ee.clientY - Pe) << 16) >>> 0;
          Re(yj.pb.MouseMove, yj.Sb.Point, Qe, je, le)
        };
      let Ge = !1,
        Fe = 0;
      const ge = () => {
        Ge && (Ge = !1, je.viewShown() && (0, rj.L)())
      };
      le.push((() => {
        clearTimeout(Fe)
      })), Me(window, "keydown", (ee => {
        "Escape" === ee.key ? (0, rj.B)(!0) : ee.repeat || (0, nl.g)(ee.target) || (Ge = !0, clearTimeout(Fe), Fe = window.setTimeout(ge, 0))
      }), ae), Me(window, "keydown", (ee => {
        ge(), re(ee), fe(ee);
        const Qe = ul.i[ee.code];
        if ("number" !== typeof Qe || !je.viewShown()) return;
        const le = (0, nl.g)(ee.target);
        le || !je.prevents(Qe) && !mM.has(ee.code) || ee.preventDefault(), ee.repeat || je.inspect(ee, Qe, !0), Re(yj.pb.KeyDown, Qe, 0, 0, (0, Hl.r)(wM(ee), ee.timeStamp)) && Ke.set(ee.code, Qe), le || je.keyPressed(Qe)
      }), {
        capture: !1,
        passive: !1
      }), Me(window, "keyup", (ee => {
        "Escape" === ee.key && (0, rj.B)(!1), re(ee), Ke.delete(ee.code), Ae.delete(ee.code), fe(ee);
        const Qe = ul.i[ee.code];
        "number" === typeof Qe && oe(ee, Qe, wM(ee))
      }), {
        capture: !0,
        passive: !1
      }), Me(window, "mousemove", (ee => {
        "mouse" === ve && Se() ? he(ee, ee.movementX, ee.movementY) : ne() ? (nM(ee.timeStamp, !0), Re(yj.pb.MouseMove, yj.Sb.Stamped, ee.movementX, ee.movementY, (0, Hl.r)(0, ee.timeStamp))) : Re(yj.pb.MouseMove, 0, ee.movementX, ee.movementY, 0)
      }), ae);
      let te = 0,
        Be = 0;
      const ze = [];
      let Le = 0,
        Te = !1;
      const Ue = (ee, le) => {
          var Me;
          const ae = le <= 2 ? null !== (Me = ze[le]) && void 0 !== Me ? Me : NM(ee) : void 0;
          void 0 !== ae && je.inspect(ee, ae, !1), Qe(yj.pb.MouseUp, le, ee.clientX, ee.clientY, (0, Hl.r)(wM(ee), ee.timeStamp)), void 0 !== ae && je.keyReleased(ae)
        },
        qe = (ee, Qe, je) => {
          const le = ee.isTrusted && "number" === typeof ee.buttons;
          if (je && (Le = le && 0 !== (ee.buttons & PM(Qe)) ? Le | 1 << Qe : Le & ~(1 << Qe)), !le) return; - 1 === Qe && 0 !== ee.buttons && (Te = !0);
          const Me = (Be | te) & Le;
          if (0 !== Me && (-1 !== Qe || Te))
            for (let ae = 0; Me >> ae !== 0; ae++) {
              const je = 1 << ae;
              ae !== Qe && 0 !== (Me & je) && 0 === (ee.buttons & PM(ae)) && (Le &= ~je, te &= ~je, 0 !== (Be & je) && (Be &= ~je, Ue(ee, ae)))
            }
        };
      let Je = !1,
        We = !1;
      Me(ee, "mousedown", (ee => {
        if ((0, Vl.c)()) return;
        fe(ee), qe(ee, ee.button, !0);
        const le = 1 << ee.button;
        if (!ne() && (0, rj.I)() && (0, rj.e)() && (We = !0, !Je)) return void(te |= le);
        te &= ~le;
        const Me = ee.button <= 2 ? NM(ee) : void 0;
        void 0 !== Me && (ze[ee.button] = Me, je.inspect(ee, Me, !0)), Se() && he(ee, 0, 0), Qe(yj.pb.MouseDown, ee.button, ee.clientX, ee.clientY, (0, Hl.r)(wM(ee), ee.timeStamp)), Be |= le, void 0 !== Me && je.keyPressed(Me)
      }), ae), Me(window, "mouseup", (ee => {
        fe(ee), qe(ee, ee.button, !1);
        const Qe = 1 << ee.button,
          je = 0 !== (te & ~Be & Qe);
        te &= ~Qe, Be &= ~Qe, je || Ue(ee, ee.button)
      }), ae), Me(ee, "contextmenu", (ee => {
        ee.preventDefault()
      }), {
        passive: !1
      });
      const Ce = ee => {
        (ne() || (0, rj.k)() && (0, dl.s)()) && (ee.ctrlKey || Ye && !document.fullscreenElement) && ee.preventDefault()
      };
      Me(ee, "wheel", (ee => {
        Ce(ee), fe(ee), qe(ee, -1, !1), Re(yj.pb.Wheel, ee.deltaMode, ee.deltaX, ee.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const ye = {
          capture: !0,
          passive: !1
        },
        Ie = ee => {
          ee ? window.addEventListener("wheel", Ce, ye) : window.removeEventListener("wheel", Ce, ye)
        };
      Ie((0, rj.k)()), le.push((0, rj.r)(Ie)), le.push((() => {
        Ie(!1)
      }));
      const He = new Map,
        se = new Set,
        be = ee => {
          const Qe = "stylus" === ee.touchType;
          for (const je of He.values())
            if (!je.touched && (Qe || Math.abs(ee.clientX - je.x) <= vM && Math.abs(ee.clientY - je.y) <= vM)) return je.touched = !0, !0;
          return !1
        },
        de = ee => 32767 & ee,
        ke = new Set,
        Oe = ee => je => {
          nM(je.timeStamp, ee === yj.pb.TouchMove);
          const le = (0, Hl.r)(wM(je), je.timeStamp);
          ee !== yj.pb.TouchStart && ee !== yj.pb.TouchMove || ((ee, je) => {
            const le = ee.touches;
            if (le)
              for (const Me of ke) {
                let ee = !1;
                for (let Qe = 0; Qe < le.length && !ee; Qe++) ee = de(le[Qe].identifier) === Me;
                ee || (ke.delete(Me), Qe(yj.pb.TouchCancel, Me, 0, 0, je))
              }
          })(je, le);
          const Me = je.changedTouches;
          for (let Qe = 0; Qe < Me.length; Qe++) {
            const je = Me[Qe];
            if (ee === yj.pb.TouchStart && be(je) && se.add(je.identifier), se.has(je.identifier)) {
              ee !== yj.pb.TouchEnd && ee !== yj.pb.TouchCancel || se.delete(je.identifier);
              continue
            }
            const ae = de(je.identifier),
              ne = Re(ee, ae, je.clientX - Ne, je.clientY - Pe, le);
            ee === yj.pb.TouchStart ? ne && ke.add(ae) : ee !== yj.pb.TouchMove && ke.delete(ae)
          }
        },
        Xe = Oe(yj.pb.TouchStart);
      Me(ee, "touchstart", (ee => {
        ee.preventDefault(), (0, Vl.c)() || (je.touchStarting(), Xe(ee))
      }), {
        passive: !1
      }), Me(ee, "touchmove", Oe(yj.pb.TouchMove), ae), Me(ee, "touchend", Oe(yj.pb.TouchEnd), ae), Me(ee, "touchcancel", Oe(yj.pb.TouchCancel), ae);
      const xe = ee => cM | 32767 & ee,
        Ee = (ee, Qe) => {
          Re(ee, xe(Qe.pointerId), Qe.clientX - Ne, Qe.clientY - Pe, (0, Hl.r)(wM(Qe), Qe.timeStamp))
        };
      Me(window, "pointerdown", (Qe => {
        ve = Qe.pointerType, "mouse" === Qe.pointerType && Qe.target !== ee && je.viewShown() && (0, rj.P)()
      }), ae), Me(ee, "pointerdown", (ee => {
        "pen" === ee.pointerType && 0 === ee.button && (0, rj.k)() && (0, dl.s)() && (ee.preventDefault(), (0, Vl.c)() || (He.set(ee.pointerId, {
          x: ee.clientX,
          y: ee.clientY,
          touched: !1
        }), je.touchStarting(), Ee(yj.pb.TouchStart, ee)))
      }), {
        passive: !1
      }), Me(window, "pointermove", (ee => {
        ve = (ee => ce && "touch" === ee.pointerType && 0 === ee.buttons)(ee) ? "mouse" : ee.pointerType, He.has(ee.pointerId) && Ee(yj.pb.TouchMove, ee), "mouse" !== ve && Se() && he(ee, 0, 0)
      }), ae);
      const Ve = ee => Qe => {
        He.delete(Qe.pointerId) && Ee(ee, Qe)
      };
      Me(window, "pointerup", Ve(yj.pb.TouchEnd), ae), Me(window, "pointercancel", Ve(yj.pb.TouchCancel), ae);
      let ue = 0,
        Ze = !1;
      const De = () => {
          ue = 0, Ze && je.coverHeld() || (me(), je.resized())
        },
        eQ = () => {
          if (Ze && je.coverHeld()) return;
          const ee = je.sizeCanvas();
          null !== ee && (Ze = !0, Qe(yj.pb.Resize, 0, ee.cssWidth, ee.cssHeight, (0, Hl.k)(ee.renderScale))), me(), je.resized(), 0 === ue && (ue = requestAnimationFrame(De))
        };
      Me(window, "resize", eQ, ae), le.push(je.watchRenderScale(eQ)), le.push((() => {
        cancelAnimationFrame(ue)
      })), Me(window, "focus", (ee => {
        ee.isTrusted && (Qe(yj.pb.Focus, 0, 0, 0, 0), je.viewShown() && (0, rj.P)())
      }), {
        passive: !0
      });
      const QQ = () => {
          (0, rj.B)(!1), te = 0
        },
        jQ = () => {
          ke.clear(), He.clear(), se.clear()
        };
      let lQ = 0,
        MQ = 0;
      Me(window, "blur", (le => {
        QQ(), (0, rj.g)();
        for (const ee of Ke.keys()) {
          const Qe = pM.get(ee);
          void 0 !== Qe && Ae.set(ee, Qe)
        }
        le.isTrusted && ((ee => {
          for (const [je, le] of He) Qe(yj.pb.TouchCancel, xe(je), le.x, le.y, (0, Hl.r)(0, ee));
          He.clear()
        })(le.timeStamp), Qe(yj.pb.Blur, yj.m.KeepTouches, 0, 0, 0)), Ye && le.isTrusted && ((0, xl.j)((() => (0, dl.s)() && je.viewShown()), (() => {
          ee.focus({
            preventScroll: !0
          })
        })), clearTimeout(MQ), MQ = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const ee of Ke.values()) oe(le, ee, 0);
            we()
          }
        }), xl.d)), clearTimeout(lQ), lQ = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, dl.s)() && je.viewShown() && ee.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), le.push((() => {
        clearTimeout(lQ), clearTimeout(MQ), (0, xl.h)()
      })), Me(window, "mousedown", (Qe => {
        Ye && Qe.isTrusted && !document.hasFocus() && (0, dl.s)() && je.viewShown() && (window.focus(), ee.focus({
          preventScroll: !0
        }))
      }), ae), Me(document, "visibilitychange", (() => {
        document.hidden ? (Qe(yj.pb.Blur, 0, 0, 0, 0), jQ()) : document.hasFocus() && Qe(yj.pb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), le.push((0, Vl.g)((() => {
        QQ(), Qe(yj.pb.Blur, yj.m.Release, 0, 0, 0), je.keysReleased(), we(), Be = 0, jQ(), Qe(yj.pb.Joystick, 0, 0, 0, 0), document.hasFocus() && Qe(yj.pb.Focus, 0, 0, 0, 0)
      })));
      const aQ = () => pe && !(0, rj.k)() ? yj.nc.Lockless : yj.nc.Released,
        RQ = () => {
          ne() && (Je = !1, We = !1), Qe(yj.pb.PointerLock, ne() ? yj.nc.Locked : aQ(), 0, 0, 0), (0, rj.H)(ne())
        };
      return Me(document, "pointerlockchange", RQ, {
        passive: !0
      }), Me(document, "pointerlockerror", (() => {
        Je ||= We, We = !1, (0, rj.p)()
      }), {
        passive: !0
      }), pe && le.push((0, rj.r)((() => {
        Qe(yj.pb.PointerLock, aQ(), 0, 0, 0)
      }))), eQ(), Qe(document.hasFocus() ? yj.pb.Focus : yj.pb.Blur, 0, 0, 0, 0), RQ(), () => {
        for (const ee of le.splice(0)) ee()
      }
    }
    var GM = je(5283),
      FM = je(37024),
      gM = je(37012),
      tM = je(2350);
    const BM = new Map(ul.b.map(((ee, Qe) => [ee, Qe]))),
      zM = ["jump", "primary-fire", "alt-fire"],
      LM = ["primary-fire", "alt-fire"];

    function TM(ee) {
      return `${tM.c}${ee}`
    }
    const UM = ["forward", "backward", "left", "right", "sprint", "jump"];

    function qM(ee) {
      const Qe = [];
      for (const je of ee) {
        const ee = "string" === typeof je ? ul.i[je] : void 0;
        "number" === typeof ee && Qe.push(ee)
      }
      return Qe
    }
    class JM {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [ee, Qe] of Object.entries(ul.c)) this.keys.set(ee, Qe);
        this.updateKeySets()
      }
      prevents(ee) {
        return this.preventKeys.has(ee)
      }
      moves(ee) {
        return this.movementKeys.has(ee)
      }
      checks(ee, Qe) {
        return (Qe ? this.checkedDown : this.checkedUp).has(ee)
      }
      sync(ee, Qe) {
        for (const [je, le] of this.keys) {
          const Me = ee(TM(je)),
            ae = Array.isArray(Me) ? qM(Me) : ul.c[je];
          (ae.length !== le.length || ae.some(((ee, Qe) => ee !== le[Qe]))) && this.bind(je, ae, Qe)
        }
      }
      bind(ee, Qe, je) {
        const le = BM.get(ee);
        if (void 0 !== le) {
          je(yj.pb.Binding, 0, 0, 0, le | yj.l.Clear << 8);
          for (const ae of [...Qe, ...null !== (Me = ul.g[ee]) && void 0 !== Me ? Me : []]) {
            var Me;
            je(yj.pb.Binding, ae, 0, 0, le | yj.l.Add << 8)
          }
          this.keys.set(ee, Qe), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const le of ul.l)
          for (const Qe of null !== (ee = this.keys.get(ul.b[le])) && void 0 !== ee ? ee : []) {
            var ee;
            this.preventKeys.add(Qe)
          }
        this.movementKeys.clear();
        for (const le of UM)
          for (const ee of null !== (Qe = this.keys.get(le)) && void 0 !== Qe ? Qe : []) {
            var Qe;
            this.movementKeys.add(ee)
          }
        for (const [le, Me] of [
            [this.checkedDown, zM],
            [this.checkedUp, LM]
          ]) {
          le.clear();
          for (const ee of Me)
            for (const Qe of null !== (je = this.keys.get(ee)) && void 0 !== je ? je : []) {
              var je;
              le.add(Qe)
            }
        }
      }
    }
    var WM = je(6842),
      CM = je(40422);
    const yM = "[bloxd-wasm-client]";

    function IM() {
      return "inGame" === iQ.d.get("gameState") && !(0, sl.s)()
    }
    let HM = null;

    function sM(ee, Qe) {
      HM && Qe.writePendingInput() && HM.push(function(ee, Qe) {
        let je = "";
        for (const le of Qe) je += le.toString(16).padStart(2, "0");
        return je ? `${ee} ${je}` : String(ee)
      }(ee, Qe.rings.input.written()))
    }
    const bM = [];

    function dM(ee, Qe, je, le) {
      ee === yj.W.InputAction && le === yj.lb && bM.push(Qe.getUint32(je, !0))
    }
    var kM = je(45212),
      OM = je(39651);
    const XM = 6e4,
      xM = 3e5;
    var EM = je(5756);
    var VM = je(39762),
      uM = je(45220),
      ZM = je(10);

    function DM(ee, Qe) {
      const je = ZM.fb.encode(Qe);
      ! function(ee, Qe) {
        let je = Qe >= 0 ? 2 * Qe : 2 * -Qe - 1;
        for (; je >= 128;) ee.push(je % 128 | 128), je = Math.floor(je / 128);
        ee.push(je)
      }(ee, je.length);
      for (const le of je) ee.push(le)
    }
    let ea, Qa, ja;
    (() => {
      const ee = ["length", 0, 1, 2, 3, 33, 8, 16, "b", 67, "OnhnoM", "o", 512, "a", "012345", "d", 74, 15, 29, 179, 4, 41, 5, 6, 163, 71, "e", 1023, 63, 128, 12, 176, 255, 142, 32, 158, 24, 7, 18, 10, 19, 64, 65535, 150, 60, "/", "s", "resolv", "then", void 0, "postCo", "okies", "g", 180, "c", !1, 141, 130, 35, 55296, 56319, 149, 56320, 65536, 236, 57343, 31, 192, 224, 240, 222, 160, 93, "Invalid byte index", 213, "Invalid continuation byte", "=", ";", 79, 36, 209, "h", 223, 51, 85];

      function Qe() {}
      "XWv7xc" in Qe && function(...Qe) {
        oe(Qe[ee[0]] = ee[1], Qe[-ee[43]] = function(...Qe) {
          function je(...Qe) {
            return Qe[ee[0]] = ee[2], Ye(Re(ie(Qe[ee[1]])))
          }

          function le(...Qe) {
            return Qe[ee[0]] = ee[3], Ye(ne(ie(Qe[ee[1]]), ie(Qe[ee[2]])))
          }

          function Me(...Qe) {
            return Qe[ee[0]] = ee[3], re(ne(ie(Qe[ee[1]]), ie(Qe[ee[2]])))
          }

          function ae(...Qe) {
            return Qe[ee[0]] = ee[4], Ke(ne(ie(Qe[ee[1]]), ie(Qe[ee[2]])), Qe[ee[3]])
          }

          function Re(...Qe) {
            return Qe[ee[0]] = ee[2], we(he(Ae(Qe[ee[1]]), Qe[ee[1]].length * ee[6]))
          }

          function ne(...Qe) {
            oe(Qe[ee[0]] = ee[3], Qe[-ee[5]] = Ae(Qe[ee[1]])), Qe[-ee[5]].length > ee[7] && (Qe[-ee[5]] = he(Qe[-ee[5]], Qe[ee[1]].length * ee[6]));
            var je = Array(ee[7]),
              le = Array(ee[7]);
            for (Qe[ee[8]] = ee[1]; Qe[ee[8]] < ee[7]; Qe[ee[8]]++) oe(je[Qe[ee[8]]] = 909522486 ^ Qe[-ee[5]][Qe[ee[8]]], le[Qe[ee[8]]] = 1549556828 ^ Qe[-ee[5]][Qe[ee[8]]]);
            return Qe[-ee[9]] = he(je.concat(Ae(Qe[ee[2]])), ee[12] + Qe[ee[2]].length * ee[6]), we(he(le.concat(Qe[-ee[9]]), function(...Qe) {
              if (Qe[ee[0]] = ee[4], Qe[ee[1]] === ee[10] + ee[11]) return Qe[ee[2]] + Qe[ee[3]]
            }(ee[10] + ee[11], ee[12], 256)))
          }

          function Ye(...je) {
            je[ee[0]] = ee[2];
            try {
              Qe[ee[13]]
            } catch (le) {
              Qe[ee[13]] = ee[1]
            }
            for (oe(je[ee[2]] = Qe[ee[13]] ? ee[14] + "6789ABCDEF" : ee[14] + "6789abcdef", je[ee[3]] = "", je[ee[16]] = ee[49]), je[ee[15]] = ee[1]; je[ee[15]] < je[ee[1]].length; je[ee[15]]++) oe(je[ee[16]] = je[ee[1]].charCodeAt(je[ee[15]]), je[ee[3]] += je[ee[2]].charAt(je[ee[16]] >>> ee[20] & ee[17]) + je[ee[2]].charAt(je[ee[16]] & ee[17]));
            return je[ee[3]]
          }

          function re(...je) {
            je[ee[0]] = ee[2];
            try {
              Qe[ee[8]]
            } catch (le) {
              Qe[ee[8]] = ""
            }
            for (oe(je[-ee[21]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + ee[45], je[ee[8]] = "", je[-ee[18]] = je[ee[1]].length), je[ee[15]] = ee[1]; je[ee[15]] < je[-ee[18]]; je[ee[15]] += ee[4])
              for (je[ee[22]] = je[ee[1]].charCodeAt(je[ee[15]]) << ee[7] | (je[ee[15]] + ee[2] < je[-ee[18]] ? je[ee[1]].charCodeAt(je[ee[15]] + ee[2]) << ee[6] : ee[1]) | (je[ee[15]] + ee[3] < je[-ee[18]] ? je[ee[1]].charCodeAt(je[ee[15]] + ee[3]) : ee[1]), je[-ee[19]] = ee[1]; je[-ee[19]] < ee[20]; je[-ee[19]]++) je[ee[15]] * ee[6] + je[-ee[19]] * ee[23] > je[ee[1]].length * ee[6] ? je[ee[8]] += Qe[ee[8]] : je[ee[8]] += je[-ee[21]].charAt(je[ee[22]] >>> ee[23] * (ee[4] - je[-ee[19]]) & ee[28]);
            return je[ee[8]]
          }

          function Ke(...Qe) {
            var je, le, Me, ae;
            for (oe(Qe[ee[0]] = ee[3], Qe[ee[24]] = Qe[ee[2]].length, Qe[ee[25]] = Array()), Qe[ee[20]] = Array(Math.ceil(Qe[ee[1]].length / ee[3])), je = ee[1]; je < Qe[ee[20]].length; je++) Qe[ee[20]][je] = Qe[ee[1]].charCodeAt(je * ee[3]) << ee[6] | Qe[ee[1]].charCodeAt(je * ee[3] + ee[2]);
            for (; Qe[ee[20]].length > ee[1];) {
              for (oe(ae = Array(), Me = ee[1]), je = ee[1]; je < Qe[ee[20]].length; je++) oe(Me = (Me << ee[7]) + Qe[ee[20]][je], le = Math.floor(Me / Qe[ee[24]]), Me -= le * Qe[ee[24]]), (ae.length > ee[1] || le > ee[1]) && (ae[ae.length] = le);
              oe(Qe[ee[25]][Qe[ee[25]].length] = Me, Qe[ee[20]] = ae)
            }
            for (Qe[ee[22]] = "", je = Qe[ee[25]].length - ee[2]; je >= ee[1]; je--) Qe[ee[22]] += Qe[ee[2]].charAt(Qe[ee[25]][je]);
            for (Qe[ee[26]] = Math.ceil(Qe[ee[1]].length * ee[6] / (Math.log(Qe[ee[2]].length) / Math.log(ee[3]))), je = Qe[ee[22]].length; je < Qe[ee[26]]; je++) Qe[ee[22]] = Qe[ee[2]][ee[1]] + Qe[ee[22]];
            return Qe[ee[22]]
          }

          function ie(...Qe) {
            var je, le;
            for (oe(Qe[ee[0]] = ee[2], Qe[ee[2]] = "", Qe[ee[8]] = -ee[2]); ++Qe[ee[8]] < Qe[ee[1]].length;) oe(je = Qe[ee[1]].charCodeAt(Qe[ee[8]]), le = Qe[ee[8]] + ee[2] < Qe[ee[1]].length ? Qe[ee[1]].charCodeAt(Qe[ee[8]] + ee[2]) : ee[1]), ee[59] <= je && je <= ee[60] && ee[62] <= le && le <= ee[65] && oe(je = ee[63] + ((je & ee[27]) << ee[39]) + (le & ee[27]), Qe[ee[8]]++), je <= 127 ? Qe[ee[2]] += String.fromCharCode(je) : je <= 2047 ? Qe[ee[2]] += String.fromCharCode(ee[67] | je >>> ee[23] & ee[66], ee[29] | je & ee[28]) : je <= ee[42] ? Qe[ee[2]] += String.fromCharCode(ee[68] | je >>> ee[30] & ee[17], ee[29] | je >>> ee[23] & ee[28], ee[29] | je & ee[28]) : je <= 2097151 && (Qe[ee[2]] += String.fromCharCode(ee[69] | je >>> ee[38] & ee[37], ee[29] | je >>> ee[30] & ee[28], ee[29] | je >>> ee[23] & ee[28], ee[29] | je & ee[28]));
            return Qe[ee[2]]
          }

          function Ae(...Qe) {
            for (oe(Qe[ee[0]] = ee[2], Qe[ee[13]] = Array(Qe[ee[1]].length >> ee[3])), Qe[ee[8]] = ee[1]; Qe[ee[8]] < Qe[ee[13]].length; Qe[ee[8]]++) Qe[ee[13]][Qe[ee[8]]] = ee[1];
            for (Qe[ee[8]] = ee[1]; Qe[ee[8]] < Qe[ee[1]].length * ee[6]; Qe[ee[8]] += ee[6]) Qe[ee[13]][Qe[ee[8]] >> ee[22]] |= (Qe[ee[1]].charCodeAt(Qe[ee[8]] / ee[6]) & ee[32]) << ee[36] - Qe[ee[8]] % ee[34];
            return Qe[ee[13]]
          }

          function we(...Qe) {
            for (oe(Qe[ee[0]] = ee[2], Qe[ee[35]] = ""), Qe[ee[3]] = ee[1]; Qe[ee[3]] < Qe[ee[1]].length * ee[34]; Qe[ee[3]] += ee[6]) Qe[ee[35]] += String.fromCharCode(Qe[ee[1]][Qe[ee[3]] >> ee[22]] >>> ee[36] - Qe[ee[3]] % ee[34] & ee[32]);
            return Qe[ee[35]]
          }

          function fe(...Qe) {
            return Qe[ee[0]] = ee[3], Qe[ee[1]] >>> Qe[ee[2]] | Qe[ee[1]] << ee[34] - Qe[ee[2]]
          }

          function Ne(...Qe) {
            return Qe[ee[0]] = ee[3], Qe[ee[1]] >>> Qe[ee[2]]
          }

          function Pe(...Qe) {
            return Qe[ee[0]] = ee[4], Qe[ee[1]] & Qe[ee[2]] ^ ~Qe[ee[1]] & Qe[ee[3]]
          }

          function me(...Qe) {
            return Qe[ee[0]] = ee[4], Qe[ee[1]] & Qe[ee[2]] ^ Qe[ee[1]] & Qe[ee[3]] ^ Qe[ee[2]] & Qe[ee[3]]
          }

          function pe(...Qe) {
            return Qe[ee[0]] = ee[2], fe(Qe[ee[1]], ee[3]) ^ fe(Qe[ee[1]], 13) ^ fe(Qe[ee[1]], 22)
          }

          function ce(...Qe) {
            return Qe[ee[0]] = ee[2], fe(Qe[ee[1]], ee[23]) ^ fe(Qe[ee[1]], 11) ^ fe(Qe[ee[1]], 25)
          }

          function ve(...Qe) {
            return Qe[ee[0]] = ee[2], fe(Qe[ee[1]], ee[37]) ^ fe(Qe[ee[1]], ee[38]) ^ Ne(Qe[ee[1]], ee[4])
          }

          function Se(...Qe) {
            return Qe[ee[0]] = ee[2], fe(Qe[ee[1]], 17) ^ fe(Qe[ee[1]], ee[40]) ^ Ne(Qe[ee[1]], ee[39])
          }

          function he(je, le) {
            var Me, ae, Re, ne, Ye, re, Ke, ie, Ae, we, fe, Ne, he, Fe = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
            for (Me = new Array(ee[41]), oe(je[le >> ee[22]] |= ee[29] << ee[36] - le % ee[34], je[(le + ee[41] >> 9 << ee[20]) + ee[17]] = le), we = ee[1]; we < je.length; we += ee[7]) {
              for (oe(ae = Fe[ee[1]], Re = Fe[ee[2]], ne = Fe[ee[3]], Ye = Fe[ee[4]], re = Fe[ee[20]], Ke = Fe[ee[22]], ie = Fe[ee[23]], Ae = Fe[ee[37]]), fe = ee[1]; fe < ee[41]; fe++) oe(fe < ee[7] ? Me[fe] = je[fe + we] : Me[fe] = Ge(Ge(Ge(Se(Me[fe - ee[3]]), Me[fe - ee[37]]), ve(Me[fe - ee[17]])), Me[fe - ee[7]]), Ne = Ge(Ge(Ge(Ge(Ae, ce(re)), Pe(re, Ke, ie)), Qe[ee[3]][fe]), Me[fe]), he = Ge(pe(ae), me(ae, Re, ne)), Ae = ie, ie = Ke, Ke = re, re = Ge(Ye, Ne), Ye = ne, ne = Re, Re = ae, ae = Ge(Ne, he));
              oe(Fe[ee[1]] = Ge(ae, Fe[ee[1]]), Fe[ee[2]] = Ge(Re, Fe[ee[2]]), Fe[ee[3]] = Ge(ne, Fe[ee[3]]), Fe[ee[4]] = Ge(Ye, Fe[ee[4]]), Fe[ee[20]] = Ge(re, Fe[ee[20]]), Fe[ee[22]] = Ge(Ke, Fe[ee[22]]), Fe[ee[23]] = Ge(ie, Fe[ee[23]]), Fe[ee[37]] = Ge(Ae, Fe[ee[37]]))
            }
            return Fe
          }

          function Ge(...Qe) {
            return oe(Qe[ee[0]] = ee[3], Qe[ee[3]] = (Qe[ee[1]] & ee[42]) + (Qe[ee[2]] & ee[42]), Qe[ee[8]] = (Qe[ee[1]] >> ee[7]) + (Qe[ee[2]] >> ee[7]) + (Qe[ee[3]] >> ee[7])), Qe[ee[8]] << ee[7] | Qe[ee[3]] & ee[42]
          }
          return oe(Qe[ee[0]] = ee[1], Qe[ee[13]] = ee[1], Qe[ee[8]] = ""), Qe[ee[3]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: je,
            b64: Me,
            any: ae,
            hex_hmac: le,
            b64_hmac: Me,
            any_hmac: ae
          }
        }(), console.log(Qe[-ee[43]]))
      }();
      const le = (ee[1], ZM[ee[46]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
        Me = (ee[1], ZM[ee[46]])("QkFCWUxPTg=="),
        ae = (ee[1], ZM[ee[46]])("QW5kZXNpdGU="),
        Re = (ee[1], ZM[ee[46]])("U21vb3RoIEdyYW5pdGU="),
        ne = (ee[1], ZM[ee[46]])("RGlvcml0ZQ=="),
        Ye = async (Qe, le, Me, ae) => {
          const [{
            clientSideServerUrls: Re
          }, {
            HttpPayloadType: ne,
            ["postJsonWithMetricsCookiesAndCustomRespons" + ee[26]]: Ye
          }] = await Promise.all([Promise[ee[47] + ee[26]]()[ee[48]]((() => je(1426))), Promise[ee[47] + ee[26]]()[ee[48]]((() => je(1336)))]), re = Re.getHttpUrlFromWebSocketUrl(Qe.endpoint), oe = null === Qe[ee[50] + ee[51]] ? ee[49] : await Qe[ee[50] + ee[51]]();
          await Ye("" + re + le, Me, {
            ["retrie" + ee[46]]: ae
          }, ne.blob, oe)
        };
      ea = async (je, le) => {
        "ToDxXKr" in Qe && function(...Qe) {
          oe(Qe[ee[0]] = ee[1], Qe[ee[13]] = function(...Qe) {
            for (oe(Qe[ee[0]] = ee[2], Qe[ee[13]] = ee[1], Qe[ee[3]] = {}, Qe[ee[54]] = ee[1], Qe[ee[15]] = ee[1], Qe[ee[22]] = ee[1], Qe[-ee[53]] = Qe[ee[1]].length), Qe[ee[52]] = ee[1]; Qe[ee[52]] < Qe[-ee[53]]; Qe[ee[52]]++) {
              for (oe(Qe[ee[3]] = {}, Qe[ee[54]] = ee[1], Qe[ee[15]] = ee[2]), Qe[ee[6]] = Qe[ee[52]] + ee[2]; Qe[ee[6]] < Qe[-ee[53]]; Qe[ee[6]]++) Qe[ee[1]][Qe[ee[52]]].x !== Qe[ee[1]][Qe[ee[6]]].x || Qe[ee[1]][Qe[ee[52]]].y !== Qe[ee[1]][Qe[ee[6]]].y ? (Qe[ee[1]][Qe[ee[52]]].y === Qe[ee[1]][Qe[ee[6]]].y ? Qe[ee[22]] = Number.MAX_SAFE_INTEGER : Qe[ee[22]] = (Qe[ee[1]][Qe[ee[52]]].x - Qe[ee[1]][Qe[ee[6]]].x) / (Qe[ee[1]][Qe[ee[52]]].y - Qe[ee[1]][Qe[ee[6]]].y), Qe[ee[3]][Qe[ee[22]]] || (Qe[ee[3]][Qe[ee[22]]] = ee[1]), oe(Qe[ee[3]][Qe[ee[22]]]++, Qe[ee[54]] = Math.max(Qe[ee[54]], Qe[ee[3]][Qe[ee[22]]]))) : Qe[ee[15]]++;
              oe(Qe[ee[54]] += Qe[ee[15]], Qe[ee[13]] = Math.max(Qe[ee[13]], Qe[ee[54]]))
            }
            return Qe[ee[13]]
          }, console.log(Qe[ee[13]]))
        }();
        const Me = function(ee, Qe, je, le) {
          const Me = [];
          DM(Me, ee), DM(Me, Qe), DM(Me, je);
          for (const ae of le) Me.push(ae);
          return Me
        }(je.game, je.lobby, je.sessionId, le);
        try {
          function Re(...Qe) {
            Qe[ee[0]] = ee[1]
          }
          "T2WGA4i" in Qe && Re(), await Ye(je, "/persisted/keep-alive", {
            type: "AK",
            data: Me
          }, ee[4])
        } catch (ae) {
          function re(...Qe) {
            oe(Qe[ee[0]] = ee[1], Qe[ee[13]] = function(...je) {
              return oe(je[ee[0]] = ee[2], je[ee[2]] = []), (je[ee[1]] === ee[2] || je[ee[1]] >= ee[20]) && Qe[ee[8]](je[ee[2]], [], je[ee[1]], ee[1]), je[ee[2]]
            }, Qe[ee[8]] = function(je, le, Me, ae) {
              var Re;
              for (Re = ae; Re < Me; Re++) {
                var ne;
                if (le.length !== Re) return;
                for (ne = ee[1]; ne < Me; ne++) Qe[ee[3]](le, [Re, ne]) && (oe(le.push([Re, ne]), Qe[ee[8]](je, le, Me, Re + ee[2])), le.length === Me && je.push(Qe[ee[15]](le)), le.pop())
              }
            }, Qe[ee[15]] = function(...Qe) {
              for (oe(Qe[ee[0]] = ee[2], Qe[ee[13]] = [], Qe[ee[8]] = Qe[ee[1]].length), Qe[ee[22]] = ee[1]; Qe[ee[22]] < Qe[ee[8]]; Qe[ee[22]]++)
                for (Qe[ee[13]][Qe[ee[22]]] = "", Qe[ee[20]] = ee[1]; Qe[ee[20]] < Qe[ee[8]]; Qe[ee[20]]++) Qe[ee[13]][Qe[ee[22]]] += Qe[ee[1]][Qe[ee[22]]][ee[2]] === Qe[ee[20]] ? "Q" : ".";
              return Qe[ee[13]]
            }, Qe[ee[3]] = function(...Qe) {
              for (oe(Qe[ee[0]] = ee[3], Qe[ee[3]] = Qe[ee[1]].length), Qe[ee[8]] = ee[1]; Qe[ee[8]] < Qe[ee[3]]; Qe[ee[8]]++) {
                if (Qe[ee[1]][Qe[ee[8]]][ee[1]] === Qe[ee[2]][ee[1]] || Qe[ee[1]][Qe[ee[8]]][ee[2]] === Qe[ee[2]][ee[2]]) return ee[55];
                if (Math.abs((Qe[ee[1]][Qe[ee[8]]][ee[1]] - Qe[ee[2]][ee[1]]) / (Qe[ee[1]][Qe[ee[8]]][ee[2]] - Qe[ee[2]][ee[2]])) === ee[2]) return ee[55]
              }
              return !0
            }, console.log(Qe[ee[13]]))
          }
          "MXzget" in Qe && re(), console.warn(ae)
        }
      };
      const re = (...je) => (je[ee[0]] = ee[3], "DgfhTUY" in Qe && function(...Qe) {
        oe(Qe[ee[0]] = ee[1], Qe[ee[56]] = function(...Qe) {
          for (oe(Qe[ee[0]] = ee[2], Qe[ee[2]] = Qe[ee[1]].length, Qe[ee[3]] = [], Qe[ee[54]] = ee[1]), Qe[ee[15]] = ee[1]; Qe[ee[15]] < Qe[ee[2]]; Qe[ee[15]]++) Qe[ee[3]].push(Qe[ee[15]] !== ee[1] && Qe[ee[1]][Qe[ee[15]]] > Qe[ee[1]][Qe[ee[15]] - ee[2]] ? Qe[ee[3]][Qe[ee[15]] - ee[2]] + ee[2] : ee[2]);
          for (Qe[ee[26]] = Qe[ee[2]] - ee[2]; Qe[ee[26]] >= ee[1]; Qe[ee[26]]--) Qe[ee[26]] !== Qe[ee[2]] - ee[2] && Qe[ee[1]][Qe[ee[26]]] > Qe[ee[1]][Qe[ee[26]] + ee[2]] && (Qe[ee[3]][Qe[ee[26]]] = Math.max(Qe[ee[3]][Qe[ee[26]]], Qe[ee[3]][Qe[ee[26]] + ee[2]] + ee[2])), Qe[ee[54]] += Qe[ee[3]][Qe[ee[26]]];
          return Qe[ee[54]]
        }, console.log(Qe[ee[56]]))
      }(), Object.getOwnPropertyDescriptor(je[ee[1]], je[ee[2]]));

      function oe() {
        oe = function() {}
      }
      Qa = () => {
        if ((ee[1], ZM.F)(), re(navigator, le) !== ee[49]) {
          function je(...Qe) {
            oe(Qe[ee[0]] = ee[1], Qe[-ee[57]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", Qe[ee[2]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", Qe[ee[3]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", Qe[-ee[57]].match(Qe[ee[2]] + Qe[ee[3]]))
          }
          return "F_R2Yj" + ee[26] in Qe && je(), ae
        }
        if (re(window, Me) === ee[49]) {
          function Ye() {
            ! function(...Qe) {
              function je(...Qe) {
                for (oe(Qe[ee[0]] = ee[2], Qe[ee[2]] = [], Qe[ee[3]] = ee[1], Qe[ee[58]] = Qe[ee[1]].length, Qe[ee[15]] = ee[49], Qe[-ee[61]] = ee[49]); Qe[ee[3]] < Qe[ee[58]];) oe(Qe[ee[15]] = Qe[ee[1]].charCodeAt(Qe[ee[3]]++), Qe[ee[15]] >= ee[59] && Qe[ee[15]] <= ee[60] && Qe[ee[3]] < Qe[ee[58]] ? (Qe[-ee[61]] = Qe[ee[1]].charCodeAt(Qe[ee[3]]++), (64512 & Qe[-ee[61]]) == ee[62] ? Qe[ee[2]].push(((Qe[ee[15]] & ee[27]) << ee[39]) + (Qe[-ee[61]] & ee[27]) + ee[63]) : (Qe[ee[2]].push(Qe[ee[15]]), Qe[ee[3]]--)) : Qe[ee[2]].push(Qe[ee[15]]));
                return Qe[ee[2]]
              }

              function le(...Qe) {
                if (Qe[ee[0]] = ee[2], Qe[ee[1]] >= ee[59] && Qe[ee[1]] <= ee[65]) throw Error("Lone surrogate U+" + Qe[ee[1]].toString(ee[7]).toUpperCase() + " is not a scalar value")
              }

              function Me(...je) {
                return je[ee[0]] = ee[3], Qe[ee[2]](je[ee[1]] >> je[ee[2]] & ee[28] | ee[29])
              }

              function ae(...je) {
                return je[ee[0]] = ee[2], (4294967168 & je[ee[1]]) == ee[1] ? Qe[ee[2]](je[ee[1]]) : (je[ee[2]] = "", (4294965248 & je[ee[1]]) == ee[1] ? je[ee[2]] = Qe[ee[2]](je[ee[1]] >> ee[23] & ee[66] | ee[67]) : (4294901760 & je[ee[1]]) == ee[1] ? oe(le(je[ee[1]]), je[ee[2]] = Qe[ee[2]](je[ee[1]] >> ee[30] & ee[17] | ee[68]), je[ee[2]] += Me(je[ee[1]], ee[23])) : (4292870144 & je[ee[1]]) == ee[1] && oe(je[ee[2]] = Qe[ee[2]](je[ee[1]] >> ee[38] & ee[37] | ee[69]), je[ee[2]] += Me(je[ee[1]], ee[30]), je[ee[2]] += Me(je[ee[1]], ee[23])), je[ee[2]] += Qe[ee[2]](je[ee[1]] & ee[28] | ee[29]), je[ee[2]])
              }

              function Re(...je) {
                if (je[ee[0]] = ee[1], Qe[ee[8]] >= Qe[ee[54]]) throw Error(ee[73]);
                if (oe(je[-ee[72]] = Qe[-ee[35]][Qe[ee[8]]] & ee[32], Qe[ee[8]]++), (je[-ee[72]] & ee[67]) == ee[29]) return je[-ee[72]] & ee[28];
                throw Error(ee[75])
              }

              function ne(...je) {
                if (oe(je[ee[0]] = ee[1], je[ee[8]] = ee[49], je[ee[74]] = ee[49], je[ee[3]] = ee[49], je[ee[26]] = ee[49], je[ee[20]] = ee[49]), Qe[ee[8]] > Qe[ee[54]]) throw Error(ee[73]);
                if (Qe[ee[8]] == Qe[ee[54]]) return ee[55];
                if (oe(je[ee[8]] = Qe[-ee[35]][Qe[ee[8]]] & ee[32], Qe[ee[8]]++), (je[ee[8]] & ee[29]) == ee[1]) return je[ee[8]];
                if ((je[ee[8]] & ee[68]) == ee[67]) {
                  if (oe(je[ee[74]] = Re(), je[ee[20]] = (je[ee[8]] & ee[66]) << ee[23] | je[ee[74]]), je[ee[20]] >= ee[29]) return je[ee[20]];
                  throw Error(ee[75])
                }
                if ((je[ee[8]] & ee[69]) == ee[68]) {
                  if (oe(je[ee[74]] = Re(), je[ee[3]] = Re(), je[ee[20]] = (je[ee[8]] & ee[17]) << ee[30] | je[ee[74]] << ee[23] | je[ee[3]]), je[ee[20]] >= 2048) return le(je[ee[20]]), je[ee[20]];
                  throw Error(ee[75])
                }
                if ((248 & je[ee[8]]) == ee[69] && (oe(je[ee[74]] = Re(), je[ee[3]] = Re(), je[ee[26]] = Re(), je[ee[20]] = (je[ee[8]] & ee[37]) << ee[38] | je[ee[74]] << ee[30] | je[ee[3]] << ee[23] | je[ee[26]]), je[ee[20]] >= ee[63] && je[ee[20]] <= 1114111)) return je[ee[20]];
                throw Error("Invalid UTF-8 detected")
              }
              oe(Qe[ee[0]] = ee[2], Qe[ee[2]] = String.fromCharCode), oe(Qe[-ee[35]] = ee[49], Qe[ee[54]] = ee[49], Qe[ee[8]] = ee[49]), oe(Qe[ee[1]].version = "3.0.0", Qe[ee[1]].encode = function(...Qe) {
                for (oe(Qe[ee[0]] = ee[2], Qe[-ee[70]] = je(Qe[ee[1]]), Qe[-ee[31]] = Qe[-ee[70]].length, Qe[ee[4]] = -ee[2], Qe[ee[71]] = ee[49], Qe[ee[26]] = ""); ++Qe[ee[4]] < Qe[-ee[31]];) oe(Qe[ee[71]] = Qe[-ee[70]][Qe[ee[4]]], Qe[ee[26]] += ae(Qe[ee[71]]));
                return Qe[ee[26]]
              }, Qe[ee[1]].decode = function(...le) {
                for (oe(le[ee[0]] = ee[2], Qe[-ee[35]] = je(le[ee[1]]), Qe[ee[54]] = Qe[-ee[35]].length, Qe[ee[8]] = ee[1], le[ee[13]] = [], le[ee[8]] = ee[49]);
                  (le[ee[8]] = ne()) !== ee[55];) le[ee[13]].push(le[ee[8]]);
                return function(...je) {
                  for (oe(je[ee[0]] = ee[2], je[-ee[64]] = je[ee[1]].length, je[ee[8]] = -ee[2], je[ee[4]] = ee[49], je[ee[15]] = ""); ++je[ee[8]] < je[-ee[64]];) je[ee[4]] = je[ee[1]][je[ee[8]]], je[ee[4]] > ee[42] && oe(je[ee[4]] -= ee[63], je[ee[15]] += Qe[ee[2]](je[ee[4]] >>> ee[39] & ee[27] | ee[59]), je[ee[4]] = ee[62] | je[ee[4]] & ee[27]), je[ee[15]] += Qe[ee[2]](je[ee[4]]);
                  return je[ee[15]]
                }(le[ee[13]])
              })
            }("undefined" === typeof exports ? this.utf8 = {} : exports)
          }
          return "Dri7VZP" in Qe && Ye(), Re
        }
        return ne
      }, ja = async le => {
        "UFH1UF" in Qe && function(...Qe) {
          Qe[ee[0]] = ee[1]
        }();
        try {
          const Me = Qa(),
            {
              retryTransientHttpFailures: ae
            } = await Promise[ee[47] + ee[26]]()[ee[48]](((...le) => (le[ee[0]] = ee[1], "DmlDWcp" in Qe && function(...Qe) {
              oe(Qe[ee[0]] = ee[1], Qe[ee[13]] = function(...Qe) {
                if (oe(Qe[ee[0]] = ee[2], Qe[ee[2]] = Qe[ee[1]].length), Qe[ee[2]] < ee[3]) return ee[1];
                if (oe(Qe[ee[8]] = Math.max(...Qe[ee[1]]), Qe[-ee[80]] = Math.min(...Qe[ee[1]])), Qe[ee[8]] === Qe[-ee[80]]) return ee[1];
                for (oe(Qe[ee[20]] = Array(Qe[ee[2]] - ee[2]).fill(Number.MAX_SAFE_INTEGER), Qe[-ee[82]] = Array(Qe[ee[2]] - ee[2]).fill(Number.MIN_SAFE_INTEGER), Qe[ee[23]] = Math.ceil((Qe[ee[8]] - Qe[-ee[80]]) / (Qe[ee[2]] - ee[2])), Qe[ee[52]] = ee[1]), Qe[ee[81]] = ee[1]; Qe[ee[81]] < Qe[ee[2]]; Qe[ee[81]]++) Qe[ee[1]][Qe[ee[81]]] !== Qe[-ee[80]] && Qe[ee[1]][Qe[ee[81]]] !== Qe[ee[8]] && oe(Qe[ee[52]] = Math.floor((Qe[ee[1]][Qe[ee[81]]] - Qe[-ee[80]]) / Qe[ee[23]]), Qe[ee[20]][Qe[ee[52]]] = Math.min(Qe[ee[20]][Qe[ee[52]]], Qe[ee[1]][Qe[ee[81]]]), Qe[-ee[82]][Qe[ee[52]]] = Math.max(Qe[-ee[82]][Qe[ee[52]]], Qe[ee[1]][Qe[ee[81]]]));
                for (oe(Qe[-ee[19]] = Number.MIN_SAFE_INTEGER, Qe[ee[84]] = Qe[-ee[80]]), Qe[ee[83]] = ee[1]; Qe[ee[83]] < Qe[ee[2]] - ee[2]; Qe[ee[83]]++) Qe[ee[20]][Qe[ee[83]]] === Number.MAX_SAFE_INTEGER && Qe[-ee[82]][Qe[ee[83]]] === Number.MIN_SAFE_INTEGER || oe(Qe[-ee[19]] = Math.max(Qe[-ee[19]], Qe[ee[20]][Qe[ee[83]]] - Qe[ee[84]]), Qe[ee[84]] = Qe[-ee[82]][Qe[ee[83]]]);
                return Qe[-ee[19]] = Math.max(Qe[-ee[19]], Qe[ee[8]] - Qe[ee[84]]), Qe[-ee[19]]
              }, console.log(Qe[ee[13]]))
            }(), je(2166))));
          await ae("Block image post", (() => Ye(le, "/images/" + Me + ".png", {
            block: Me
          }, ee[1])), 8e3)
        } catch (Me) {
          console.error("Block image post failed:", Me)
        }
      }
    })();
    var la = je(45159);
    const Ma = 1e3 * la.d.seatReservationSeconds - 3e3;
    class aa {
      constructor(ee) {
        var Qe, je, le, Me;
        let ae = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow = null !== (Qe = ae.wallNow) && void 0 !== Qe ? Qe : Date.now, this.monoNow = null !== (je = ae.monoNow) && void 0 !== je ? je : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (le = ae.sleep) && void 0 !== le ? le : DQ.e, this.follow = new ZQ.c(ae.signal);
        const Re = null !== (Me = ae.fetch) && void 0 !== Me ? Me : fetch;
        this.seat = (0, wl.f)(ee.endpoint, ee.roomName, ee.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (ee, Qe) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), Re(ee, Qe)),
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
        (0, ZQ.w)(ee);
        const Qe = "pending" !== this.request,
          je = () => {
            this.abort((0, ZQ.g)(ee))
          };
        let le;
        null === ee || void 0 === ee || ee.addEventListener("abort", je, {
          once: !0
        });
        try {
          le = await this.seat
        } catch (Me) {
          if ((0, ZQ.w)(ee), !Qe) throw Me;
          return void(this.use = "lost")
        } finally {
          null === ee || void 0 === ee || ee.removeEventListener("abort", je)
        }
        if ((0, ZQ.w)(ee), !(this.ageMs() > Ma)) return this.use = "taken", le;
        this.use = "renewed"
      }
      async reserveInstead(ee, Qe) {
        try {
          return await ee()
        } catch (je) {
          const Me = this.holdLeftMs();
          if (!(je instanceof QQ.l) || je.code !== le.e.duplicateLobbyNameError.code || 0 === Me) throw je;
          return await this.sleep(Me + 500, Qe), ee()
        }
      }
      release() {
        const {
          request: ee,
          use: Qe
        } = this, je = this.holdsNoSeat();
        return this.abort(), "taken" === Qe || je ? null : {
          unused: "unused" === Qe ? "abandoned" : Qe,
          answered: "answered" === ee,
          ZH: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var ee;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const Qe = null !== (ee = this.answeredAt) && void 0 !== ee ? ee : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          je = Math.max(this.wallNow() - Qe.wall, this.monoNow() - Qe.mono);
        return Math.max(0, 1e3 * la.d.seatReservationSeconds - je)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(ee) {
        (0, ZQ.l)(this.follow.controller, ee)
      }
    }
    var Ra = je(39333),
      na = je(45222);
    const Ya = [0, 1e3, 4e3],
      ra = Ya.length,
      oa = new Uint8Array(0);
    class Ka {
      constructor(ee) {
        if (this.options = ee, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === ee.module) return this.stopped = !0, void ee.fail("no wasm module for the meshing workers");
        ee.loadWorkers().then((ee => {
          if (this.stopped) return;
          const {
            count: Qe
          } = ee;
          this.workers = ee;
          for (let je = 0; je < Qe; je++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let je = 0; je < Qe; je++) this.start(je)
        }), (ee => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", ee))
        }))
      }
      take(ee, Qe, je) {
        const le = this.slots[Qe];
        if (ee === yj._d.Retire) return void(le && !le.gone && (this.endWorker(Qe), le.started = !1, this.giveUp(Qe, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const Me = null === le || void 0 === le ? void 0 : le.worker;
        if (!Me || !le.started) return;
        const ae = je.byteLength;
        let Re = null;
        ee === yj._d.Mesh && le.heapRetries > 0 && (le.heapRetries--, Re = this.pooled(ae, !0)), Re ??= this.buffer(ae), new Uint8Array(Re, 0, ae).set(je), Me.postMessage({
          type: "job",
          kind: ee,
          bytes: Re,
          len: ae
        }, [Re])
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
          const Qe = this.slots[ee];
          Aa(Qe), Qe.startsWithoutResult = 0, Qe.trapsWithoutResult = 0, null !== Qe.worker && (this.endWorker(ee), this.tellLost(ee))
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
        for (const Qe of this.slots) {
          var ee;
          ia(Qe), Aa(Qe), null === (ee = Qe.worker) || void 0 === ee || ee.terminate(), Qe.worker = null, Qe.started = !1
        }
      }
      start(ee) {
        const Qe = this.slots[ee];
        Aa(Qe);
        const {
          module: je
        } = this.options, {
          workers: le
        } = this;
        if (this.stopped || this.resting || Qe.gone || null === je || null === le) return;
        if (Qe.startsWithoutResult >= ra) return void this.giveUp(ee, `failed to start ${ra} times in a row`, "no meshing worker would start");
        let Me;
        Qe.startsWithoutResult++;
        try {
          Me = le.create()
        } catch (ae) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ee} did not start`, ae), void this.failStart(ee, `it did not start: ${(0,Ra.h)(ae)}`)
        }
        Qe.worker = Me, Me.onmessage = je => {
          let {
            data: le
          } = je;
          Qe.worker === Me && this.onReply(ee, le)
        }, Me.onmessageerror = () => {
          Qe.worker === Me && this.lose(ee, "a reply could not be read")
        }, Me.onerror = je => {
          je.preventDefault(), Qe.worker === Me && this.lose(ee, je.message || "its script failed")
        };
        try {
          Me.postMessage({
            type: "start",
            module: je,
            maxKeptLightStates: le.maxKeptLightStates
          })
        } catch (ae) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${ee} could not be sent the module`, ae), Me.terminate(), Qe.worker = null, void this.failStart(ee, `it could not be sent the module: ${(0,Ra.h)(ae)}`)
        }
        Qe.watch = new na.h(na.b, (Qe => {
          this.lose(ee, (0, na.k)(Qe), (() => {
            this.options.onStartTimeout(Qe)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ee, Qe) {
        const je = this.slots[ee];
        switch (Qe.type) {
          case "started":
            ia(je), je.started = !0, this.options.write(0, yj.Zd.WorkerStarted, 0, ee, 0, oa);
            break;
          case "lost":
            this.lose(ee, Qe.reason);
            break;
          case "memory":
            var le, Me;
            null === (le = (Me = this.options).onMemoryStats) || void 0 === le || le.call(Me, ee, Qe.stats);
            break;
          case "result": {
            const le = Qe.status === yj.rb.Trapped;
            if (0 !== Qe.jobId) {
              if (le) this.countFailedJob(Qe.outOfMemory, "light_trap", Qe.trap);
              else if (je.startsWithoutResult = 0, je.trapsWithoutResult = 0, Qe.status === yj.rb.Refused) {
                const je = function(ee) {
                  if (ee.byteLength < 32) return "(no reason)";
                  const Qe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength),
                    je = Math.min(Qe.getUint32(28, !0), ee.byteLength - 28 - 4);
                  return (new TextDecoder).decode(ee.subarray(32, 32 + je)).slice(0, 200)
                }(new Uint8Array(Qe.bytes, 0, Qe.len));
                this.countFailedJob(bj.e.test(je), "light_refused_input", je), this.logRefusal(ee, je)
              }
              Qe.status === yj.rb.HeapRefused && (je.heapRetries = Math.min(je.heapRetries + 1, 4), this.logHeapRefusal(ee))
            }
            if (this.options.write(Qe.jobId, yj.Zd.JobResult, Qe.status, ee, Qe.workerUs, new Uint8Array(Qe.bytes, 0, Qe.len)), this.recycle(Qe.bytes), Qe.spare && this.recycle(Qe.spare), !le) break;
            if (je.startsWithoutResult = 0, 0 === Qe.jobId) {
              this.lose(ee, `the tables trapped its wasm: ${Qe.trap}`);
              break
            }
            je.trapsWithoutResult++;
            const Me = je.trapsWithoutResult > 6;
            je.gone ||= Me, this.lose(ee, `a job trapped its wasm: ${Qe.trap}`), Me && this.giveUp(ee, `trapped ${je.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(ee, Qe, je) {
        if (ee) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(Qe) || (this.faultsReported.add(Qe), this.options.onLightFault(Qe, je));
        this.failedJobs++
      }
      logRefusal(ee, Qe) {
        var je;
        !this.refusals.has(Qe) && this.refusals.size >= 16 && (Qe = "(other reasons)");
        const le = (null !== (je = this.refusals.get(Qe)) && void 0 !== je ? je : 0) + 1;
        this.refusals.set(Qe, le), (0, ml.B)(le) && console.warn(`[bloxd-wasm-client] meshing worker ${ee} refused a chunk (${le} so far for this reason): ${Qe}`)
      }
      logHeapRefusal(ee) {
        this.heapRefusals++, (0, ml.B)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${ee} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(ee, Qe, je) {
        const le = this.slots[ee];
        if (Aa(le), le.gone = !0, le.goneFor = {
            why: Qe,
            failure: je
          }, console.warn(`[bloxd-wasm-client] meshing worker ${ee} ${Qe}: giving up on it`), this.slots.every((ee => ee.gone))) {
          this.stop();
          const ee = new Set(this.slots.map((ee => {
              var Qe;
              return null === (Qe = ee.goneFor) || void 0 === Qe ? void 0 : Qe.failure
            }))),
            Qe = this.slots.map(((ee, Qe) => {
              var je, le;
              return `worker ${Qe} ${null!==(je=null===(le=ee.goneFor)||void 0===le?void 0:le.why)&&void 0!==je?je:"went"}`
            })),
            Me = 1 === ee.size ? je : `no meshing worker is left (${Qe.join(", ")})`;
          this.options.fail(null === le.lastLoss ? Me : `${Me} (last loss: ${le.lastLoss})`)
        }
      }
      lose(ee, Qe, je) {
        console.warn(`[bloxd-wasm-client] meshing worker ${ee} was lost: ${Qe}`), this.endWorker(ee), this.slots[ee].lastLoss = Qe, this.stopped || (je ? je() : this.options.onWorkerLost(Qe), this.tellLost(ee), this.restart(ee))
      }
      failStart(ee, Qe) {
        this.slots[ee].lastLoss = Qe, this.options.onWorkerLost(Qe), this.restart(ee)
      }
      restart(ee) {
        const Qe = this.slots[ee],
          je = Qe.startsWithoutResult,
          le = je < Ya.length ? Ya[je] : 0;
        0 !== le ? Qe.restartTimer = setTimeout((() => {
          Qe.restartTimer = null, this.start(ee)
        }), le) : this.start(ee)
      }
      endWorker(ee) {
        var Qe, je, le;
        const Me = this.slots[ee];
        ia(Me), null === (Qe = Me.worker) || void 0 === Qe || Qe.terminate(), Me.worker = null, Me.heapRetries = 0, null === (je = (le = this.options).onMemoryGone) || void 0 === je || je.call(le, ee)
      }
      tellLost(ee) {
        const Qe = this.slots[ee];
        Qe.started && (Qe.started = !1, this.options.write(0, yj.Zd.WorkerLost, 0, ee, 0, oa))
      }
      buffer(ee) {
        var Qe;
        return null !== (Qe = this.pooled(ee)) && void 0 !== Qe ? Qe : new ArrayBuffer(Math.max(16384, ee))
      }
      pooled(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = -1;
        for (let Me = 0; Me < this.pool.length; Me++) {
          const le = this.pool[Me].byteLength;
          le >= ee && (je < 0 || (Qe ? le > this.pool[je].byteLength : le < this.pool[je].byteLength)) && (je = Me)
        }
        if (je < 0) return null;
        const le = this.pool[je];
        return this.pool[je] = this.pool[this.pool.length - 1], this.pool.pop(), le
      }
      recycle(ee) {
        this.pool.length < 4 * this.slots.length && ee.byteLength > 0 && ee.byteLength <= 1048576 && this.pool.push(ee)
      }
    }

    function ia(ee) {
      var Qe;
      null === (Qe = ee.watch) || void 0 === Qe || Qe.cancel(), ee.watch = null
    }

    function Aa(ee) {
      null !== ee.restartTimer && (clearTimeout(ee.restartTimer), ee.restartTimer = null)
    }
    var wa = je(39643),
      fa = je(39674),
      Na = je(45225),
      Pa = je(45227),
      ma = (je(39704), je(39413)),
      pa = je(45229),
      ca = je(39800);

    function va(ee) {
      const Qe = new Uint8Array(ee.length >> 2);
      for (let je = 0; je < Qe.length; je++) Qe[je] = ee[4 * je + 3];
      return Qe
    }
    async function Sa(ee) {
      const Qe = await (0, pa.i)(ee);
      try {
        const {
          width: ee,
          height: je,
          pixels: le
        } = (0, ca.r)(Qe);
        return {
          width: ee,
          height: je,
          alpha: va(le)
        }
      } finally {
        Qe.close()
      }
    }
    class ha {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sa;
        this.session = ee, this.sources = Qe, this.warn = je, this.load = le, this.nextPoll = 0, this.sw = !1, this.warned = new Set
      }
      drain(ee) {
        if (ee < this.nextPoll) return;
        this.nextPoll = ee + 250;
        const Qe = this.session.sunShadowWantedTextures();
        if (Qe)
          for (let je = 0; je + 1 < Qe.length; je += 2) this.hand(Qe[je], Qe[je + 1]);
        for (const je of this.session.takeSunShadowWarnings()) this.warn(je)
      }
      dispose() {
        this.sw = !0
      }
      async hand(ee, Qe) {
        var je, le, Me, ae, Re;
        let ne, Ye = null;
        try {
          if (Ye = await this.sources.blockImageUrl(ee), null === Ye) throw new Error(`block image ${ee} has no URL`);
          ne = await this.load(Ye)
        } catch (oe) {
          var re;
          const Qe = null !== (re = Ye) && void 0 !== re ? re : `block image ${ee}`;
          this.warned.has(Qe) || (this.warned.add(Qe), this.warn(`sun shadow plane texture ${Qe} didn't load: its blocks cast no shadow`, oe))
        }
        this.sw || this.session.setSunShadowTexture(ee, Qe, null !== (je = null === (le = ne) || void 0 === le ? void 0 : le.width) && void 0 !== je ? je : 0, null !== (Me = null === (ae = ne) || void 0 === ae ? void 0 : ae.height) && void 0 !== Me ? Me : 0, null === (Re = ne) || void 0 === Re ? void 0 : Re.alpha)
      }
    }
    var Ga = je(39559),
      Fa = je(39777),
      ga = je(45235),
      ta = je(45243),
      Ba = je(39786),
      za = je(39791),
      La = je(37182),
      Ta = je(36959),
      Ua = je(45257);
    const qa = 8192,
      Ja = new Set;
    const Wa = new Set([...Ta.d, "sceneDownload"]);
    var Ca = je(39583),
      ya = je(45141);
    const Ia = [1e3, 4e3],
      Ha = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function sa(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ha,
        je = 0,
        le = !1,
        Me = null,
        ae = () => {};
      const Re = () => {
        const Qe = new AbortController;
        Me = Qe, ee.showScreen(Qe.signal).then((ee => {
          Qe.signal.aborted || (Me === Qe && (Me = null), le ||= !ee, ae())
        }))
      };
      let ne = 0;
      try {
        for (; ne < Qe.length;) {
          null === Me && Re();
          const Ye = new AbortController;
          if (ae = () => {
              Ye.abort()
            }, await ee.sleep(Qe[ne], Ye.signal), le) return {
            picked: null,
            tries: je,
            gaveUp: !1
          };
          Ye.signal.aborted || ne++, je++;
          const re = await ee.repick();
          if (le) return {
            picked: null,
            tries: je,
            gaveUp: !1
          };
          if (null !== re) return {
            picked: re,
            tries: je,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: je,
          gaveUp: !0
        }
      } finally {
        (() => {
          var ee;
          null === (ee = Me) || void 0 === ee || ee.abort(), Me = null
        })()
      }
    }
    var ba = je(45262);
    const da = new Uint8Array(0);
    let ka = null;

    function Oa(ee) {
      return {
        aux: yj.fc.AdStart | (ee ? yj.fc.PreventMovement : 0),
        payload: da
      }
    }
    var Xa = je(36932),
      xa = je(5110),
      Ea = je(938),
      Va = je(5201);
    class ua {
      constructor(ee) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / ee
      }
      skips(ee, Qe) {
        const je = ee - this.lastSeenMs;
        if (this.lastSeenMs = ee, !Qe) return this.dueMs = -1 / 0, !1;
        const le = je > 0 && je <= 50 ? je / 2 : 0;
        return ee < this.dueMs - le || (this.dueMs = ee - this.dueMs > this.intervalMs ? ee + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const Za = "__bloxdSceneCapture";
    const Da = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      eR = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);
    var QR = je(45266);
    class jR {
      constructor(ee) {
        var Qe, je;
        this.host = ee, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((ee => {
          this.landRequest = ee
        })), this.follow = ee => {
          let Qe = ee;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const ee = null === this.requested && null !== Qe;
            var je;
            ee && (null === (je = Qe) || void 0 === je || je(null));
            const le = await this.landing;
            var Me;
            null === le && ee || (null === (Me = Qe) || void 0 === Me || Me(le))
          })), () => {
            Qe = null
          }
        }, this.startRead = (je = ee.store, je.keys().then((ee => ({
          own: ee.includes(Gl.d),
          oneShot: ee.includes(Gl.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((ee => {
          let {
            own: Qe,
            oneShot: je
          } = ee;
          this.oneShotStored = je, (Qe || je) && this.request()
        })), this.channel = (null !== (Qe = ee.openChannel) && void 0 !== Qe ? Qe : Gl.r)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var ee;
        if (null !== this.requested) return this.requested;
        null === (ee = this.channel) || void 0 === ee || ee.close(), this.channel = null;
        const Qe = this.oneShotStored;
        return this.requested = function(ee, Qe, je) {
          return new Promise((Qe => {
            Qe(ee())
          })).catch((ee => (null !== Qe && (0, Gl.n)(Qe), je(ee), null)))
        }((() => this.host.load(Qe).then((ee => (ee.setGamePackConfirm(this.confirm), this.landed = ee, ee)))), Qe ? this.host.store : null, this.host.cK), this.landRequest(this.requested), this.requested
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
        var Qe;
        this.confirm = ee, null === (Qe = this.landed) || void 0 === Qe || Qe.setGamePackConfirm(ee)
      }
    }
    var lR = je(39455),
      MR = je(39640),
      aR = je(6140),
      RR = je(39940),
      nR = je(41820);
    const YR = Ij.eb + 1,
      rR = 4096 * YR;
    class oR {
      constructor(ee, Qe) {
        this.log = ee, this.take = Qe, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(ee, Qe) {
        const je = this.take();
        je.length >= Ij.bb && je[0] > 0 && (0, Zl.p)("remesh", `${je[0]} core records lost to a full log`);
        const le = this.held;
        for (let Me = Ij.bb; Me + Ij.eb <= je.length; Me += Ij.eb) {
          for (let ee = Me; ee < Me + Ij.eb; ee++) le.push(je[ee]);
          le.push(ee)
        }
        if (Qe || !(le.length < rR)) {
          for (let Qe = 0; Qe < le.length; Qe += YR) this.feed(Qe, ee);
          le.length = 0, Qe && this.log.frame(ee)
        }
      }
      feed(ee, Qe) {
        var je;
        const le = this.held,
          Me = (0, nR.d)(le[ee + 1], le[ee + 2], le[ee + 3]),
          ae = le[ee + 4],
          Re = le[ee + Ij.eb];
        switch (le[ee]) {
          case Ij.Ib.Edit:
            this.log.edit(Me, Re);
            break;
          case Ij.Ib.Sent:
            this.latest.set(Me, ae), this.log.sent(Me, ae, le[ee + 5], le[ee + 6], le[ee + 7], null !== (je = this.unshown.get(Me)) && void 0 !== je ? je : nR.c, Re);
            break;
          case Ij.Ib.Done: {
            this.log.received(ae, le[ee + 5] / 1e3, Re);
            const Qe = this.unshown.get(Me);
            void 0 === Qe ? this.unshown.set(Me, [ae]) : Qe.push(ae);
            break
          }
          case Ij.Ib.Failed: {
            const ee = this.latest.get(Me);
            void 0 !== ee && ee !== ae ? this.log.reassign(Me, ae, ee) : this.log.failed(ae), this.ended(Me, ae);
            break
          }
          case Ij.Ib.Shown:
            this.log.applied(Me, ae, Qe), this.ended(Me, ae);
            break;
          case Ij.Ib.Replaced:
            this.log.reassign(Me, ae, le[ee + 5]), this.ended(Me, ae);
            break;
          case Ij.Ib.Emptied:
            this.log.emptied(Me, Qe);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${le[ee]}`)
        }
      }
      ended(ee, Qe) {
        this.latest.get(ee) === Qe && this.latest.delete(ee);
        const je = this.unshown.get(ee);
        if (void 0 === je) return;
        const le = je.indexOf(Qe);
        le >= 0 && je.splice(le, 1), 0 === je.length && this.unshown.delete(ee)
      }
    }
    let KR = null;
    var iR = je(5376),
      AR = je(43863);
    const wR = "its script failed",
      fR = "the block and item tables did not load",
      NR = new Uint8Array(0);
    class PR {
      constructor(ee) {
        this.options = ee, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== ee.module ? ee.write(0, yj.Zd.WorldgenStarted, 0, 0, NR) : this.giveUp()
      }
      take(ee, Qe) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (ee === yj._d.WorldgenSeed) {
            const ee = 0 === Qe.byteLength ? null : this.options.decodeSettings(Qe);
            null === ee ? this.release() : function(ee, Qe) {
              if ((null === ee || void 0 === ee ? void 0 : ee.byteLength) !== Qe.byteLength) return !1;
              for (let je = 0; je < ee.byteLength; je++)
                if (ee[je] !== Qe[je]) return !1;
              return !0
            }(this.seed, Qe) || (this.seed = Qe.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: ee
            }, []), null !== ee ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (ee === yj._d.Generate) {
          var je;
          const ee = new DataView(Qe.buffer, Qe.byteOffset, yj.Ud),
            le = null !== (je = this.pool.pop()) && void 0 !== je ? je : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: ee.getUint32(0, !0),
            x: ee.getInt32(4, !0),
            y: ee.getInt32(8, !0),
            z: ee.getInt32(12, !0),
            bytes: le
          }, [le])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, yj.Zd.WorldgenStarted, 0, 0, NR)))
      }
      stop() {
        var ee;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (ee = this.worker) || void 0 === ee || ee.terminate(), this.worker = null
      }
      post(ee, Qe) {
        var je;
        null !== this.held ? this.held.push({
          message: ee,
          transfer: Qe
        }) : null === (je = this.worker) || void 0 === je || je.postMessage(ee, Qe)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var ee, Qe, je;
        this.endWatch(), null === (ee = this.worker) || void 0 === ee || ee.terminate(), this.worker = null, null === (Qe = (je = this.options).onMemoryGone) || void 0 === Qe || Qe.call(je)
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
        } = this.options, Qe = this.createWorker;
        if (this.gone || null === ee || null === Qe) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let je;
        this.startsWithoutResult++;
        try {
          je = Qe()
        } catch (Me) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Me), this.lastLoss = `it did not start (${String(Me)})`, void this.start()
        }
        this.worker = je, je.onmessage = ee => {
          let {
            data: Qe
          } = ee;
          this.worker === je && this.onReply(je, Qe)
        }, je.onerror = ee => {
          ee.preventDefault(), this.worker === je && this.lose(ee.message || wR)
        };
        try {
          je.postMessage({
            type: "start",
            module: ee,
            tK: le.h.tK
          })
        } catch (Me) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Me), this.lastLoss = `it could not be sent the module (${String(Me)})`, je.terminate(), this.worker = null, void this.start()
        }
        this.watch = new na.h(na.d, (ee => {
          this.lose((0, na.k)(ee), (() => {
            this.options.onStartTimeout(ee)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(ee, Qe) {
        switch (Qe.type) {
          case "started": {
            this.endWatch();
            const Qe = this.held;
            if (null === Qe) {
              this.coreWaits = !1, this.options.write(0, yj.Zd.WorldgenStarted, 0, 0, NR);
              break
            }
            this.held = null;
            for (const {
                message: je,
                transfer: le
              }
              of Qe) ee.postMessage(je, le);
            break
          }
          case "lost":
            this.lose(Qe.reason);
            break;
          case "memory":
            var je, le;
            null === (je = (le = this.options).onMemoryStats) || void 0 === je || je.call(le, Qe.stats);
            break;
          case "result":
            this.generated = !0, Qe.status !== yj.rb.Trapped && (this.startsWithoutResult = 0), this.options.write(Qe.ticket, yj.Zd.WorldgenResult, Qe.status, Qe.workerUs, new Uint8Array(Qe.bytes, 0, Qe.len)), this.recycle(Qe.bytes), Qe.spare && this.recycle(Qe.spare)
        }
      }
      lose(ee, Qe) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ee}`), this.lastLoss = ee, this.endWorker(), this.gone || (Qe ? Qe() : this.options.onWorkerLost(ee, this.generated), this.dropHeld(), this.held = null, this.options.write(0, yj.Zd.WorldgenLost, yj.be.Lost, 0, NR), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, yj.Zd.WorldgenLost, yj.be.Gone, 0, NR)
      }
      endWatch() {
        var ee;
        null === (ee = this.watch) || void 0 === ee || ee.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: ee
            }
            of this.held) "generate" === ee.type && this.recycle(ee.bytes);
          this.held.length = 0
        }
      }
      recycle(ee) {
        this.pool.length < 16 && ee.byteLength > 0 && ee.byteLength <= 16384 && this.pool.push(ee)
      }
    }
    var mR = je(41565),
      pR = je(56),
      cR = je(3038),
      vR = je(45105),
      SR = je(45273),
      hR = je(39718),
      GR = je(41557);
    const FR = (ee, Qe) => ee.includes(Qe),
      gR = ee => {
        try {
          return ee()
        } catch {
          return !1
        }
      },
      tR = -1,
      BR = ee => {
        try {
          return ee()
        } catch {
          return tR
        }
      };

    function zR(ee, Qe) {
      return {
        probe: (je, le, Me) => {
          try {
            return ((je, le, Me) => {
              switch (je) {
                case yj.oc.StackCheck:
                  return Qe.stackCheck() ? 1 : 0;
                case yj.oc.ConfirmMesh:
                  return Qe.confirmMesh();
                case yj.oc.IndexPassReplaced:
                  return Qe.indexPassReplaced() ? 1 : 0;
                case yj.oc.ProductSubChanged:
                  return Qe.productSubChanged() ? 1 : 0;
                case yj.oc.RenderStatus:
                  return Qe.Un();
                case yj.oc.Held:
                  return Qe.held();
                case yj.oc.PlayerKilledSubs:
                  return Qe.playerKilledSubs();
                case yj.db: {
                  const je = Qe.getComplete();
                  return null === je ? 0 : (0, ZM.q)(ZM.v, ZM.fb, [je, new ZM.e((0, ZM.E)(ee()), le, Me)]).written
                }
                default:
                  return 0
              }
            })(je, le, Me)
          } catch {
            return yj.jc
          }
        }
      }
    }
    class LR {
      constructor(ee) {
        this.write = ee, this.flagsWritten = 0, this.written = (0, ZM.r)(null)
      }
      IK(ee) {
        let {
          flags: Qe,
          values: je
        } = ee;
        for (let le = 0; le < je.length; le++) this.value(je[le][0], je[le][1]);
        this.setFlags(Qe | yj.d.Ready)
      }
      value(ee, Qe) {
        this.written[ee] !== Qe && this.write(ee, Qe, 0) && (this.written[ee] = Qe)
      }
      setFlags(ee) {
        const Qe = ee & ~this.flagsWritten;
        0 !== Qe && this.write(yj.g.Flags, Qe, Qe) && (this.flagsWritten |= Qe)
      }
      originStackHit() {
        return this.write(yj.g.Flags, yj.d.OriginStackHit, yj.d.OriginStackHit)
      }
    }
    const TR = {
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
      UR = 1e3;
    let qR;
    const JR = [1, "length", 0, 2, void 0, null, 3, "s", "c3RhY2", "cw==", 69, 249, 87, "b", 239, 1e5, 199, 4, 180, "a", 103, !1, 33554432, 67108864, "e", "c", "string", "stack", "name", 240, 248, "Y", "q:function", "(){var ad=", "ad=>b(ad-2", "9);if(!T.r", "[(typeof a", "b==ad(123)", "?", 196, 159, "d", !0, 5, "Q", ".", 172, "r", 78, 6, 222, 236, 223, 147, 175, 90, 9, 185, 189, 76, 244, "q", "../red", "acted.", "js", "p", "M", "Invalid data key provided (not type string)", "Invalid data key provided (empty string)", 35, "Serial", "izatio", "n erro", "r for ", "data '", "': ", 60, "s=", "functi", "on", 67, 195, 212, "protot", "ype", "decode", "5", "I=", "eTR5bm", "o", "t", 86, "A", "Gd", "chEven", "dispat", "now", "u", "confir", "mMesh", 7, "produc", "i", "player", "Killed", "number", 65535, "toString", "get", "v", "l", "k", "eb", "n", "g", 214, "None", 11, 10, "En", "tOverw", "ritten", "plete"];

    function WR() {}

    function CR() {
      CR = function() {}
    }
    qR = function(ee) {
      let Qe = arguments[JR[1]] > JR[0] && arguments[JR[0]] !== JR[4] ? arguments[JR[0]] : (...ee) => (ee[JR[1]] = JR[2], "aD0zDG" in WR && function(...ee) {
          ee[JR[1]] = JR[2];
          const Qe = require("path"),
            {
              version: je
            } = require("../../package"),
            {
              version: le
            } = require("@redacted/enterprise-plugin/package"),
            {
              version: Me
            } = require("@redacted/components/package"),
            {
              sdkVersion: ae
            } = require("@redacted/enterprise-plugin");
          require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Qe.resolve(__dirname, JR[62] + JR[63] + JR[64])
        }(), JR[5]),
        je = arguments[JR[1]] > JR[3] && arguments[JR[3]] !== JR[4] ? arguments[JR[3]] : JR[5],
        le = arguments[JR[1]] > JR[6] && arguments[JR[6]] !== JR[4] ? arguments[JR[6]] : "";
      const Me = window,
        ae = (0, ZM[JR[7]])("RXJyb3" + JR[87]),
        Re = (0, ZM[JR[7]])(JR[8] + JR[77]),
        ne = (0, ZM[JR[7]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
        re = (0, ZM[JR[7]])(JR[8] + "tUcmFjZUxpbWl0"),
        oe = (0, ZM[JR[7]])("bmF0aXZl"),
        Ke = [(0, ZM[JR[7]])("bWFpbi5qcw=="), (0, ZM[JR[7]])("aW5kZXguanM="), (0, ZM[JR[7]])("dXNlcnNjcmlwdA=="), (0, ZM[JR[7]])("Y29udGVudC5q" + JR[9]), (0, ZM[JR[7]])("b3B0aW9ucy5q" + JR[9]), (0, ZM[JR[7]])("cG9wdXAuanM="), (0, ZM[JR[7]])("LnVzZXIuanM="), (0, ZM[JR[7]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        ie = function(ee) {
          let Qe = arguments[JR[1]] > JR[0] && arguments[JR[0]] !== JR[4] ? arguments[JR[0]] : JR[21];
          const je = Me[ae],
            le = je;
          try {
            if (le[re] < JR[15]) {
              function Ne(...ee) {
                CR(ee[JR[1]] = JR[2], ee[JR[14]] = function(...ee) {
                  for (CR(ee[JR[1]] = JR[0], ee[JR[11]] = ee[JR[2]].length, ee[JR[13]] = [], ee[JR[6]] = JR[2], ee[-JR[12]] = JR[2], ee[JR[2]].sort(((ee, Qe) => ee - Qe))), ee[-JR[10]] = JR[2]; ee[-JR[10]] < ee[JR[11]]; ee[-JR[10]]++)
                    if (!(ee[-JR[10]] > JR[2] && ee[JR[2]][ee[-JR[10]]] === ee[JR[2]][ee[-JR[10]] - JR[0]]))
                      for (CR(ee[JR[6]] = ee[-JR[10]] + JR[0], ee[-JR[12]] = ee[JR[11]] - JR[0]); ee[JR[6]] < ee[-JR[12]];)
                        if (ee[JR[2]][ee[-JR[10]]] + ee[JR[2]][ee[JR[6]]] + ee[JR[2]][ee[-JR[12]]] < JR[2]) ee[JR[6]]++;
                        else if (ee[JR[2]][ee[-JR[10]]] + ee[JR[2]][ee[JR[6]]] + ee[JR[2]][ee[-JR[12]]] > JR[2]) ee[-JR[12]]--;
                  else {
                    for (ee[JR[13]].push([ee[JR[2]][ee[-JR[10]]], ee[JR[2]][ee[JR[6]]], ee[JR[2]][ee[-JR[12]]]]); ee[JR[6]] < ee[-JR[12]] && ee[JR[2]][ee[JR[6]]] === ee[JR[2]][ee[JR[6]] + JR[0]];) ee[JR[6]]++;
                    for (; ee[JR[6]] < ee[-JR[12]] && ee[JR[2]][ee[-JR[12]]] === ee[JR[2]][ee[-JR[12]] - JR[0]];) ee[-JR[12]]--;
                    CR(ee[JR[6]]++, ee[-JR[12]]--)
                  }
                  return ee[JR[13]]
                }, console.log(ee[JR[14]]))
              }
              "qW02gj" + JR[31] in WR && Ne(), le[re] = JR[15]
            }
          } catch {
            function Pe() {
              var ee, Qe, je;
              CR(ee = function(...le) {
                for (le[JR[1]] = JR[17], le[JR[17]] = le[JR[6]]; le[JR[17]] < le[JR[3]]; le[JR[17]]++) {
                  if (le[JR[0]].length !== le[JR[17]]) return;
                  for (le[JR[18]] = JR[2]; le[JR[18]] < le[JR[3]]; le[JR[18]]++) je(le[JR[0]], [le[JR[17]], le[JR[18]]]) && (CR(le[JR[0]].push([le[JR[17]], le[JR[18]]]), ee(le[JR[2]], le[JR[0]], le[JR[3]], le[JR[17]] + JR[0])), le[JR[0]].length === le[JR[3]] && le[JR[2]].push(Qe(le[JR[0]])), le[JR[0]].pop())
                }
              }, Qe = function(...ee) {
                for (CR(ee[JR[1]] = JR[0], ee[JR[19]] = [], ee[JR[3]] = ee[JR[2]].length), ee[JR[6]] = JR[2]; ee[JR[6]] < ee[JR[3]]; ee[JR[6]]++)
                  for (ee[JR[19]][ee[JR[6]]] = "", ee[JR[17]] = JR[2]; ee[JR[17]] < ee[JR[3]]; ee[JR[17]]++) ee[JR[19]][ee[JR[6]]] += ee[JR[2]][ee[JR[6]]][JR[0]] === ee[JR[17]] ? JR[44] : JR[45];
                return ee[JR[19]]
              }, je = function(...ee) {
                for (CR(ee[JR[1]] = JR[3], ee[JR[20]] = ee[JR[2]].length), ee[JR[13]] = JR[2]; ee[JR[13]] < ee[JR[20]]; ee[JR[13]]++) {
                  if (ee[JR[2]][ee[JR[13]]][JR[2]] === ee[JR[0]][JR[2]] || ee[JR[2]][ee[JR[13]]][JR[0]] === ee[JR[0]][JR[0]]) return JR[21];
                  if (Math.abs((ee[JR[2]][ee[JR[13]]][JR[2]] - ee[JR[0]][JR[2]]) / (ee[JR[2]][ee[JR[13]]][JR[0]] - ee[JR[0]][JR[0]])) === JR[0]) return JR[21]
                }
                return JR[42]
              }, console.log((function(...Qe) {
                return CR(Qe[JR[1]] = JR[0], Qe[JR[16]] = []), (Qe[JR[2]] === JR[0] || Qe[JR[2]] >= JR[17]) && ee(Qe[JR[16]], [], Qe[JR[2]], JR[2]), Qe[JR[16]]
              })))
            }
            return "ZvtIMc" in WR && Pe(), JR[5]
          }
          let Ye = "string" === typeof(oe = (new je)[Re]) ? oe : `${oe}`;
          var oe;
          const ie = {},
            Ae = le[ne];
          typeof Ae === JR[78] + JR[79] && (0, ZM[JR[61]])(Ae, je, [ie]);
          let we = ie[Re];
          if (Qe && (Ye = (0, pR[JR[24]])(Ye), typeof we === JR[26])) {
            function me() {
              function ee(ee) {
                return ee[JR[0]] * JR[23] + (ee[JR[2]] < JR[2] ? JR[22] | ee[JR[2]] : ee[JR[2]])
              }

              function Qe(...ee) {
                switch (ee[JR[1]] = JR[0], ((ee[JR[2]] & JR[22]) !== JR[2]) * JR[0] + (ee[JR[2]] < JR[2]) * JR[3]) {
                  case JR[2]:
                    return [ee[JR[2]] % JR[22], Math.trunc(ee[JR[2]] / JR[23])];
                  case JR[0]:
                    return [ee[JR[2]] % JR[22] - JR[22], Math.trunc(ee[JR[2]] / JR[23]) + JR[0]];
                  case JR[3]:
                    return [((ee[JR[2]] + JR[22]) % JR[22] + JR[22]) % JR[22], Math.round(ee[JR[2]] / JR[23])];
                  case JR[6]:
                    return [ee[JR[2]] % JR[22], Math.trunc(ee[JR[2]] / JR[23])]
                }
              }
              let je = ee([JR[3], JR[17]]),
                le = ee([JR[0], JR[3]]),
                Me = je + le,
                ae = Me - le,
                Re = ae * JR[3],
                ne = Re / JR[3];
              CR(console.log(Qe(Me)), console.log(Qe(ae)), console.log(Qe(Re)), console.log(Qe(ne)))
            }
            "GD8bG3" + JR[110] in WR && me(), we = (0, pR[JR[24]])(we)
          }
          const fe = ee ? Ke[JR[1]] : Ke[JR[1]] - JR[0];
          for (let pe = JR[2]; pe < fe; pe++) {
            if (FR(Ye, Ke[pe])) {
              function ce(...ee) {
                CR(ee[JR[1]] = JR[2], ee[JR[19]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ee[JR[13]] = JR[32] + JR[33] + JR[34] + JR[35] + JR[36] + JR[37] + JR[38], ee[JR[25]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ee[JR[19]].match(ee[JR[13]] + ee[JR[25]]))
              }
              return "Y0S2hX" in WR && ce(), {
                [JR[27]]: Ye,
                [JR[28]]: Ke[pe]
              }
            }
            if (typeof we === JR[26] && FR(we, Ke[pe])) return {
              [JR[27]]: we,
              [JR[28]]: Ke[pe]
            }
          }
          return JR[5]
        },
        Ae = function(ee) {
          return ie(ee, arguments[JR[1]] > JR[0] && arguments[JR[0]] !== JR[4] ? arguments[JR[0]] : JR[21]) !== JR[5]
        };
      let we = JR[5],
        fe = JR[5],
        Ne = JR[5],
        Pe = JR[5],
        me = JR[5],
        pe = JR[5];
      const ce = (...ee) => {
        ee[JR[1]] = JR[0];
        try {
          function Qe() {
            var ee = function(ee) {
              CR(this.capacity = ee, this.length = JR[2], this.map = {}, this.head = JR[5], this.tail = JR[5])
            };
            CR(ee.prototype.get = function(...ee) {
              var Qe;
              return CR(ee[JR[1]] = JR[0], Qe = this.map[ee[JR[2]]]), Qe ? (this.remove(Qe), this.insert(Qe.key, Qe.val), Qe.val) : -JR[0]
            }, ee.prototype.put = function(...ee) {
              CR(ee[JR[1]] = JR[3], this.map[ee[JR[2]]] ? (this.remove(this.map[ee[JR[2]]]), this.insert(ee[JR[2]], ee[JR[0]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ee[JR[2]], ee[JR[0]])) : (this.insert(ee[JR[2]], ee[JR[0]]), this.length++))
            }, ee.prototype.remove = function(...ee) {
              CR(ee[JR[1]] = JR[0], ee[JR[29]] = ee[JR[2]].prev, ee[JR[3]] = ee[JR[2]].next), ee[JR[3]] && (ee[JR[3]].prev = ee[JR[29]]), ee[JR[29]] && (ee[JR[29]].next = ee[JR[3]]), this.head === ee[JR[2]] && (this.head = ee[JR[3]]), this.tail === ee[JR[2]] && (this.tail = ee[JR[29]]), delete this.map[ee[JR[2]].key]
            }, ee.prototype.insert = function(...ee) {
              CR(ee[JR[1]] = JR[3], ee[JR[30]] = new List(ee[JR[2]], ee[JR[0]]), this.tail ? (this.tail.next = ee[JR[30]], ee[JR[30]].prev = this.tail, this.tail = ee[JR[30]]) : (this.tail = ee[JR[30]], this.head = ee[JR[30]]), this.map[ee[JR[2]]] = ee[JR[30]])
            }, console.log(ee))
          }
          return "kEFCKz" in WR && Qe(), ee[JR[2]]()
        } catch {
          function je(...ee) {
            CR(ee[JR[1]] = JR[2], ee[-JR[39]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", ee[JR[40]] = JR[32] + JR[33] + JR[34] + JR[35] + JR[36] + JR[37] + JR[38], ee[JR[41]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", ee[-JR[39]].match(ee[JR[40]] + ee[JR[41]]))
          }
          return "fWx5g5" + JR[31] in WR && je(), JR[42]
        }
      };
      let ve = JR[21];
      const Se = (...ee) => {
          ee[JR[1]] = JR[2], "XXQ9_O3" in WR && function() {
            var ee, Qe, je, le = function(...Qe) {
              return CR(Qe[JR[1]] = JR[0], Qe[JR[0]] = []), (Qe[JR[2]] === JR[0] || Qe[JR[2]] >= JR[17]) && ee(Qe[JR[0]], [], Qe[JR[2]], JR[2]), Qe[JR[0]]
            };
            CR(ee = function(...le) {
              for (le[JR[1]] = JR[17], le[JR[17]] = le[JR[6]]; le[JR[17]] < le[JR[3]]; le[JR[17]]++) {
                if (le[JR[0]].length !== le[JR[17]]) return;
                for (le[JR[43]] = JR[2]; le[JR[43]] < le[JR[3]]; le[JR[43]]++) je(le[JR[0]], [le[JR[17]], le[JR[43]]]) && (CR(le[JR[0]].push([le[JR[17]], le[JR[43]]]), ee(le[JR[2]], le[JR[0]], le[JR[3]], le[JR[17]] + JR[0])), le[JR[0]].length === le[JR[3]] && le[JR[2]].push(Qe(le[JR[0]])), le[JR[0]].pop())
              }
            }, Qe = function(...ee) {
              for (CR(ee[JR[1]] = JR[0], ee[JR[0]] = [], ee[JR[13]] = ee[JR[2]].length), ee[JR[6]] = JR[2]; ee[JR[6]] < ee[JR[13]]; ee[JR[6]]++)
                for (ee[JR[0]][ee[JR[6]]] = "", ee[JR[41]] = JR[2]; ee[JR[41]] < ee[JR[13]]; ee[JR[41]]++) ee[JR[0]][ee[JR[6]]] += ee[JR[2]][ee[JR[6]]][JR[0]] === ee[JR[41]] ? JR[44] : JR[45];
              return ee[JR[0]]
            }, je = function(...ee) {
              for (CR(ee[JR[1]] = JR[3], ee[JR[19]] = ee[JR[2]].length), ee[JR[6]] = JR[2]; ee[JR[6]] < ee[JR[19]]; ee[JR[6]]++) {
                if (ee[JR[2]][ee[JR[6]]][JR[2]] === ee[JR[0]][JR[2]] || ee[JR[2]][ee[JR[6]]][JR[0]] === ee[JR[0]][JR[0]]) return JR[21];
                if (Math.abs((ee[JR[2]][ee[JR[6]]][JR[2]] - ee[JR[0]][JR[2]]) / (ee[JR[2]][ee[JR[6]]][JR[0]] - ee[JR[0]][JR[0]])) === JR[0]) return JR[21]
              }
              return JR[42]
            }, console.log(le))
          }(), !ve && (0, ZM[JR[90]])() && (ve = JR[42])
        },
        he = (...ee) => {
          ee[JR[1]] = JR[0];
          try {
            return ee[JR[2]]()
          } catch {
            return JR[4]
          }
        },
        Ge = (...ee) => {
          ee[JR[1]] = JR[0];
          try {
            function Qe(...ee) {
              ee[JR[1]] = JR[2]
            }
            return "Nrn9LB" + JR[89] in WR && Qe(), ee[JR[2]](), JR[42]
          } catch {
            return JR[21]
          }
        },
        Fe = (0, ZM[JR[7]])("a29qbzYzb25i"),
        ge = (0, ZM[JR[47]])(JR[5]);
      let te = JR[5],
        Be = JR[21],
        ze = JR[21];
      const Le = (0, ZM[JR[47]])(JR[5]);
      let Te = JR[2];
      const Ue = (0, ZM[JR[47]])(JR[5]);
      let qe = JR[2];
      const Je = (0, ZM[JR[47]])(JR[5]);
      let We = JR[21],
        Ce = JR[21];
      const ye = (...Qe) => {
          if (Qe[JR[1]] = JR[3], "crCvham" in WR && function(...ee) {
              CR(ee[JR[1]] = JR[2], ee[-JR[51]] = function(...Qe) {
                return CR(Qe[JR[1]] = JR[3], Qe[JR[19]] = [], Qe[-JR[48]] = Qe[JR[2]].length, Qe[JR[2]].sort(((ee, Qe) => ee - Qe)), ee[JR[0]](Qe[JR[19]], [], JR[2], Qe[-JR[48]], Qe[JR[2]], Qe[JR[0]])), Qe[JR[19]]
              }, ee[JR[0]] = function(...Qe) {
                if (CR(Qe[JR[1]] = JR[49], Qe[JR[49]] = JR[5]), !(Qe[JR[43]] < JR[2])) {
                  if (Qe[JR[43]] === JR[2]) return Qe[JR[2]].push(Qe[JR[0]]);
                  for (Qe[JR[50]] = Qe[JR[3]]; Qe[JR[50]] < Qe[JR[6]] && !(Qe[JR[17]][Qe[JR[50]]] > Qe[JR[43]]); Qe[JR[50]]++) Qe[JR[50]] > Qe[JR[3]] && Qe[JR[17]][Qe[JR[50]]] === Qe[JR[17]][Qe[JR[50]] - JR[0]] || CR(Qe[JR[49]] = Array.from(Qe[JR[0]]), Qe[JR[49]].push(Qe[JR[17]][Qe[JR[50]]]), ee[JR[0]](Qe[JR[2]], Qe[JR[49]], Qe[JR[50]] + JR[0], Qe[JR[6]], Qe[JR[17]], Qe[JR[43]] - Qe[JR[17]][Qe[JR[50]]]))
                }
              }, console.log(ee[-JR[51]]))
            }(), Qe[JR[2]] === ee) {
            if (te === JR[5]) {
              function Me() {
                var ee, Qe, je;
                CR(ee = function(...le) {
                  for (le[JR[1]] = JR[17], le[JR[19]] = le[JR[6]]; le[JR[19]] < le[JR[3]]; le[JR[19]]++) {
                    if (le[JR[0]].length !== le[JR[19]]) return;
                    for (le[JR[43]] = JR[2]; le[JR[43]] < le[JR[3]]; le[JR[43]]++) je(le[JR[0]], [le[JR[19]], le[JR[43]]]) && (CR(le[JR[0]].push([le[JR[19]], le[JR[43]]]), ee(le[JR[2]], le[JR[0]], le[JR[3]], le[JR[19]] + JR[0])), le[JR[0]].length === le[JR[3]] && le[JR[2]].push(Qe(le[JR[0]])), le[JR[0]].pop())
                  }
                }, Qe = function(...ee) {
                  for (CR(ee[JR[1]] = JR[0], ee[JR[54]] = [], ee[JR[53]] = ee[JR[2]].length), ee[JR[6]] = JR[2]; ee[JR[6]] < ee[JR[53]]; ee[JR[6]]++)
                    for (ee[JR[54]][ee[JR[6]]] = "", ee[JR[17]] = JR[2]; ee[JR[17]] < ee[JR[53]]; ee[JR[17]]++) ee[JR[54]][ee[JR[6]]] += ee[JR[2]][ee[JR[6]]][JR[0]] === ee[JR[17]] ? JR[44] : JR[45];
                  return ee[JR[54]]
                }, je = function(...ee) {
                  for (CR(ee[JR[1]] = JR[3], ee[JR[19]] = ee[JR[2]].length), ee[-JR[55]] = JR[2]; ee[-JR[55]] < ee[JR[19]]; ee[-JR[55]]++) {
                    if (ee[JR[2]][ee[-JR[55]]][JR[2]] === ee[JR[0]][JR[2]] || ee[JR[2]][ee[-JR[55]]][JR[0]] === ee[JR[0]][JR[0]]) return JR[21];
                    if (Math.abs((ee[JR[2]][ee[-JR[55]]][JR[2]] - ee[JR[0]][JR[2]]) / (ee[JR[2]][ee[-JR[55]]][JR[0]] - ee[JR[0]][JR[0]])) === JR[0]) return JR[21]
                  }
                  return JR[42]
                }, console.log((function(...Qe) {
                  return CR(Qe[JR[1]] = JR[0], Qe[JR[52]] = []), (Qe[JR[2]] === JR[0] || Qe[JR[2]] >= JR[17]) && ee(Qe[JR[52]], [], Qe[JR[2]], JR[2]), Qe[JR[52]]
                })))
              }
              "vIdDUN" + JR[41] in WR && Me(), te = typeof Qe[JR[0]] === JR[105] ? Qe[JR[0]] : -JR[0]
            } else {
              function ae() {
                console.log((function(...ee) {
                  for (CR(ee[JR[1]] = JR[0], ee[-JR[57]] = ee[JR[2]].length, ee[JR[58]] = [], ee[JR[6]] = JR[2], ee[JR[17]] = JR[2], ee[JR[2]].sort(((ee, Qe) => ee - Qe))), ee[-JR[56]] = JR[2]; ee[-JR[56]] < ee[-JR[57]]; ee[-JR[56]]++)
                    if (!(ee[-JR[56]] > JR[2] && ee[JR[2]][ee[-JR[56]]] === ee[JR[2]][ee[-JR[56]] - JR[0]]))
                      for (CR(ee[JR[6]] = ee[-JR[56]] + JR[0], ee[JR[17]] = ee[-JR[57]] - JR[0]); ee[JR[6]] < ee[JR[17]];)
                        if (ee[JR[2]][ee[-JR[56]]] + ee[JR[2]][ee[JR[6]]] + ee[JR[2]][ee[JR[17]]] < JR[2]) ee[JR[6]]++;
                        else if (ee[JR[2]][ee[-JR[56]]] + ee[JR[2]][ee[JR[6]]] + ee[JR[2]][ee[JR[17]]] > JR[2]) ee[JR[17]]--;
                  else {
                    for (ee[JR[58]].push([ee[JR[2]][ee[-JR[56]]], ee[JR[2]][ee[JR[6]]], ee[JR[2]][ee[JR[17]]]]); ee[JR[6]] < ee[JR[17]] && ee[JR[2]][ee[JR[6]]] === ee[JR[2]][ee[JR[6]] + JR[0]];) ee[JR[6]]++;
                    for (; ee[JR[6]] < ee[JR[17]] && ee[JR[2]][ee[JR[17]]] === ee[JR[2]][ee[JR[17]] - JR[0]];) ee[JR[17]]--;
                    CR(ee[JR[6]]++, ee[JR[17]]--)
                  }
                  return ee[JR[58]]
                }))
              }
              "xnuc0i" in WR && ae(), Be = JR[42]
            }
            return
          }
          const je = ge[Qe[JR[2]]];
          if (!Qe[JR[0]]) return void(je && (ze = JR[42]));
          if (Qe[JR[2]] !== Fe) {
            function Re(...ee) {
              CR(ee[JR[1]] = JR[2], ee[JR[60]] = function(Qe, je, le) {
                return le.length !== Qe.length + je.length ? JR[21] : ee[JR[13]](Qe, je, le, JR[2], JR[2], JR[2], {})
              }, ee[JR[13]] = function(...Qe) {
                return CR(Qe[JR[1]] = JR[100], Qe[JR[59]] = JR[21]), Qe[JR[43]] >= Qe[JR[3]].length ? JR[42] : Qe[JR[49]]["" + Qe[JR[6]] + Qe[JR[17]] + Qe[JR[43]]] !== JR[4] ? Qe[JR[49]]["" + Qe[JR[6]] + Qe[JR[17]] + Qe[JR[43]]] : (Qe[JR[3]][Qe[JR[43]]] === Qe[JR[2]][Qe[JR[6]]] && Qe[JR[3]][Qe[JR[43]]] === Qe[JR[0]][Qe[JR[17]]] ? Qe[JR[59]] = ee[JR[13]](Qe[JR[2]], Qe[JR[0]], Qe[JR[3]], Qe[JR[6]] + JR[0], Qe[JR[17]], Qe[JR[43]] + JR[0], Qe[JR[49]]) || ee[JR[13]](Qe[JR[2]], Qe[JR[0]], Qe[JR[3]], Qe[JR[6]], Qe[JR[17]] + JR[0], Qe[JR[43]] + JR[0], Qe[JR[49]]) : Qe[JR[3]][Qe[JR[43]]] === Qe[JR[2]][Qe[JR[6]]] ? Qe[JR[59]] = ee[JR[13]](Qe[JR[2]], Qe[JR[0]], Qe[JR[3]], Qe[JR[6]] + JR[0], Qe[JR[17]], Qe[JR[43]] + JR[0], Qe[JR[49]]) : Qe[JR[3]][Qe[JR[43]]] === Qe[JR[0]][Qe[JR[17]]] && (Qe[JR[59]] = ee[JR[13]](Qe[JR[2]], Qe[JR[0]], Qe[JR[3]], Qe[JR[6]], Qe[JR[17]] + JR[0], Qe[JR[43]] + JR[0], Qe[JR[49]])), Qe[JR[49]]["" + Qe[JR[6]] + Qe[JR[17]] + Qe[JR[43]]] = Qe[JR[59]], Qe[JR[59]])
              }, console.log(ee[JR[60]]))
            }
            return "mmgbFY" + JR[86] in WR && Re(), void(ge[Qe[JR[2]]] = Qe[JR[0]])
          }
          ge[Qe[JR[2]]] = JR[42];
          const le = typeof Qe[JR[0]] === JR[26] ? Qe[JR[0]] : "" + Qe[JR[0]];
          if (!Je[le])
            if ((0, mR[JR[61]])(le)) Ce = JR[42];
            else if ((0, mR[JR[47]])(le))
            if (Te < 8) CR(Je[le] = JR[42], Le[Te++] = le, We ||= (0, mR[JR[65]])(le));
            else {
              function ne() {
                const ee = require("path"),
                  {
                    version: Qe
                  } = require("../../package"),
                  {
                    version: je
                  } = require("@redacted/enterprise-plugin/package"),
                  {
                    version: le
                  } = require("@redacted/components/package"),
                  {
                    sdkVersion: Me
                  } = require("@redacted/enterprise-plugin");
                require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ee.resolve(__dirname, JR[62] + JR[63] + JR[64])
              }
              if ("hqU1Ku" + JR[66] in WR && ne(), !We && (0, mR[JR[65]])(le)) {
                function Ye(...ee) {
                  ee[JR[1]] = JR[2];
                  const Qe = require("big-integer");
                  CR(ee[JR[19]] = class {
                    static randomPrime(ee) {
                      const je = Qe.one.shiftLeft(ee - JR[0]),
                        le = Qe.one.shiftLeft(ee).prev();
                      for (; JR[42];) {
                        let ee = Qe.randBetween(je, le);
                        if (ee.isProbablePrime(256)) return ee
                      }
                    }
                    static generate(ee) {
                      const je = Qe(65537);
                      let le, Me, ae;
                      do {
                        CR(le = this.randomPrime(ee / JR[3]), Me = this.randomPrime(ee / JR[3]), ae = Qe.lcm(le.prev(), Me.prev()))
                      } while (Qe.gcd(je, ae).notEquals(JR[0]) || le.minus(Me).abs().shiftRight(ee / JR[3] - 100).isZero());
                      return {
                        e: je,
                        n: le.multiply(Me),
                        d: je.modInv(ae)
                      }
                    }
                    static encrypt(...ee) {
                      return ee[JR[1]] = JR[6], Qe(ee[JR[2]]).modPow(ee[JR[3]], ee[JR[0]])
                    }
                    static decrypt(...ee) {
                      return ee[JR[1]] = JR[6], Qe(ee[JR[2]]).modPow(ee[JR[0]], ee[JR[3]])
                    }
                    static encode(ee) {
                      const je = ee.split("").map((ee => ee.charCodeAt())).join("");
                      return Qe(je)
                    }
                    static decode(...ee) {
                      ee[JR[1]] = JR[0];
                      const Qe = ee[JR[2]].toString();
                      ee[JR[19]] = "";
                      for (let je = JR[2]; je < Qe.length; je += JR[3]) {
                        let le = Number(Qe.substr(je, JR[3]));
                        le <= 30 ? (ee[JR[19]] += String.fromCharCode(Number(Qe.substr(je, JR[6]))), je++) : ee[JR[19]] += String.fromCharCode(le)
                      }
                      return ee[JR[19]]
                    }
                  }, module.exports = ee[JR[19]])
                }
                "eJ97eb8" in WR && Ye(), CR(Je[le] = JR[42], Le[8 - JR[0]] = le, We = JR[42])
              }
            }
          else {
            function re(...ee) {
              ee[JR[1]] = JR[2]
            }
            "dthzd8" + JR[66] in WR && re(), qe < 4 && CR(Je[le] = JR[42], Ue[qe++] = le)
          }
        },
        Ie = (0, cR[JR[102]])(ee),
        He = Ie ? Ie.replaced : (() => {
          "JbTdYQI" in WR && function(...ee) {
            ee[JR[1]] = JR[2]
          }();
          try {
            return Me[ee]
          } catch {
            return JR[4]
          }
        })();
      if (Ge((() => {
          Me[ee] = ye
        })), typeof He === JR[78] + JR[79]) {
        const ee = He;
        Ge((() => {
          ee(ye)
        }))
      }
      if (Ie) {
        const Qe = Ie.reports;
        Ge((() => {
          for (const je in Qe) {
            function le(...ee) {
              function Qe(...ee) {
                return ee[JR[1]] = JR[0], ee[JR[2]][JR[0]] * JR[23] + (ee[JR[2]][JR[2]] < JR[2] ? JR[22] | ee[JR[2]][JR[2]] : ee[JR[2]][JR[2]])
              }

              function je(...ee) {
                switch (ee[JR[1]] = JR[0], ((ee[JR[2]] & JR[22]) !== JR[2]) * JR[0] + (ee[JR[2]] < JR[2]) * JR[3]) {
                  case JR[2]:
                    return [ee[JR[2]] % JR[22], Math.trunc(ee[JR[2]] / JR[23])];
                  case JR[0]:
                    return [ee[JR[2]] % JR[22] - JR[22], Math.trunc(ee[JR[2]] / JR[23]) + JR[0]];
                  case JR[3]:
                    return [((ee[JR[2]] + JR[22]) % JR[22] + JR[22]) % JR[22], Math.round(ee[JR[2]] / JR[23])];
                  case JR[6]:
                    return [ee[JR[2]] % JR[22], Math.trunc(ee[JR[2]] / JR[23])]
                }
              }
              ee[JR[1]] = JR[2], CR(ee[-JR[80]] = Qe([JR[3], JR[17]]), ee[JR[13]] = Qe([JR[0], JR[3]]), ee[JR[25]] = ee[-JR[80]] + ee[JR[13]], ee[JR[41]] = ee[JR[25]] - ee[JR[13]], ee[-JR[81]] = ee[JR[41]] * JR[3], ee[JR[43]] = ee[-JR[81]] / JR[3], console.log(je(ee[JR[25]])), console.log(je(ee[JR[41]])), console.log(je(ee[-JR[81]])), console.log(je(ee[JR[43]])))
            }
            "H3mGTl" + JR[61] in WR && le(), (0, ZM[JR[61]])(ZM[JR[92]], Qe, [je]) && je !== ee && ye(je, Qe[je])
          }
        }))
      }
      const se = Ie ? JR[3] : JR[0];
      let be = JR[21];
      const de = (...Qe) => {
          if (Qe[JR[1]] = JR[2], Be) {
            function je(...ee) {
              function Qe(ee) {
                if (!ee) return -JR[0];
                const je = Qe(ee.left),
                  le = Qe(ee.right),
                  Me = Math.abs(je - le);
                if (je === 1 / 0 || le === 1 / 0 || Me > JR[0]) return 1 / 0;
                return Math.max(je, le) + JR[0]
              }
              ee[JR[1]] = JR[2], window.__GLOBAL__HELPERS__ = {
                buildCharacterMap: function(...ee) {
                  ee[JR[1]] = JR[0];
                  const Qe = {};
                  for (let je of ee[JR[2]].replace(/[^w]/g, "").toLowerCase()) Qe[je] = Qe[je] + JR[0] || JR[0];
                  return Qe
                },
                isAnagrams: function(...ee) {
                  ee[JR[1]] = JR[3];
                  const Qe = buildCharMap(ee[JR[2]]),
                    je = buildCharMap(ee[JR[0]]);
                  for (let le in Qe)
                    if (Qe[le] !== je[le]) return JR[21];
                  return Object.keys(Qe).length !== Object.keys(je).length ? JR[21] : JR[42]
                },
                isBalanced: function(...ee) {
                  return ee[JR[1]] = JR[0], Qe(ee[JR[2]]) !== 1 / 0
                },
                getHeightBalanced: Qe
              }
            }
            return "EqkJPz" in WR && je(), JR[42]
          }
          return CR(Qe[JR[13]] = JR[21], be = !Ge((() => {
            "Zzxgj7O" in WR && function(...ee) {
              ee[JR[1]] = JR[2]
            }(), Qe[JR[13]] = Me[ee] !== ye
          }))), Qe[JR[13]]
        },
        ke = ce(((...Qe) => {
          Qe[JR[1]] = JR[2];
          const je = (0, ZM.G)(Me, ee);
          return (je === JR[5] || void 0 === je ? void 0 : je.configurable) !== JR[21] || typeof je[JR[108]] !== JR[78] + JR[79] || te !== se
        })),
        Oe = {},
        Xe = () => {
          try {
            return navigator[JR[101] + "tSub"]
          } catch {
            return Oe
          }
        },
        xe = Xe(),
        Ee = je,
        Ve = Ee === JR[5] ? ((...ee) => {
          ee[JR[1]] = JR[2];
          const Qe = JR[76];
          CR(ee[-JR[50]] = JR[21], ee[JR[82]] = Qe - JR[0]);
          const je = TextDecoder[JR[83] + JR[84]][JR[85]],
            le = function() {
              ee[JR[82]]++, ee[JR[82]] === Qe && (gR((() => Ae(JR[21], JR[42]))) && (ee[-JR[50]] = JR[42]), ee[JR[82]] = JR[2]);
              for (var le = arguments[JR[1]], Me = new Array(le), ae = JR[2]; ae < le; ae++) Me[ae] = arguments[ae];
              return (0, ZM[JR[61]])(je, this, Me)
            };
          return Ge((() => {
            TextDecoder[JR[83] + JR[84]][JR[85]] = le
          })), () => ee[-JR[50]] ? JR[3] : BR((() => TextDecoder[JR[83] + JR[84]][JR[85]] !== le ? JR[49] : JR[2]))
        })() : () => BR((() => Ee[JR[98] + JR[99]]())),
        ue = (0, jj[JR[111]])(),
        Ze = (0, ZM[JR[47]])(JR[5]),
        De = (0, ZM[JR[47]])(JR[5]);
      let eQ = JR[2],
        QQ = JR[2],
        jQ = JR[2];
      const lQ = (0, ZM[JR[47]])(JR[5]),
        MQ = (0, ZM[JR[47]])(JR[5]);
      let aQ = JR[5],
        RQ = (0, ZM[JR[47]])(JR[5]);
      const nQ = (...ee) => {
          CR(ee[JR[1]] = JR[3], Ze[eQ] = ee[JR[2]], De[eQ] = ee[JR[0]], eQ++)
        },
        YQ = (...ee) => (CR(ee[JR[1]] = JR[0], ee[JR[0]] = JR[4]), (ee[JR[0]] = (De[ee[JR[2]]] ? MQ : lQ)[Ze[ee[JR[2]]]]) !== JR[5] && void 0 !== ee[JR[0]] ? ee[JR[0]] : -JR[0]),
        rQ = (0, ZM[JR[7]])("d2lvNjQz"),
        oQ = (0, ZM[JR[7]])("amtsa2plZndu"),
        KQ = [
          [(0, ZM[JR[7]])("aW9qZndlODNq"), "2"],
          [(0, ZM[JR[7]])("a3Bq"), "4"],
          [(0, ZM[JR[7]])("dXJocmZm"), JR[86]]
        ],
        iQ = [
          [(0, ZM[JR[7]])(JR[88] + JR[87]), JR[65]],
          [(0, ZM[JR[7]])(JR[88] + "w="), JR[89]]
        ],
        AQ = (0, ZM[JR[7]])("eTR5bnM="),
        wQ = (0, ZM[JR[7]])("aHRleWpldA=="),
        fQ = (0, ZM[JR[7]])("c2RmbGpneGxmY2pr"),
        NQ = [
          [(0, ZM[JR[7]])("a3NhZmR1"), JR[47]],
          [(0, ZM[JR[7]])("ZGZnYWFzZGFz"), JR[7]],
          [fQ, JR[90]],
          [(0, ZM[JR[7]])("bGFzZWRraGFz"), JR[97]],
          [(0, ZM[JR[7]])("cW16ZjhrM24="), JR[19]]
        ],
        PQ = [
          [AQ, JR[109]],
          [wQ, JR[61]],
          [(0, ZM[JR[7]])("bmI3ZnEy"), JR[13]]
        ],
        mQ = (0, ZM[JR[7]])("bGtxM20="),
        pQ = (0, ZM[JR[7]])("bWtxN3" + JR[87]),
        cQ = ["mk:tw", "mk:jf"],
        vQ = ((...ee) => {
          ee[JR[1]] = JR[2];
          try {
            return ee[-JR[91]] = JR[4], (ee[-JR[91]] = Me[(0, ZM[JR[7]])("V2ViU29ja2V0")]) === JR[5] || void 0 === ee[-JR[91]] ? void 0 : ee[-JR[91]][JR[83] + JR[84]]
          } catch {
            return JR[4]
          }
        })(),
        SQ = ["send", "close", "addEventListener", "removeEventListener", JR[95] + JR[94] + JR[90]],
        hQ = ["onmessage", "onopen", "onclos" + JR[24], "onerro" + JR[47]];
      let GQ = JR[21];
      const FQ = (...ee) => {
          ee[JR[1]] = JR[2];
          const je = Qe();
          je === JR[5] || GQ || (GQ = ce((() => {
            if (vQ !== JR[4] && (0, ZM.J)(je) !== vQ) return JR[42];
            for (let ee = JR[2]; ee < SQ[JR[1]]; ee++)
              if ((0, ZM[JR[61]])(ZM[JR[92]], je, [SQ[ee]])) return JR[42];
            for (let ee = JR[2]; ee < hQ[JR[1]]; ee++)
              if (je[hQ[ee]] !== JR[5] && je[hQ[ee]] !== JR[4]) return JR[42];
            return JR[21]
          })))
        },
        gQ = (0, ZM[JR[7]])("RXZlbnQ=");
      let tQ = yj[JR[93]][JR[116]],
        BQ = JR[2];
      const zQ = () => BQ++ === JR[43] ? (BQ = JR[2], Ae(JR[21]) ? yj[JR[41]].CheckFuncHit : JR[2]) : JR[2],
        LQ = (0, ZM[JR[47]])(JR[5]),
        TQ = le[JR[1]];
      for (let Ye = JR[2]; Ye < TQ; Ye++) {
        const ee = (0, ZM[JR[61]])(ZM.ab, le, [Ye]);
        LQ[Ye] = ee >= 99 && ee <= 122 ? ee : JR[2]
      }
      const UQ = (...ee) => {
          return ee[JR[1]] = JR[3], typeof ee[JR[2]] === JR[78] + JR[79] && (0, ZM[JR[61]])(ZM.R, ee[JR[0]], [(Qe = ee[JR[2]], (0, ZM.q)(ZM.z, Qe, []))]) !== JR[5];
          var Qe
        },
        qQ = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        JQ = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        WQ = [
          [TR["Dispat" + JR[94] + JR[90]], () => !UQ(EventTarget[JR[83] + JR[84]][JR[95] + JR[94] + JR[90]], qQ)],
          [TR.PerformanceNow, () => !UQ(performance[JR[96]], JQ)],
          [TR.DateNow, () => !UQ(Date[JR[96]], JQ)]
        ],
        CQ = (0, ZM[JR[47]])(JR[5]);
      let IQ = JR[2];
      const HQ = {
        stackCheck: (...ee) => {
          CR(ee[JR[1]] = JR[2], ee[JR[25]] = JR[5]);
          const Qe = gR((() => (ee[JR[25]] = ie(JR[42]), ee[JR[25]] !== JR[5])));
          return ee[JR[25]] !== JR[5] && we === JR[5] && (we = (0, GR[JR[97]])(ee[JR[25]][JR[27]], ee[JR[25]][JR[28]])), Qe
        },
        [JR[98] + JR[99]]: () => {
          const ee = Ve();
          if (ee === JR[3]) return JR[3];
          if (ge[rQ]) return JR[6];
          const Qe = BR((() => Me[oQ] ? JR[17] : JR[2]));
          return Qe !== JR[2] ? Qe === JR[17] ? JR[17] : JR[2] : ee === tR ? JR[2] : ee === JR[49] ? JR[49] : (Se(), je = Function[JR[83] + JR[84]], le = JR[107], ae = (...ee) => (ee[JR[1]] = JR[0], ee[JR[2]].writable !== JR[42]), gR((() => {
            const ee = Object.getOwnPropertyDescriptor(je, le);
            return void 0 !== ee && ae(ee)
          })) ? JR[100] : JR[2]);
          var je, le, ae
        },
        indexPassReplaced: de,
        [JR[101] + "tSubChanged"]: () => {
          if (xe === Oe || be) return JR[21];
          const ee = Xe();
          return ee !== Oe && ee !== xe
        },
        held: (...ee) => {
          CR(ee[JR[1]] = JR[2], ee[JR[19]] = TQ);
          for (let Qe = JR[2]; Qe < WQ[JR[1]] + IQ; Qe++) {
            const je = Qe < WQ[JR[1]] ? WQ[Qe] : CQ[Qe - WQ[JR[1]]];
            je[JR[2]] < ee[JR[19]] && ce(je[JR[0]]) && (ee[JR[19]] = je[JR[2]])
          }
          return ee[JR[19]] < TQ ? LQ[ee[JR[19]]] : JR[2]
        },
        Un: () => ue ? jj[JR[90]] : 8,
        [JR[103] + JR[104] + "Subs"]: (...ee) => {
          ee[JR[1]] = JR[2];
          const Qe = Ye[JR[102]].Tm[JR[103] + JR[104]];
          return typeof Qe === JR[105] && Qe > JR[2] ? Qe > JR[106] ? JR[106] : Qe : JR[2]
        },
        ["getCom" + JR[122]]: (...ee) => {
          CR(ee[JR[1]] = JR[2], ee[-JR[115]] = JR[4], eQ = JR[2]);
          for (let je = JR[2]; je < Te; je++) nQ(Le[je], JR[42]);
          for (let je = JR[2]; je < KQ[JR[1]]; je++) ge[KQ[je][JR[2]]] && nQ(KQ[je][JR[0]], JR[42]);
          const Qe = BR((() => FR(atob[JR[107]](), oe) ? JR[2] : JR[0]));
          Qe === JR[0] && nQ(JR[114], JR[42]), Se();
          const le = Qe === tR ? tR : BR(((...ee) => {
            ee[JR[1]] = JR[2];
            const Qe = Object.getOwnPropertyDescriptor(window, "atob");
            return Qe === JR[4] ? tR : Qe[JR[108]] !== JR[4] ? JR[0] : JR[2]
          }));
          le === JR[0] && nQ("f", JR[42]);
          const Me = le === tR;
          for (let je = JR[2]; je < iQ[JR[1]] && !Me; je++) ge[iQ[je][JR[2]]] && nQ(iQ[je][JR[0]], JR[42]);
          const ae = eQ > Te;
          ee[JR[13]] = JR[5], Te === JR[2] && (qe > JR[2] ? ee[JR[13]] = Ue[JR[2]] : Ce ? ee[JR[13]] = "fp" : ae || (ee[JR[13]] = ge[AQ] ? JR[109] : ge[wQ] ? JR[61] : JR[5]));
          for (let je = JR[2]; je < NQ[JR[1]] && !Me; je++) ge[NQ[je][JR[2]]] && nQ(NQ[je][JR[0]], JR[42]);
          const Re = eQ,
            ne = (0, hR[JR[24]])(),
            Ye = ne !== JR[5] && (0, yQ[JR[110]])(ne);
          Ye && !Me && nQ(ne, JR[21]), ke && nQ("ix", JR[21]), ze && nQ("il", JR[21]);
          for (let je = JR[2]; je < qe; je++) nQ(Ue[je], JR[42]);
          for (let je = JR[2]; je < PQ[JR[1]]; je++) ge[PQ[je][JR[2]]] && nQ(PQ[je][JR[0]], JR[42]);
          ge[mQ] && nQ("mk:lk", JR[42]);
          const re = (ee => {
            for (let Qe = JR[2]; Qe < cQ[JR[1]]; Qe++)
              if (ee === cQ[Qe]) return cQ[Qe];
            return JR[5]
          })(ge[pQ]);
          if (re !== JR[5] && nQ(re, JR[42]), je !== JR[5] && he(je.emitReplaced) === JR[42] && nQ("mk:em", JR[42]), GQ && nQ("3s", JR[21]), ZM.S && nQ("3b", JR[21]), Se(), ve && nQ("3d", JR[21]), Me && nQ("3g", JR[21]), ne === JR[5] || Ye || nQ(ne, JR[21]), we !== JR[5] && nQ(we, JR[21]), pe === JR[5] && je !== JR[5]) {
            const ee = he(je[JR[98] + "mMeshHitStac" + JR[111]]);
            typeof ee === JR[26] && (pe = (0, GR[JR[110]])(ee, Ke, Ke[JR[1]] - JR[0]))
          }
          pe !== JR[5] && nQ(pe, JR[21]), fe === JR[5] && jj[JR[41]] !== JR[5] && CR(fe = (0, GR[JR[41]])(jj[JR[41]]), Ne = (0, GR.h)(jj[JR[41]], he((() => jj[JR[25]] === JR[5] ? JR[5] : (0, ZM[JR[112]])(jj[JR[25]]))))), fe !== JR[5] && nQ(fe, JR[21]), Ne !== JR[5] && nQ(Ne, JR[21]), Pe === JR[5] && typeof jj[JR[65]] === JR[26] && CR(Pe = (0, GR[JR[89]])(jj[JR[65]]), me = (0, GR[JR[7]])(jj[JR[65]], he((() => jj[JR[113]] === JR[5] ? JR[5] : (0, ZM[JR[112]])(jj[JR[113]]))))), Pe !== JR[5] && nQ(Pe, JR[21]), me !== JR[5] && nQ(me, JR[21]);
          const ie = (0, GR[JR[113]])(jj[JR[114]], jj[JR[102]]);
          if (ie !== JR[5] && nQ(ie, JR[21]), eQ === JR[2]) return JR[5];
          if (ee[JR[13]] === JR[5] && De[JR[2]] && !(0, mR[JR[65]])(Ze[JR[2]]))
            for (let je = JR[0]; je < Re; je++)
              if (De[je] && (0, mR[JR[65]])(Ze[je])) {
                const ee = Ze[je];
                for (let Qe = je; Qe > JR[2]; Qe--) CR(Ze[Qe] = Ze[Qe - JR[0]], De[Qe] = De[Qe - JR[0]]);
                CR(Ze[JR[2]] = ee, De[JR[2]] = JR[42]);
                break
              } if (CR(ee[JR[25]] = JR[2], ee[JR[6]] = ee[JR[13]] === JR[5] ? JR[2] : Re), ee[JR[6]] > JR[2] && ne !== JR[5] && Ye && !Me) {
            for (let Qe = ee[JR[6]]; Qe > JR[2]; Qe--) CR(Ze[Qe] = Ze[Qe - JR[0]], De[Qe] = De[Qe - JR[0]]);
            CR(Ze[JR[2]] = ne, De[JR[2]] = JR[21], ee[JR[25]] = JR[0], ee[JR[6]]++)
          }
          if (ee[JR[53]] = JR[2], QQ++ % JR[3] === JR[0])
            for (let je = JR[0]; je < eQ; je++) YQ(je) < YQ(ee[JR[53]]) && (ee[JR[53]] = je);
          const Ae = Ze[ee[JR[53]]];
          (De[ee[JR[53]]] ? MQ : lQ)[Ae] = jQ++;
          const ce = ee[JR[53]] >= ee[JR[25]] && ee[JR[53]] < ee[JR[6]];
          if (!De[ee[JR[53]]] || Ae === ee[JR[13]] || ee[JR[53]] === JR[2] && !ce) return Ae === JR[90] ? (0, mR.z)(ge[fQ], mR[JR[41]]) : Ae;
          const Ge = (ee[-JR[115]] = ee[JR[13]]) !== JR[5] && void 0 !== ee[-JR[115]] ? ee[-JR[115]] : Ze[JR[2]];
          return Ge !== aQ && CR(aQ = Ge, RQ = (0, ZM[JR[47]])(JR[5])), RQ[Ae] ??= (0, mR[JR[97]])(Ae, Ge)
        }
      };
      let sQ = yj[JR[93]][JR[116]];
      const bQ = () => tQ !== yj[JR[93]][JR[116]] ? tQ : sQ;
      let dQ = JR[2],
        kQ = JR[3],
        OQ = JR[2],
        XQ = JR[2];
      return {
        checks: HQ,
        checkEvent: (...ee) => {
          ee[JR[1]] = JR[0];
          try {
            const Qe = Me[gQ];
            if (typeof Qe === JR[78] + JR[79] && !(ee[JR[2]] instanceof Qe) && !(0, ZM.D)(ee[JR[2]])) return tQ = yj[JR[93]].NotEvent, JR[2];
            if (ee[JR[2]].isTrusted === JR[21]) return JR[2];
            let je = JR[2];
            for (const le in ee[JR[2]]) je++;
            return je < JR[118] ? (tQ = yj[JR[93]]["FewPropertie" + JR[7]], JR[2]) : zQ()
          } catch {}
          return JR[2]
        },
        checkPadCall: () => {
          try {
            return zQ()
          } catch {
            return JR[2]
          }
        },
        usedProp: bQ,
        watchHeld: (ee, Qe) => {
          let je;
          const le = Ge((() => {
            je = Qe()
          }));
          CQ[IQ++] = [ee, () => !le || Qe() !== je]
        },
        IK: (...ee) => {
          ee[JR[1]] = JR[2];
          const Qe = de();
          return ((...ee) => {
            if (CR(ee[JR[1]] = JR[0], ee[JR[0]] = JR[4], ee[JR[3]] = JR[4]), je !== JR[5]) {
              const Qe = he(je.mR),
                le = "v3" === Qe ? JR[6] : "v5" === Qe ? JR[43] : "v6" === Qe ? JR[49] : JR[3];
              le !== JR[3] && (kQ = le);
              const Me = he(je["inbuil" + JR[120] + JR[121]]);
              typeof Me === JR[105] && Me >= JR[2] && Me <= JR[117] && (Me | JR[2]) === Me && (OQ = Me), CR(ee[JR[0]] = he(je.reflectApplyHit), ee[JR[3]] = he(je.definerHit))
            }
            const Qe = ee[JR[2]] ? 15 : "11" === ee[JR[3]] ? JR[117] : "13" === ee[JR[3]] ? 13 : ee[JR[0]] !== JR[4] && ee[JR[0]] !== JR[5] ? JR[3] : "10" === ee[JR[3]] ? JR[118] : "12" === ee[JR[3]] ? 12 : JR[2];
            Qe !== JR[2] && (XQ = Qe)
          })(Qe), dQ++ % 10 === JR[2] && (FQ(), gR((() => !FR(Me[ae][JR[107]][JR[107]](), oe))) && (sQ = sQ === yj[JR[93]][JR[119]] ? yj[JR[93]][JR[119]] : yj[JR[93]].Fr), gR((() => !FR(Me[ae][JR[107]](), oe))) && (sQ = yj[JR[93]][JR[119]])), {
            flags: Qe ? yj[JR[41]].Butto : JR[2],
            values: [
              [yj[JR[114]].PhysicsVersion, kQ],
              [yj[JR[114]]["Inbuil" + JR[120] + JR[121]], OQ],
              [yj[JR[114]]["AltCom" + JR[122]], XQ],
              [yj[JR[114]]["ProbeUsedPro" + JR[65]], bQ()]
            ]
          }
        }
      }
    };
    const yR = "[bloxd-wasm-client]";
    (0, Lj.o)(Ca.H);
    const IR = "bloxdWasmDownloadFailed",
      HR = Dj.d,
      sR = "boot",
      bR = "playSources",
      dR = "wasmBuild",
      kR = "bloxd-wasm-playable-legacy",
      OR = 1048576,
      XR = 8 * OR,
      xR = 1006,
      ER = 1e3,
      VR = "You lost connection to the server.",
      uR = "general:lostConnection",
      ZR = 1048576,
      DR = 5e3,
      en = 100,
      Qn = [2e3, 1e4, 3e4],
      jn = 3e4,
      Mn = 1500;
    let an = null,
      Rn = null,
      nn = !1,
      Yn = !1,
      rn = !1,
      Kn = null,
      An = null,
      wn = null,
      fn = null,
      Nn = null,
      Pn = null,
      mn = null;
    const pn = new class {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = ee, this.soundOn = Qe, this.now = je, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(ee) {
        var Qe;
        this.stopped || (null === (Qe = this.player) || void 0 === Qe || Qe.preload(ee))
      }
      endSession() {
        var ee, Qe;
        null === (ee = this.player) || void 0 === ee || ee.liftMuffle(), null === (Qe = this.player) || void 0 === Qe || Qe.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var ee;
        null === (ee = this.player) || void 0 === ee || ee.freeSoundsAfterGame()
      }
      load(ee) {
        if (null !== this.player || this.stopped) return;
        this.player = ee, ee.setMaster(this.master, this.soundOn);
        const Qe = this.now(),
          je = this.local;
        this.local = [];
        for (const Me of je)
          if (!(Me.stopped || !Me.loop && Qe - Me.at >= 300)) try {
            this.start(Me, ee, Qe)
          } catch (le) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", le)
          }
      }
      start(ee, Qe, je) {
        const {
          name: le,
          pos: Me,
          ear: ae,
          maxHearDist: Re,
          refDistance: ne,
          loop: Ye,
          fade: re
        } = ee, oe = Qe.playGame(le, qj(ee, je), Me, ae, Re, ne, Ye);
        if (ee.sound = oe, 1 !== ee.rate && oe.rate(ee.rate), null !== ee.panner && oe.setPannerAttr(ee.panner), null !== ee.moved && oe.setPosition(ee.moved), null !== ee.muffle && oe.setMuffle(ee.muffle), null !== re && je - re.at < re.ms) {
          const Qe = Uj(this.master);
          Qe > 0 ? oe.fade(0, ee.volume * Qe, re.at + re.ms - je) : oe.setRelativeVolume(ee.volume)
        }
      }
      onAudioEvent(ee, Qe, je, le) {
        var Me, ae;
        return null === (Me = null === (ae = this.player) || void 0 === ae ? void 0 : ae.onAudioEvent(ee, Qe, je, le)) || void 0 === Me || Me
      }
      applyListener(ee) {
        var Qe;
        null === (Qe = this.player) || void 0 === Qe || Qe.applyListener(ee)
      }
      playGame(ee, Qe, je, le, Me, ae, Re) {
        if (this.stopped) return Tj.b;
        if (this.player) return this.player.playGame(ee, Qe, je, le, Me, ae, Re);
        const ne = this.now();
        this.local = this.local.filter((ee => !ee.stopped && (ee.loop || ne - ee.at < 300)));
        const Ye = {
          name: ee,
          volume: Uj(Qe),
          fade: null,
          pos: je && [je[0], je[1], je[2]],
          ear: le && [le[0], le[1], le[2]],
          maxHearDist: Me,
          refDistance: ae,
          loop: Re,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: ne,
          stopped: !1,
          sound: null
        };
        this.local.push(Ye);
        const re = {
          stop: () => {
            var ee;
            return Ye.stopped = !0, null === (ee = Ye.sound) || void 0 === ee || ee.stop(), re
          },
          fade: (ee, Qe, je) => {
            if (Ye.sound) return Ye.sound.fade(ee, Qe, je), re;
            const le = Uj(this.master),
              Me = Uj(le > 0 ? Qe / le : Qe > 0 ? Ye.volume : 0),
              ae = this.now(),
              Re = qj(Ye, ae);
            return Ye.volume = Me, Ye.fade = je > 0 && Re !== Me ? {
              from: Re,
              at: ae,
              ms: je
            } : null, re
          },
          rate: ee => (Ye.sound ? Ye.sound.rate(ee) : Ye.rate = ee, re),
          getVolume: () => Ye.sound ? Ye.sound.getVolume() : Ye.volume * Uj(this.master),
          getRelativeVolume: () => Ye.sound ? Ye.sound.getRelativeVolume() : Ye.volume,
          setRelativeVolume: ee => (Ye.sound ? Ye.sound.setRelativeVolume(ee) : (Ye.volume = Uj(ee), Ye.fade = null), re),
          setPannerAttr: ee => (Ye.sound ? Ye.sound.setPannerAttr(ee) : Ye.panner = {
            ...ee
          }, re),
          setPosition: ee => (Ye.sound ? Ye.sound.setPosition(ee) : Ye.moved = [ee[0], ee[1], ee[2]], re),
          setMuffle: ee => (Ye.sound ? Ye.sound.setMuffle(ee) : Ye.muffle = ee, re)
        };
        return re
      }
      setMaster(ee, Qe) {
        var je;
        this.master = ee, this.soundOn = Qe, null === (je = this.player) || void 0 === je || je.setMaster(ee, Qe)
      }
      stop() {
        var ee;
        this.stopped = !0, null === (ee = this.player) || void 0 === ee || ee.stopAll();
        for (const Qe of this.local) Qe.stopped = !0;
        this.local = []
      }
    }((0, lj.d)(), !0);
    let cn = {
        wasm: "unknown",
        client: String(zQ.b)
      },
      vn = null,
      Sn = !1,
      hn = () => {};
    const Gn = new Promise((ee => {
      hn = Qe => {
        Sn = !0, ee(Qe)
      }
    }));
    let Fn = () => {};
    const gn = new Promise((ee => {
      Fn = ee
    }));
    let tn, Bn = null,
      zn = null,
      Ln = null,
      Tn = null;
    const Un = function(ee) {
      let {
        load: Qe,
        coreReady: je,
        prestartWorldgen: le,
        markLoaded: Me
      } = ee;
      const ae = new Set,
        Re = function(ee, je) {
          let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return Qe(ee).then((() => {
            le() && Me({
              atMs: performance.now(),
              by: je
            })
          }))
        };
      return {
        ahead: (ee, Qe) => {
          const Me = Re(ee, "ahead", Qe);
          ae.add(Me), Me.catch((() => {})).finally((() => {
            ae.delete(Me)
          })), je.then((je => {
            null !== je && Qe() && le(ee)
          }))
        },
        forJoin: ee => {
          const Qe = Re(ee, "join");
          return 0 === ae.size ? Qe : Qe.catch((() => Re(ee, "join")))
        }
      }
    }({
      load: ee => (0, ke.r)(pn, ee),
      coreReady: Gn,
      prestartWorldgen: qn,
      markLoaded: we.r
    });

    function qn(ee) {
      var Qe;
      (0, AR.d)(ee) && (null === (Qe = Ln) || void 0 === Qe || Qe.prestart())
    }
    let Jn = null,
      Wn = null,
      Cn = null,
      yn = null,
      In = null,
      Hn = null,
      sn = null,
      bn = null,
      dn = null,
      kn = null,
      On = null,
      Xn = null,
      xn = null,
      En = null,
      Vn = null,
      un = !1,
      Zn = null;
    const Dn = new Set,
      eY = new Set;

    function QY(ee) {
      if (!Dn.has(ee)) {
        Dn.add(ee);
        for (const je of eY) try {
          je(ee)
        } catch (Qe) {
          console.error(`${yR} a startup listener threw`, Qe)
        }
      }
    }

    function jY(ee) {
      un = !0, ee.isStopped || QY("texturesIn")
    }
    let lY = 1,
      MY = -1 / 0;
    const aY = 1 << 25;
    let RY = -1 / 0,
      nY = -1 / 0,
      YY = !1,
      rY = null,
      oY = !1,
      KY = !1,
      iY = 0,
      AY = null,
      wY = !1;
    const fY = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let NY = 0,
      PY = 0,
      mY = null,
      pY = null,
      cY = null,
      vY = null;
    const SY = new WeakMap;
    let hY = null,
      GY = null,
      FY = !1,
      gY = null,
      tY = null,
      BY = null,
      zY = null,
      LY = null,
      TY = null,
      UY = 0;
    const qY = new Set;
    let JY = 0,
      WY = 0,
      CY = 0,
      yY = null,
      IY = null,
      HY = null,
      sY = null,
      bY = -1 / 0,
      dY = -1 / 0,
      kY = null;
    const OY = new Set;
    let XY = !1,
      xY = null;
    const EY = new Map,
      VY = new Set;
    let uY = !1,
      ZY = null;
    const DY = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let er = null,
      Qr = !1,
      jr = ee => (ee[0] !== lR.c.Board && ee[0] !== lR.c.Leaderboard || (Qr = !0), [0, 0]),
      lr = () => {},
      Mr = () => {},
      ar = null,
      Rr = null;
    const nr = new class {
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
      console.warn(`${yR} chunk cancels from the server this session: ${ee}`)
    }));
    let Yr = 1,
      rr = null,
      or = null,
      Kr = null,
      ir = null,
      Ar = null,
      wr = null,
      fr = null,
      Nr = null,
      Pr = !1,
      mr = !1,
      pr = 0;
    const cr = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(ee, Qe) {
        let {
          activated: je,
          joining: le,
          joined: Me
        } = Qe;
        if (null !== je && je !== this.join && (this.join = je, this.marked = 0), null === this.join || (null === le ? !Me : le !== this.join)) return 0;
        const ae = ee & yl & ~this.marked;
        return this.marked |= ae, ae
      }
    };
    let vr = null,
      Sr = !1,
      hr = null,
      Gr = null;
    const Fr = new Cl.e(new jl.b);
    let gr = "",
      tr = null;
    const Br = new class {
      constructor(ee) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !ee
      }
      get watching() {
        return null !== this.game
      }
      joined(ee) {
        this.firstSeen ? ee !== this.game && (this.game = null) : null !== ee && (this.firstSeen = !0, this.game = ee)
      }
      frame(ee, Qe) {
        const je = this.game;
        return null === je ? null : ee === je ? (this.game = null, null) : function(ee) {
          const Qe = Ij.Q.PlayerBound | Ij.S.PlayerChunk;
          return (ee & Qe) === Qe
        }(Qe) ? (this.game = null, je) : null
      }
    }(Il.m);
    let zr = null,
      Lr = !1;
    const Tr = new class {
      constructor(ee) {
        this.iK = ee, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
      }
      isShown() {
        return this.shown
      }
      deviceLost() {
        this.lossPending = !0
      }
      frame(ee, Qe, je) {
        (0, oj.d)(ee) && (this.lossPending = !1);
        const le = je - this.lastFrameMs;
        this.lastFrameMs = je, this.lossPending && Qe && (0, oj.h)(ee) ? (null === this.undrawnSinceMs || le > 1e3) && (this.undrawnSinceMs = je) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && je - this.undrawnSinceMs >= 2e3)
      }
      hold(ee) {
        this.held = ee, this.show(ee || this.shown)
      }
      stop() {
        this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
      }
      show(ee) {
        ee !== this.shown && (this.shown = ee, this.iK(ee))
      }
    }((ee => {
      Ye.i.iK(we.o, ee)
    }));
    let Ur = !1;
    const qr = new class {
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hj.h;
          this.iK = ee, this.hidden = Qe, this.countdown = null, this.stuckJoins = 0, this.stuck = null
        }
        join(ee) {
          this.end(), this.countdown = new hj.c(15e3, (() => {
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
          ee !== this.stuck && (this.stuck = ee, this.iK(ee))
        }
      }((ee => {
        Ye.i.iK(we.d, ee)
      })),
      Jr = new class {
        constructor(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.cK = ee, this.now = Qe, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(ee, Qe) {
          this.watched.has(ee) || (this.watched.add(ee), ee.addEventListener("webglcontextlost", (() => {
            Qe() && this.contextLost()
          })), ee.addEventListener("webglcontextrestored", (() => {
            Qe() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(ee, Qe) {
          (0, oj.h)(ee) && Qe && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(ee) {
          const Qe = this.lastRestore;
          return null !== Qe && ee - Qe.atMs < 3e4 ? Qe : null
        }
        contextRestored() {
          const ee = this.take();
          if (null === ee) this.lastRestore = null;
          else {
            var Qe, je;
            const le = this.unheldRestore(ee.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (Qe = null === le || void 0 === le ? void 0 : le.firstLostAtMs) && void 0 !== Qe ? Qe : ee.lostAtMs,
              asked: null !== (je = null === le || void 0 === le ? void 0 : le.asked) && void 0 !== je && je || ee.asked
            };
            const Me = ee.asked ? "restore_context" : "natural";
            this.cK(`webgl_restored_${Me}_${ee.delay}`, `WebGL2 context restored (${Me}, wasm)`)
          }
        }
        gaveUp() {
          const ee = this.take();
          if (null !== ee) {
            var Qe;
            const je = this.unheldRestore(ee.lostAtMs),
              le = null === je ? ee.delay : (0, Kj.l)(this.now() - je.firstLostAtMs),
              Me = ee.asked || null !== (Qe = null === je || void 0 === je ? void 0 : je.asked) && void 0 !== Qe && Qe ? "restore_tried" : "restore_untried";
            this.cK(`webgl_rejoin_${Me}_${le}`, "WebGL2 context not restored: rejoining (wasm)")
          }
          this.lastRestore = null
        }
        take() {
          const ee = this.lostAtMs;
          return null === ee ? null : (this.lostAtMs = null, {
            lostAtMs: ee,
            delay: (0, Kj.l)(this.now() - ee),
            asked: this.asked
          })
        }
      }(cl.reportRenderRecovery),
      Wr = new class {
        constructor(ee) {
          var Qe, je, le, Me;
          this.deps = ee, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (Qe = ee.storage) && void 0 !== Qe ? Qe : Aj.k, this.now = null !== (je = ee.now) && void 0 !== je ? je : performance.now.bind(performance), this.wallNow = null !== (le = ee.wallNow) && void 0 !== le ? le : Date.now, this.setTimer = null !== (Me = ee.setTimer) && void 0 !== Me ? Me : (ee, Qe) => {
            setTimeout(ee, Qe)
          }
        }
        watch(ee, Qe) {
          this.watched.has(ee) || (this.watched.add(ee), ee.addEventListener("webglcontextlost", (() => {
            Qe() && this.lost()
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
            Qe = ++this.generation;
          this.setTimer((() => {
            Qe === this.generation && this.end("restored", ee)
          }), 3e4)
        }
        reload(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (Qe ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void ee();
          this.heldReload = ee, this.deps.hold(!0);
          const je = ++this.generation,
            le = () => this.lastLostAtMs + Rj.c + 5e3,
            Me = () => {
              this.setTimer(ae, Math.max(0, Math.min(5e3, le() - this.now())))
            },
            ae = () => {
              je === this.generation && (this.deps.probe() ? this.release("cleared_reload", ee) : this.now() >= le() ? this.release("gave_up", ee) : Me())
            };
          Me()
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
          const Qe = (0, ij.i)(this.storage);
          null !== Qe && this.writeMarker(ee ? {
            lostAt: Qe.lostAt
          } : {
            ...Qe,
            leftAt: this.wallNow()
          })
        }
        release(ee, Qe) {
          this.end(ee), Qe()
        }
        end(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const je = this.firstLostAtMs;
          if (this.clear(), null !== je) {
            const {
              code: le,
              message: Me
            } = (0, ij.p)(ee, Qe - je);
            this.deps.cK(le, Me)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(ij.e)
        }
        writeMarker(ee) {
          this.storage.setItem(ij.e, ee)
        }
      }({
        cK: cl.reportRenderRecovery,
        probe: () => wj("rust_webgl1" === (0, Ca.H)()),
        hold: ee => {
          Tr.hold(ee)
        }
      });
    let Cr = !1,
      yr = !0,
      Ir = null,
      Hr = !1,
      sr = !1;

    function br() {
      if (null === rr) return null;
      const {
        canvas: ee,
        element: Qe,
        backend: je
      } = rr, le = {
        canvas: Qe,
        renderer: zj.c[je]
      };
      return ee === Qe ? le : {
        ...le,
        contextEvents: ee,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: ee
      }
    }

    function dr() {
      return wn ??= Promise.all([je.e(181), je.e(101), je.e(246), je.e(274), je.e(105), je.e(270), je.e(165), je.e(104), je.e(166), je.e(245), je.e(55), je.e(308), je.e(81)]).then((() => je(56904))).then((ee => (An = ee, Object.assign(globalThis, {
        bloxdPreviewPage: ee.pagePreviews()
      }), ee)), (ee => {
        throw wn = null, ee
      })), wn
    }

    function kr() {
      return Kn ??= je.e(79).then((() => je(58350))).catch((ee => {
        throw Kn = null, new ke.d(ee)
      })), Kn
    }
    class Or {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(ee) {
        return null !== this.host ? ee(this.host) : dr().then((Qe => (this.host ??= new Qe.WasmPreviewHost(Qe.pagePreviews()), ee(this.host))))
      }
      openMob(ee) {
        return this.open((Qe => Qe.openMob(ee)))
      }
      openPet(ee) {
        return this.open((Qe => Qe.openPet(ee)))
      }
      openMobLineup(ee) {
        return this.open((Qe => Qe.openMobLineup(ee)))
      }
      openCharacter(ee, Qe) {
        return this.open((je => je.openCharacter(ee, Qe)))
      }
    }

    function Xr() {
      rn || (rn = !0, La.f.setHost(new Or), (0, Gl.l)(), ga.h.setFollower(RK), Object.assign(globalThis, {
        bloxdPreviews: La.f
      }))
    }

    function xr() {
      dr().then((ee => {
        ee.pagePreviews().prefetch()
      }), (() => {}))
    }

    function Er() {
      let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Yn) return;
      Yn = !0, Cr = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), yr = !Cr, console.info(`${yR} starting`), nn || (nn = !0, (0, we.jb)(new gj(po, to, br)), (0, ie.s)(new tj), (0, we.fb)(new Bj((() => performance.now() - MY))), (0, we.$)()), Cr && Ye.i.subscribe("appManagerUpdated|gameState", mo), Xr(), (0, cl.setCrashScreen)(kK), (0, fa.l)(), (0, jj.k)();
      let Qe = null;
      try {
        Qe = qR("1m7j9xklo41", (() => {
          var ee, Qe;
          return null !== (ee = null === (Qe = Bn) || void 0 === Qe ? void 0 : Qe.ws) && void 0 !== ee ? ee : null
        }), ee, "eultvdprzs")
      } catch (Me) {
        console.error(`${yR} probes`, Me)
      }
      const le = function() {
        const ee = (0, EM.n)(),
          Qe = (0, EM.i)();
        let je = !1;
        return le => {
          ee && !je && (je = !0, (0, cl.reportStaleBuildReload)(ee, Qe, le))
        }
      }();
      YK(), Cr || function() {
        const ee = function(ee) {
          var Qe;
          const je = new URLSearchParams(ee),
            le = je.get("game");
          return le ? {
            game: le,
            lobby: null !== (Qe = je.get("lobby")) && void 0 !== Qe ? Qe : null
          } : null
        }(window.location.search);
        if (ee) return (0, LQ.j)(ee.game) && YK().request(), void Zr(ee.game, ee.lobby);
        const Qe = new URLSearchParams(window.location.search).get("ws");
        if (!Qe) return;
        Gn.then((ee => {
          ee && async function(ee, Qe) {
            try {
              await (0, ke.l)(ee), gY = Uo(new WebSocket(Qe)), null !== gY && ta.b.setGame(null), Vr()
            } catch (Me) {
              console.error(`${yR} ?ws=${Qe} did not attach`, Me)
            }
          }(ee, Qe)
        }))
      }(), async function(ee) {
        var Qe, le, ae, Re, ne, re;
        if ("undefined" === typeof WebAssembly) return Vo("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const oe = (0, Ca.Y)();
        let ie = await (0, Ca.R)();
        if (Zo(ie) && function() {
            const ee = Date.now();
            return !(0, bQ.r)((0, bQ.v)(), Do, ee, bQ.e) && (0, bQ.n)(Do, ee, bQ.e)
          }()) {
          const ee = eK(ie, oe),
            Qe = await async function(ee) {
              let {
                decline: Qe,
                detail: je,
                details: le
              } = ee;
              console.warn(`${yR} ${je}: waiting for a WebGL context`);
              const Me = performance.now(),
                ae = await sa({
                  sleep: (ee, Qe) => (0, DQ.e)(ee, Qe).catch((() => {})),
                  repick: async () => {
                    const ee = await (0, Ca.$)();
                    return Zo(ee) ? null : {
                      UA: ee
                    }
                  },
                  showScreen: ee => {
                    const je = (0, hQ.l)("blockedAfterLoss" === Qe ? "graphicsLost" : "noContext");
                    return tQ({
                      ...je,
                      cancel: Cr ? je.cancel : null
                    }, ee)
                  }
                }),
                Re = String(Math.round(performance.now() - Me));
              if (null === ae.picked) {
                const ee = ae.gaveUp ? "waited" : "left";
                return (0, cl.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: ae.tries,
                  detail: `${je}; ${ee}`,
                  details: {
                    ...le,
                    waitedMs: Re
                  }
                }), ae.gaveUp ? {
                  gaveUp: !0
                } : ((0, KQ.h)("/"), null)
              }
              const {
                UA: ne
              } = ae.picked;
              if (!(0, Dj.m)(ne)) {
                var Ye;
                const ee = null !== (Ye = null === ne || void 0 === ne ? void 0 : ne.backend) && void 0 !== Ye ? Ye : "none";
                (0, cl.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: ae.tries,
                  detail: je,
                  details: {
                    ...le,
                    backend: ee,
                    waitedMs: Re
                  }
                }), null !== ne && (0, Ca.U)(ne.backend)
              }
              return ae.picked
            }(ee);
          if (null === Qe) return null;
          if ("gaveUp" in Qe) return (0, cl.setCrashBackend)("unsupported"), Vo("browser", ee.decline, ee.detail, {
            ...ee.details,
            afterWait: "true"
          }), null;
          ie = Qe.UA
        }
        const Ae = await async function(ee, Qe) {
          const je = (0, Dj.m)(ee) ? eK(ee, Qe) : null;
          if (null === je || void 0 === je || !je.retries) return ee;
          console.warn(`${yR} ${je.detail}: picking again in ${uo} ms`), await new Promise((ee => {
            setTimeout(ee, uo)
          }));
          const le = await (0, Ca.$)();
          if (!(0, Dj.m)(le)) {
            var Me;
            (0, cl.reportNoBackendRetry)("reprobed", je.decline, je.detail, {
              ...je.details,
              backend: null !== (Me = null === le || void 0 === le ? void 0 : le.backend) && void 0 !== Me ? Me : "none"
            }), null !== le && (0, Ca.U)(le.backend)
          }
          return le
        }(ie, oe);
        if ((0, cl.setCrashBackend)((0, Dj.m)(Ae) ? "unsupported" : null !== (Qe = null === Ae || void 0 === Ae ? void 0 : Ae.backend) && void 0 !== Qe ? Qe : "none"), (0, Dj.m)(Ae)) return function(ee) {
          let {
            decline: Qe,
            detail: je,
            details: le,
            retries: Me
          } = ee;
          if (Me && (0, sQ.e)()) return (0, cl.reportNoBackendRetry)("reload", Qe, je, le), void QK(`${je}, again after ${uo} ms`);
          Vo("browser", Qe, je, Me ? {
            ...le,
            afterReload: String(sQ.p)
          } : le)
        }(eK(Ae, oe)), null;
        if ((0, Zl.v)("render")) try {
          const {
            startRenderDebug: ee
          } = await Promise.all([je.e(101), je.e(63)]).then((() => je(6637)));
          ee(Ae)
        } catch (zQ) {
          console.warn("The render debug topic didn't load", zQ)
        }
        if ((0, Zl.v)("renderlite")) try {
          const {
            startRenderLite: ee
          } = await Promise.all([je.e(342), je.e(64)]).then((() => je(58354)));
          ir = ee(Ae)
        } catch (zQ) {
          console.warn("The renderlite debug topic didn't load", zQ)
        }
        if ((0, Zl.v)("stall")) try {
          const {
            startStallDebug: ee
          } = await je.e(73).then((() => je(58360)));
          Ar = ee()
        } catch (zQ) {
          console.warn("The stall debug topic didn't load", zQ)
        }
        if ((0, Zl.v)("spawn")) try {
          const {
            SpawnDebug: ee
          } = await je.e(72).then((() => je(57556)));
          wr = new ee({
            position: ee => {
              const Qe = (0, ke.k)();
              return !(null === Qe || void 0 === Qe || !Qe.isCoreRunning) && Qe.api.readPosition(Qe.api.localId, ee)
            },
            chunkLoaded: (ee, Qe, je) => {
              var le, Me;
              return null !== (le = null === (Me = (0, ke.k)()) || void 0 === Me ? void 0 : Me.chunks.isLoaded(ee, Qe, je)) && void 0 !== le && le
            }
          })
        } catch (zQ) {
          console.warn("The spawn debug topic didn't load", zQ)
        }
        if ((0, Zl.v)("playercount")) try {
          const {
            startPlayerCountDebug: ee
          } = await Promise.all([je.e(343), je.e(61)]).then((() => je(58369)));
          ee()
        } catch (zQ) {
          console.warn("The playercount debug topic didn't load", zQ)
        }
        if ((0, Zl.v)("renderprobe")) try {
          const {
            startRenderProbe: ee
          } = await je.e(65).then((() => je(58372)));
          ee(Ae)
        } catch (zQ) {
          console.warn("The renderprobe debug topic didn't load", zQ)
        }
        if ("webgl" === (null === Ae || void 0 === Ae ? void 0 : Ae.backend) && Cr && "address" !== sQ.l.reason) {
          const ee = (0, OM.c)(Ae);
          null !== ee && (0, dQ.i)(ee)
        }
        const fe = null !== (le = null === Ae || void 0 === Ae ? void 0 : Ae.backend) && void 0 !== le ? le : null;
        DY.adapter = null !== (ae = null === Ae || void 0 === Ae ? void 0 : Ae.adapter) && void 0 !== ae ? ae : null, DY.boundAtMs = null, DY.indirectHangs = null, DY.restoresSkipped = null;
        const Ne = !(0, Dj.sb)();
        null === Ae || (0, Dj.I)(Ae.reason) || console.info(`${yR} drawing with ${Ae.backend}: ${Ae.reason}`);
        const Pe = (0, Ca.F)();
        Be("previews"), Fn(!0), (0, ke.w)((ee => {
          try {
            null !== fe && (ar = ee.startSkyFeed, MK(), function(ee) {
              var Qe, je;
              jr = ee.rasterText, BY = ee.setTextLocalPlayer, ee.setTextLocalPlayer(null !== (Qe = null === (je = tY) || void 0 === je ? void 0 : je.info.playerDbId) && void 0 !== Qe ? Qe : null), lr = ee.drainTextRerasters, Mr = ee.loadTextIcons, ee.warmText((() => Pr)), ee.textChanged(Qr), Pr && setTimeout(Mr, 0)
            }(ee), Rr = ee.startShellAnalytics, wK())
          } finally {
            sr || (fr = ee.followMenuPrefs({
              setSoundPrefs: zo,
              setEnvPrefs: Lo,
              setUiPrefs: Bo,
              setLookPrefs: To
            }))
          }
        })), (0, ke.p)(pn).catch((ee => {
          console.warn(`${yR} the game code did not load: a join asks again`, ee)
        }));
        const me = (0, Ca.l)(Ae);
        let pe, ce;
        me.catch((() => {}));
        const Se = (0, Ul.e)();
        "loading" === (0, qQ.B)() && (Le(), Be("load"));
        try {
          const ee = null === fe ? null : await (await dr()).pagePreviews().beginSession();
          pe = function(ee) {
              const Qe = null !== ee && void 0 !== ee ? ee : document.createElement("canvas");
              Qe.id = "wasm-game-canvas", (0, Ea.l)();
              const je = (0, Fj.g)(),
                le = (0, Fj.j)(je);
              Qe.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, xa.g)(Qe, le), (0, Fj.d)(Qe, je), Qe.width = le.bufferWidth, Qe.height = le.bufferHeight;
              const Me = document.createElement("div");
              return Me.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", Me.append(Qe), co(Me, yr), Ir = Me, document.body.append(Me), Qe
            }(ee), ce = YM(pe, Se, "webgl" === fe, null === ee && null === (0, Ca.L)()), Jr.watch(ce, sK), Wr.watch(ce, sK),
            function(ee) {
              if (EK.has(ee)) return;
              EK.add(ee), ee.addEventListener("webglcontextlost", (() => {
                var ee;
                const Qe = null !== vY && WK(),
                  je = null === (ee = window.bloxdRenderDebug) || void 0 === ee ? void 0 : ee.vaos;
                setTimeout((() => {
                  var ee, le, Me, ae, Re;
                  null === (ee = ir) || void 0 === ee || ee.glContextLost(Qe, je, null !== (le = null !== (Me = !1 === (null === (ae = fn) || void 0 === ae ? void 0 : ae.isStopped) ? fn.addDistanceInUse() : null) && void 0 !== Me ? Me : null === (Re = xK()) || void 0 === Re ? void 0 : Re.horizontal) && void 0 !== le ? le : null)
                }), 0)
              }))
            }(ce)
        } catch (Me) {
          return Te("fetch"), await ri({
            site: dR,
            error: Me
          }, (() => {
            (0, cl.showUnsupported)((0, hQ.s)("fetch"), iR.f.fetch, `the previews did not load: ${String(Me)}`)
          })), null
        }
        let he;
        Le(), Be("loading" === (0, qQ.B)() ? "load" : "build");
        try {
          he = await me
        } catch (Me) {
          return Te("fetch"), await ri({
            site: dR,
            error: Me
          }, (() => {
            (0, cl.showUnsupported)((0, hQ.s)("fetch"), iR.f.fetch, `the ${null!==fe&&void 0!==fe?fe:"client"} build did not load: ${String(Me)}`)
          })), null
        }
        const Ge = (0, Ca.e)(),
          Fe = !Ge && !0 !== Aj.k.getItem(IR),
          ge = !Ge && "loading" === (0, qQ.B)();
        Be("load"), await (0, ya.e)(he, {
          reloadFailedDownload: Fe
        }), ge && !(0, qQ.R)() && await (0, ya.e)(he, {
          reloadFailedDownload: Fe
        });
        let te = !1,
          Ue = !1;
        const qe = (0, qQ.w)();
        if (!(0, qQ.R)() && ("compile" === qe || "instantiate" === qe) && (0, qQ.M)()) {
          const ee = (0, qQ.l)();
          console.warn(`${yR} the wasm client did not ${qe} here (${ee}): loading it again`);
          const Qe = await async function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ia,
              je = !1,
              le = 0;
            for (const Me of Qe) {
              if (!ee.retryable()) break;
              if (ee.outOfMemory() && (je = !0, "spent" === ee.stepDownMemory())) return {
                recovered: !1,
                tries: le,
                outOfMemory: je,
                spent: !0
              };
              if (await ee.sleep(Me), le++, await ee.retry()) return {
                recovered: !0,
                tries: le,
                outOfMemory: je,
                spent: !1
              }
            }
            return je ||= ee.outOfMemory(), {
              recovered: !1,
              tries: le,
              outOfMemory: je,
              spent: !1
            }
          }({
            sleep: ee => (0, DQ.e)(ee),
            outOfMemory: () => (0, sj.d)((0, qQ.s)()),
            retryable: qQ.M,
            stepDownMemory: () => "instantiate" !== (0, qQ.w)() || !jK() || (0, Nl.i)() ? "none" : "halve" === (0, Nl.g)() ? "halved" : "spent",
            retry: ya.g
          });
          te = Qe.outOfMemory, Ue = Qe.spent;
          const {
            tries: je,
            recovered: le
          } = Qe, Me = le ? ee : (0, qQ.l)();
          (0, cl.reportLoadRecovery)({
            step: "load",
            stage: qe,
            oom: te,
            outcome: le ? "recovered" : "gaveUp",
            tries: je,
            detail: Me
          })
        }
        ve ??= performance.now();
        const Je = cn;
        if (!(0, qQ.R)()) {
          (0, qQ.P)() && "compile" !== qe && "instantiate" !== qe && Aj.k.setItem(IR, !0);
          const ee = (0, qQ.w)();
          if (Te("instantiate" === ee || null === ee ? `instantiate_${ze((0,qQ.s)())}` : ee), "call" === ee) dK({
            site: Ql.z,
            error: (0, qQ.s)(),
            header: null
          }, Je);
          else {
            const Qe = null !== ee && void 0 !== ee ? ee : "instantiate",
              je = () => {
                (0, cl.showUnsupported)((0, hQ.s)(Qe), iR.f[Qe], (0, qQ.l)())
              },
              le = "compile" === qe || "instantiate" === qe ? qe : ee;
            if ("compile" === le || "instantiate" === le) {
              const ee = te || (0, sj.d)((0, qQ.s)());
              if (Cr && (ee && jK() ? !Ue && "spent" !== (0, Nl.g)(Date.now(), !0) : (0, sQ.e)())) {
                const Qe = (0, qQ.l)();
                return (0, cl.reportLoadReload)((0, hQ.s)(le), iR.f[le], Qe), QK(`the wasm client ${ee?"ran out of memory to":"did not"} ${le} here (${Qe})`), null
              }(0, cl.showUnsupported)(ee ? "memory" : (0, hQ.s)(le), iR.f[le], (0, qQ.l)())
            } else if ("fetch" === Qe) {
              const ee = [he.url().href, IQ.f.url().href];
              await ri({
                site: dR,
                error: (0, qQ.l)(),
                urls: ee
              }, (() => {
                je()
              }))
            } else je()
          }
          return null
        }(0, WQ.N)(he.url()) && (0, cl.reportUnstreamedCoreLoad)();
        const We = (0, qQ.D)();
        let Ce, ye = Je;
        Be("core");
        try {
          ye = {
            ...Je,
            wasm: We.ai()
          };
          const {
            rP: ee
          } = he.bindings, Qe = ee.tRe();
          if (Qe !== yj.z) return Te("core_other"), dK({
            site: Ql.c,
            error: `core ABI ${Qe}, page ABI ${yj.z}`,
            header: null
          }, ye), null;
          const [je, le] = (0, yj.se)();
          Ce = new ee(je, le)
        } catch (Me) {
          return Te(`core_${ze(Me)}`), dK({
            site: Ql.c,
            error: Me,
            header: null
          }, ye), null
        }
        Te("ok"), cn = ye, vn = he.bindings;
        const Ie = new Ql.g(Ce, qQ.z, {
          onCrash: ee => {
            var Qe;
            null === (Qe = ir) || void 0 === Qe || Qe.crashed(ee),
              function(ee, Qe, je, le) {
                if ("webgpu" !== Qe || (0, Ca.b)()) return !1;
                const Me = function(ee) {
                  if (ee.site === Ql.d && (0, Dj.u)(ee.error)) return "frames_refused";
                  return ee.site === HR && (0, Dj.y)(ee.error) ? "start_failed" : null
                }(ee);
                if (null === Me) return !1;
                if (null !== (0, Dj.ob)(Me, le, (0, el.d)(ee.error))) return (0, cl.countRenderLost)(Me, ee.error, DY), !1;
                return Rj.C.reloaded(null, !1), (0, cl.reportRenderReload)("webgpu", "start_failed" === Me ? 0 : 1, je, {
                  cause: Me,
                  error: ee.error,
                  context: DY,
                  session: VK(null)
                }), vK(), !0
              }(ee, fe, ye, Ne) || dK(ee, ye)
          },
          onNetEvent: mK,
          onReconnectGrace: Xo,
          onJoinPreloadEnded: Oo,
          onCoreErrors: (ee, Qe) => {
            var je, le;
            ee.some((ee => {
              let {
                code: Qe
              } = ee;
              return Qe === yj.J.RenderDeviceLost
            })) && ((0, Ca.B)(), (0, nj.h)(), Tr.deviceLost(), "webgpu" === fe && ((0, el.f)(er), Rj.C.lost())), null === (je = ir) || void 0 === je || je.coreErrors(ee);
            const Me = () => {
              (0, cl.reportCoreErrors)(ee, Qe, ye, ((ee, Qe) => {
                var je;
                return ee === yj.J.EnvUnknownSky ? (0, cl.unknownSkyWords)(kQ.e.get("skyBox")) : ee === yj.J.RenderDeviceLost ? (0, cl.deviceLossWords)(Qe, DY.boundAtMs) : null === (je = er) || void 0 === je ? void 0 : je.BRe(ee, Qe)
              }))
            };
            ee.some((ee => {
              let {
                code: Qe
              } = ee;
              return Qe === yj.J.EnvUnknownSky
            })) ? queueMicrotask(Me) : Me(), null === (le = Zn) || void 0 === le || le.coreErrors(ee)
          },
          onRenderReload: (ee, Qe, je) => {
            ! function(ee, Qe, je, le, Me, ae) {
              var Re;
              if ((0, Ca.b)()) return;
              const ne = Qe === yj.Zc.WEBGPU,
                Ye = le === yj.Zc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
                re = le === yj.Zc.RESTORE_LOST,
                oe = ne && (0, Rj.n)(DY.adapter, je, "lost" === Ye, re),
                ie = (0, el.l)(er);
              null === (Re = ir) || void 0 === Re || Re.reload(ne, je, Ye, null === ie || void 0 === ie ? void 0 : ie.message);
              const Ae = ne ? (0, Dj.ob)(Ye, Me, ie) : null;
              if (null !== Ae) {
                (0, cl.countRenderLost)(Ye, ie, DY);
                const Qe = void 0 === ie ? "" : ` (${ie.message})`;
                return void ee.crash(cl.RENDER_RELOAD_SITE, new Error(`${(0,cl.renderReloadMessage)("webgpu",Ye,je)} and ${Ae}${Qe}`))
              }
              const we = ne ? "webgpu" : "webgl1" === ae ? "webgl1" : "webgl";
              "lost" === Ye && (0, Ca.B)();
              if (!ne) {
                if (Jr.gaveUp(), !(0, sQ.e)()) {
                  (0, cl.countRenderLost)(Ye, ie, DY);
                  const Qe = void 0 === ie ? "" : ` (${ie.message})`;
                  return void ee.crash(cl.RENDER_RELOAD_SITE, new cl.GraphicsLostError(`${(0,cl.renderReloadMessage)(we,Ye,je)} and ${sQ.c}${Qe}`))
                }
                console.warn(`${yR} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
              }(0, cl.reportRenderReload)(we, je, cn, {
                from: "game",
                cause: Ye,
                restoreLost: re,
                adapterRemembered: oe,
                error: ie,
                context: DY,
                session: VK(ee.sunShadowsHeld())
              }), (0, Ca.t)();
              const fe = (0, Ke.f)();
              let Ne = !1;
              const Pe = () => {
                Ne || (Ne = !0, ne && "lost" !== Ye ? vK() : Wr.reload(vK, ne))
              };
              let me = null;
              const pe = (0, Ke.p)((() => {
                null !== me && clearTimeout(me), fe ? setTimeout(Pe, cK) : Pe()
              }));
              !Ne && fe && (me = setTimeout((() => {
                pe(), Pe()
              }), pK))
            }(Ie, ee, Qe, je, Ne, fe)
          },
          onEnvEvent: ee => {
            var Qe;
            ee.kind === yj.W.SkyImages ? null === (Qe = Xn) || void 0 === Qe || Qe.onEvent(ee.payload) : ee.kind === yj.W.EnvLighting && (xn = 1 === ee.payload[0])
          },
          onImages: ee => {
            var Qe;
            null === (Qe = En) || void 0 === Qe || Qe.onEvent(ee)
          },
          onModelRequest: ee => {
            var Qe;
            null === (Qe = dn) || void 0 === Qe || Qe.request(ee)
          },
          onModelTaken: (ee, Qe) => {
            var je;
            null === (je = dn) || void 0 === je || je.taken(ee, Qe)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(ee, Qe) {
                const je = mn;
                if (null === je || ee.isStopped) return;
                je.restore((ee => {
                  (0, cl.reportTerrainTextureFailure)(ee, Qe)
                })).then((Qe => {
                  !1 !== Qe || ee.isStopped ? !0 === Qe && console.info(`${yR} terrain textures handed over again after the renderer lost them`) : console.warn(`${yR} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(Ie, ye)
            }))
          },
          onKeepAlive: ee => {
            const Qe = null === vY ? void 0 : SY.get(vY);
            void 0 !== Qe && ea(Qe, ee)
          },
          onSends: () => {
            ! function(ee) {
              const Qe = performance.now();
              if (ee.forEachNetOut(IK), JK(ee), (0, Ql.U)(ee, {
                  worldgen: Ln,
                  mesh: Jn
                }), null !== or) try {
                or.sendsWent(ee, Qe, performance.now())
              } catch (Me) {
                PK(Me)
              }
            }(Ie)
          }
        }, "webgpu" === fe);
        if (fn = Ie, null === (Re = Gj.e.wasmNetReady) || void 0 === Re || Re.call(Gj.e, (() => Ie.isStopped ? 0 : Ie.netKeptFrames)), null !== ee) {
          Ie.setAntiCheatProbes(zR(qQ.z, ee.checks)), ee.watchHeld(TR.CoreFrame, (() => Ie.frame)), ee.watchHeld(TR.GlueFrame, (() => Ce.frame));
          const Qe = function(ee, Qe) {
            const je = new LR(Qe);
            let le = !1;
            je.IK(ee.IK());
            const Me = (0, ZM.V)((() => {
              je.IK(ee.IK())
            }), UR);
            let ae = 6 * (0, ZM.L)() | 0;
            const Re = () => {
              ++ae < 6 || (ae = 0, ee.checks.stackCheck() && (le = !0))
            };
            (0, SR.h)(Re);
            const ne = () => {
              const Qe = ee.checkPadCall();
              0 !== Qe && je.setFlags(Qe)
            };
            return (0, vR.h)(ne), {
              onSend: Re,
              beforeFrame: () => {
                le && je.originStackHit() && (le = !1)
              },
              onEvent: Qe => {
                const le = ee.checkEvent(Qe);
                je.value(yj.g.ProbeUsedProp, ee.usedProp()), 0 !== le && je.setFlags(le)
              },
              stop: () => {
                (0, ZM.Z)(Me), (0, SR.g)(Re), (0, vR.d)(ne)
              }
            }
          }(ee, ((ee, Qe, je) => {
            let le = !1;
            return Qi(Ie, (() => {
              le = Ie.rings.input.writeRecord(yj.pb.AntiCheat, ee, Qe, je, 0)
            })), le
          }));
          Ie.isStopped ? Qe.stop() : sn = Qe
        }
        an = (ee, Qe, je) => Ie.rings.cmd.writeCmd(ee, Qe, je), Rn = ee => Ie.rings.cmd.growForCmd(ee), wY = !1, MK(), (0, ke.z)(Ie, {
          core: Ce,
          memory: qQ.z,
          staleOr: (ee, Qe, je, le) => ri({
            site: ee,
            error: Qe
          }, je, le),
          reportReplayFault: (ee, Qe) => {
            (0, cl.reportReplayFault)(ee, Qe, cn)
          },
          reportCameraFault: ee => {
            (0, cl.reportCameraDirectorFault)(ee, cn)
          },
          audio: pn,
          options: kQ.e,
          onNetEvent: mK,
          sessionInfo: ee => {
            var Qe;
            return (null === (Qe = tY) || void 0 === Qe ? void 0 : Qe.conn) === ee ? tY.info : null
          },
          onEventOverflow: No,
          replayShaderPack: ee => {
            var Qe;
            null === (Qe = Zn) || void 0 === Qe || Qe.replay(ee)
          },
          hasPackModel: ee => {
            var Qe, je;
            return null !== (null !== (Qe = null === (je = aK()) || void 0 === je ? void 0 : je.modelUrl(ee)) && void 0 !== Qe ? Qe : null)
          },
          connectionSuspended: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = LY) || void 0 === Qe ? void 0 : Qe.resume.isResuming()) && void 0 !== ee && ee
          },
          beforeWrite: () => (!oY && Ie.rings.net.cursor > 0 && GK(Ie, !1, "all"), !Ie.isStopped),
          beforeOp: () => (!oY && Ie.netWrittenSinceFrame > 0 && GK(Ie, !1, "budget"), !Ie.isStopped)
        }), (0, de.N)({
          lockPointer: () => {
            if (!fM(pe)) return !1;
            try {
              Promise.resolve(pe.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, SQ.c)()
          },
          leaveGame: () => {
            fo()
          },
          canvas: () => pe
        }), bn = (0, de.B)((() => {
          var ee;
          const Qe = (0, ke.k)();
          null === (ee = (0, ke.v)()) || void 0 === ee || ee.followCursorAim(!0 === (null === Qe || void 0 === Qe ? void 0 : Qe.isSessionLive) ? Qe : null)
        })), mY && Ie.setUiPrefs(mY);
        pY && Ie.setEnvPrefs(pY);
        cY && Ie.setLookPrefs(cY);
        const He = ka ? Oa(ka.preventMovement) : null;
        He && go(He);
        const se = (0, Nl.e)(),
          be = (0, Nl.c)(Ie, se);
        In = se.basis, (0, ql.k)((0, Fl.b)(null === be ? null : (0, fl.n)(be), (0, Fl.f)())), yn = be;
        const Oe = (0, CQ.e)();
        let Xe = 1 / 0,
          xe = !0,
          Ee = se.shedFootprintBytes;
        const Ve = new wa.b(Oe, (() => Ce.tP()), (ee => {
          Ie.crash(Ql.q, ee)
        }));
        Wn = Ve, Cn = Ve, (0, tl.i)(DK), null !== be && Ve.setCeiling(Math.min((0, wa.s)(be), Xe, (0, Nl.f)()));
        if (xe) {
          Ve.setShed((ee => {
            const Qe = Ie.shedMemory("joinReserve" !== ee && "gcPressure" !== ee);
            return null !== Qe && (null === yn || Qe < yn) && (yn = Qe, (0, ql.k)((0, Fl.b)((0, fl.n)(Qe), (0, Fl.f)()))), Qe
          }), ((ee, Qe, je) => {
            1 === Qe ? (0, cl.reportMemoryShed)(ee, je, cn) : console.warn(`${yR} wasm memory: shed again (${ee}): shed ${Qe}`, je.wasmMemoryShed)
          }), (() => Ie.addDistanceInUse()));
          const ee = (0, Dj.$)(We);
          Ve.setFootprint(new MR.b(Ee, {
            storedChunks: () => Ce.zRe(),
            gpuBytes: () => {
              var Qe;
              return null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.LRe()) && void 0 !== Qe ? Qe : 0
            },
            jsHeapBytes: MR.h,
            jsHeapFloorBytes: (0, MR.g)((0, Ll.e)())
          })), (0, Tl.h)("wasm", Ve, (() => {
            pn.freeSounds()
          }))
        }
        window.addEventListener("pagehide", (() => {
          Wn === Ve && (Ve.refreshStats(), ei(Ve))
        })), document.addEventListener("visibilitychange", zK), window.addEventListener("pagehide", LK), window.addEventListener("pagehide", SK), window.addEventListener("pagehide", hK), !1;
        const [ue, Ze] = (0, hl.d)();
        Nr = (0, Fl.i)((ee => {
          const Qe = (0, Fl.n)(ee, (0, Fl.f)());
          return Ie.setChunkAddDistance(Qe.horizontal, Qe.vertical)
        }), {
          horizontal: ue,
          vertical: Ze
        }), Ie.setAmbientOcclusion(!0 !== Aj.i.getItem("disableAmbientOcclusion")), Ie.setPoseLod(!0 !== Aj.i.getItem(UQ.Y)), Ie.setDebugLog(yj.O.Look, !0), Ie.setDebugLog(yj.O.CameraSet, !0), (0, RR.startLookDebug)("wasm", {
          look: () => Ie.takeDebugLog(yj.O.Look),
          cameraSets: () => Ie.takeDebugLog(yj.O.CameraSet)
        }), (0, Zl.v)("remesh") && (Ie.setDebugLog(yj.O.Remesh, !0), De = () => Ie.takeDebugLog(yj.O.Remesh), KR = new oR((0, nR.m)(), De));
        var De;
        const eQ = function(ee, Qe, je, le) {
          const Me = new JM,
            ae = ee => Aj.i.getItem(ee);
          Me.sync(ae, Qe), (0, rj.S)();
          const Re = (0, Ye.k)("customBindingsChanged", (() => {
            Me.sync(ae, Qe)
          }));
          (0, Hl.p)(Qe);
          const ne = new Set,
            re = (0, de.B)((() => {
              var ee;
              ne.size > 0 && IM() && !0 === (null === (ee = (0, ke.k)()) || void 0 === ee ? void 0 : ee.localPlayerAlive()) && Ye.i.iK("usedKeyboard")
            })),
            oe = FM.e.heldSizer((() => (0, Fj.q)(ee))),
            Ke = hM(ee, Qe, {
              prevents: ee => Me.prevents(ee) && !(0, sl.K)(),
              keyPressed: ee => {
                Me.moves(ee) && (ne.add(ee), IM() ? Ye.i.iK("usedKeyboard") : Il.m && (0, iQ.g)(iQ.d.get("gameState")) && !(0, sl.s)() && Ye.i.iK(we.N))
              },
              keyReleased: ee => {
                ne.delete(ee)
              },
              keysReleased: () => {
                ne.clear()
              },
              resized: () => {
                CM.m.measure(ee.getBoundingClientRect()), (0, gM.m)()
              },
              sizeCanvas: oe,
              watchRenderScale: Qe => {
                const je = (0, Fj.t)(ee, Qe),
                  le = FM.e.onRelease(Qe),
                  Me = GM.d.onRelease(Qe);
                return () => {
                  je(), le(), Me()
                }
              },
              coverHeld: () => GM.d.isHeld(),
              touchStarting: () => {
                CM.m.measure(ee.getBoundingClientRect())
              },
              viewShown: je,
              touchUiShown: () => iQ.d.get("isTouchScreen"),
              ctrlCombosAreGames: IM,
              inspect: (ee, Qe, je) => {
                Me.checks(Qe, je) && le(ee)
              },
              canLock: () => fM(ee)
            }),
            ie = (0, nl.d)(Qe);
          return () => {
            Re(), re(), (0, Hl.p)(null), ie(), Ke()
          }
        }(pe, ((ee, Qe, je, le, Me) => {
          Qi(Ie, (() => {
            Ie.rings.input.writeRecord(ee, Qe, je, le, Me)
          })), !KY && (0, kM.f)(ee, Me) && (0, kM.c)((() => {
            fn !== Ie || sr || Ie.isStopped || !CK() || GK(Ie, !1, "budget", !1)
          }))
        }), (() => yr), (ee => {
          var Qe;
          null === (Qe = sn) || void 0 === Qe || Qe.onEvent(ee)
        }));
        if (Ie.isStopped) return eQ(), null;
        zn = eQ;
        const QQ = () => !Ie.isStopped && !Hr;
        if (Ie.isStopped) return null;
        (0, qQ.W)((() => {
          "call" === (0, qQ.w)() && Ie.crash(Ql.z, (0, qQ.s)())
        }));
        const jQ = (0, Ql.V)(Ie.rings.worker, (() => {
          GK(Ie, !1, document.hidden ? "all" : "budget")
        }));
        Ln = function(ee, Qe, je) {
          return ji().then((ee => {
            let {
              prefetchWorldgenWorker: Qe
            } = ee;
            Qe()
          }), (() => {})), new PR({
            module: (0, qQ.A)(),
            decodeSettings: ee => {
              const Qe = (0, ke.v)();
              if (null === Qe) throw new Error("no game code to decode the world-gen seed with");
              return Qe.decodeMapSettings(ee)
            },
            loadWorker: li,
            onMapWithoutWorldgen: () => {
              Mi((ee => {
                let {
                  stopWorldgenWorkerPrefetch: Qe
                } = ee;
                Qe()
              }))
            },
            onLoadFailed: ee => {
              (0, cl.reportWorldgenLoadFailure)(ee, cn)
            },
            onWorkerLost: (ee, Qe) => {
              !async function(ee, Qe, je) {
                const le = ee === wR || ee.startsWith(fR);
                if (!le || Qe) return void je.cK(le);
                const Me = () => {
                  je.cK(!0)
                };
                let ae;
                try {
                  ae = await je.scriptUrl()
                } catch {
                  return void Me()
                }
                await je.staleOr({
                  site: Ql.M,
                  error: new Error(`a world-gen worker's load failed (${ee}): ${ae}`),
                  urls: [ae]
                }, Me)
              }(ee, Qe, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: ee
                  } = await ji();
                  return ee()
                },
                staleOr: (ee, Qe) => ri(ee, Qe, {
                  stillWanted: je
                }),
                cK: Qe => {
                  (0, cl.reportWorldgenWorkerLost)(ee, Qe, cn, {
                    build: (0, EM.i)(),
                    ageMs: (0, gl.B)()
                  })
                }
              })
            },
            onStartTimeout: ee => {
              (0, cl.reportWorkerStartTimeout)(Ql.M, ee, cn)
            },
            onGaveUp: ee => {
              (0, cl.reportWorldgenGaveUp)(ee, cn)
            },
            onMemoryStats: ee => {
              var Qe;
              null === (Qe = Wn) || void 0 === Qe || Qe.noteWorldgen(ee)
            },
            onMemoryGone: () => {
              var ee;
              null === (ee = Wn) || void 0 === ee || ee.worldgenGone()
            },
            write: (je, le, Me, ae, Re) => {
              Qi(ee, (() => {
                ee.rings.worker.writeWorkerRecord(je, le, Me, 0, ae, Re) || ee.crash(Ql.M, `a world-gen record of kind ${le} did not fit the worker-in ring`)
              })), Qe()
            }
          })
        }(Ie, jQ, QQ), Jn = function(ee, Qe) {
          return new Ka({
            module: (0, qQ.A)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: ee
              }, Qe] = await Promise.all([je.e(54).then((() => je(58407))), Promise.resolve().then((() => je(117))).then((ee => {
                let {
                  isMobile: Qe
                } = ee;
                return Qe()
              }), (() => !1))]);
              return {
                create: ee,
                count: (0, Qj.i)(Qe),
                maxKeptLightStates: Qe || (0, ej.m)() ? 1 : void 0
              }
            },
            write: (je, le, Me, ae, Re, ne) => {
              (0, gM.k)(), Qi(ee, (() => {
                ee.rings.worker.writeWorkerRecord(je, le, Me, ae, Re, ne) || ee.crash(Ql.r, `a meshing record of kind ${le} did not fit the worker-in ring`)
              })), Qe()
            },
            onWorkerLost: ee => {
              (0, cl.reportWorkerLost)(Ql.r, ee, cn)
            },
            onLightFault: (ee, Qe) => {
              (0, cl.reportLightFault)(ee, Qe, cn)
            },
            onStartTimeout: ee => {
              (0, cl.reportWorkerStartTimeout)(Ql.r, ee, cn)
            },
            onMemoryStats: (ee, Qe) => {
              var je;
              null === (je = Wn) || void 0 === je || je.noteMeshWorker(ee, Qe)
            },
            onMemoryGone: ee => {
              var Qe;
              null === (Qe = Wn) || void 0 === Qe || Qe.meshWorkerGone(ee)
            },
            fail: (Qe, je) => {
              const le = () => {
                ee.crash(Ql.r, void 0 === je ? Qe : new Error(Qe, {
                  cause: je
                }))
              };
              void 0 !== je ? ri({
                site: Ql.r,
                error: je
              }, le) : le()
            }
          })
        }(Ie, jQ), mo();
        const lQ = (0, Ba.m)(uQ.clientSideServerUrls.staticUrl, {
            onTableFailed: ee => {
              ri({
                site: cl.MODEL_FEED_SITE,
                error: ee
              }, (() => {}), {
                stillWanted: QQ
              })
            },
            packUrl: ee => {
              var Qe, je;
              return null !== (Qe = null === (je = aK()) || void 0 === je ? void 0 : je.modelUrl(ee)) && void 0 !== Qe ? Qe : null
            }
          }),
          MQ = function(ee, Qe, je) {
            const le = je => {
              var le, Me;
              return null !== (le = null === (Me = Qe()) || void 0 === Me ? void 0 : Me.drawnUrl(je)) && void 0 !== le ? le : ee.url(je)
            };
            return (0, ga.j)((0, Na.p)(le), je)
          }(lQ, (() => dn), aK),
          aQ = new Na.h(MQ, (ee => {
            console.warn(`${yR} image ${ee.key.kind}:${ee.key.index}:${ee.key.word} failed`, ee.error)
          }));
        En = aQ, Vn = new ha(Ie, MQ, ((ee, Qe) => {
          void 0 === Qe ? console.warn(`${yR} ${ee}`) : nK(ee, Qe)
        }));
        const RQ = new Fa.j(lQ, function(ee, Qe) {
          let le = !1,
            Me = null,
            ae = null;
          const Re = {
              onUnavailable: (je, le) => {
                ae ??= ri({
                  site: cl.MODEL_POOL_SITE,
                  error: je,
                  urls: le
                }, (() => {
                  (0, cl.reportModelPoolFailure)(je, ee)
                }), {
                  stillWanted: Qe
                })
              },
              onWorkerLost: Qe => {
                (0, cl.reportWorkerLost)(cl.MODEL_POOL_SITE, Qe, ee)
              },
              onModuleRetry: (Qe, je) => {
                (0, cl.reportModelsModuleRetry)(Qe, je, ee)
              }
            },
            ne = je.e(56).then((() => je(58414))).then((ee => {
              let {
                pageModelPool: Qe
              } = ee;
              if (le) return null;
              const je = Qe(Re);
              return Me = je.unlisten, kn = je.pool, mo(), je.pool
            }), (ee => (le || Re.onUnavailable(ee, void 0), null)));
          return On = () => {
            var ee;
            le = !0, null === (ee = Me) || void 0 === ee || ee(), kn = null
          }, (ee, Qe) => ne.then((je => {
            var le;
            return null !== (le = null === je || void 0 === je ? void 0 : je.build(ee, Qe)) && void 0 !== le ? le : (0, za.k)(ee, "the model workers did not load")
          })).then((ee => null !== ae && (0, za.g)(ee) ? ae.then((() => ee)) : ee))
        }(ye, QQ), (ee => {
          ee.startup ? (bK(), ri({
            site: cl.MODEL_FEED_SITE,
            error: ee.error,
            urls: "" === ee.url ? void 0 : [ee.url]
          }, (() => {
            (0, cl.reportModelFailure)(ee, ye)
          }))) : (0, cl.reportModelFailure)(ee, ye)
        }), {
          onWritten: (ee, Qe) => {
            aQ.glbWritten(ee, Qe)
          },
          onTaken: (ee, Qe) => {
            aQ.glbTaken(ee, Qe)
          },
          onPackFileFailed: (ee, Qe) => {
            console.warn(`${yR} the texture pack's model file ${ee} failed: the shipped one loads`, Qe)
          }
        });
        dn = RQ;
        const nQ = new ca.e(Ie);
        mn = nQ, nQ.swap((ee => {
          const Qe = () => {
            (0, cl.reportTerrainTextureFailure)(ee, ye)
          };
          if (Pr) return void Qe();
          const je = () => !Pr,
            le = null === ee.url ? void 0 : [ee.url];
          ri({
            site: Ql.J,
            error: ee.error,
            urls: le
          }, Qe, {
            stillWanted: je
          })
        })).then((ee => {
          null !== ee && (ee || Ie.isStopped || console.warn(`${yR} the core refused the terrain textures: terrain draws untextured`), jY(Ie))
        }));
        const YQ = new Wj(Ie, ((ee, Qe) => {
          console.warn(`${yR} ${ee}`, ...void 0 === Qe ? [] : [Qe])
        }));
        YQ.feed(), null !== fe && function(ee, Qe, le, Me, ae, Re) {
          let ne = null,
            re = null,
            oe = !1;
          const Ke = {
            textures: null,
            stop: () => {
              var ee, Qe;
              oe = !0, null === (ee = re) || void 0 === ee || ee(), null === (Qe = ne) || void 0 === Qe || Qe(), ta.b.setSettled(null), null !== vn && ur.clear(vn)
            }
          };
          Pn = Ke, re = YK().follow((re => {
            null !== re && Promise.all([je.e(260), je.e(59)]).then((() => je(58378))).then((je => {
              let {
                PackTextures: ie
              } = je;
              if (oe || ee.isStopped) return;
              const Ae = new ie({
                feed: re,
                terrain: Qe,
                backend: le,
                stopped: () => ee.isStopped,
                landed: () => {
                  jY(ee)
                },
                packSwapped: () => {
                  (0, ga.i)(Me), Re.feed((() => async function(ee) {
                    const Qe = null === ee ? null : await ee.averageColours;
                    return null === Qe ? Cj() : Jj(Qe)
                  }(Ae.assets))), (0, Ga.j)(Ae.files()), ae.refresh().then((ee => {
                    null !== ee && console.info(`${yR} texture pack models: ${ee.resent} of ${ee.delivered} files written again, ${ee.refetched} refetched`)
                  }))
                },
                settled: (ee, Qe, je) => {
                  var le;
                  (ta.b.setSettled({
                    state: ee,
                    files: Qe
                  }), function(ee, Qe, je) {
                    const le = null === ee.gameSource && (0, vl.g)(ee.pack);
                    if (null === Qe) return;
                    const Me = (0, pl.g)(Qe.error),
                      ae = le ? "settings" : Qe.source;
                    Ye.i.iK(pl.b, {
                      failure: Me,
                      source: ae,
                      pack: Sl(ee)
                    }), (0, cl.reportTexturePackKeptOut)(ae, Me, Qe.error, je)
                  }(ee, je, cn), null === je) && function(ee) {
                    const Qe = vn;
                    null !== Qe && ur.apply(Qe, ee).then((Qe => {
                      Qe && ee && console.info(`${yR} the texture pack's animations are in (${Object.keys(ee).length} files)`)
                    }))
                  }(null === (le = ee.pack) || void 0 === le ? void 0 : le.animations)
                },
                settling: () => {
                  ta.b.setSettled(null)
                },
                warn: nK,
                maxTextureSize: () => Promise.resolve((0, Dj.zb)(document.createElement("canvas")))
              });
              Ke.textures = Ae, ne = Ae.start()
            }), (ee => {
              console.warn(`${yR} the texture pack's terrain didn't load: the built atlas stays`, ee)
            }))
          }))
        }(Ie, nQ, fe, aQ, RQ, YQ);
        const rQ = () => {
            Ie.setTextureLayers("")
          },
          AQ = ee => {
            (VQ ??= je.e(74).then((() => je(58421))).then((ee => {
              let {
                TEXTURE_NAMES: Qe
              } = ee;
              return Qe
            }), (ee => {
              throw VQ = null, ee
            })), VQ).then((ee => {
              Ie.setTextureLayers(ee) || Ie.isStopped || (console.warn(`${yR} the core refused the texture names: textured Boxes draw textureNotFound`), rQ())
            }), (Qe => {
              if (Ie.isStopped) return;
              const [je, ...le] = ee;
              void 0 === je ? ri({
                site: cl.TEXTURE_NAMES_SITE,
                error: Qe
              }, (() => {
                console.warn(`${yR} the texture names didn't load, so textured Boxes draw textureNotFound`, Qe), rQ()
              }), {
                stillWanted: QQ
              }) : setTimeout((() => {
                AQ(le)
              }), je)
            }))
          };
        if (AQ(Qn), null !== fe && !await async function(ee, Qe, je, le, ae, Re) {
            var ne;
            const Ye = (0, Dj.$)(je);
            if (null === Ye) return ee.crash(HR, new Error(`this ${le} build has no openRenderer`)), !1;
            let re;
            er = Ye;
            try {
              var oe, Ke, ie, Ae;
              const Me = null !== (oe = null === (Ke = An) || void 0 === Ke ? void 0 : Ke.pagePreviews()) && void 0 !== oe ? oe : null,
                ne = null !== (ie = null === (Ae = An) || void 0 === Ae ? void 0 : Ae.previewModule(je)) && void 0 !== ie ? ie : null;
              if (null === Me || null === ne) {
                null === Me || void 0 === Me || Me.endSession(!1), re = (0, Fj.g)().sampleCount, await (0, Dj.g)(Qe, Ye, Re, lK, re, await ae), aj.d.noteOpened();
                const ee = (0, Dj.j)(je);
                null === ee && console.warn(`${yR} this ${le} build has no image registry: sky and model images won't show`), (0, pa.h)(ee)
              } else {
                (0, Ca.b)() && await (0, KQ.n)();
                const je = (0, Ca.I)();
                if (null !== je) {
                  const Qe = (0, el.l)(Ye),
                    le = `${je.why}${void 0===Qe?"":` (${Qe.message})`}`;
                  return ee.crash(cl.RENDER_RELOAD_SITE, je.webgpu ? new Error(le) : new cl.GraphicsLostError(le)), !1
                }
                re = await Me.bindSession(ne, Qe, (async ee => (0, Dj.B)(Ye, HR, Re, ee, lK, await ae)))
              }
            } catch (Me) {
              return ee.crash(HR, Me), !1
            }(function(ee, Qe) {
              const je = ee,
                {
                  requestCapture: le,
                  takeCapture: Me
                } = je;
              if ("function" !== typeof le || "function" !== typeof Me) return;
              const ae = {
                request() {
                  le.call(je, Qe)
                },
                take() {
                  var ee;
                  return null !== (ee = Me.call(je)) && void 0 !== ee ? ee : null
                }
              };
              window[Za] = ae
            })(Qe, re), Yr = re, uY = !0;
            const we = performance.now();
            return DY.boundAtMs = null !== (ne = (0, Ca.L)()) && void 0 !== ne ? ne : we, DY.indirectHangs = (0, Ca.E)(), DY.restoresSkipped = (0, Ca.O)(), console.info(`${yR} ${le} renderer bound at ${Math.round(we)} ms`), !ee.isStopped
          }(Ie, Ce, We, fe, Pe, ce)) return null;
        null !== fe && null !== Se && (Kr = new KM(Se, ce !== pe, {
          runMid: ee => sr || KY ? yj.Mb.Refused : Ie.renderMid(ee),
          midRefusal: ee => sr || KY ? aY : Ie.midRefusal(ee),
          inGame: () => yr && WK() && NK()
        }));
        if (null !== fe) {
          var wQ, fQ, NQ;
          (0, yQ.D)(fe);
          const ee = function(ee, Qe, je) {
            return {
              canvas: Qe,
              maxTextureSize: qa,
              UK: je,
              resize: (ee, Qe, je) => {
                (0, Hl.z)(yj.pb.Resize, 0, ee / je, Qe / je, (0, Hl.k)(je))
              },
              restoreSize: () => {
                const Qe = (0, Fj.q)(ee);
                null !== Qe && (0, Hl.z)(yj.pb.Resize, 0, Qe.cssWidth, Qe.cssHeight, (0, Hl.k)(Qe.renderScale))
              },
              onFrameDrawn: ee => (Ja.add(ee), () => {
                Ja.delete(ee)
              })
            }
          }(pe, ce, (() => !Ie.isStopped && WK()));
          ZY = ee, je.e(241).then((() => je(36955))).then((Qe => {
            let {
              devTools: je
            } = Qe;
            Ie.isStopped || je.setHost(function(ee) {
              return {
                tools: Wa,
                async downloadScene(Qe, je) {
                  let {
                    width: le,
                    height: Me,
                    colouring: ae
                  } = je;
                  "screenshot" === Qe && null === ae ? await (0, Ua.g)(ee, le, Me) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
                },
                setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
                capturePhoto: (Qe, je, le) => (0, Ua.d)(ee, Qe, je, le),
                snapshotNextFrame: () => (0, Ua.k)(ee)
              }
            }(ee))
          }), (ee => {
            console.warn(`${yR} the developer tools didn't load: no captures this session`, ee)
          }));
          const Qe = "webgpu" === fe && null !== (wQ = null === Ae || void 0 === Ae || null === (fQ = Ae.adapter) || void 0 === fQ ? void 0 : fQ.vendor) && void 0 !== wQ ? wQ : null;
          rr = {
            backend: fe,
            canvas: ce,
            element: pe,
            fallbackReason: null !== (NQ = null === Ae || void 0 === Ae ? void 0 : Ae.reason) && void 0 !== NQ ? NQ : null,
            adapterVendor: Qe
          }, wK();
          try {
            (0, gM.v)(fe, ce, Qe)
          } catch (Me) {
            (0, gM.x)(), console.error(`${yR} the quality steps didn't start`, Me)
          }
        }
        const {
          storagePullBreaks: PQ,
          splitPassBreaks: mQ
        } = await Pe;
        mQ && console.warn(`${yR} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const pQ = function(ee, Qe, je) {
          var le;
          const Me = null !== (le = null === ee || void 0 === ee ? void 0 : ee.reason) && void 0 !== le ? le : "none";
          return Da.has(Me) ? {
            messageKey: Qe ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === Me && "override" === (null === ee || void 0 === ee ? void 0 : ee.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: eR.has(Me) && !je ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(Ae, (0, Rj.i)(), (0, Yj.h)());
        if ((0, Zl.v)("webgpuloss")) {
          var cQ, vQ;
          const ee = {
            backend: fe,
            reason: null !== (cQ = null === Ae || void 0 === Ae ? void 0 : Ae.reason) && void 0 !== cQ ? cQ : null,
            source: null !== (vQ = null === Ae || void 0 === Ae ? void 0 : Ae.source) && void 0 !== vQ ? vQ : null,
            storagePullBreaks: PQ,
            noWebGpu: pQ.messageKey
          };
          (0, aR.e)((Qe => {
            Qe.noteWasmPick(ee)
          }))
        }
        const GQ = "webgpu" === fe;
        if (Zn = (0, oQ.g)(GQ ? Ie : null, GQ && null !== (ne = null === (re = An) || void 0 === re ? void 0 : re.pagePreviews().Uw) && void 0 !== ne ? ne : null, pQ, nK), sr) return null;
        if (Ve.reserveAtJoin((0, wa.r)(null !== be && void 0 !== be ? be : fl.i)), Ie.isStopped) return null;
        const FQ = function() {
            const ee = (0, Va.g)();
            return null === ee ? null : new ua(ee)
          }(),
          gQ = ee => {
            var Qe, je;
            if (nY = performance.now(), YY = !1, null !== FQ && void 0 !== FQ && FQ.skips(ee, NK())) requestAnimationFrame(gQ);
            else {
              if (null === (Qe = Kr) || void 0 === Qe || Qe.animationFrame(ee), null !== or) try {
                or.animationFrame(ee)
              } catch (Me) {
                PK(Me)
              }
              if (function(ee, Qe) {
                  return Qe && !sr && !KY && CK() && WK() && ee.framePaces(performance.now())
                }(Ie, yr)) {
                var le;
                if (Fr.animationFrame(nY, "paced", yr), Ie.writePendingInput(), (0, de.h)(ee, FK), fK(!1, ee), null !== or) try {
                  or.framePaced()
                } catch (Me) {
                  PK(Me)
                }
                return null === (le = Kr) || void 0 === le || le.afterAnimationFrame(ee, "paced", nY), void requestAnimationFrame(gQ)
              }
              GK(Ie, yr, "budget") && (Fr.animationFrame(nY, Ie.lastFrameKind, yr), (0, oj.h)(Ie.lastFrameKind) && WK() && (0, de.h)(ee, FK), fK(yr && Lr, ee), Tr.frame(Ie.lastFrameKind, yr && WK(), ee), Jr.frame(Ie.lastFrameKind, yr && WK()), (0, oj.d)(Ie.lastFrameKind) && Rj.C.drew(), XK(Ie), Ve.afterFrame(), null === (je = Kr) || void 0 === je || je.afterAnimationFrame(ee, Ie.lastFrameKind, nY), requestAnimationFrame(gQ))
            }
          },
          BQ = () => {
            requestAnimationFrame(gQ), Ie.warmBeforeJoin((0, VM.e)(null), Ql.n.Home)
          };
        ! function(ee, Qe) {
          return function(ee, Qe, je) {
            return "after_answer" === je && ee && "webgpu" !== Qe
          }(ee, Qe, xQ.e.wasm_boot_after_matchmake_v1)
        }(Cr, fe) ? BQ(): (0, XQ.f)(Mn).then((() => {
          sr || Ie.isStopped || BQ()
        }));
        return function(ee) {
          if (ee.has("inputLog") && (0, WM.i)((ee => {
              let {
                action: Qe,
                down: je,
                press: le
              } = ee;
              console.info(`${yM} input ${Qe} ${je?"down":"up"} press ${le} at ${performance.now().toFixed(1)}`)
            })), ee.has("inputDump")) {
            const ee = [];
            HM = ee, Object.assign(window, {
              bloxdInputDump: () => ee.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search)), Hn = function(ee) {
          let Qe = null;
          const je = () => {
              null !== Qe && (clearInterval(Qe), Qe = null)
            },
            le = () => {
              document.hidden ? Qe ??= setInterval((() => {
                ni(ee) || je()
              }), en) : je()
            };
          return document.addEventListener("visibilitychange", le), le(), () => {
            je(), document.removeEventListener("visibilitychange", le)
          }
        }(Ie), Ie
      }(Qe).then((ee => {
        var Qe;
        (le(cn), Fn(null !== ee), null !== ee && (Se = performance.now()), hn(ee), null === ee) ? null === (Qe = An) || void 0 === Qe || Qe.pagePreviews().endSession(null === (0, qQ.w)()): QY("booted")
      }), (ee => {
        le(cn), Fn(!1), hn(null), dK({
          site: sR,
          error: ee,
          header: null
        }, cn)
      }))
    }

    function Vr() {
      const ee = vn;
      null !== ee && dr().then((Qe => {
        let {
          pageBuiltInAnimationPack: je
        } = Qe;
        je().provide(ee)
      }), (ee => {
        console.warn(`${yR} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ee)
      }))
    }
    const ur = new class {
      constructor(ee) {
        this.deps = ee, this.latest = 0, this.held = null
      }
      apply(ee, Qe) {
        return this.load(ee, Qe, 0)
      }
      async load(ee, Qe, je) {
        var le;
        const Me = ++this.latest,
          ae = this.deps.compiler;
        if (void 0 === Qe || null === Qe || "object" !== typeof Qe || 0 === Object.keys(Qe).length || null === ae) return this.drop(ee), !1;
        if ((null === (le = this.held) || void 0 === le ? void 0 : le.module) === ee && (0, xj.re)(this.held.files, Qe)) return !1;
        try {
          const [je, le] = await Promise.all([ae(), this.deps.builtIns()]);
          if (Me !== this.latest) return !1;
          const Re = await je(Qe, Zj, {
            builtIns: le
          });
          if (Me !== this.latest) return !1;
          const ne = this.call(ee, Re);
          if (void 0 === ne) throw new uj("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: ee,
              files: Qe
            },
            function(ee) {
              for (let Qe = 0; Qe + 2 < ee.length; Qe += 3) {
                ("error" === ee[Qe] ? console.error : console.warn)(`Animation for the texture pack: ${ee[Qe+1]}: ${ee[Qe+2]}`)
              }
            }(ne), !0
        } catch (ne) {
          var Re;
          if (Me !== this.latest) return !1;
          this.drop(ee), 0 === je && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", ne);
          const le = (null !== (Re = this.deps.retryAfterMs) && void 0 !== Re ? Re : Vj)[je];
          return void 0 === le || ne instanceof uj || (0, Ej.e)(ee) || setTimeout((() => {
            Me === this.latest && this.load(ee, Qe, je + 1)
          }), le), !1
        }
      }
      call(ee, Qe) {
        try {
          return ee.gRe(Qe)
        } catch (je) {
          throw (0, Ej.f)(ee, je), je
        }
      }
      clear(ee) {
        this.latest++, this.drop(ee)
      }
      drop(ee) {
        const Qe = this.held;
        if (this.held = null, (null === Qe || void 0 === Qe ? void 0 : Qe.module) === ee && !(0, Ej.e)(ee)) try {
          this.call(ee, null)
        } catch {}
      }
    }({
      compiler: dj.e,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: ee
        } = await dr();
        return ee().whenSet()
      },
      warn: nK
    });
    async function Zr(ee, Qe) {
      let le = !1;
      await Dr({
        matchmake: async () => {
          const {
            guestJoinTarget: Me,
            guestJoinWithPack: ae
          } = await je.e(139).then((() => je(58352)));
          return le ? Me(ee, Qe, oK()) : (le = !0, ae(ee, Qe, (Qe => KK(ee, Qe)), oK))
        },
        onFailure: ee => {
          (0, cl.showJoinFailure)(ee, cn)
        },
        rejoin: vo,
        invalidateTrafficCode: So
      })
    }
    async function Dr(ee) {
      let {
        matchmake: Qe,
        onFailure: je,
        rejoin: Me,
        invalidateTrafficCode: ae,
        pageReady: Re,
        signal: ne
      } = ee;
      const Ye = () => !0 === (null === ne || void 0 === ne ? void 0 : ne.aborted);
      let re;
      const oe = ta.b.rejoinHold();
      GY = null, (0, zl.f)();
      const Ke = (0, gl.cb)("wasm", ZK);
      let ie = !1,
        Ae = performance.now();
      try {
        if (!await gn) return {
          kind: "stopped"
        };
        if (Ye()) return {
          kind: "sj"
        };
        kr().catch((() => {}));
        let ee = await Qe();
        var fe, Ne;
        if (Ae = performance.now(), !Ye()) uK(null !== (fe = null === (Ne = ee.target.session) || void 0 === Ne ? void 0 : Ne.gameNameWithVariation) && void 0 !== fe ? fe : null);
        const je = () => performance.now() - ee.matchedAt <= ee.freshMs,
          le = Qo(ee.target).catch((() => {}));
        je() && !Ye() && (re = new aa(ee.target, {
          signal: ne
        }));
        const ae = performance.now();
        let oe = () => {};
        Ye() || (oe = function(ee, Qe) {
          Ue(), ee || ge || null !== Fe && "ok" !== Fe || (ge = !0, (0, we.M)("wasm_boot_wait", performance.now(), `${Ge}:${Qe()}:${(0,Pe.r)()}`)), te++;
          let je = !1;
          return () => {
            je || (je = !0, te--)
          }
        }(Sn, JQ.d), null === ne || void 0 === ne || ne.addEventListener("abort", oe, {
          once: !0
        }));
        const Ke = await Gn;
        if (oe(), null === ne || void 0 === ne || ne.removeEventListener("abort", oe), null === Ke) return {
          kind: "stopped"
        };
        var Be;
        if (function(ee) {
            var Qe, je;
            if (me.e.markGameEngineConstructed(), he) return;
            he = !0;
            const le = Math.max(ee, null !== (Qe = ce) && void 0 !== Qe ? Qe : ee);
            (0, pe.g)("ready", Math.max(0, (null !== (je = ve) && void 0 !== je ? je : le) - le) / 1e3)
          }(ae), Ye() || (null !== ve && null !== Se ? (0, we.M)("wasm_core_ready", Se) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ee.target.session && qn(ee.target.session.gameNameWithVariation)), await le, !je() && !Ye()) null === (Be = re) || void 0 === Be || Be.rematched(), ee = await Qe(), Ae = performance.now();
        if (Ye()) return {
          kind: "sj"
        };
        const ze = await async function(ee) {
          var Qe, je, le;
          let {
            signal: Me,
            rejoin: ae = null,
            early: Re,
            pageReady: ne
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== Me && void 0 !== Me && Me.aborted) throw new DOMException("the join was left", "AbortError");
          const Ye = (re = IY, oe = performance.now(), null !== re && oe - re < XM);
          var re, oe;
          IY = null;
          const Ke = new AbortController,
            ie = null !== (Qe = null === (je = ee.session) || void 0 === je ? void 0 : je.gameNameWithVariation) && void 0 !== Qe ? Qe : null;
          uK(ie), Ro({
            controller: Ke,
            game: ie
          }), HY = null, null === (le = kY) || void 0 === le || le.abort(), kY = null, XY = !1, xY = null, EY.clear();
          const Ae = () => {
            (0, ZQ.l)(Ke, (0, ZQ.g)(Me))
          };
          null === Me || void 0 === Me || Me.addEventListener("abort", Ae, {
            once: !0
          });
          try {
            var fe, Ne, Pe, me, pe, ce, ve;
            const Qe = await Gn;
            if (null === Qe || Qe.isStopped || sr) throw new Error("no core is running to join a game with");
            if (Qe.warmBeforeJoin((0, VM.e)(null !== (fe = null === (Ne = ee.session) || void 0 === Ne ? void 0 : Ne.gameNameWithVariation) && void 0 !== fe ? fe : null), Ql.n.Play), ee.session && null !== Zn) {
              const Qe = await Mo(Zn.join(ee.session.gameNameWithVariation), Ke.signal);
              if ((0, Zl.v)("webgpuloss")) {
                const je = ee.session.gameNameWithVariation,
                  le = Zn.couldntRunInJoinedGame();
                (0, aR.e)((ee => ee.noteWasmJoin(je, Qe, le)))
              }
              if (null !== Qe) throw new oQ.c(Qe)
            } else null !== Zn && await Mo(Zn.joinWithoutGame(), Ke.signal);
            const [, , , {
              joinRoom: je
            }] = await Mo(Promise.all([(0, ke.l)(Qe), Qo(ee), null === ne || void 0 === ne ? void 0 : ne(), kr()]), Ke.signal), le = ee.session, Me = le ? {
              ...Fo,
              attachSocket: Qe => {
                const je = Uo(Qe, ee.endpoint);
                var Me;
                null !== je && (tY = {
                  conn: je,
                  info: le
                }, null === (Me = BY) || void 0 === Me || Me(le.playerDbId));
                return je
              }
            } : Fo, re = await je(Me, ee, {
              signal: Ke.signal,
              early: Re
            }).catch((ee => {
              throw function(ee) {
                if (!(ee instanceof QQ.d)) return ee;
                if ("roomError" === ee.stage && null !== xY) return eo(new QQ.d(ee.message, ee.stage, ee.code, xY), ee);
                const Qe = "closed" === ee.stage && null !== sY ? EY.get(sY.conn) : void 0;
                return void 0 === Qe ? ee : eo(new QQ.d(ee.message, ee.stage, Qe.code, null, ee.socketOpened), ee)
              }(ee)
            }));
            if (hY !== Ke) throw re.leave(), new DOMException("the join was left", "AbortError");
            io(re), null === (Pe = Jn) || void 0 === Pe || Pe.newGame();
            const oe = function(ee, Qe) {
              var je, le;
              const {
                session: Me
              } = ee, ae = void 0 === Me ? ee.joinOptions.lobbyName : Me.lobbyName;
              return {
                endpoint: ee.endpoint,
                game: null !== (je = null === Me || void 0 === Me ? void 0 : Me.gameNameWithVariation) && void 0 !== je ? je : ee.roomName,
                lobby: String(null !== ae && void 0 !== ae ? ae : null),
                sessionId: Qe,
                postCookies: null !== (le = ee.postCookies) && void 0 !== le ? le : null
              }
            }(ee, re.seat.sessionId);
            SY.set(re, oe), ja(oe);
            const ie = performance.now(),
              Ae = {
                conn: re.conn,
                rejoin: ae,
                game: null !== (me = null === (pe = ee.session) || void 0 === pe ? void 0 : pe.gameNameWithVariation) && void 0 !== me ? me : "",
                joinedAt: ie,
                rejoinedAt: Ye ? ie : null,
                overflow: null
              };
            zY = Ae,
              function(ee, Qe) {
                so();
                const je = {
                  endpoint: Qe,
                  roomId: ee.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new il({
                    reconnect: (ee, Qe, le) => async function(ee, Qe, je, le) {
                      const {
                        roomId: Me,
                        roomToken: ae
                      } = ko(ee, Qe), Re = fn;
                      if (null === Re || Re.isStopped || sr) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: ne
                      } = await Mo(kr(), je), Ye = {
                        ...Fo,
                        attachSocket: Qe => LY !== ee || 0 === ee.heldConn ? (Qe.close(), null) : Uo(Qe, ee.endpoint, !0)
                      };
                      return ne(Ye, ee.endpoint, Me, ae, {
                        signal: je,
                        onAttached: le
                      })
                    }(je, ee, Qe, le),
                    releaseSeat: ee => {
                      !async function(ee, Qe) {
                        const {
                          roomId: je,
                          roomToken: le
                        } = ko(ee, Qe);
                        try {
                          const {
                            leaveHeldSeat: Qe
                          } = await kr();
                          await Qe(ee.endpoint, je, le)
                        } catch (Me) {
                          console.warn(`${yR} the held seat of a game left while it reconnected couldn't be released`, Me)
                        }
                      }(je, ee)
                    },
                    isLive: () => LY === je && null !== zY && !sr,
                    zC: ee => {
                      yY = ee, Ho()
                    },
                    onReconnected: ee => {
                      ! function(ee) {
                        const Qe = vY;
                        if (null !== Qe && Qe !== ee) {
                          const je = SY.get(Qe);
                          void 0 !== je && SY.set(ee, je), tr === Qe && (tr = ee),
                            function(ee, Qe) {
                              vj === ee && (vj = Qe)
                            }(Qe, ee), Qe.detach()
                        }
                        io(ee)
                      }(ee)
                    },
                    onGaveUp: (ee, Qe) => {
                      ! function(ee, Qe, je) {
                        var le, Me;
                        console.warn(`${yR} gave up reconnecting (${je.reason}, ${je.attempts} attempts)`, je.lastError), (0, cl.reportReconnectGaveUp)(je, cn);
                        const ae = null !== (le = null === (Me = zY) || void 0 === Me ? void 0 : Me.rejoin) && void 0 !== le ? le : null;
                        bo(ee, "gaveUp"), wo();
                        const Re = {
                          code: ee.dropCode,
                          name: null,
                          reason: VR,
                          canReconnect: !Qe,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        Go(Re, Qe ? null : ae, !1, {
                          reasonKey: uR,
                          canPlayAgain: Qe
                        })
                      }(je, ee, Qe)
                    }
                  })
                };
                LY = je, null !== TY && TY.conn === ee.conn && je.resume.onInitialInfo(TY)
              }(re, ee.endpoint), performance.mark(Xa.g), null === (ce = Ar) || void 0 === ce || ce.joined(), null === (ve = wr) || void 0 === ve || ve.joined(), (0, we.M)("wasm_joined", ie), Qe.warmBeforeJoin(new Uint32Array, Ql.n.Joined), setTimeout((() => {
                vY === re && (0, we.s)()
              }), 0), Vr(), console.info(`${yR} joined ${ee.roomName} as ${re.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const Se = HY;
            HY = null, null !== Se && Po(Ae, Se.mask, Se.frames);
            const he = EY.get(re.conn);
            return EY.clear(), void 0 !== he && (io(null), ho(re.conn, he.code, he.reason)), re
          } finally {
            var Se;
            null === Me || void 0 === Me || Me.removeEventListener("abort", Ae), hY === Ke && Ko(vY, null), (null === (Se = sY) || void 0 === Se ? void 0 : Se.join) === Ke && (sY = null)
          }
        }(ee.target, {
          signal: ne,
          rejoin: Me(ee.target),
          early: re,
          pageReady: Re
        });
        return ie = !0, {
          kind: "joined",
          game: ze
        }
      } catch (Le) {
        if (Le instanceof DOMException && "AbortError" === Le.name || Ye()) return {
          kind: "sj"
        };
        if (sr) return {
          kind: "stopped"
        };
        if (XY && (XY = !1, await ae().catch((ee => {
            console.warn(`${yR} the cached traffic code could not be dropped`, ee)
          }))), null === await Gn) return {
          kind: "stopped"
        };
        if (Le instanceof oQ.c) return je(Le, performance.now() - Ae), {
          kind: "failed",
          error: Le,
          reloading: !1
        };
        const ee = Le instanceof QQ.d && Le.code === le.e.outdatedVersion.code,
          Qe = () => null === vY,
          Me = await ri({
            site: cl.JOIN_SITE,
            error: Le,
            outdated: ee
          }, (() => {
            je(Le, performance.now() - Ae)
          }), {
            stillWanted: Qe
          });
        return {
          kind: "failed",
          error: Le,
          reloading: Me
        }
      } finally {
        var ze;
        ie || Ke.end(), ta.b.releaseHold(oe);
        const ee = null === (ze = re) || void 0 === ze ? void 0 : ze.release();
        ee && (0, cl.reportUnusedSeat)(ee, cn)
      }
    }

    function eo(ee, Qe) {
      return ee.stack = Qe.stack, ee
    }

    function Qo(ee) {
      return ee.session ? Un.forJoin(ee.session.gameNameWithVariation) : Promise.resolve()
    }

    function jo(ee, Qe) {
      Un.ahead(ee, Qe)
    }

    function Mo(ee, Qe) {
      return (0, ZQ.w)(Qe), new Promise(((je, le) => {
        const Me = () => {
          le((0, ZQ.g)(Qe))
        };
        Qe.addEventListener("abort", Me, {
          once: !0
        }), ee.then((ee => {
          Qe.removeEventListener("abort", Me), je(ee)
        }), (ee => {
          Qe.removeEventListener("abort", Me), le(ee)
        }))
      }))
    }

    function ao() {
      Ro(null)
    }

    function Ro(ee) {
      var Qe, je, le, Me;
      (BK(null === ee ? "left" : "replaced"), null === (Qe = wr) || void 0 === Qe || Qe.left(), function() {
        const ee = LY;
        null !== ee && bo(ee, "left")
      }(), null === Bn || Bn.left) || (Bn.left = !0, null === (Me = (0, ke.k)()) || void 0 === Me || Me.socketLeft(), (0, ie.t)({
        websocketUrl: null
      }));
      hY && (0, ZQ.l)(hY, new DOMException("the join was left", "AbortError")), wo(null !== ee), null === (je = Zn) || void 0 === je || je.leave();
      const ae = vY;
      null !== ee && ta.b.setGame(ee.game), Ko(null, null !== (le = null === ee || void 0 === ee ? void 0 : ee.controller) && void 0 !== le ? le : null), null === ae || void 0 === ae || ae.leave(), null === ee && (ro = !0, oo()), Ao(0), (0, OQ.f)()
    }

    function no() {
      return null !== fn && 0 !== (fn.headerWord(Ij.E.LoadSteps) & Ij.Q.PlayerBound) && CK() && !Tr.isShown()
    }

    function Yo() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Qe = performance.now();
      return (0, al.f)(ee, Qe - bY, Qe - dY)
    }
    let ro = !1;

    function oo() {
      const ee = fn;
      !ro || KY || yr || (ro = !1, sr || null === ee || ee.isStopped || ee.releaseLeftGame())
    }

    function Ko(ee, Qe) {
      null !== Qe && Qe !== hY && (Ur = document.hidden), null === ee ? qr.end() : null === vY && qr.join(no), vY = ee, hY = Qe, Br.joined(ee), null === vY && null === hY || (ro = !1), null === vY && null === hY && ta.b.setGame(void 0)
    }

    function io(ee) {
      Ko(ee, hY)
    }

    function Ao(ee) {
      const Qe = fn;
      return null !== an && !sr && null !== Qe && !Qe.isStopped && (!!an(QQ.f, 0, (0, QQ.z)(ee)) && (wY = !0, 0 === ee || KY || GK(Qe, !1, "all"), !0))
    }

    function wo() {
      var ee, Qe;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, gl.h)();
      const je = null !== (ee = null === (Qe = zY) || void 0 === Qe ? void 0 : Qe.overflow) && void 0 !== ee ? ee : null;
      zY = null, null !== je && (0, cl.reportEventOverflow)(je, cn)
    }

    function fo() {
      null !== vY || null !== hY ? ao() : qo()
    }

    function No(ee, Qe) {
      console.warn(`${yR} the event buffer refused records in ${Qe} frames (categories ${ee})`), sr || (null !== zY ? Po(zY, ee, Qe) : null !== hY && function(ee, Qe, je) {
        var le;
        const Me = function(ee, Qe) {
          return null === ee ? "drop" : ee.activated ? "keep" : 0 !== (Qe & Ij.z.NetSession) ? "fail" : "drop"
        }((null === (le = sY) || void 0 === le ? void 0 : le.join) === ee ? sY : null, Qe);
        "keep" === Me ? HY = {
          mask: Qe,
          frames: je
        } : "fail" === Me && (0, ZQ.l)(ee, new Error("the join's net session was lost to an event overflow"))
      }(hY, ee, Qe))
    }

    function Po(ee, Qe, je) {
      const le = ee.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      le.frames += je, le.acks++, le.mask |= Qe;
      const Me = function(ee, Qe, je) {
        if (0 === (ee & Ij.z.NetSession)) return "none";
        const le = null !== Qe.rejoinedAt && je - Qe.rejoinedAt < xM;
        return null === Qe.rejoin || le ? "fail" : "rejoin"
      }(Qe, ee, performance.now());
      "none" !== Me && queueMicrotask((() => {
        if (zY !== ee) return;
        const Qe = "rejoin" === Me && Yo();
        le.outcome = Qe ? "rejoined" : "failed", Go(function(ee, Qe) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: ee,
            automaticallyReconnect: Qe,
            requiresRefresh: !1
          }
        }(null !== ee.rejoin, Qe), ee.rejoin, Qe), ao(), Qe && (IY = performance.now())
      }))
    }

    function mo() {
      Cr && function(ee, Qe) {
        let {
          mesh: je,
          worldgen: le,
          modelPool: Me
        } = ee;
        "landingPage" === Qe ? (null === je || void 0 === je || je.stopWorkers(), null === le || void 0 === le || le.stopWorker(), null === Me || void 0 === Me || Me.stopWorkers()) : ((0, iQ.g)(Qe) || "inGame" === Qe) && (null === je || void 0 === je || je.restartWorkers(), null === Me || void 0 === Me || Me.startWorkers())
      }({
        mesh: Jn,
        worldgen: Ln,
        modelPool: kn
      }, iQ.d.get("gameState"))
    }

    function po(ee) {
      yr = ee, Ir && co(Ir, ee), oo()
    }

    function co(ee, Qe) {
      ee.style.visibility = Qe ? "visible" : "hidden"
    }

    function vo(ee) {
      var Qe;
      const je = ee.roomName,
        le = null !== (Qe = ee.joinOptions.lobbyName) && void 0 !== Qe ? Qe : null;
      return () => {
        Zr(je, le)
      }
    }

    function So() {
      return je.e(139).then((() => je(58352))).then((ee => {
        let {
          invalidateGuestTrafficCode: Qe
        } = ee;
        return Qe()
      })).catch((ee => {
        console.warn(`${yR} the cached traffic code could not be dropped`, ee)
      }))
    }

    function ho(ee, Qe, je) {
      var Me, ae, Re;
      let ne = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (sr) return;
      if ((null === (Me = zY) || void 0 === Me ? void 0 : Me.conn) !== ee) return void(null !== hY && EY.set(ee, {
        code: Qe,
        reason: je
      }));
      BK("lost");
      const Ye = (null === (ae = tr) || void 0 === ae ? void 0 : ae.conn) !== ee,
        {
          rejoin: re,
          game: oe,
          joinedAt: Ke
        } = zY;
      wo(), so();
      const ie = (0, eQ.f)(Qe, (0, uM.h)(ee));
      if (console.info(`${yR} the game's connection closed with code ${Qe} (${null!==(Re=ie.name)&&void 0!==Re?Re:"unrecognised"})`), Qe === le.e.gameOrPluginKick.code || ne || (0, cl.reportDisconnect)(ie, cn, {
          closeReason: je,
          sinceJoinedMs: performance.now() - Ke,
          game: oe
        }), ie.requiresRefresh) {
        const ee = "outdatedVersion" === ie.name,
          je = new Error(`the game's connection closed with code ${Qe}`),
          le = () => null === zY && null === hY;
        return void ri({
          site: cl.JOIN_SITE,
          error: je,
          outdated: ee
        }, (() => {
          le() && Go(ie, null, !1)
        }), {
          stillWanted: le
        })
      }
      const Ae = ie.canReconnect ? re : null,
        we = null !== Ae && (ie.automaticallyReconnect || Ye && Ur && "inactivity" === ie.name) && Yo(Qe);
      Go(ie, Ae, we)
    }

    function Go(ee, Qe, je) {
      var Me;
      let ae = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (Hr) return;
      ta.b.unwantedLeave(je && null !== Qe && 0 === OY.size), null === (Me = kY) || void 0 === Me || Me.abort();
      const Re = new AbortController;
      kY = Re;
      const ne = null === Qe ? null : () => {
        Re.signal.aborted || (Re.abort(), Qe())
      };
      if (je && null !== ne) {
        const Qe = ee.code === le.e.roomOutOfMemory.code;
        bY = performance.now(), Qe && (dY = bY);
        const je = new hj.c(al.b, (() => {
          bY = performance.now(), Qe && (dY = bY), ne()
        }));
        Re.signal.addEventListener("abort", (() => {
          je.stop()
        }))
      }
      const Ye = {
        code: ee.code,
        name: ee.name,
        reason: ee.reason,
        reasonKey: ae.reasonKey,
        reconnect: ne,
        reconnecting: je,
        requiresRefresh: ee.requiresRefresh,
        canPlayAgain: ae.canPlayAgain
      };
      if (OY.size > 0)
        for (const le of [...OY]) try {
          le(Ye)
        } catch (re) {
          console.error(`${yR} an unwanted-leave listener threw`, re)
        } else tQ((0, hQ.j)(ee, null !== ne, je), Re.signal).then((Qe => {
          Qe && (null !== ne ? ne() : ee.requiresRefresh && (0, KQ.k)())
        }))
    }
    const Fo = {
      attachSocket: ee => Uo(ee),
      onConnection: ee => (VY.add(ee), () => {
        VY.delete(ee)
      }),
      sendRaw: (ee, Qe) => {
        const je = Bn;
        return null !== je && je.conn === ee && HK(je, Qe)
      },
      leaveRoom: Ao,
      closeSocket: ee => {
        var Qe;
        (null === (Qe = Bn) || void 0 === Qe ? void 0 : Qe.conn) === ee && qo()
      },
      flushNet: Jo
    };

    function go(ee) {
      var Qe;
      let {
        aux: je,
        payload: le
      } = ee;
      null === (Qe = fn) || void 0 === Qe || Qe.queueOptions(je, le)
    }

    function to(ee, Qe) {
      go(function(ee, Qe) {
        return ka = ee ? {
          preventMovement: Qe
        } : null, ee ? Oa(Qe) : {
          aux: yj.fc.AdEnd,
          payload: da
        }
      }(ee, Qe))
    }

    function Bo(ee) {
      var Qe;
      mY = ee, null === (Qe = fn) || void 0 === Qe || Qe.setUiPrefs(ee)
    }

    function zo(ee, Qe) {
      pn.setMaster(ee, Qe)
    }

    function Lo(ee) {
      var Qe;
      pY = ee, null === (Qe = fn) || void 0 === Qe || Qe.setEnvPrefs(ee)
    }

    function To(ee) {
      var Qe;
      cY = ee, null === (Qe = fn) || void 0 === Qe || Qe.setLookPrefs(ee)
    }

    function Uo(ee) {
      var Qe;
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(ee.url).origin,
        le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (ee.readyState === WebSocket.CLOSING || ee.readyState === WebSocket.CLOSED) return console.warn(`${yR} a closing or closed socket can't be attached`), null;
      const Me = fn;
      if (!Me || Me.isStopped) return console.warn(`${yR} no core is running to attach a socket to`), ee.close(), null;
      if (null === (0, ke.k)()) return console.warn(`${yR} the game has not started to attach a socket to`), ee.close(), null;
      if (lY > yj.w) return console.warn(`${yR} this core has attached all the sockets it can; reload to play on`), ee.close(), null;
      if (wY && !KY && (GK(Me, !1, "all"), Me.isStopped || sr)) return ee.close(), null;
      qo();
      const ae = lY++;
      if (!Eo(Me, "open", ae, le ? yj.bc.Resume : 0)) return ee.close(), null;
      le || kQ.e.reset(), sY = null === hY ? null : {
        join: hY,
        conn: ae,
        activated: !1
      }, ee.binaryType = "arraybuffer";
      const Re = new Al.e((() => {
          ! function(ee, Qe) {
            if (Bn !== Qe || ee.isStopped || null === yo(Qe, xR)) return;
            Qe.detach(), Bn = null, Co(ee, Qe, xR, "", !0), Qe.ws.close()
          }(Me, ne)
        })),
        ne = {
          ws: ee,
          conn: ae,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: le,
          token: null,
          detach: () => {
            Re.dispose(), ee.removeEventListener("message", Ye), ee.removeEventListener("open", re), ee.removeEventListener("close", oe)
          }
        },
        Ye = ee => {
          if (ee.data instanceof ArrayBuffer) {
            var Qe;
            const je = new Uint8Array(ee.data);
            Re.heard(), ne.token = null !== (Qe = (0, wl.d)(je)) && void 0 !== Qe ? Qe : ne.token,
              function(ee, Qe, je) {
                Qi(ee, (() => {
                  ee.rings.net.writeFrame(Qe, je) || ee.crash(Ql.v, `a socket frame of ${je.byteLength} bytes did not fit the net-in ring`)
                }));
                const le = ee.rings.net.cursor >= XR;
                !Ri() && (le || ee.netWrittenSinceFrame >= OR) && GK(ee, !1, document.hidden ? "all" : "budget");
                Yi(ee)
              }(Me, ae, je)
          }
        },
        re = () => {
          le || (0, we.M)("wasm_socket_open", performance.now());
          for (const Qe of ne.pending.splice(0)) ee.send(Qe);
          ne.pendingBytes = 0
        },
        oe = ee => {
          if (Bn === ne && Me.rings.net.cursor > 0 && GK(Me, !1, "all"), Bn === ne) {
            if (ne.detach(), Bn = null, Co(Me, ne, ee.code, ee.reason) || Wo(Me, ne)) return;
            Eo(Me, "close", ae), Io(ae, ne.left), ho(ae, ee.code, ee.reason)
          }
        };
      return ee.addEventListener("message", Ye), ee.addEventListener("open", re), ee.addEventListener("close", oe), Bn = ne, null === (Qe = (0, ke.k)()) || void 0 === Qe || Qe.socketAttached(ae), (0, ie.t)({
        websocketUrl: je
      }), ae
    }

    function qo() {
      const ee = Bn;
      if (!ee) return;
      const Qe = fn,
        je = ee.resume;
      je && (Jo(), Bn !== ee) || (Bn = null, ee.detach(), ee.ws.close(), null !== Qe && (Wo(Qe, ee) || je && Co(Qe, ee, ER)) || (null !== Qe && Eo(Qe, "close", ee.conn), Io(ee.conn, ee.left)))
    }

    function Jo() {
      const ee = fn;
      null !== ee && !ee.isStopped && !sr && !KY && ee.rings.net.cursor > 0 && GK(ee, !1, "all")
    }

    function Wo(ee, Qe) {
      var je;
      if (!Qe.resume) return !1;
      const le = LY;
      return null !== le && null !== Qe.token && "" !== Qe.token && (le.pendingHold = {
        conn: Qe.conn,
        token: `${le.roomId}:${Qe.token}`
      }), Eo(ee, "close", Qe.conn), null === (je = (0, ke.k)()) || void 0 === je || je.socketDetached(Qe.conn), !0
    }

    function Co(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const ae = yo(Qe, je);
      if (null === ae) return !1;
      const {
        held: Re,
        token: ne,
        game: Ye,
        joinedAt: re
      } = ae;
      if (!Eo(ee, "close", Qe.conn, yj.B.Held)) return !0;
      console.warn(`${yR} the game's connection ${Me?"went silent":`dropped with code ${je}`}, holding it`);
      const oe = {
        closeReason: le,
        sinceJoinedMs: performance.now() - re,
        game: Ye
      };
      return (0, cl.reportDisconnect)((0, eQ.f)(je), cn, oe, Me ? "silent" : void 0), Re.heldConn = Qe.conn, Re.dropCode = je, Re.pendingHold = {
        conn: Qe.conn,
        token: `${Re.roomId}:${ne}`
      }, KY || GK(ee, !1, "all"), !0
    }

    function yo(ee, Qe) {
      const je = LY,
        Me = zY,
        ae = ee.token;
      return null === je || null === Me || sr || ee.left || Me.conn !== ee.conn || null === ae || "" === ae ? null : (0, le.k)(Qe) && je.resume.canHoldSeat() ? {
        held: je,
        token: ae,
        game: Me.game,
        joinedAt: Me.joinedAt
      } : null
    }

    function Io(ee, Qe) {
      var je;
      null === (je = (0, ke.k)()) || void 0 === je || je.closeGame(ee), (0, ba.c)().close(ee), Qe || (0, ie.t)({
        websocketUrl: null
      })
    }

    function Ho() {
      const ee = yY;
      if (null === ee) return;
      const Qe = (0, ke.k)();
      sr || null === Qe || Qe.zC(ee) ? yY = null : performance.now() - fY.pause >= DR && (fY.pause = performance.now(), console.warn(`${yR} the cmd ring had no room for SetPaused(${ee}): written before the next frame`))
    }

    function so() {
      const ee = LY;
      LY = null, null === ee || void 0 === ee || ee.resume.dispose()
    }

    function bo(ee, Qe) {
      var je, le;
      const {
        heldConn: Me
      } = ee, ae = ee.resume.resumingConn;
      ee.heldConn = 0, ee.pendingHold = null, LY === ee && (LY = null), "left" === Qe ? ee.resume.leave() : ee.resume.dispose(), 0 === CY || (null === (je = Bn) || void 0 === je ? void 0 : je.conn) !== CY || "left" === Qe && (null === (le = vY) || void 0 === le ? void 0 : le.conn) === CY || xo(CY), "gaveUp" === Qe && 0 !== ae && xo(ae), 0 !== Me && "refused" !== Qe && (console.info(`${yR} the game held through its drop ${"left"===Qe?"was left":"is given up"}`), null === fn || fn.isStopped || Eo(fn, "close", Me), Io(Me, !1))
    }

    function ko(ee, Qe) {
      const je = Qe.indexOf(":");
      return {
        roomId: je < 0 ? ee.roomId : Qe.slice(0, je),
        roomToken: Qe.slice(je + 1)
      }
    }

    function Oo(ee) {
      (0, Nj.logClientMeasurement)("join_preload", ee, {
        client: "wasm"
      })
    }

    function Xo(ee) {
      var Qe;
      TY = ee;
      const je = ee.replayOffer && WY !== ee.conn;
      JY = je ? ee.conn : 0, UY = je || qY.has(ee.conn) ? 0 : ee.conn, qe.admitted(), ee.conn === CY && (CY = 0);
      const le = LY;
      null !== le && (null === (Qe = zY) || void 0 === Qe ? void 0 : Qe.conn) === ee.conn && le.resume.onInitialInfo(ee)
    }

    function xo(ee) {
      var Qe;
      const je = Bn;
      (null === je || void 0 === je ? void 0 : je.conn) === ee && (je.left = !0, null === (Qe = (0, ke.k)()) || void 0 === Qe || Qe.socketLeft(), (0, ie.t)({
        websocketUrl: null
      }), Ao(ee) ? setTimeout((() => {
        Bn === je && qo()
      }), QQ.e) : qo())
    }

    function Eo(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Me = !1;
      return Qi(ee, (() => {
        const {
          net: ae
        } = ee.rings;
        Me = "open" === Qe ? ae.writeOpen(je, le) : ae.writeClose(je, le), Me || ee.crash(Ql.v, `a socket ${Qe} did not fit the net-in ring`)
      })), Me
    }

    function Vo(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Me = "noContext" === Qe ? "noContext" : "blockedAfterLoss" === Qe ? "graphicsLost" : ee;
      (0, cl.showUnsupported)(Me, "unsupported", je, {
        ...le,
        decline: Qe
      })
    }
    const uo = 1500;

    function Zo(ee) {
      return (0, Dj.m)(ee) && (0, Dj.q)(ee)
    }
    const Do = "wasmNoContextWaited";

    function eK(ee, Qe) {
      const je = (0, Dj.q)(ee),
        le = je ? (0, Dj.vb)() : "",
        Me = Qe || (0, Dj.kb)(le) ? "blockedAfterLoss" : je ? "noContext" : "unsupported",
        ae = `No WebGPU or WebGL2, and WebGL1 lacks ${ee.missing.join(", ")}`;
      return {
        decline: Me,
        detail: "" === le ? ae : `${ae}; ${le}`,
        details: {
          missing: ee.missing.join(",")
        },
        retries: "unsupported" !== Me && Cr
      }
    }

    function QK(ee) {
      console.warn(`${yR} ${ee}: reloading once more onto the wasm client`), (0, Ca.t)(), (0, cl.flushCrashReports)(KQ.d).then(KQ.k, KQ.k)
    }

    function jK() {
      return Cr && "address" !== sQ.l.reason
    }

    function lK(ee, Qe, je, le) {
      return jr(ee, Qe, je, le)
    }

    function MK() {
      null === ar || null === fn || fn.isStopped || sr || null !== Xn || null === an || (Xn = ar(an, nK, YK().follow))
    }

    function aK() {
      var ee, Qe, je;
      return null !== (ee = null === (Qe = Pn) || void 0 === Qe || null === (je = Qe.textures) || void 0 === je ? void 0 : je.files()) && void 0 !== ee ? ee : null
    }

    function RK(ee) {
      YK().follow((Qe => {
        null !== Qe && Promise.all([Promise.all([je.e(260), je.e(59)]).then((() => je(58393))), (0, Ca.R)()]).then((ee => {
          let [{
            followPagePackFiles: je
          }, le] = ee;
          const Me = null === le || (0, Dj.m)(le) ? "webgl" : le.backend;
          je(Qe, ga.h, Me, (ee => {
            ga.h.setPageFiles(ee)
          }), nK)
        }), (Qe => {
          console.warn(`${yR} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Qe), ee()
        }))
      }))
    }

    function nK(ee, Qe) {
      console.warn(`${yR} ${ee}`, Qe)
    }

    function YK() {
      return Nn ??= new jR({
        load: ee => Promise.all([je.e(260), je.e(75)]).then((() => je(58395))).then((Qe => {
          let {
            startPageTexturePackFeed: je
          } = Qe;
          return je(nK, ee)
        })),
        store: Aj.f,
        cK: ee => {
          Gn.then((() => {
            (0, cl.reportTexturePackFeedLoadFailure)(ee, cn)
          }))
        }
      }), Nn
    }
    const rK = ee => YK().follow(ee);

    function oK() {
      return YK().loaded()
    }
    const KK = function(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          Me = 0;
        return async function(ae, Re) {
          let ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const Ye = ++Me,
            re = le() + Qe,
            oe = await
          function(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((le => {
              const Me = setTimeout((() => {
                le(null), ee.then((ee => {
                  null !== ee && (ee.joinedWithout(), je(ee))
                }))
              }), Qe);
              ee.then((ee => {
                clearTimeout(Me), le(ee)
              }))
            }))
          }(ee(ae), Qe, (ee => {
            Ye === Me && ne() && Re(ee, le() + Qe).catch((ee => {
              je("the texture pack step after the join failed", ee)
            }))
          }));
          return null === oe ? null : Re(oe, re)
        }
      }((ee => (0, LQ.j)(ee) ? YK().request() : YK().forJoin()), QR.c, nK),
      iK = function(ee, Qe) {
        let je = !1;
        return {
          setGamePackConfirm: ee => {
            je = null !== ee, Qe(ee)
          },
          packStep: (Qe, le, Me) => ee(Qe, le, (() => je && Me()))
        }
      }(KK, (ee => {
        YK().setGamePackConfirm(ee)
      }));

    function AK(ee) {
      iK.setGamePackConfirm(ee)
    }

    function wK() {
      if (sr || null !== or || null === Rr || null === rr) return;
      const {
        backend: ee,
        canvas: Qe,
        fallbackReason: je,
        adapterVendor: le
      } = rr, Me = Rr;
      Rr = null;
      try {
        or = Me({
          backend: ee,
          canvas: Qe,
          fallbackReason: je,
          adapterVendor: le,
          joinedGame: () => sr ? null : vY,
          canSend: () => !sr && null !== vY && vY.conn === UY,
          inGame: NK,
          shaderPackReach: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = Zn) || void 0 === Qe ? void 0 : Qe.reachInJoinedGame()) && void 0 !== ee ? ee : null
          },
          RN: () => xn,
          msaa: () => Yr > 1,
          writeCmd: (ee, Qe, je) => null !== an && an(ee, Qe, je),
          takeFailedMeshJobs: () => {
            var ee, Qe;
            return null !== (ee = null === (Qe = Jn) || void 0 === Qe ? void 0 : Qe.takeFailedMeshJobs()) && void 0 !== ee ? ee : 0
          },
          readLoadCounts: ee => {
            var Qe, je;
            return null !== (Qe = null === (je = fn) || void 0 === je ? void 0 : je.readLoadCounts(ee)) && void 0 !== Qe && Qe
          },
          mainStalled: (ee, Qe, je, le) => {
            (0, cl.reportMainStall)(ee, Qe, je, le, cn)
          },
          pC: ee => {
            var Qe, je, le;
            return null !== (Qe = null === (je = er) || void 0 === je || null === (le = je.pC) || void 0 === le ? void 0 : le.call(je, ee)) && void 0 !== Qe ? Qe : -1
          }
        })
      } catch (ae) {
        console.error(`${yR} the frame telemetry didn't start`, ae)
      }
    }

    function fK(ee, Qe) {
      try {
        var je, le, Me;
        const ae = uY && null !== (je = null === (le = fn) || void 0 === le || null === (Me = le.lastHeader) || void 0 === Me ? void 0 : Me.renderPending) && void 0 !== je ? je : 0;
        (0, gM.g)(Qe, ee, NK() && !(null !== ka), ae)
      } catch (ae) {
        (0, gM.x)(), console.error(`${yR} the quality steps stopped`, ae)
      }
    }

    function NK() {
      return null !== vY && tr === vY && !sr
    }

    function PK(ee) {
      const Qe = or;
      or = null;
      try {
        null === Qe || void 0 === Qe || Qe.stop()
      } catch {}
      console.error(`${yR} the frame telemetry threw: it stops`, ee)
    }

    function mK(ee) {
      var Qe, je, le, Me;
      if ((0, ba.c)().fire(ee), "message" === ee.type) {
        if (iY++, ee.Dr === yj.Nc.ERROR && null !== hY) {
          var ae;
          const {
            text: Qe,
            dropsCache: je
          } = (0, eQ.l)((new TextDecoder).decode(ee.payload));
          XY ||= je, (null === (ae = sY) || void 0 === ae ? void 0 : ae.conn) === ee.conn && (xY = Qe)
        } else if (ee.Dr === Ij.cc.ResumeComplete) {
          var Re;
          WY = ee.conn, ee.conn === JY && (JY = 0, UY = qY.has(ee.conn) ? 0 : ee.conn), null === (Re = LY) || void 0 === Re || Re.resume.onResumeComplete(ee.conn)
        }
        return
      }
      ee.phase === yj.D.Left ? AY = ee.conn : ee.phase === yj.D.Activated && (null === (Qe = sY) || void 0 === Qe ? void 0 : Qe.conn) === ee.conn ? sY.activated = !0 : ee.phase === yj.D.Resumed ? function(ee) {
        var Qe, je;
        CY = ee;
        const le = LY;
        if (null === le || 0 === le.heldConn || (null === (Qe = Bn) || void 0 === Qe ? void 0 : Qe.conn) !== ee || !Bn.resume || null === zY) return;
        console.info(`${yR} the game resumed on conn ${ee}, waiting for its InitialInfo`);
        const Me = le.heldConn;
        le.heldConn = 0, Bn.resume = !1, zY.conn = ee, (null === (je = tY) || void 0 === je ? void 0 : je.conn) === Me && (tY = {
          conn: ee,
          info: tY.info
        }), kQ.e.apply({
          shopInfo: null,
          _shopVersion: TQ.b
        })
      }(ee.conn) : ee.phase === yj.D.Held ? function(ee) {
        var Qe;
        const je = LY,
          le = null !== (Qe = null === je || void 0 === je ? void 0 : je.pendingHold) && void 0 !== Qe ? Qe : null;
        if (null !== je && null !== le && le.conn === ee) return je.pendingHold = null, je.heldConn = ee, CY = 0, console.warn(`${yR} the core holds the game, reconnecting`), void je.resume.onDropped(le.token);
        if (ee === CY) {
          CY = 0;
          const Qe = fn;
          null === Qe || Qe.isStopped || (console.info(`${yR} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Eo(Qe, "close", ee))
        }
      }(ee.conn) : ee.phase === yj.D.Closed && (null === (je = LY) || void 0 === je || null === (le = je.pendingHold) || void 0 === le ? void 0 : le.conn) === ee.conn && (LY.heldConn === ee.conn ? function(ee) {
        const Qe = ee.heldConn,
          je = ee.dropCode;
        bo(ee, "refused"), console.info(`${yR} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          Io(Qe, !1), ho(Qe, je, "", !0)
        }))
      }(LY) : LY.pendingHold = null), ee.phase !== yj.D.Held && ee.phase !== yj.D.Left && ee.phase !== yj.D.Closed || (qY.add(ee.conn), ee.conn === UY && (UY = 0));
      const ne = Object.keys(yj.D).find((Qe => yj.D[Qe] === ee.phase)),
        Ye = 0 === ee.code ? "" : ` (code ${ee.code})`;
      console.info(`${yR} conn ${ee.conn}: ${null!==ne&&void 0!==ne?ne:ee.phase}${Ye}, ${iY} raw messages so far`), (null === (Me = vY) || void 0 === Me ? void 0 : Me.conn) !== ee.conn || ee.phase !== yj.D.Left && ee.phase !== yj.D.Closed || io(null), gY !== ee.conn || ee.phase !== yj.D.Left && ee.phase !== yj.D.Closed || (gY = null, null === vY && null === hY && ta.b.setGame(void 0));
      for (const oe of [...VY]) try {
        oe(ee.conn, ee.phase, ee.code)
      } catch (re) {
        (0, Hj.n)(re, `${yR} a connection listener threw`)
      }
    }
    const pK = 9e4,
      cK = 1e3;

    function vK() {
      (0, Ca.t)(), Wr.forget(), null === vY && null === hY || (0, Jl.g)(), queueMicrotask((() => {
        try {
          bK()
        } catch (ee) {
          console.warn(`${yR} stopping before the reload threw`, ee)
        }(0, cl.flushCrashReports)(KQ.d).then(KQ.k, KQ.k)
      }))
    }

    function SK() {
      const ee = fn;
      null === ee || ee.isStopped || null === Bn || KY || !ee.hasPendingCommands() || GK(ee, !1, "budget")
    }

    function hK(ee) {
      var Qe;
      const je = vY;
      ee.persisted || null === je || (null === (Qe = Bn) || void 0 === Qe ? void 0 : Qe.conn) !== je.conn || Bn.left || je.leave()
    }

    function GK(ee, Qe, le) {
      let Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const ae = KY;
      KY = !0;
      try {
        const ae = ee.rings.net.cursor >= XR;
        ae && "all" !== le && !document.hidden && OK("backlog", `a shown tab's net-in is ${ee.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(ee, Qe, le, Me) {
          var ae, Re, ne, Ye, re;
          if (sr) return !1;
          if (Qi(ee, gK), sr || ee.isStopped) return !1;
          yK() && QY("modelsIn");
          Ho(), MY = performance.now(), AY = null, wY = !1, (0, de.T)(), null === (ae = sn) || void 0 === ae || ae.beforeFrame(), sM(MY, ee), (0, de.J)(MY, tK), oY = !0;
          const oe = Qe && CK();
          let Ke;
          try {
            Ke = ee.frame(MY, oe, le)
          } finally {
            oY = !1
          }
          if (!Ke) return !1;
          nr.observe(null !== (Re = null === (ne = ee.lastHeader) || void 0 === ne ? void 0 : ne.chunksCancelled) && void 0 !== Re ? Re : 0);
          const ie = ee.lastFrameKind,
            Ae = (0, oj.d)(ie);
          (function(ee) {
            null !== KR && KR.afterFrame(performance.now(), ee)
          })(Ae), null === (Ye = ir) || void 0 === Ye || Ye.frame(ee, MY, ie), null === (re = Ar) || void 0 === re || re.frame(ee, MY), Qe && (Lr = Ae);
          Ae && ((0, Mj.d)(MY), Fr.frame(MY), qr.end());
          if (null !== or) try {
            or.frameRan(ee, MY, performance.now(), ie)
          } catch (Pe) {
            PK(Pe)
          }
          "drawn" === ie && WK() && function() {
            for (const ee of [...Ja]) ee()
          }();
          ee.forEachNetOut(IK);
          const fe = Bn;
          null !== AY && (null === fe || void 0 === fe ? void 0 : fe.conn) === AY && HK(fe, QQ.j);
          JK(ee), Br.watching && function(ee) {
            const Qe = Br.frame(tr, ee.headerWord(Ij.E.LoadSteps));
            if (null === Qe) return;
            setTimeout((() => {
              vY === Qe && tr !== Qe && (0, we.A)()
            }), 0)
          }(ee);
          (function(ee) {
            const Qe = 0 !== (ee.headerWord(Ij.E.LoadSteps) & Ij.Q.JoinPreload);
            Qe !== FY && (FY = Qe, (0, cl.setCrashAdPreload)(Qe), (0, gl.U)())
          })(ee), Qe && (! function(ee) {
            var Qe, le, Me, ae, Re;
            if (null === vY || !CK()) return;
            const ne = ee.headerWord(Ij.E.LoadSteps);
            null === Gr || tr === vY && !Gr.frame(MY, 0 !== (ne & Ij.S.TerrainDrawn)) || (Gr = null);
            if (0 === (ne & Ij.Q.PlayerBound)) return;
            const Ye = ee.lastHeader,
              re = !uY || 0 === (null === Ye || void 0 === Ye ? void 0 : Ye.renderPending);
            !mr && re && (mr = !0, performance.mark(kR));
            if (tr === vY) return;
            const oe = null !== (Qe = null === Ye || void 0 === Ye ? void 0 : Ye.firstView) && void 0 !== Qe ? Qe : yj.X.NotYet;
            if (uY && oe === yj.X.NotYet) return;
            if (Pr && (!0 !== (null === (le = (0, ke.k)()) || void 0 === le ? void 0 : le.isSessionLive) || !re)) return;
            var Ke;
            tr = vY, qr.shown(), uY && null !== zY && (0, VM.g)(zY.game, null !== (Ke = ee.firstViewTerrainCodes()) && void 0 !== Ke ? Ke : []);
            const ie = vY;
            if (setTimeout((() => {
                vY === ie && (0, we.w)()
              }), 0), null === (Me = Zn) || void 0 === Me || Me.playable(), function() {
                clearTimeout(tn), tn = setTimeout((() => {
                  NK() && Mi((ee => {
                    let {
                      prefetchWorldgenWorker: Qe
                    } = ee;
                    Qe()
                  }))
                }), jn)
              }(), Sj(ie, ai), Pr) return;
            Pr = !0, Fr.shown(), performance.mark(Xa.e), null === (ae = Ar) || void 0 === ae || ae.view(), (0, Zl.v)("render") && Promise.all([je.e(101), je.e(63)]).then((() => je(6637))).then((ee => {
              let {
                renderDebugPlayable: Qe
              } = ee;
              Qe()
            }), (ee => {
              console.warn("The render debug topic didn't load", ee)
            }));
            const Ae = Math.round(performance.now()),
              fe = ee.readViewQueuedPrograms();
            null !== fe && (0, we.M)("wasm_view_links", Ae, (0, Ne.zb)(fe));
            const Pe = null === hr || null === vr ? 0 : Math.max(0, vr - hr),
              me = null === hr ? null : Math.max(0, Ae - hr),
              pe = uY ? ee.readFirstViewWait(Pe, null !== me && void 0 !== me ? me : 0) : null;
            null !== pe && (0, we.J)(pe);
            let ce = null;
            if (uY && oe !== yj.X.Drawn) {
              const Qe = oe === yj.X.HeldBackstop ? "held_draws" : "long",
                {
                  cause: je
                } = TK(ee);
              if (console.warn(`${yR} playable at ${Ae} ms on the first view's ${Qe} backstop, ${je}: it wasn't drawn whole in time`), ce = {
                  backstop: Qe,
                  cause: je
                }, (0, we.M)("wasm_view_backstop", Ae, `${Qe}:${je}`), "long" === Qe) {
                var ve, Se;
                const Qe = null !== (ve = null === (Se = zY) || void 0 === Se ? void 0 : Se.game) && void 0 !== ve ? ve : "";
                Gr = new Wl.b((() => {
                  const {
                    cause: je,
                    census: le
                  } = TK(ee);
                  (0, cl.reportFirstViewNoTerrain)(Qe, je, le, cn), (0, HQ.p)("noTerrain")
                }))
              }
            } else console.info(`${yR} playable at ${Ae} ms${uY?"":" (no renderer)"}`);
            null === (Re = ir) || void 0 === Re || Re.playable({
              at: Ae,
              sinceBoundMs: me,
              rendererBound: uY,
              shownBy: ce
            }), setTimeout(Mr, 0), (0, EQ.e)().catch((ee => {
              console.error(`${yR} item sprites didn't load, so item particles show the missing texture`, ee)
            })), Pa.c.warm()
          }(ee), Ae && null !== vY && 0 !== (ee.headerWord(Ij.E.LoadSteps) & Ij.S.MeshLanded) && (zr = vY), (0, ma.j)(null !== vY && zr === vY && tr !== vY), (0, ma.n)(null !== vY));
          (0, Ql.U)(ee, {
            worldgen: Ln,
            mesh: Jn
          }),
          function(ee) {
            ee.forEachEvent(dM);
            for (const Qe of bM) try {
              (0, WM.d)(Qe)
            } catch (Pe) {
              if ((0, Hj.k)(Pe)) {
                ee.crashOn(Ql.j, Pe);
                break
              }
              console.error(`${yM} an input action listener threw`, Pe)
            }
            bM.length = 0
          }(ee), Me && (0, rj.c)();
          return !ee.isStopped
        }(ee, Qe, "all" === le || ae, Me)
      } finally {
        KY = ae, ae || (RY = performance.now(), oo())
      }
    }

    function FK(ee) {
      console.error(`${yR} a frame-start listener threw`, ee)
    }

    function gK() {
      var ee, Qe, je, le;
      null === (ee = dn) || void 0 === ee || ee.drain(an, Rn), null === (Qe = En) || void 0 === Qe || Qe.drain(an), null === (je = Vn) || void 0 === je || je.drain(performance.now()), lr(an), null === (le = Xn) || void 0 === le || le.drain()
    }

    function tK(ee) {
      console.error(`${yR} a before-frame listener threw`, ee)
    }

    function BK(ee) {
      var Qe, je;
      const le = fn;
      if (null === le) return;
      if (le.isStopped || sr || (0, Ca.b)()) return void Fr.shown();
      const Me = Fr.end(ee, performance.now());
      if (null === Me) return;
      const {
        cause: ae,
        census: Re,
        loadSteps: ne
      } = TK(le), Ye = {
        cause: ae,
        bound: 0 !== (ne & Ij.Q.PlayerBound),
        preload: 0 !== (ne & Ij.Q.JoinPreload),
        startupLoaded: CK(),
        renderPending: null !== (Qe = null === (je = le.lastHeader) || void 0 === je ? void 0 : je.renderPending) && void 0 !== Qe ? Qe : 0,
        wait: le.readFirstViewWait(0, 0),
        canvasEmpty: null !== rr && (0, Cl.h)(rr.element, rr.canvas)
      };
      Ye.bound && null === Ye.wait && console.warn(`${yR} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, cl.reportFirstViewUnshown)(gr, Me, Ye, Re, cn), "hidden" !== ee && "pagehide" !== ee || (0, cl.flushCrashReports)(KQ.d)
    }

    function zK() {
      document.hidden ? (Ur = !0, BK("hidden")) : Fr.pageShown(performance.now())
    }

    function LK() {
      BK(document.hidden ? "hidden" : "pagehide")
    }

    function TK(ee) {
      const Qe = (0, ke.k)(),
        je = (0, ke.v)(),
        le = null === Qe || null === je ? null : je.readDrawCensus(Qe.api),
        Me = ee.headerWord(Ij.E.LoadSteps);
      return {
        cause: (0, Wl.f)(Me, le),
        census: le,
        loadSteps: Me
      }
    }
    const UK = {
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function qK(ee) {
      return Object.entries(UK).filter((Qe => {
        let [je] = Qe;
        return 0 !== (ee & Ij.S[je])
      })).map((ee => {
        let [, Qe] = ee;
        return Qe
      }))
    }

    function JK(ee) {
      var Qe;
      if (Pr) return void
      function(ee) {
        var Qe;
        const je = !0 === (null === (Qe = sY) || void 0 === Qe ? void 0 : Qe.activated) ? sY.join : null,
          le = cr.take(ee.headerWord(Ij.E.LoadSteps), {
            activated: je,
            joining: hY,
            joined: null !== vY
          });
        if (0 === le) return;
        const Me = performance.now();
        for (const ae of qK(le))(0, we.D)(ae, Me)
      }(ee);
      if (null === vr && CK() && (vr = performance.now()), null === vY || 0 === (ee.headerWord(Ij.E.LoadSteps) & Ij.Q.PlayerBound) ? hr = null : hr ??= performance.now(), null === hY && null === vY) return;
      null === vr || Sr || (Sr = !0, (0, we.M)("wasm_startup_loaded", vr));
      let je = 0;
      null !== vY ? je = -1 : !0 === (null === (Qe = sY) || void 0 === Qe ? void 0 : Qe.activated) && (je = ~Ij.S.TerrainDrawn);
      const le = ee.headerWord(Ij.E.LoadSteps) & je & ~pr;
      if (0 === le) return;
      pr |= le;
      const Me = performance.now();
      var ae, Re, ne;
      0 !== (le & Ij.S.PlayerChunk) && (Fr.playerChunk(Me, document.hidden), gr = null !== (ae = null !== (Re = null === (ne = zY) || void 0 === ne ? void 0 : ne.game) && void 0 !== Re ? Re : GY) && void 0 !== ae ? ae : "", (0, cl.warmCrashCounts)());
      for (const Ye of qK(le))(0, we.M)(Ye, Me)
    }

    function WK() {
      return uY && CK()
    }

    function CK() {
      return un && yK()
    }

    function yK() {
      return null === dn || dn.startupDone
    }

    function IK(ee, Qe) {
      const je = Bn;
      (null === je || void 0 === je ? void 0 : je.conn) === ee ? HK(je, Qe) : PY++
    }

    function HK(ee, Qe) {
      const {
        ws: je
      } = ee;
      return je.readyState === WebSocket.OPEN ? (je.send(Qe), !0) : je.readyState === WebSocket.CONNECTING && ee.pendingBytes + Qe.byteLength <= ZR ? (ee.pending.push(Qe.slice()), ee.pendingBytes += Qe.byteLength, !0) : (PY++, !1)
    }

    function sK() {
      return null !== vY && WK()
    }

    function bK() {
      var ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe;
      sr = !0, Tr.stop(), qr.end(), (0, RR.endLookDebugTake)(), KR = null, so(), (0, de.Q)().unlockPointer(), (0, de.N)(null), null === (ee = bn) || void 0 === ee || ee(), bn = null, null === (Qe = (0, ke.v)()) || void 0 === Qe || Qe.followCursorAim(null), (0, rj.z)(), (0, ke.h)(), pn.stop(), null === (je = fr) || void 0 === je || je(), fr = null, null === (le = Nr) || void 0 === le || le(), Nr = null, null === (Me = or) || void 0 === Me || Me.stop(), or = null, null === (ae = Kr) || void 0 === ae || ae.stop(), Kr = null, (0, Hl.p)(null), null === (Re = zn) || void 0 === Re || Re(), zn = null, null === (ne = Ln) || void 0 === ne || ne.stop(), Ln = null, null === (Ye = Jn) || void 0 === Ye || Ye.stop(), Jn = null, null !== (re = Pn) && void 0 !== re && null !== (oe = re.textures) && void 0 !== oe && oe.assets && (0, Ga.j)(null), null === (Ke = Pn) || void 0 === Ke || Ke.stop(), Pn = null, mn = null;
      const me = Wn;
      Wn = null, me && (me.stop(), ei(me)), null === (ie = En) || void 0 === ie || ie.dispose(), En = null, null === (Ae = Vn) || void 0 === Ae || Ae.dispose(), Vn = null, dn = null, null === (we = On) || void 0 === we || we(), On = null, null === (fe = Hn) || void 0 === fe || fe(), Hn = null, null !== rY && (clearTimeout(rY), rY = null), null === (Ne = sn) || void 0 === Ne || Ne.stop(), sn = null, ao(), ta.b.release(), qo();
      const pe = Xn;
      Xn = null;
      try {
        null === pe || void 0 === pe || pe.dispose()
      } catch (ce) {
        console.warn(`${yR} the sky's images didn't release`, ce)
      }(0, pa.h)(null), null === (Pe = An) || void 0 === Pe || Pe.pagePreviews().endSession(null === (0, qQ.w)())
    }

    function dK(ee, Qe) {
      var je, le;
      const Me = null !== (je = null === (le = Wn) || void 0 === le ? void 0 : le.details()) && void 0 !== je ? je : {},
        ae = ee.site === HR || ee.site === sR || ee.site === cl.RENDER_RELOAD_SITE || ee.site === bR ? ee.error instanceof WebAssembly.RuntimeError || ee.error instanceof Ej.b : !(0, Dj.u)(ee.error) && (0, Ql.O)(ee);
      ae && ee.error instanceof Error && (0, qQ.T)(ee.error);
      const Re = ae || ee.site === Ql.z ? (0, cl.readTrap)(ee.error) : null,
        ne = null !== Re && (0, bj.g)(Re.kind, Re.refusedBytes) ? Re.refusedBytes : 0,
        Ye = (0, Nl.f)(),
        re = null === Cn ? (0, wa.w)(function() {
          try {
            return (0, qQ.z)().buffer.byteLength
          } catch {
            return 0
          }
        }(), ne, Ye) : Cn.ceilingMayRefuse(ne, Ye),
        oe = ne > 0 && !re && jK() && !(0, Ca.b)() ? (0, Nl.g)() : void 0;
      var Ke;
      if (bK(), (0, Ca.b)()) return Wr.releaseNow(), console.warn(`${yR} the session stopped at ${ee.site} as the page reloads`, ee.error), void((0, Dj.u)(ee.error) || (null === (Ke = ee.header) || void 0 === Ke ? void 0 : Ke.lastError) === yj.J.CoreBusy || (0, cl.reportStoppedCore)(ee, Qe, Re, {
        memoryDetails: Me,
        memoryStep: oe
      }));
      (0, cl.showCrash)(ee, Qe, Re, {
        memoryDetails: Me,
        memoryStep: oe
      })
    }

    function kK(ee) {
      var Qe, je;
      let {
        text: le,
        reload: Me,
        stillBlocked: ae
      } = ee;
      if (Hr) return;
      Hr = !0, (0, gl.gb)(), null === (Qe = kY) || void 0 === Qe || Qe.abort(), kY = null, ta.b.release();
      const Re = Cr ? null !== (je = le.cancel) && void 0 !== je ? je : "general:back" : null;
      !async function(ee, Qe, je) {
        let le = ee;
        for (; await tQ(le) && Qe;) {
          if (null === je || wj(!1) || wj(!0)) return void(0, KQ.k)();
          le = je
        }
        Cr && (0, KQ.h)("/")
      }({
        ...le,
        cancel: Re
      }, Me, null === ae ? null : {
        ...ae,
        cancel: Re
      })
    }

    function OK(ee, Qe) {
      const je = performance.now();
      return !(je - fY[ee] < DR) && (fY[ee] = je, console.warn(`${yR} ${Qe}`), !0)
    }

    function XK(ee) {
      const {
        input: Qe,
        net: je,
        worker: le
      } = ee.rings, Me = ee.optionsDropped, ae = Qe.dropped + Me + je.dropped + le.dropped + PY;
      ae !== NY && OK("dropped", `${ae} records dropped so far (input ${Qe.dropped}, options ${Me}, net ${je.dropped}, worker ${le.dropped}, net-out ${PY})`) && (NY = ae)
    }

    function xK() {
      var ee, Qe;
      const je = (0, Fl.e)();
      if (null === je) return null;
      const le = (0, ql.r)(je);
      return {
        ...le,
        horizontal: Math.min(le.horizontal, null !== (ee = null === (Qe = Wn) || void 0 === Qe ? void 0 : Qe.shedDistanceInUse()) && void 0 !== ee ? ee : 1 / 0)
      }
    }
    const EK = new WeakSet;

    function VK(ee) {
      var Qe, je;
      return {
        samples: uY ? Yr : null,
        sunShadows: ee,
        renderDistance: null !== (Qe = null === (je = xK()) || void 0 === je ? void 0 : je.horizontal) && void 0 !== Qe ? Qe : null
      }
    }

    function uK(ee) {
      GY = ee, (0, gl.U)()
    }

    function ZK() {
      var ee, Qe, je;
      const le = xK();
      return {
        ...null === (ee = Wn) || void 0 === ee ? void 0 : ee.pageKillSnapshot(),
        renderDistance: null !== (Qe = null === le || void 0 === le ? void 0 : le.horizontal) && void 0 !== Qe ? Qe : null,
        renderDistanceVertical: null !== (je = null === le || void 0 === le ? void 0 : le.vertical) && void 0 !== je ? je : null,
        chunkCap: yn,
        budgetBasis: In,
        renderBackend: (0, Ca.H)(),
        adPreload: FY,
        ...(0, tl.b)(GY)
      }
    }

    function DK() {
      var ee, Qe, je, le;
      if (null === Wn) return {};
      const Me = null !== (ee = null === (Qe = rr) || void 0 === Qe ? void 0 : Qe.canvas) && void 0 !== ee ? ee : null;
      return {
        ...Wn.pageKillSnapshot(),
        renderBackend: (0, Ca.H)(),
        canvasW: null !== (je = null === Me || void 0 === Me ? void 0 : Me.width) && void 0 !== je ? je : null,
        canvasH: null !== (le = null === Me || void 0 === Me ? void 0 : Me.height) && void 0 !== le ? le : null,
        canvasMP: null === Me ? null : Math.round(Me.width * Me.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === Me ? null : Yr
      }
    }

    function ei(ee) {
      var Qe;
      console.info(`${yR} wasm memory at the session's end`, ee.details());
      const {
        wasmMainMiB: je,
        wasmWorkersMiB: le,
        peakStoredChunks: Me
      } = ee.pageKillSnapshot(), ae = navigator.deviceMemory;
      (0, Nj.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: je,
        wasmWorkersMiB: le,
        peakStoredChunks: Me
      }, {
        client: "wasm",
        renderBackend: null !== (Qe = (0, Ca.H)()) && void 0 !== Qe ? Qe : "none",
        os: (0, Bl.getOperatingSystem)(),
        deviceMemory: String(null !== ae && void 0 !== ae ? ae : "unreported")
      })
    }

    function Qi(ee, Qe) {
      if (!ee.isStopped) try {
        Qe()
      } catch (je) {
        ee.crash(Ql.D, je)
      }
    }

    function ji() {
      return Tn ??= je.e(93).then((() => je(58399))).catch((ee => {
        throw Tn = null, ee
      })), Tn
    }
    async function li() {
      const {
        createWorldgenWorker: ee,
        worldgenWorkerReady: Qe
      } = await ji();
      return await Qe(), ee
    }

    function Mi(ee) {
      var Qe;
      null === (Qe = Tn) || void 0 === Qe || Qe.then(ee, (() => {}))
    }
    const ai = {
      joined: () => vY,
      halted: () => sr
    };

    function Ri() {
      return performance.now() - Math.max(RY, nY) >= en
    }

    function ni(ee) {
      const Qe = document.hidden || YY ? "all" : "budget";
      YY = !0;
      const je = GK(ee, !1, Qe);
      var le;
      je && (XK(ee), null === (le = Wn) || void 0 === le || le.afterFrame());
      return je
    }

    function Yi(ee) {
      ee.isStopped || 0 === ee.rings.net.cursor || Ri() && !ni(ee) || ee.rings.net.cursor > 0 && performance.now() - nY >= en / 2 && function(ee) {
        rY ??= setTimeout((() => {
          rY = null, Yi(ee)
        }), en)
      }(ee)
    }

    function ri(ee, Qe) {
      return async function(ee, Qe, je) {
        let {
          stop: le,
          stillWanted: Me,
          beforeReload: ae
        } = je;
        const Re = await (0, EM.l)(ee, {
          stillWanted: Me,
          beforeReload: async () => {
            le(), await Promise.all([(0, cl.flushCrashReports)(KQ.d), null === ae || void 0 === ae ? void 0 : ae()])
          },
          reload: KQ.k
        });
        return Re || Qe(), Re
      }(ee, Qe, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: bK
      })
    }
    let oi = !1;

    function Ki() {
      return oi = !0, async function(ee, Qe, le) {
        const {
          gamePackSource: Me
        } = await je.e(140).then((() => je(45324)));
        await iK.packStep(ee, ((je, ae) => je.packForGame(ee, Me(Qe), ae, le)), le)
      }(...arguments)
    }

    function ii(ee) {
      ! function(ee, Qe) {
        ee((ee => {
          null === ee || void 0 === ee || ee.subscribe((ee => {
            let {
              pack: je,
              gameSource: le
            } = ee;
            Qe(null === le || null === je ? null : {
              pack: je,
              source: "" === le ? null : le
            })
          }))
        }))
      }(rK, ee)
    }
    let Ai = !1,
      wi = null,
      fi = !1,
      Ni = !1;

    function Pi() {
      var ee;
      Ai || (Ai = !0, FQ = (ee, Qe) => (0, NQ.z)(PQ.h.get().getCurrentLanguageCode(), ee, Qe), Er("play", rQ), (0, ie.s)(new Ti), ne.gameBridge.attach(De), Fi().catch((() => {})), (0, ke.w)((ee => {
        cQ(ee.setTextHost)
      })), ee = vi, OY.add(ee), function(ee) {
        for (const Qe of Dn) ee(Qe);
        eY.add(ee)
      }((ee => {
        ci(mi[ee])
      })))
    }
    const mi = {
      booted: ae.p.INITIALISE_NOA,
      texturesIn: ae.p.REGISTRATION,
      modelsIn: ae.p.SETUP_LIFEFORMS
    };

    function ci(ee) {
      Ye.i.iK("matchmakeAndPlayStepCompleted", {
        step: ee,
        totalSubSteps: 1
      })
    }

    function vi(ee) {
      if (!fi) return;
      const {
        gameNameWithVariation: Qe,
        lobbyName: je
      } = (0, ie.d)();
      if (ee.code === le.e.serverUpdating.code && !(0, ie.n)()) return (new Ti).leaveLive(), void Gi(Qe, je);
      ye.b.leftGame(Qe, ee.code), Ye.i.iK("unwantedLeftGame", {
        reason: Si(ee),
        requiresRefresh: ee.requiresRefresh,
        canReconnect: null !== ee.reconnect,
        automaticallyReconnect: ee.reconnecting,
        canPlayAgain: ee.canPlayAgain,
        gameNameWithVariation: Qe,
        lobbyName: je,
        leaveCode: ee.code
      }), (new Ti).leaveLive()
    }

    function Si(ee) {
      return null !== ee.reasonKey ? {
        translationKey: ee.reasonKey
      } : "gameOrPluginKick" === ee.name ? (0, BQ.b)(ee.reason) : `You have disconnected from the server.\n${ee.reason}`
    }

    function Gi(ee, Qe) {
      var le;
      le = (0, re.x)(ee, Qe), Promise.resolve().then((() => je(1850))).then((ee => {
        let {
          navigatePreserveSearch: Qe
        } = ee;
        Qe(le)
      })).catch((ee => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ee), (0, KQ.h)(le)
      }))
    }

    function Fi() {
      return wi ??= Promise.all([je.e(94), je.e(98), je.e(95), je.e(99), je.e(96), je.e(97), je.e(120), je.e(342), je.e(343), je.e(116), je.e(231), je.e(276), je.e(259), je.e(60)]).then((() => je(45277))).then((ee => {
        try {
          ee.attachPlayGameSources()
        } catch (Qe) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", Qe),
            function(ee) {
              Gn.then((Qe => {
                null === Qe || Qe.isStopped || sr ? console.warn(`${yR} the play sources threw as they attached, after the client stopped`, ee) : dK({
                  site: bR,
                  error: ee,
                  header: null
                }, cn)
              }))
            }(Qe), Qe
        }
      }), (ee => {
        throw wi = null, new ke.d(ee)
      })), wi
    }
    async function gi(ee, Qe) {
      Pi(), oi = !0, fi = !0;
      let je = {
          place: ee.place,
          matchedAt: ee.matchedAt
        },
        Re = ee.place.gameNameWithVariation;
      const ne = (0, Ke.f)();
      let Ye = null;
      const re = await Dr({
        matchmake: async () => {
          let Qe = je;
          if (je = null, null === Qe) {
            const je = await ee.rematch();
            if (je.isError()) throw Ye = je.asError().forward(), new Error(je.asError().message);
            Qe = {
              place: je.getValue(),
              matchedAt: performance.now()
            }
          }
          Re = Qe.place.gameNameWithVariation, await (0, fe.b)();
          return {
            target: await (0, lQ.f)(ee.userContext, Qe.place, oK(), ne),
            matchedAt: Qe.matchedAt,
            freshMs: lQ.c
          }
        },
        pageReady: Fi,
        onFailure: (ee, Qe) => {
          null === Ye && function(ee, Qe) {
            (0, cl.reportPageJoinFailure)(ee, cn, Qe)
          }(ee, {
            sinceJoinStartMs: Qe,
            game: Re
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => ee.userContext.invalidateTrafficCode(),
        signal: Qe
      });
      switch (re.kind) {
        case "joined":
          if (ne) {
            setTimeout((() => {
              qe.ready()
            }), 0);
            const {
              game: ee
            } = re;
            (0, Ke.p)((() => {
              ee.endJoinAd() && ((0, we.C)(), qe.adEnded())
            }))
          }
          return Ni || (Ni = !0, (0, We.d)()), fi ? (ci(ae.p.CONNECT_TO_GAME_SERVER), ci(ae.p.SHADER_PACK), function() {
            var ee, Qe;
            return null !== (ee = null === (Qe = Zn) || void 0 === Qe ? void 0 : Qe.runsInJoinedGame()) && void 0 !== ee && ee
          }() && (0, Je.reportShaderPackSession)(ee.userContext, Re).catch((ee => {
            console.error("Failed to report the shader pack session", ee)
          })), function() {
            const ee = function() {
              var ee, Qe;
              return null !== (ee = null === (Qe = Zn) || void 0 === Qe ? void 0 : Qe.couldntRunInJoinedGame()) && void 0 !== ee ? ee : null
            }();
            null !== ee && (0, Je.reportShaderPackCouldntRun)(ee)
          }(), Me.c.value(void 0)) : Li("The server ended the game as it joined");
        case "failed":
          if (!re.reloading) {
            if (null !== Ye) return Ye;
            if ((re.error instanceof QQ.l || re.error instanceof QQ.d) && re.error.code === le.e.serverUpdating.code) {
              if (Qe.aborted) return Li("Left the game while it loaded");
              const {
                gameNameWithVariation: ee,
                lobbyName: je
              } = (0, ie.d)();
              return Gi(ee, je), Li("The server is updating")
            }
            return re.error instanceof oQ.c ? Me.c.errorWithCode(re.error.messageKey, ae.p.SHADER_PACK, {
              severity: "medium"
            }) : Me.c.errorWithCode(function(ee) {
              if (ee instanceof QQ.y || ee instanceof se.h) return ee.message;
              if (ti(ee)) return (0, eQ.j)(ee.code, ee.serverText);
              return eQ.c
            }(re.error), ae.p.CONNECT_TO_GAME_SERVER, {
              error: Bi(re.error) ? re.error : void 0,
              severity: zi(re.error),
              gameServerUnreachable: (0, jQ.e)(re.error),
              joinFailure: (0, jQ.l)(re.error),
              rematch: (0, Ie.d)(re.error),
              gameRefused: (0, He.c)(re.error)
            })
          }
          return Li("Reloading into the new build");
        case "stopped":
          return Li("The game client stopped, and shows why");
        case "sj":
          return Li("Left the game while it loaded")
      }
    }

    function ti(ee) {
      return ee instanceof QQ.l || ee instanceof QQ.d && "attach" !== ee.stage
    }

    function Bi(ee) {
      return !(ee instanceof QQ.y) && !ti(ee) && void 0 === (0, jQ.e)(ee)
    }

    function zi(ee) {
      return ti(ee) ? ee instanceof QQ.d && (0, eQ.f)(ee.code).requiresRefresh ? "medium" : "low" : Bi(ee) || ee instanceof QQ.y ? "medium" : "low"
    }

    function Li(ee) {
      return Me.c.errorWithCode(ee, ae.p.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        sj: !0
      })
    }
    class Ti {
      leave(ee) {
        if ((0, be.c)()) {
          var Qe, je;
          if ((0, Re.d)()) return;
          (0, Ae.e)(!0 === (null === (Qe = (0, be.i)()) || void 0 === Qe || null === (je = Qe.currentViewer) || void 0 === je ? void 0 : je.unsavedChanges), ee)
        } else this.leaveLive()
      }
      leaveLive() {
        var ee;
        oi && (null === (ee = oK()) || void 0 === ee || ee.endGamePack());
        if (!fi) return;
        fi = !1, (0, Ce.c)();
        try {
          var Qe;
          null === (Qe = (0, ke.v)()) || void 0 === Qe || Qe.clearWasmCameraScreen()
        } catch (le) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", le)
        }
        const {
          gameNameWithVariation: je
        } = (0, ie.d)();
        try {
          fo()
        } finally {
          (0, ie.t)({
            websocketUrl: null
          }), Ye.i.iK("leaveGame", {
            gameNameWithVariation: je
          }), (0, oe.I)()
        }
      }
      isReplay() {
        return (0, be.c)()
      }
    }
  },
  45222: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      d: () => le,
      h: () => ne,
      k: () => Re
    });
    const le = 12e4,
      Me = 3e4,
      ae = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: ee => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", ee), () => {
          document.removeEventListener("visibilitychange", ee)
        })
      };

    function Re(ee) {
      return `it sent no start within ${Math.round(ee)} ms`
    }
    class ne {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ae;
        this.timeoutMs = ee, this.onTimeout = Qe, this.now = je, this.visibility = le, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = le.listen((() => {
          this.onVisibility()
        })), le.hidden() || this.next()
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
        const Qe = Math.min(ee, 5e3);
        this.step = {
          at: this.now(),
          ms: Qe
        }, this.arm(Qe, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(ee, Qe) {
        this.timer = setTimeout((() => {
          this.timer = null, Qe()
        }), ee)
      }
    }
  },
  43863: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne
    });
    var le = je(450),
      Me = je(746);
    const ae = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      Re = new Set(["creativeFlat", "skyGrid"]);

    function ne(ee) {
      const Qe = (0, le.dc)(ee);
      return "greenville" === Qe ? !(0, le.Zb)(ee) : "classic" !== Qe ? ae.has(Qe) : !(0, Me.j)(ee) && !Re.has((0, le.Zb)(ee))
    }
  },
  41565: (ee, Qe, je) => {
    function le(ee) {
      return "string" !== typeof ee || 2 !== ee.length && ":" !== ee[2] ? null : ee[0] + ee[1]
    }
    je.d(Qe, {
      d: () => me,
      f: () => Be,
      h: () => ge,
      j: () => Le,
      m: () => Ue,
      p: () => ne,
      q: () => Re,
      r: () => ae,
      s: () => ze,
      t: () => te,
      u: () => Ye,
      y: () => pe,
      z: () => Pe
    });
    const Me = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function ae(ee) {
      if (function(ee) {
          for (let Qe = 0; Qe < Me.length; Qe++)
            if (ee === Me[Qe]) return !0;
          return !1
        }(ee)) return !1;
      const Qe = le(ee);
      return "op" === Qe || "ep" === Qe || "wi" === Qe || "pp" === Qe || "fp:call" === ee || "fp:t" === ee
    }

    function Re(ee) {
      return "fp" === le(ee) && !ae(ee)
    }

    function ne(ee) {
      if ("string" !== typeof ee) return !1;
      return "o" === ee[0] && "p" === ee[1] && (2 === ee.length || ":" === ee[2]) || "fp:call" === ee || "2" === ee || "t" === ee || "a" === ee
    }

    function Ye(ee, Qe) {
      return `~${function(ee){return ee.length<2?ee:":"===ee[1]?ee[0]:ee[0]+ee[1]}(Qe)}~${ee}`
    }
    const re = 200;

    function oe(ee) {
      let Qe = ee.length - 1;
      for (let je = 0; je < 2; je++) {
        const je = Qe;
        for (; Qe >= 0 && ee[Qe] >= "0" && ee[Qe] <= "9";) Qe--;
        if (Qe < 0 || Qe === je || ":" !== ee[Qe]) return -1;
        Qe--
      }
      return Qe + 1
    }

    function Ke(ee) {
      return "unknown" === ee || oe(ee) >= 0
    }

    function ie(ee, Qe) {
      return ee[Qe] >= "\ud800" && ee[Qe] <= "\udbff" && Qe + 1 < ee.length && ee[Qe + 1] >= "\udc00" && ee[Qe + 1] <= "\udfff" ? 2 : 1
    }

    function Ae(ee, Qe, je) {
      return 2 === je ? 4 : ee[Qe] <= "\x7f" ? 1 : ee[Qe] <= "\u07ff" ? 2 : 3
    }

    function we(ee, Qe, je) {
      let le = 0;
      for (; le < Qe;) {
        const Qe = ie(ee, le),
          Me = Ae(ee, le, Qe);
        if (Me > je) break;
        je -= Me, le += Qe
      }
      return le
    }

    function fe(ee, Qe) {
      let je = Qe + 8;
      if (Qe < ee.length && "-" === ee[Qe]) je = Qe + 1;
      else
        for (let le = Qe; le < je; le++)
          if (le >= ee.length || !(ee[le] >= "0" && ee[le] <= "9" || ee[le] >= "a" && ee[le] <= "f")) return -1;
      return je < ee.length && " " === ee[je] ? je + 1 : -1
    }

    function Ne(ee, Qe) {
      const je = fe(ee, Qe),
        le = je < 0 ? -1 : fe(ee, je);
      return le < 0 ? null : {
        script: je,
        where: le
      }
    }

    function Pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ee) return "t";
      const je = Ne(ee, 0);
      if (null === je || ee.length - je.where > re) return "t";
      let le = "";
      for (let re = je.where; re < ee.length; re++) le += ee[re];
      if (!Ke(le)) return "t";
      let Me = 2;
      for (let re = 0; re < ee.length;) {
        const Qe = ie(ee, re);
        Me += Ae(ee, re, Qe), re += Qe
      }
      if (Me <= Qe) return `t ${ee}`;
      const ae = oe(ee),
        Re = Qe - 2 - (ee.length - ae);
      if (Re < je.where) return "t";
      const ne = we(ee, ae, Re);
      let Ye = "t ";
      for (let re = 0; re < ne; re++) Ye += ee[re];
      for (let re = ae; re < ee.length; re++) Ye += ee[re];
      return Ye
    }
    const me = 62;

    function pe(ee) {
      let Qe = "so:";
      const je = we(ee, ee.length, me - Qe.length);
      for (let le = 0; le < je; le++) Qe += ee[le];
      return Qe
    }
    const ce = "BABYLON ",
      ve = "DECODE ",
      Se = "BABYLON@ ",
      he = "BABYLON~ ",
      Ge = "BABYLON~@ ",
      Fe = "BABYLON+ ";

    function ge(ee) {
      return pe(ce + ee)
    }

    function te(ee) {
      return pe(he + ee)
    }

    function Be(ee, Qe) {
      return pe(Se + ee + " " + Qe)
    }

    function ze(ee, Qe) {
      return pe(Ge + ee + " " + Qe)
    }

    function Le(ee) {
      return pe(ve + ee)
    }
    const Te = ["1", "2+", "10+", "100+", "1000+"];

    function Ue(ee, Qe) {
      return pe(Fe + ee + " " + function(ee) {
        return Te[ee >= 1e3 ? 4 : ee >= 100 ? 3 : ee >= 10 ? 2 : ee >= 2 ? 1 : 0]
      }(Qe))
    }
  },
  45159: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = {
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
  42716: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(2999);
    const Me = ["none", "idle", "now"];

    function ae() {
      const ee = () => (0, le.D)();
      return {
        memoryBytes: () => (0, le.z)().buffer.byteLength,
        reserveUpFront: Qe => ee().xK(Qe),
        reserveAhead: Qe => ee().XK(Qe),
        setCeiling: Qe => {
          ee().EK(Qe)
        },
        lowWater: () => Me[ee().kK()] ?? "none",
        stats: () => function(ee) {
          const Qe = new Uint32Array((0, le.z)().buffer, ee, 17),
            je = ee => Qe[ee] ?? 0,
            Me = ee => ({
              upFront: je(ee),
              ahead: je(ee + 1),
              onDemandInFrame: je(ee + 2),
              onDemand: je(ee + 3)
            });
          return {
            memoryBytes: je(0),
            initialBytes: je(1),
            liveBytes: je(2),
            peakLiveBytes: je(3),
            headroomBytes: je(4),
            unusedBytes: je(5),
            ceilingBytes: je(6),
            reservesRefused: je(7),
            grows: Me(8),
            grownBytes: Me(12),
            allocationsRefused: je(16)
          }
        }(ee().VK()),
        takeBallast: () => ee().uK(),
        takePressure: () => ee().ZK()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);