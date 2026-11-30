export const id = 70;
export const ids = [70];
export const modules = {
  52457: (CC, DC, lC) => {
    var oC = {
      "./bedwars/bedwarsClient": [41394, 9],
      "./bridgeBattle/bridgeBattleClient": [41402, 10],
      "./buildAFactory2/buildAFactory2Client": [40554, 90, 87, 88, 265, 281, 11],
      "./classic/classicClient": [41408, 12],
      "./classic/smp2/smp2Client": [41415, 13],
      "./clutch/clutchClient": [41437, 14],
      "./containmentBreach/containmentBreachClient": [41443, 15],
      "./cooking/cookingClient": [41592, 16],
      "./defusal/defusalClient": [41600, 17],
      "./frontline/frontlineClient": [41602, 90, 87, 88, 18],
      "./goalRush/goalRushClient": [41639, 19],
      "./greenville/greenvilleClient": [41646, 177, 229, 20],
      "./hideseek/hideseekClient": [41689, 21],
      "./luckyBedwars/luckyBedwarsClient": [41696, 22],
      "./murderMystery/murderMysteryClient": [41704, 23],
      "./ninetyNineNights/ninetyNineNightsClient": [41713, 24],
      "./oneBlock/oneBlockClient": [41719, 25],
      "./plots/plotsClient": [41734, 26],
      "./pvpCiv/pvpCivClient": [41825, 27],
      "./secretSanta/secretSantaClient": [41832, 28],
      "./shooting/shootingClient": [41837, 288, 29],
      "./skyIslands/skyIslandsClient": [41841, 30],
      "./skyblock/skyblockClient": [40606, 90, 274, 265, 177, 257, 31],
      "./tsunami/tsunamiClient": [41844, 32]
    };

    function aC(CC) {
      if (!lC.o(oC, CC)) return Promise.resolve().then((() => {
        var DC = new Error("Cannot find module '" + CC + "'");
        throw DC.code = "MODULE_NOT_FOUND", DC
      }));
      var DC = oC[CC],
        aC = DC[0];
      return Promise.all(DC.slice(1).map(lC.e)).then((() => lC(aC)))
    }
    aC.keys = () => Object.keys(oC), aC.id = 52457, CC.exports = aC
  },
  38441: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => bC,
      g: () => KC,
      i: () => vC,
      k: () => LC,
      l: () => RC
    });
    var oC = lC(710),
      aC = lC(2022),
      PC = lC(5932);
    class AC {
      constructor(CC, DC) {
        this.width = CC, this.mc = DC, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(CC * DC)
      }
      push(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = this.data,
          oC = this.next * this.width;
        for (let aC = 0; aC < this.width; aC++) lC[oC + aC] = CC[DC + aC];
        this.next = (this.next + 1) % this.mc, this.size = Math.min(this.size + 1, this.mc)
      }
      rows() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const lC = [],
          oC = (this.next - this.size + this.mc) % this.mc;
        for (let aC = 0; aC < this.size; aC++) {
          const PC = (oC + aC) % this.mc * this.width;
          this.data[PC + CC] >= DC && lC.push(Array.from(this.data.subarray(PC, PC + this.width)))
        }
        return lC
      }
      lines() {
        return this.rows().map((CC => CC.join(",")))
      }
    }
    const KC = 10,
      LC = {
        idle: 0,
        pb: 1,
        RV: 2,
        sV: 3,
        Uy: 4
      },
      vC = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      bC = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      cC = 12e3,
      hC = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
      kC = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      QC = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      rC = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      yC = ["nowMs", "change", "count"];

    function iC(CC) {
      return "js" === CC ? bC.jsClient : bC.wasmClient
    }
    class XC {
      constructor() {
        this.steps = new AC(KC, cC), this.events = new AC(kC.length, cC), this.frames = new AC(QC.length, cC), this.cameraSets = new AC(PC.d, 256), this.changes = new AC(yC.length, 256)
      }
    }
    const RC = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(kC.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(CC, DC) {
        this.startedClient = CC, this.startedAtMs = performance.now(), null !== this.rings ? this.change(iC(CC)) : DC && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(bC.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new XC, null !== this.startedClient && this.changeAt(this.startedAtMs, iC(this.startedClient), 1))
      }
      step(CC, DC) {
        var lC;
        CC[DC + 6] !== LC.Uy && (null === (lC = this.rings) || void 0 === lC || lC.steps.push(CC, DC))
      }
      cameraSet(CC, DC) {
        var lC;
        null === (lC = this.rings) || void 0 === lC || lC.cameraSets.push(CC, DC)
      }
      mouseMove(CC, DC) {
        const lC = this.rings;
        if (null === lC) return;
        const oC = this.sample;
        oC[0] = CC.timeStamp, oC[1] = performance.now(), oC[2] = CC.movementX, oC[3] = CC.movementY, oC[4] = DC ? 1 : 0, lC.events.push(oC)
      }
      frame(CC, DC, lC, oC) {
        const aC = this.rings;
        if (null === aC || oC === vC.none) return;
        const PC = this.sample;
        PC[0] = performance.now(), PC[1] = CC, PC[2] = DC, PC[3] = lC, PC[4] = oC, aC.frames.push(PC)
      }
      change(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), CC, DC)
      }
      changeAt(CC, DC, lC) {
        const oC = this.rings;
        if (null === oC) return;
        const aC = this.sample;
        aC[0] = CC, aC[1] = DC, aC[2] = lC, oC.changes.push(aC)
      }
      dumpText() {
        var CC, DC;
        const lC = this.rings;
        return [`look records (${this.startedClient}): ${hC.join(",")}`, ...null !== (CC = null === lC || void 0 === lC ? void 0 : lC.steps.lines()) && void 0 !== CC ? CC : [], `mousemove events: ${kC.join(",")}`, ...null !== (DC = null === lC || void 0 === lC ? void 0 : lC.events.lines()) && void 0 !== DC ? DC : []].join("\n")
      }
      toJson(CC, DC) {
        var lC;
        const aC = CC - 6e4,
          PC = this.rings,
          AC = function(CC, DC) {
            var lC;
            let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const PC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.rows(oC, aC)) && void 0 !== lC ? lC : [];
            return {
              columns: DC,
              fromMs: 0 === PC.length ? null : PC[0][oC],
              rows: PC
            }
          };
        return {
          version: oC.c,
          client: null !== (lC = this.startedClient) && void 0 !== lC ? lC : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: CC,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          ki: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...DC,
          outcomes: LC,
          frameKinds: vC,
          changes: bC,
          lookSteps: AC(null === PC || void 0 === PC ? void 0 : PC.steps, hC),
          mouseMoves: AC(null === PC || void 0 === PC ? void 0 : PC.events, kC, 1),
          frames: AC(null === PC || void 0 === PC ? void 0 : PC.frames, QC),
          cameraSets: AC(null === PC || void 0 === PC ? void 0 : PC.cameraSets, rC),
          pageChanges: AC(null === PC || void 0 === PC ? void 0 : PC.changes, yC)
        }
      }
      save(CC) {
        const DC = JSON.stringify(this.toJson(performance.now(), CC));
        (0, aC.d)(new Blob([DC], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  41132: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      d: () => LC
    });
    const oC = "Plugin|RankBenefits|Popup",
      aC = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders"],
      PC = 32;

    function AC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const {
        benefit: DC,
        titleKey: lC,
        textKey: oC,
        params: AC,
        lapsed: KC,
        textKeyNoPurchase: LC,
        details: vC,
        onlyWhereSold: bC
      } = CC;
      if (cC = DC, !aC.includes(cC) || "string" !== typeof lC || "string" !== typeof oC || "boolean" !== typeof KC) return null;
      var cC;
      const hC = {};
      if ("object" === typeof AC && null !== AC)
        for (const [aC, PC] of Object.entries(AC)) "string" !== typeof PC && "number" !== typeof PC || (hC[aC] = PC);
      const kC = Array.isArray(vC) ? vC.filter((CC => "string" === typeof CC)).slice(0, PC) : [];
      return {
        benefit: DC,
        titleKey: lC,
        textKey: oC,
        params: hC,
        lapsed: KC,
        ..."string" === typeof LC ? {
          textKeyNoPurchase: LC
        } : {},
        ...kC.length > 0 ? {
          details: kC
        } : {},
        ...!0 === bC ? {
          onlyWhereSold: bC
        } : {}
      }
    }
    var KC = lC(29);

    function LC(CC) {
      return "refetchCode" === CC || "devDownloadJson" === CC || CC.startsWith("Plugin")
    }

    function vC(CC, DC) {
      if ("refetchCode" !== CC)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== CC)
          if (CC !== oC) Promise.all([lC.e(123), lC.e(124), lC.e(119), lC.e(121), lC.e(256)]).then((() => lC(54599))).then((lC => {
            let {
              runClientGameMessage: oC
            } = lC;
            oC(CC, DC)
          })).catch((DC => {
            console.error(`Game message ${CC} failed`, DC)
          }));
          else {
            const oC = AC(DC);
            if (null === oC) return;
            Promise.all([lC.e(228), lC.e(628)]).then((() => lC(54594))).then((CC => {
              let {
                openRankBenefitPopup: DC
              } = CC;
              DC(oC)
            })).catch((DC => {
              console.error(`Game message ${CC} failed`, DC)
            }))
          }
      else KC.h.zb("showPetUi", DC);
      else KC.h.zb("refetchCode")
    }
  },
  10262: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => AC,
      m: () => KC,
      n: () => LC
    });
    var oC = lC(29);
    const aC = "touchSprintChanged";
    let PC = !0;

    function AC() {
      return PC
    }

    function KC(CC) {
      CC !== PC && (PC = CC, oC.h.zb(aC, CC))
    }

    function LC(CC, DC) {
      return null !== CC && null !== DC && CC > DC
    }
  },
  52453: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      e: () => aC
    });
    const oC = ["recording", "freecam", "keyframe"];

    function aC() {
      const CC = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(CC[1]) << 32n | BigInt(CC[0])
    }
  },
  35759: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => KC,
      e: () => LC
    });
    var oC = lC(22);
    const aC = 24,
      PC = "farNametags",
      AC = 1e5;

    function KC() {
      var CC;
      return null === (CC = oC.e.get("showDistantNametags")) || void 0 === CC || CC
    }

    function LC() {
      var CC;
      return null !== (CC = function() {
        const CC = new URLSearchParams(window.location.search).get(PC),
          DC = null === CC || "" === CC ? NaN : Number(CC);
        return Number.isFinite(DC) && DC >= 0 ? Math.min(DC, AC) : null
      }()) && void 0 !== CC ? CC : KC() ? 0 : aC
    }
  },
  44255: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      blockIdOf: () => Av.d,
      clearWasmCameraScreen: () => wa,
      creativeItemIds: () => Ro.creativeItemIds,
      decodeMapSettings: () => vv,
      drainTextRerasters: () => NK.e,
      enchantmentPerksOf: () => Ro.enchantmentPerksOf,
      endGameHost: () => Ev,
      followCursorAim: () => Lv,
      followMenuPrefs: () => nP,
      loadAudio: () => rv,
      loadClientGame: () => Qv,
      loadTextIcons: () => NK.f,
      rasterText: () => YK.i,
      readBoardToEdit: () => Pv,
      readDrawCensus: () => bv.f,
      setTextHost: () => NK.o,
      setTextLocalPlayer: () => NK.p,
      showInCreativeInvenOf: () => Ro.showInCreativeInvenOf,
      startGameHost: () => Rv,
      startShellAnalytics: () => lv,
      startSkyFeed: () => EL,
      textChanged: () => NK.u,
      warmText: () => YK.o,
      wasmCameraScreen: () => na
    });
    lC(38645);
    var oC = lC(22),
      aC = lC(38871),
      PC = lC(41273),
      AC = lC(29),
      KC = lC(4883),
      LC = lC(38868),
      vC = lC(1438),
      bC = lC(684),
      cC = lC(40301),
      hC = lC(5928),
      kC = lC(38286),
      QC = lC(43104);
    const rC = QC.Ab / 4,
      yC = QC.q.PlaySound,
      iC = QC.q.SoundReset,
      XC = hC.V.ReplayFailed,
      RC = hC.V.RecorderEvent;
    class EC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = CC, this.memory = DC, this.audio = lC, this.serverIds = new Int32Array(256).fill(QC.Uc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(QC.v.BYTES)), this.renderPtr = 0, this.mc = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new QC.Z(CC, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.LAC(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(CC, DC) {
        const lC = this.eventView();
        return new Uint8Array(lC.buffer, lC.byteOffset + CC, DC)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return QC.v.localId(this.apiView, 0)
      }
      localDeaths() {
        return QC.v.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const CC = this.apiView,
          DC = QC.v.entRenderPtr(CC, 0),
          lC = QC.v.entVisPtr(CC, 0),
          oC = QC.v.entCapacity(CC, 0);
        if (DC !== this.renderPtr || lC !== this.visPtr || oC !== this.mc || this.renderBuffer !== this.buffer) {
          this.renderPtr = DC, this.visPtr = lC, this.mc = oC, this.renderBuffer = this.buffer;
          const CC = this.memoryView(Float32Array, DC, oC * rC, "the render array"),
            aC = this.memoryView(Uint8Array, lC, oC, "the visibility array");
          this.renderCapacity = CC && aC ? oC : 0, this.render = CC && aC ? CC : new Float32Array(0), this.vis = CC && aC ? aC : new Uint8Array(0)
        }
      }
      memoryView(CC, DC, lC, oC) {
        try {
          return (0, kC.n)(CC, this.memory().buffer, DC, lC, oC)
        } catch (aC) {
          return this.keepCorruption(aC), null
        }
      }
      memoryData(CC, DC, lC, oC) {
        try {
          return (0, kC.f)(this.memory().buffer, CC, DC, lC, oC)
        } catch (aC) {
          return this.keepCorruption(aC), null
        }
      }
      scratchData(CC, DC) {
        const lC = this.scratch(),
          oC = this.scratchView;
        return (null === oC || void 0 === oC ? void 0 : oC.buffer) === this.memory().buffer && oC.byteOffset === lC && oC.byteLength >= CC ? oC : (this.scratchView = this.memoryData(lC, CC, 8, DC), this.scratchView)
      }
      reportCorruption(CC) {
        this.keepCorruption(new kC.d(CC))
      }
      keepCorruption(CC) {
        if (!(CC instanceof kC.d)) throw CC;
        this.corruption ??= CC
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(CC, DC, lC) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: oC,
          len: aC
        } = CC;
        this.eventsPtr = oC, this.eventsLen = aC, this.eventsBuffer = null;
        const PC = this.eventView();
        for (let vC = 0; vC < aC;) {
          const CC = PC.getUint32(vC, !0),
            lC = 65535 & CC,
            oC = CC >>> 16,
            aC = vC + hC.T;
          if (lC === QC.q.EntitySpawned) {
            var AC;
            if (oC !== QC.Fb.BYTES) throw jC(lC, vC, oC);
            const CC = QC.Fb.serverId(PC, aC);
            this.spawned(CC, QC.Fb.index(PC, aC), QC.Fb.kind(PC, aC)), null === (AC = DC.entityAdded) || void 0 === AC || AC.call(DC, CC)
          } else if ((lC === QC.q.ChunkSlot || lC === QC.q.EntityInfoChanged) && !(0, QC.ee)(lC, PC, aC, oC, DC)) throw jC(lC, vC, oC);
          vC = aC + (0, hC.pe)(oC)
        }
        try {
          var KC;
          null === (KC = DC.afterPrescan) || void 0 === KC || KC.call(DC), this.throwCorruption(), !lC() && this.dispatch(CC, DC, lC) && (this.throwCorruption(), this.applyListener(), DC.afterWalk(CC.kind)), this.throwCorruption()
        } catch (LC) {
          throw LC instanceof kC.d && (this.corruption ??= LC), LC
        } finally {
          lC() || null !== this.corruption || this.applyDespawns(aC, DC)
        }
      }
      applyDespawns(CC, DC) {
        const lC = this.eventView();
        for (let aC = 0; aC < CC;) {
          const CC = lC.getUint32(aC, !0),
            PC = aC + hC.T;
          if ((65535 & CC) === QC.q.EntityDespawned && CC >>> 16 === QC.Fb.BYTES) {
            const CC = QC.Fb.serverId(lC, PC);
            var oC;
            if (this.despawned(CC, QC.Fb.index(lC, PC))) null === (oC = DC.entityRemoved) || void 0 === oC || oC.call(DC, CC)
          }
          aC = PC + (0, hC.pe)(CC >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(CC, DC, lC) {
        const {
          len: oC,
          net: aC,
          netOffsets: PC
        } = CC;
        let AC = this.eventView(),
          KC = 0;
        for (let wC = 0; wC < oC;) {
          const CC = AC.getUint32(wC, !0),
            oC = 65535 & CC,
            SC = CC >>> 16,
            BC = wC + hC.T;
          let sC = !1;
          if (KC < aC.length && PC[KC] === wC) DC.netEvent(aC[KC]), KC++, sC = !0;
          else if (oC === hC.V.LocalPlayerBound) {
            var LC;
            if (SC !== hC.Ib) throw jC(oC, wC, SC);
            null === (LC = DC.localPlayerBound) || void 0 === LC || LC.call(DC, AC.getInt32(BC, !0)), sC = !0
          } else if (oC === hC.V.LocalHurt) {
            var vC;
            if (SC !== hC.Fb) throw jC(oC, wC, SC);
            null === (vC = DC.localHurt) || void 0 === vC || vC.call(DC, AC.getInt32(BC, !0), AC.getFloat32(BC + 4, !0), AC.getUint32(BC + 8, !0)), sC = !0
          } else if (oC === hC.V.AttackHit) {
            var bC;
            if (SC !== hC.b) throw jC(oC, wC, SC);
            const CC = AC.getFloat32(BC, !0),
              lC = AC.getFloat32(BC + 4, !0),
              aC = AC.getFloat32(BC + 8, !0),
              PC = AC.getUint32(BC + 12, !0);
            null === (bC = DC.attackHit) || void 0 === bC || bC.call(DC, CC, lC, aC, 0 !== (PC & hC.j.Crit), 0 !== (PC & hC.j.HitSelf))
          } else if (oC === hC.V.PhysicsType) {
            var cC;
            if (SC !== hC.dc) throw jC(oC, wC, SC);
            null === (cC = DC.physicsType) || void 0 === cC || cC.call(DC, AC.getUint32(BC, !0), AC.getInt32(BC + 4, !0)), sC = !0
          } else if (oC === hC.V.VehicleEffect) {
            var kC;
            const CC = uC(AC, BC, SC);
            if (null === CC) throw jC(oC, wC, SC);
            null === (kC = DC.vehicleEffect) || void 0 === kC || kC.call(DC, CC.op, CC.name, CC.icon, CC.level, CC.durationMs), sC = !0
          } else if (oC === hC.V.ZoomChanged) {
            var rC;
            if (SC !== hC.$d) throw jC(oC, wC, SC);
            null === (rC = DC.zoomChanged) || void 0 === rC || rC.call(DC, AC.getFloat32(BC, !0), AC.getUint8(BC + 4)), sC = !0
          } else if (oC === hC.V.ZoomDisabled) {
            var EC;
            if (0 !== SC) throw jC(oC, wC, SC);
            null === (EC = DC.zoomDisabled) || void 0 === EC || EC.call(DC), sC = !0
          } else if (oC === hC.V.BhopDisabled) {
            var xC;
            if (0 !== SC) throw jC(oC, wC, SC);
            null === (xC = DC.bhopDisabled) || void 0 === xC || xC.call(DC), sC = !0
          } else if (oC === hC.V.GameCamera) {
            var nC;
            null === (nC = DC.gameCamera) || void 0 === nC || nC.call(DC, new Uint8Array(AC.buffer, AC.byteOffset + BC, SC).slice()), sC = !0
          } else if (oC === QC.q.ChunkSlot || oC === QC.q.EntityInfoChanged);
          else if (oC >= yC && oC <= iC) {
            if (this.audio && !this.audio.onAudioEvent(oC, AC, BC, SC)) throw jC(oC, wC, SC)
          } else if (oC >= XC && oC <= RC) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(oC, AC, BC, SC)) throw jC(oC, wC, SC);
              sC = !0
            }
          } else if (oC >= QC.dd && oC <= QC.hd && oC !== hC.V.EnvLighting) {
            if (!(0, QC.ee)(oC, AC, BC, SC, DC)) throw jC(oC, wC, SC);
            sC = !0
          }
          if (sC) {
            if (lC()) return !1;
            AC = this.eventView()
          }
          wC = BC + (0, hC.pe)(SC)
        }
        return !lC()
      }
      applyListener() {
        var CC;
        if (!this.audio) return;
        const DC = QC.v.audioViewPtr(this.apiView, 0),
          lC = this.memory().buffer;
        let oC = this.audioView;
        (null === (CC = oC) || void 0 === CC ? void 0 : CC.buffer) === lC && oC.byteOffset === DC || (oC = (0, kC.f)(lC, DC, QC.x.BYTES, 8, "the audio view"), this.audioView = oC), oC && this.audio.applyListener(oC)
      }
      indexOf(CC) {
        return this.indexById.get("number" === typeof CC ? CC : +CC)
      }
      isLocal(CC) {
        return CC !== QC.Uc && CC === QC.v.localId(this.apiView, 0)
      }
      ZE(CC) {
        const DC = [0, 0, 0];
        return this.readPosition("number" === typeof CC ? CC : +CC, DC) ? DC : null
      }
      readPosition(CC, DC) {
        const lC = this.apiView;
        if (void 0 !== this.indexById.get(CC) && this.isLocal(CC)) {
          for (let CC = 0; CC < 3; CC++) DC[CC] = QC.v.localPos(lC, 0, CC);
          return !0
        }
        return this.readDrawnPosition(CC, DC)
      }
      readDrawnPosition(CC, DC) {
        const lC = this.apiView,
          oC = this.indexById.get(CC);
        if (void 0 === oC || oC >= this.renderCapacity) return DC[0] = DC[1] = DC[2] = NaN, !1;
        const aC = oC * rC;
        for (let PC = 0; PC < 3; PC++) DC[PC] = this.render[aC + PC] + QC.v.origin(lC, 0, PC);
        return !0
      }
      checkValid(CC) {
        return void 0 !== this.indexOf(CC)
      }
      isAlive(CC) {
        const DC = this.indexOf(CC);
        if (void 0 === DC) return null;
        if (this.ensureViews(), DC >= this.renderCapacity) return null;
        const lC = this.vis[DC];
        return 0 === lC ? null : 0 !== (lC & QC.ae.Alive)
      }
      getEntityType(CC) {
        const DC = this.indexOf(CC);
        return void 0 === DC ? this.isLocal("number" === typeof CC ? CC : +CC) ? "Player" : null : nC(this.kinds[DC])
      }
      spawned(CC, DC, lC) {
        if (DC >= 1048576) throw new kC.d(`entity ${CC} spawned at index ${DC}`);
        this.ensureIndex(DC), this.serverIds[DC] === CC && null !== this.idStr[DC] || (this.idStr[DC] = String(CC)), this.serverIds[DC] = CC, this.kinds[DC] = lC, this.indexById.set(CC, DC)
      }
      despawned(CC, DC) {
        let lC = !1;
        return this.indexById.get(CC) === DC && (this.indexById.delete(CC), lC = !0), DC < this.serverIds.length && this.serverIds[DC] === CC && (this.serverIds[DC] = QC.Uc, this.kinds[DC] = 0, this.idStr[DC] = null), lC
      }
      ensureIndex(CC) {
        const DC = this.serverIds.length;
        if (CC < DC) return;
        let lC = 2 * DC;
        for (; lC <= CC;) lC *= 2;
        const oC = new Int32Array(lC).fill(QC.Uc);
        oC.set(this.serverIds), this.serverIds = oC;
        const aC = new Uint16Array(lC);
        aC.set(this.kinds), this.kinds = aC;
        for (let PC = DC; PC < lC; PC++) this.idStr.push(null)
      }
      eventView() {
        const CC = this.memory().buffer;
        return CC !== this.eventsBuffer && (this.eventsBuffer = CC, this.events = new DataView(CC, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const CC = this.memory().buffer;
        this.buffer = CC, this.viewPtr < 0 && (this.viewPtr = this.core.lPC()), this.view = new DataView(CC, this.viewPtr, QC.v.BYTES), this.rereadDirectory()
      }
    }

    function xC(CC) {
      return CC >>> QC.d === QC.u.Item
    }

    function nC(CC) {
      var DC, lC;
      const oC = CC & QC.e;
      switch (CC >>> QC.d) {
        case QC.u.Lifeform:
          return null !== (DC = bC.k[oC]) && void 0 !== DC ? DC : null;
        case QC.u.Throwable:
          return null !== (lC = cC.i[oC]) && void 0 !== lC ? lC : null;
        case QC.u.Mesh:
          return "Mesh";
        case QC.u.Audio:
          return "AudioEntity";
        case QC.u.Item:
          return "Item";
        default:
          return null
      }
    }
    const wC = new TextDecoder;

    function uC(CC, DC, lC) {
      if (lC < hC.Id.HEAD_BYTES) return null;
      const oC = CC.getUint32(DC, !0),
        aC = CC.getUint32(DC + 20, !0),
        PC = CC.getUint32(DC + 24, !0),
        AC = hC.Id.HEAD_BYTES + (0, hC.pe)(aC);
      if (oC !== hC.Id.UPDATE && oC !== hC.Id.REMOVE || aC > lC || AC + PC > lC) return null;
      const KC = (lC, oC) => wC.decode(new Uint8Array(CC.buffer, CC.byteOffset + DC + lC, oC)),
        LC = CC.getFloat64(DC + 12, !0);
      return {
        op: oC,
        level: CC.getFloat64(DC + 4, !0),
        durationMs: Number.isNaN(LC) ? null : LC,
        name: KC(hC.Id.HEAD_BYTES, aC),
        icon: KC(AC, PC)
      }
    }

    function jC(CC, DC, lC) {
      return new kC.d(`event ${CC} at ${DC} of ${lC} bytes`)
    }
    var SC = lC(7668),
      BC = lC(382),
      sC = lC(1355),
      ZC = lC(41264),
      UC = lC(41132),
      TC = lC(2226),
      dC = lC(43355),
      MC = lC(2178),
      IC = lC(38804),
      eC = lC(41325),
      qC = lC(41302),
      tC = lC(41286),
      FC = lC(43141),
      JC = lC(3541),
      OC = lC(41320);

    function VC(CC) {
      if (!(0, OC.h)(CC)) return null;
      const DC = Number(CC);
      return (0 | DC) === DC ? DC : null
    }
    class HC {
      constructor(CC) {
        this.api = CC, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, tC.q)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.hP = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = QC.Uc, this.localName = String(QC.Uc)
      }
      readView() {
        this.defaultPoseRead = !1, this.hP = null;
        const CC = this.api.queries.directorView() >= QC.qb.BYTES ? this.api.scratchData(QC.qb.BYTES, "the director's view") : null;
        null !== CC && (this.defaultFov = (0, MC.H)(QC.qb.fov(CC, 0)), this.baseFov = (0, MC.H)(QC.qb.baseFov(CC, 0)), this.aspect = QC.qb.aspect(CC, 0), this.bodyHeading = QC.qb.bodyHeading(CC, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(CC) {
        this.viewHeading = CC
      }
      get localPlayerId() {
        const CC = QC.v.localId(this.api.apiView, 0);
        return CC !== this.localId && (this.localId = CC, this.localName = String(CC)), this.localName
      }
      getEntityPosition(CC) {
        return this.readEntity(CC) ? this.entityFeet : null
      }
      getEntityAimPoint(CC) {
        return this.readEntity(CC) ? this.entityAim : null
      }
      getEntityHeading(CC) {
        const DC = VC(CC);
        if (null === DC) return null;
        const lC = QC.v.localId(this.api.apiView, 0);
        return DC === lC && lC !== QC.Uc ? this.viewHeading : this.readEntity(CC) ? this.entityHeading : null
      }
      getEntityPitch(CC) {
        return this.readEntity(CC) ? this.entityPitch : null
      }
      getEntityLookHeading(CC) {
        return this.readEntity(CC) ? this.entityLookHeading : null
      }
      raycastTerrain(CC, DC, lC) {
        const oC = this.api.queries.cameraSweep(CC[0], CC[1], CC[2], DC[0], DC[1], DC[2], lC);
        return oC < lC - 1e-6 ? oC : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const CC = this.defaultPose;
        CC.fov = this.defaultFov;
        const DC = this.api.queries.directorDefaultPose() >= QC.kb.BYTES ? this.api.scratchData(QC.kb.BYTES, "the director's default pose") : null;
        if (null === DC) return CC;
        for (let lC = 0; lC < 3; lC++) CC.position[lC] = QC.kb.eye(DC, 0, lC);
        return CC.heading = QC.kb.heading(DC, 0), CC.pitch = QC.kb.pitch(DC, 0), CC
      }
      getDefaultFov() {
        return this.defaultFov
      }
      getBaseFov() {
        return this.baseFov
      }
      getAspectRatio() {
        return this.aspect
      }
      readEntity(CC) {
        const DC = VC(CC);
        if (null === DC) return !1;
        if (DC === this.hP) return this.entityLive;
        this.hP = DC;
        const lC = this.api.queries.directorEntity(DC) >= QC.nb.BYTES ? this.api.scratchData(QC.nb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== lC, null === lC) return !1;
        for (let PC = 0; PC < 3; PC++) this.entityFeet[PC] = QC.nb.feet(lC, 0, PC), this.entityAim[PC] = this.entityFeet[PC];
        this.entityAim[1] += QC.nb.eyeHeight(lC, 0), this.entityHeading = QC.nb.heading(lC, 0);
        const oC = QC.nb.pitch(lC, 0);
        this.entityPitch = Number.isNaN(oC) ? null : oC;
        const aC = QC.nb.lookHeading(lC, 0);
        return this.entityLookHeading = Number.isNaN(aC) ? null : aC, !0
      }
    }
    const WC = {
        mode: "default"
      },
      mC = {
        show: () => {},
        clear: () => {}
      };

    function fC() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class GC {
      constructor(CC) {
        this.options = CC, this.Zc = void 0, this.director = void 0, this.latest = WC, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          mJ: 0,
          GJ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = QC.jb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.hy = new Int32Array(3 * QC.Fd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * QC.Fd), this.Zc = new HC(CC.api), this.director = new qC.b(this.Zc)
      }
      settingsChanged(CC) {
        let DC = WC;
        if (CC.length > 0) try {
          DC = (0, FC.d)(CC)
        } catch {}
        this.latest = DC, this.pending = DC
      }
      call(CC, DC, lC, oC, aC, PC) {
        var AC, KC;
        this.holding = !1;
        const LC = this.answeredPose && 0 === (oC & QC.pb.Held);
        let vC;
        try {
          vC = this.answer(CC, DC, lC, oC, aC, PC), this.threw = !1
        } catch (bC) {
          this.options.reportError(bC);
          vC = !this.threw && this.answeredPose && !LC ? this.sendLastPose() : QC.jb.None, this.threw = !0
        }
        return this.answeredPose = vC !== QC.jb.None, this.holding = this.answeredPose && !LC, null === (AC = (KC = this.options).showFacing) || void 0 === AC || AC.call(KC, this.holding ? this.facing : null), vC
      }
      holdsView() {
        return this.holding
      }
      answer(CC, DC, lC, oC, aC, PC) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          Zc: AC
        } = this;
        AC.readView();
        if (0 !== (oC & QC.pb.Held) || AC.setViewHeading((0, IC.v)(AC.bodyHeading)), void 0 !== this.pending) {
          const CC = this.pending;
          this.pending = void 0, this.director.setSettings(CC), this.syncShownSettings()
        }
        this.readLook((0, JC.d)(DC), (0, JC.d)(lC), oC, (0, JC.d)(aC), (0, JC.d)(PC));
        const KC = this.director.update(CC / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !KC) return QC.jb.None;
        const LC = this.lastPose;
        return (0, tC.m)(KC.position, LC.position), LC.heading = (0, IC.v)(KC.heading), LC.pitch = (0, IC.i)(KC.pitch), LC.fovRadians = (0, MC.o)(KC.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return QC.jb.Pose;
        switch (this.facing) {
          case "camera":
            return QC.jb.FaceCamera;
          case "cursor":
            return QC.jb.FaceCursor;
          default:
            return QC.jb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: CC,
          heading: DC,
          pitch: lC,
          fovRadians: oC
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(CC[0], CC[1], CC[2], DC, lC, oC) ? QC.jb.None : this.lastAnswer
      }
      afterFrame(CC) {
        CC ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = WC, this.idle()
      }
      restart() {
        const CC = this.holding;
        this.idle(), this.holding = CC
      }
      idle() {
        var CC, DC;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new qC.b(this.Zc), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (CC = (DC = this.options).showFacing) || void 0 === CC || CC.call(DC, null), this.setCentres(0)
      }
      syncShownSettings() {
        const CC = this.director.getSettings();
        if (CC === this.shownSettings) return;
        this.shownSettings = CC;
        const DC = (0, eC.h)(CC);
        this.facing = DC.facing, this.mouseTurns = DC.mouseTurns
      }
      readLook(CC, DC, lC, oC, aC) {
        const PC = this.look,
          AC = 0 !== (lC & QC.pb.LookPointed);
        if (null === this.mouseTurns && !AC) return PC.mJ = 0, PC.GJ = 0, void(PC.pointedAt = void 0);
        let KC;
        AC && (this.pointedAt.heading = oC, this.pointedAt.pitch = aC, KC = this.pointedAt);
        const {
          Zc: LC
        } = this;
        LC.setViewHeading((0, eC.e)(LC.getViewHeading(), CC, DC, KC, "look" === this.mouseTurns, PC))
      }
      writeCentres(CC) {
        const DC = this.next,
          lC = Math.min(CC.length, QC.Fd);
        for (let oC = 0; oC < lC; oC++)
          for (let lC = 0; lC < 3; lC++) DC[3 * oC + lC] = Math.floor(CC[oC][lC] / QC.C);
        this.setCentres(lC)
      }
      setCentres(CC) {
        const {
          hy: DC,
          next: lC
        } = this;
        let oC = CC === this.centresLen;
        for (let aC = 0; oC && aC < 3 * CC; aC++) oC = DC[aC] === lC[aC];
        oC || (DC.fill(0), DC.set(lC.subarray(0, 3 * CC)), this.centresLen = CC, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const CC = this.options.cmd();
        null !== CC && (0, QC.If)(CC, 0, this.hy, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var CC, DC, lC;
        return null !== (CC = null === (DC = (lC = this.options).screen) || void 0 === DC ? void 0 : DC.call(lC)) && void 0 !== CC ? CC : mC
      }
      hidden() {
        var CC;
        return (null !== (CC = this.options.isPageHidden) && void 0 !== CC ? CC : fC)()
      }
      now() {
        var CC, DC, lC;
        return null !== (CC = null === (DC = (lC = this.options).now) || void 0 === DC ? void 0 : DC.call(lC)) && void 0 !== CC ? CC : performance.now()
      }
    }
    var gC = lC(41217),
      zC = lC(38294);
    const YC = QC.C * QC.C * QC.C,
      NC = Math.log2(QC.C),
      pC = QC.C - 1,
      CD = 65535,
      DD = QC.P.BYTES / 4,
      lD = new Uint16Array(YC);

    function oD(CC, DC, lC) {
      return CC * QC.C * QC.C + DC * QC.C + lC
    }
    class aD {
      constructor(CC) {
        this.chunk = CC
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(CC, DC, lC) {
        return oD(CC, DC, lC)
      }
    }
    class PD {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class AD {
      constructor(CC, DC, lC, oC) {
        this.table = CC, this.slot = DC, this.generation = lC, this.epoch = oC, this.Yh = new aD(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = lD, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get pQ() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get Gk() {
        const CC = this.gameVoxels(),
          DC = this.layers ??= new Uint16Array(QC.C);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let lC = 0; 0 !== this.staleLayers; lC++) {
          const oC = 1 << lC;
          0 !== (this.staleLayers & oC) && (this.staleLayers &= ~oC, DC[lC] = KD(CC, lC))
        }
        return DC
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const CC = this.voxelData(),
          DC = this.writes;
        if (null === DC || 0 === DC.ids.size) return CC;
        if (DC.from !== CC) {
          const lC = DC.patched ??= new Uint16Array(YC);
          lC.set(CC);
          for (const [CC, oC] of DC.ids) lC[CC] = oC;
          DC.from = CC
        }
        return DC.patched
      }
      written(CC) {
        var DC;
        return null === (DC = this.writes) || void 0 === DC ? void 0 : DC.ids.get(CC)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(CC, DC, lC) {
        const oC = this.writes ??= new PD;
        oC.ids.set(CC, DC), lC && oC.cleared.add(CC), null !== oC.from && (oC.patched[CC] = DC);
        const aC = 1 << (CC >> NC & pC);
        oC.layers |= aC, this.staleLayers |= aC, this.writeCount++
      }
      clearWrites() {
        const CC = this.writes;
        null !== CC && (this.staleLayers |= CC.layers, CC.ids.clear(), CC.cleared.clear(), CC.layers = 0, CC.from = null)
      }
      dataCleared(CC) {
        var DC;
        return !0 === (null === (DC = this.writes) || void 0 === DC ? void 0 : DC.cleared.has(CC))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const CC = this.table.slotWords(),
          DC = this.slot * DD;
        if (this.epoch !== this.table.epoch || DC + DD > CC.length || 0 === CC[DC + 3] || CC[DC + 2] !== this.generation) return this.data = lD, this.dataPtr = 0, lD;
        this.version = CC[DC + 1];
        const lC = CC[DC + 0],
          oC = CC.buffer;
        return lC === this.dataPtr && oC === this.dataBuffer || (this.dataPtr = lC, this.dataBuffer = oC, this.data = this.table.voxelsAt(oC, lC)), this.data
      }
    }

    function KD(CC, DC) {
      const lC = CC[DC * QC.C];
      for (let oC = 0; oC < QC.C; oC++) {
        const aC = oD(oC, DC, 0);
        for (let DC = 0; DC < QC.C; DC++)
          if (CC[aC + DC] !== lC) return CD
      }
      return lC
    }
    const LD = new Uint32Array(0);

    function vD(CC, DC, lC) {
      return oD(CC & pC, DC & pC, lC & pC)
    }
    class bD {
      constructor(CC, DC) {
        this.memory = CC, this.apiView = DC, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = LD, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = LD, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(CC, DC, lC, oC, aC, PC) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, PC === QC.T.ResetAll) return this.chunks.clear(), void this.epoch++;
        if (PC !== QC.T.Stored && PC !== QC.T.Unloaded) throw new kC.d(`ChunkSlot flags ${PC}`);
        const AC = (0, zC.d)(CC, DC, lC);
        if (AC < 0) return;
        if (PC === QC.T.Unloaded) return void this.chunks.delete(AC);
        const KC = this.chunks.get(AC);
        (null === KC || void 0 === KC ? void 0 : KC.slot) === oC && KC.generation === aC || this.chunks.set(AC, new AD(this, oC, aC, this.epoch))
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const CC = this.apiView(),
          DC = QC.v.chunkSlotsPtr(CC, 0),
          lC = QC.v.chunkSlotsLen(CC, 0);
        DC === this.slotsPtr && lC === this.slotsLen || (this.slotsPtr = DC, this.slotsLen = lC, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const CC = this.apiView(),
          DC = QC.v.walkThroughPtr(CC, 0),
          lC = QC.v.walkThroughLen(CC, 0);
        DC === this.walkPtr && lC === this.walkLen || (this.walkPtr = DC, this.walkLen = lC, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const CC of this.written) CC.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const CC = this.memory().buffer;
        var DC;
        CC !== this.slotsBuffer && (this.slotsBuffer = CC, this.slots = null !== (DC = (0, kC.n)(Uint32Array, CC, this.slotsPtr, this.slotsLen * DD, "the chunk directory")) && void 0 !== DC ? DC : LD);
        return this.slots
      }
      voxelsAt(CC, DC) {
        try {
          var lC;
          return null !== (lC = (0, kC.n)(Uint16Array, CC, DC, YC, "a chunk's voxels")) && void 0 !== lC ? lC : lD
        } catch (oC) {
          if (!(oC instanceof kC.d)) throw oC;
          return this.corruption ??= oC, lD
        }
      }
      chunk(CC, DC, lC) {
        var oC;
        return null !== (oC = this.chunks.get((0, zC.d)(CC, DC, lC))) && void 0 !== oC ? oC : null
      }
      isLoaded(CC, DC, lC) {
        return void 0 !== this.chunkAt(Math.floor(CC), Math.floor(DC), Math.floor(lC))
      }
      xK(CC, DC, lC) {
        var oC;
        const aC = Math.floor(CC),
          PC = Math.floor(DC),
          AC = Math.floor(lC),
          KC = this.chunkAt(aC, PC, AC);
        if (!KC) return 0;
        const LC = vD(aC, PC, AC);
        return null !== (oC = KC.written(LC)) && void 0 !== oC ? oC : KC.voxelData()[LC]
      }
      setOverlay(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const PC = this.chunkAt(CC, DC, lC);
        return !!PC && (PC.hasWrites() || this.written.push(PC), PC.write(vD(CC, DC, lC), oC, aC), !0)
      }
      version(CC, DC, lC) {
        var oC, aC;
        return null !== (oC = null === (aC = this.chunks.get((0, zC.d)(CC, DC, lC))) || void 0 === aC ? void 0 : aC.pQ) && void 0 !== oC ? oC : null
      }
      scan(CC, DC, lC, oC, aC, PC, AC, KC) {
        const LC = QC.C;
        let vC = 0;
        for (let bC = Math.floor(DC / LC); bC * LC < aC; bC++) {
          const cC = bC * LC,
            hC = Math.min(aC - cC, LC);
          for (let aC = Math.floor(CC / LC); aC * LC < oC; aC++) {
            const kC = aC * LC,
              QC = Math.min(oC - kC, LC);
            for (let oC = Math.floor(lC / LC); oC * LC < PC; oC++) {
              const rC = this.chunks.get((0, zC.d)(aC, bC, oC));
              if (!rC) continue;
              const yC = oC * LC,
                iC = Math.max(lC - yC, 0),
                XC = Math.min(PC - yC, LC),
                RC = rC.Gk,
                EC = rC.gameVoxels();
              for (let lC = Math.max(DC - cC, 0); lC < hC; lC++) {
                const DC = RC[lC];
                if (DC === CD || 0 !== AC[DC]) {
                  vC++;
                  for (let DC = Math.max(CC - kC, 0); DC < QC; DC++) {
                    const CC = oD(DC, lC, 0);
                    for (let oC = iC; oC < XC; oC++) {
                      const aC = EC[CC + oC];
                      0 !== AC[aC] && KC.push(kC + DC, cC + lC, yC + oC, aC)
                    }
                  }
                }
              }
            }
          }
        }
        return vC
      }
      columnTops(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        (0, gC.c)(((CC, DC, lC) => {
          var oC;
          return null !== (oC = this.chunks.get((0, zC.d)(CC, DC, lC))) && void 0 !== oC ? oC : null
        }), CD, CC, DC, lC, oC, aC, PC, AC, KC, LC)
      }
      dataCleared(CC, DC, lC) {
        var oC;
        const aC = Math.floor(CC),
          PC = Math.floor(DC),
          AC = Math.floor(lC);
        return !0 === (null === (oC = this.chunkAt(aC, PC, AC)) || void 0 === oC ? void 0 : oC.dataCleared(vD(aC, PC, AC)))
      }
      isWalkThrough(CC) {
        if (!Number.isInteger(CC) || CC < 0 || CC > 65535) return !1;
        const DC = this.walkWords(),
          lC = CC >>> 5;
        return lC < DC.length && 1 === (DC[lC] >>> (31 & CC) & 1)
      }
      walkWords() {
        const CC = this.memory().buffer;
        var DC;
        CC !== this.walkBuffer && (this.walkBuffer = CC, this.walk = null !== (DC = (0, kC.n)(Uint32Array, CC, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== DC ? DC : LD);
        return this.walk
      }
      chunkAt(CC, DC, lC) {
        if ((0 | CC) !== CC || (0 | DC) !== DC || (0 | lC) !== lC) return;
        const oC = (0, zC.d)(CC >> NC, DC >> NC, lC >> NC);
        return oC !== this.lastKey && (this.lastKey = oC, this.lastChunk = this.chunks.get(oC)), this.lastChunk
      }
    }
    var cD = lC(40585),
      hD = lC(39914),
      kD = lC(40283),
      QD = lC(38534),
      rD = lC(38783),
      yD = lC(35772),
      iD = lC(41226),
      XD = lC(226);
    const RD = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town"],
      ED = [
        ["ZombieGrunt1", 34],
        ["ZombieGrunt2", 34],
        ["ZombieGrunt3", 34],
        ["ZombieHurt1", 34],
        ["ZombieHurt2", 34],
        ["ZombieHurt3", 34],
        ["ZombieHurt4", 34],
        ["bass", 35],
        ["bassattack", 35],
        ["bd", 35],
        ["bearRoar1", 15],
        ["bearRoar2", 15],
        ["bearRoar3", 15],
        ["bearRoar4", 15],
        ["bearRoar5", 15],
        ["beep", 38],
        ["bigDrumSwish1", 35],
        ["bigDrumSwish2", 35],
        ["bigDrumSwish3", 35],
        ["bow", 45],
        ["bucketEmpty1", 45],
        ["bucketEmpty2", 45],
        ["bucketEmpty3", 45],
        ["bucketFill1", 45],
        ["bucketFill2", 45],
        ["bucketFill3", 45],
        ["bullet_shell_bounce_general_07", 8],
        ["bullet_shell_bounce_general_08", 8],
        ["burp", 45],
        ["cameraShutter", 36],
        ["cannonFire1", 39],
        ["cannonFire2", 39],
        ["cannonFire3", 39],
        ["carCrash", 1],
        ["carDoorClose", 1],
        ["carDoorOpen", 1],
        ["carDriveLoop", 1],
        ["carEngineStart", 1],
        ["carHorn", 1],
        ["carIdleLoop", 1],
        ["carLockChirp", 1],
        ["cashRegister", 40],
        ["catHiss1", 16],
        ["catHiss2", 16],
        ["catHiss3", 16],
        ["catHiss4", 16],
        ["catHurt1", 16],
        ["catHurt2", 16],
        ["catHurt3", 16],
        ["catMeow1", 16],
        ["catMeow2", 16],
        ["catMeow3", 16],
        ["catMeow4", 16],
        ["catMeow5", 16],
        ["caughtFish", 6],
        ["chestClose", 45],
        ["chestOpen", 45],
        ["cloth1", 4],
        ["cloth2", 4],
        ["cloth3", 4],
        ["cloth4", 4],
        ["coinsDrop", 36],
        ["cowHurt1", 17],
        ["cowMoo1", 17],
        ["cowMoo2", 17],
        ["cowMoo3", 17],
        ["croneAttack1", 18],
        ["croneHurt1", 18],
        ["croneIdle1", 18],
        ["crowdAmbience", 2],
        ["crowdCheer", 2],
        ["crowdMurmur", 52],
        ["cryptWhoosh", 3],
        ["deerGrunt1", 19],
        ["deerHurt1", 19],
        ["dogBark1", 20],
        ["dogBark2", 20],
        ["dogBark3", 20],
        ["dogGrowl1", 20],
        ["dogGrowl2", 20],
        ["dogGrowl3", 20],
        ["dogHurt1", 20],
        ["dogHurt2", 20],
        ["doorClose", 45],
        ["doorClose2", 45],
        ["doorKnock", 3],
        ["doorOpen-bloxd1", 45],
        ["doorOpen-bloxd2", 45],
        ["doorbell", 52],
        ["drink", 45],
        ["drumSwish1", 35],
        ["drumSwish2", 35],
        ["eat1", 45],
        ["equip_leather1", 45],
        ["exp_collect", 41],
        ["exp_levelup", 41],
        ["extinguisherSpray", 5],
        ["fallsmall", 42],
        ["fennecYip1", 21],
        ["fennecYip2", 21],
        ["fennecYip3", 21],
        ["fireAlarmBell", 5],
        ["fireBurn", 43],
        ["fireCrackle", 5],
        ["fireTruckHorn", 5],
        ["firecracker1", 44],
        ["firecracker2", 44],
        ["firecracker3", 44],
        ["firecracker4", 44],
        ["futureStrangePulse", 3],
        ["game_start_countdown_01", 7],
        ["game_start_countdown_02", 7],
        ["game_start_countdown_03", 7],
        ["game_start_countdown_final", 7],
        ["gateCreak", 52],
        ["glass1", 4],
        ["glass2", 4],
        ["glass3", 4],
        ["golemGrunt1", 22],
        ["golemGrunt2", 22],
        ["gorillaIdle1", 23],
        ["gorillaIdle2", 23],
        ["gorillaIdle3", 23],
        ["gorillaIdle4", 23],
        ["gorillaRoar1", 23],
        ["grass1", 4],
        ["grass2", 4],
        ["grass3", 4],
        ["grass4", 4],
        ["gravel1", 4],
        ["gravel2", 4],
        ["gravel3", 4],
        ["gravel4", 4],
        ["handcuffsLock", 37],
        ["harp_pling", 35],
        ["hat", 35],
        ["hauntedHorrorImpact", 3],
        ["headshot_04", 8],
        ["headshot_06", 8],
        ["headshot_08", 8],
        ["headshot_11", 8],
        ["hit1", 50],
        ["hit2", 50],
        ["hit3", 50],
        ["hoeTill1", 45],
        ["hoeTill2", 45],
        ["hoeTill3", 45],
        ["hoeTill4", 45],
        ["horrorAccent1", 3],
        ["horrorFright", 3],
        ["horrorMaleDrone", 3],
        ["horseHurt1", 24],
        ["horseHurt2", 24],
        ["horseIdle1", 24],
        ["horseIdle2", 24],
        ["horseIdle3", 24],
        ["indicatorTick", 1],
        ["intensiveRainLoop", 3],
        ["jobComplete", 36],
        ["keysJingle", 52],
        ["kidsPlaying", 52],
        ["knightGrunt1", 25],
        ["knightGrunt2", 25],
        ["knightGrunt3", 25],
        ["laugh1", 46],
        ["laugh2", 46],
        ["laugh3", 46],
        ["lavaFlow", 0],
        ["levelup", 35],
        ["lowDrum1", 35],
        ["lowDrum2", 35],
        ["lowDrum3", 35],
        ["magicAccent1", 47],
        ["magicAccent2", 47],
        ["magicAccent3", 47],
        ["magicAccent4", 47],
        ["messageReceive", 36],
        ["metalDoorKnock", 3],
        ["ominousBellHit", 3],
        ["parkBirds", 52],
        ["phoneNotify", 36],
        ["phoneTap", 36],
        ["phoneVibrate", 36],
        ["pickUp", 4],
        ["pigHurt1", 26],
        ["pigHurt2", 26],
        ["pigHurt3", 26],
        ["pigOink1", 26],
        ["pigOink2", 26],
        ["pigOink3", 26],
        ["pigOink4", 26],
        ["pigOink5", 26],
        ["pistol_cock_01", 9],
        ["pistol_cock_02", 9],
        ["pistol_cock_03", 9],
        ["pistol_cock_06", 9],
        ["pistol_magazine_load_01", 9],
        ["pistol_magazine_load_02", 9],
        ["pistol_magazine_load_03", 9],
        ["pistol_magazine_unload_01", 9],
        ["pistol_magazine_unload_02", 9],
        ["pistol_magazine_unload_03", 9],
        ["pistol_shot_01", 9],
        ["pistol_shot_02", 9],
        ["pistol_shot_03", 9],
        ["pistol_shot_04", 9],
        ["pistol_shot_05", 9],
        ["pulseFromTheDark", 3],
        ["radioBeep", 37],
        ["radioChatter", 37],
        ["reaverAttack1", 27],
        ["reaverAttack2", 27],
        ["reaverAttack3", 27],
        ["reaverGrunt1", 27],
        ["reaverGrunt2", 27],
        ["reaverGrunt3", 27],
        ["reel", 6],
        ["refereeWhistle", 2],
        ["reverseBeep", 1],
        ["rifle_cock_01", 10],
        ["rifle_cock_02", 10],
        ["rifle_magazine_load_01", 10],
        ["rifle_magazine_load_02", 10],
        ["rifle_magazine_load_03", 10],
        ["rifle_magazine_unload_01", 10],
        ["rifle_magazine_unload_02", 10],
        ["rifle_magazine_unload_04", 10],
        ["rifle_shot_01", 10],
        ["rifle_shot_02", 10],
        ["rifle_shot_03", 10],
        ["rifle_shot_04", 10],
        ["rocketEngineLoop", 51],
        ["rpgBeltCloth1", 49],
        ["rpgBeltCloth2", 49],
        ["rpgBeltHandle1", 49],
        ["rpgBeltHandle2", 49],
        ["rpgBookClose", 49],
        ["rpgBookFlip1", 49],
        ["rpgBookFlip2", 49],
        ["rpgBookFlip3", 49],
        ["rpgBookOpen", 49],
        ["rpgBookPlace1", 49],
        ["rpgBookPlace2", 49],
        ["rpgBookPlace3", 49],
        ["rpgChop", 49],
        ["rpgCloth1", 49],
        ["rpgCloth2", 49],
        ["rpgCloth3", 49],
        ["rpgCloth4", 49],
        ["rpgCreak1", 49],
        ["rpgCreak2", 49],
        ["rpgCreak3", 49],
        ["rpgDoorClose1", 49],
        ["rpgDoorClose2", 49],
        ["rpgDoorClose3", 49],
        ["rpgDoorClose4", 49],
        ["rpgDoorOpen1", 49],
        ["rpgDoorOpen2", 49],
        ["rpgDrawKnife1", 49],
        ["rpgDrawKnife2", 49],
        ["rpgDrawKnife3", 49],
        ["rpgDropLeather", 49],
        ["rpgFootstep00", 49],
        ["rpgFootstep01", 49],
        ["rpgFootstep02", 49],
        ["rpgFootstep03", 49],
        ["rpgFootstep04", 49],
        ["rpgFootstep05", 49],
        ["rpgFootstep06", 49],
        ["rpgFootstep07", 49],
        ["rpgFootstep08", 49],
        ["rpgFootstep09", 49],
        ["rpgHandleCoins1", 49],
        ["rpgHandleCoins2", 49],
        ["rpgHandleSmallLeather1", 49],
        ["rpgHandleSmallLeather2", 49],
        ["rpgKnifeSlice1", 49],
        ["rpgKnifeSlice2", 49],
        ["rpgMetalClick", 49],
        ["rpgMetalLatch", 49],
        ["rpgMetalPot1", 49],
        ["rpgMetalPot2", 49],
        ["rpgMetalPot3", 49],
        ["runningSteps", 37],
        ["sand1", 4],
        ["sand2", 4],
        ["sand3", 4],
        ["sand4", 4],
        ["seatbeltClick", 1],
        ["semiAuto_cock_01", 11],
        ["semiAuto_cock_02", 11],
        ["semiAuto_cock_03", 11],
        ["semiAuto_cock_04", 11],
        ["semiAuto_cock_05", 11],
        ["semiAuto_first_shot_01", 11],
        ["semiAuto_magazine_load_01", 11],
        ["semiAuto_magazine_load_02", 11],
        ["semiAuto_magazine_load_03", 11],
        ["semiAuto_magazine_load_04", 11],
        ["semiAuto_magazine_load_05", 11],
        ["semiAuto_magazine_unload_01", 11],
        ["semiAuto_magazine_unload_02", 11],
        ["semiAuto_magazine_unload_03", 11],
        ["semiAuto_magazine_unload_04", 11],
        ["semiAuto_shot_01", 11],
        ["semiAuto_shot_02", 11],
        ["semiAuto_shot_03", 11],
        ["semiAuto_shot_04", 11],
        ["semiAuto_shot_05", 11],
        ["semiAuto_shot_06", 11],
        ["semiAuto_shot_07", 11],
        ["semiAuto_shot_08", 11],
        ["semiAuto_tail_only_shot_01", 11],
        ["sheepBaa1", 28],
        ["sheepBaa2", 28],
        ["sheepBaa3", 28],
        ["sheepBaa4", 28],
        ["sheepHurt1", 28],
        ["shopDoorbell", 52],
        ["shotgun_cock_01", 12],
        ["shotgun_cock_02", 12],
        ["shotgun_cock_03", 12],
        ["shotgun_cock_04", 12],
        ["shotgun_cock_05", 12],
        ["shotgun_load_bullet_01", 12],
        ["shotgun_load_bullet_02", 12],
        ["shotgun_load_bullet_03", 12],
        ["shotgun_load_bullet_04", 12],
        ["shotgun_load_bullet_05", 12],
        ["shotgun_load_bullet_06", 12],
        ["shotgun_load_bullet_07", 12],
        ["shotgun_load_bullet_08", 12],
        ["shotgun_shot_01", 12],
        ["shotgun_shot_02", 12],
        ["shotgun_shot_03", 12],
        ["shotgun_shot_04", 12],
        ["sirenChirp", 37],
        ["sirenWail", 37],
        ["sirenYelp", 37],
        ["skeletonRattle1", 29],
        ["skeletonRattle2", 29],
        ["skeletonRattle3", 29],
        ["skeletonRattle4", 29],
        ["snare", 35],
        ["snow1", 4],
        ["snow2", 4],
        ["snow3", 4],
        ["snow4", 4],
        ["sonarBeep", 35],
        ["splash1", 48],
        ["stagGrunt1", 30],
        ["stagHurt1", 30],
        ["stalkerAttack1", 31],
        ["stalkerIdle1", 31],
        ["step_cloth1", 50],
        ["step_cloth2", 50],
        ["step_cloth3", 50],
        ["step_cloth4", 50],
        ["step_grass1", 50],
        ["step_grass2", 50],
        ["step_grass3", 50],
        ["step_grass4", 50],
        ["step_grass5", 50],
        ["step_gravel1", 50],
        ["step_gravel2", 50],
        ["step_gravel3", 50],
        ["step_gravel4", 50],
        ["step_sand2", 50],
        ["step_sand3", 50],
        ["step_sand4", 50],
        ["step_sand5", 50],
        ["step_snow1", 50],
        ["step_snow2", 50],
        ["step_snow3", 50],
        ["step_snow4", 50],
        ["step_stone1", 50],
        ["step_stone2", 50],
        ["step_stone3", 50],
        ["step_stone4", 50],
        ["step_stone5", 50],
        ["step_stone6", 50],
        ["step_wood1", 50],
        ["step_wood2", 50],
        ["step_wood3", 50],
        ["step_wood4", 50],
        ["step_wood5", 50],
        ["step_wood6", 50],
        ["stone1", 4],
        ["stone2", 4],
        ["stone3", 4],
        ["stone4", 4],
        ["stunZap", 37],
        ["submachine_cock_01", 13],
        ["submachine_cock_02", 13],
        ["submachine_cock_03", 13],
        ["submachine_cock_04", 13],
        ["submachine_first_shot_01", 13],
        ["submachine_magazine_load_01", 13],
        ["submachine_magazine_load_02", 13],
        ["submachine_magazine_load_03", 13],
        ["submachine_magazine_load_04", 13],
        ["submachine_magazine_unload_01", 13],
        ["submachine_magazine_unload_02", 13],
        ["submachine_magazine_unload_03", 13],
        ["submachine_shot_01", 13],
        ["submachine_shot_02", 13],
        ["submachine_shot_03", 13],
        ["submachine_shot_04", 13],
        ["submachine_shot_05", 13],
        ["submachine_shot_06", 13],
        ["submachine_shot_07", 13],
        ["submachine_shot_08", 13],
        ["submachine_shot_09", 13],
        ["submachine_tail_only_shot_01", 13],
        ["successfulBowHit", 45],
        ["suspenseRiser", 3],
        ["sweep6", 50],
        ["thunderRain", 3],
        ["tillPurchase", 36],
        ["trapdoorOpen", 45],
        ["trumpetFlare", 35],
        ["trumpetNote1", 35],
        ["trumpetNote2", 35],
        ["trumpetNote3", 35],
        ["tyreScreech", 1],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 32],
        ["warperGrunt2", 32],
        ["warperGrunt3", 32],
        ["warperGrunt4", 32],
        ["warperGrunt5", 32],
        ["warperPhase1", 32],
        ["warperPhase2", 32],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
        ["waterSwim1", 14],
        ["waterSwim2", 14],
        ["waterSwim3", 14],
        ["waterSwim4", 14],
        ["waterUnder", 14],
        ["whistle", 37],
        ["wood1", 4],
        ["wood2", 4],
        ["wood3", 4],
        ["wood4", 4],
        ["wraithGrunt1", 33],
        ["wraithGrunt2", 33],
        ["wraithHurt", 33],
        ["zapAccent1", 3],
        ["zapAccent2", 3]
      ],
      xD = ED.map((CC => {
        let [DC] = CC;
        return DC
      })),
      nD = Uint8Array.from(ED, (CC => {
        let [, DC] = CC;
        return DC
      })),
      wD = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      uD = 8,
      jD = [
        [20, 3],
        [23, 3],
        [26, 2],
        [30, 3],
        [57, 4],
        [83, 2],
        [86, 2],
        [115, 3],
        [125, 4],
        [129, 4],
        [137, 4],
        [192, 4],
        [196, 3],
        [199, 3],
        [202, 5],
        [219, 2],
        [221, 3],
        [224, 3],
        [227, 4],
        [284, 4],
        [289, 5],
        [295, 5],
        [300, 4],
        [304, 8],
        [319, 5],
        [324, 8],
        [332, 4],
        [344, 4],
        [354, 4],
        [358, 5],
        [363, 4],
        [367, 4],
        [371, 4],
        [375, 6],
        [381, 6],
        [387, 4],
        [392, 4],
        [397, 4],
        [401, 3],
        [404, 9],
        [434, 2],
        [436, 4],
        [442, 4]
      ];
    var SD = lC(38488),
      BD = lC(38504),
      sD = lC(4101),
      ZD = lC(38529),
      UD = lC(41073),
      TD = lC(38500),
      dD = lC(284);
    class MD {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dD.e;
        this.sound = CC, this.onError = DC, this.idle = lC, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = CC => {
          this.cancelIdle = null;
          try {
            if (CC.timeRemaining() >= 1) {
              let CC = this.queue.shift();
              for (; void 0 !== CC && !this.load(CC);) CC = this.queue.shift()
            }
          } catch (DC) {
            this.onError(DC)
          } finally {
            this.schedule()
          }
        }
      }
      preload(CC) {
        const DC = [...CC].sort(((CC, DC) => CC - DC));
        for (const lC of DC) this.asked.has(lC) || (this.asked.add(lC), this.queue.push(lC));
        this.schedule()
      }
      cancel() {
        var CC;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (CC = this.cancelIdle) || void 0 === CC || CC.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(CC) {
        const DC = this.sound(CC, !1),
          lC = this.sound(CC, !0),
          [oC, aC] = "unloaded" === DC.state() && "unloaded" !== lC.state() ? [lC, DC] : [DC, lC],
          PC = this.gen,
          AC = () => {
            try {
              PC === this.gen && "unloaded" === aC.state() && aC.load()
            } catch (CC) {
              this.onError(CC)
            }
          },
          KC = oC.state();
        return "unloaded" === KC ? (oC.once("load", AC), oC.load(), !0) : "unloaded" === aC.state() && ("loading" === KC ? (oC.once("load", AC), !1) : (aC.load(), !0))
      }
    }
    var ID = lC(43247);

    function eD(CC) {
      var DC;
      const lC = function(CC) {
        let DC = 0,
          lC = xD.length;
        for (; DC < lC;) {
          const oC = DC + lC >>> 1;
          xD[oC] < CC ? DC = oC + 1 : lC = oC
        }
        return DC
      }(CC);
      if ("" === CC || null === (DC = xD[lC]) || void 0 === DC || !DC.startsWith(CC)) return null;
      if (xD[lC] === CC) return [lC, 1];
      let oC = lC + 1;
      for (; oC < xD.length && xD[oC].startsWith(CC);) oC++;
      return [lC, oC - lC]
    }

    function qD(CC) {
      let [DC, lC] = CC, oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === lC ? DC : DC + Math.floor(oC() * lC)
    }

    function tD(CC) {
      for (const DC of jD)
        if (DC[0] <= CC && CC < DC[0] + DC[1]) return DC;
      return null
    }

    function FD(CC) {
      const DC = [];
      for (const lC of CC) {
        const CC = eD(lC);
        if (null !== CC)
          for (let lC = CC[0]; lC < CC[0] + CC[1]; lC++) DC.push(lC)
      }
      return DC
    }

    function JD(CC) {
      const DC = [];
      for (let lC = 0; lC < nD.length; lC++) nD[lC] === CC && DC.push(lC);
      return DC
    }
    const OD = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      VD = XD.c.Xi * XD.c.playerEyeToHeightRatio,
      HD = [0, 0, -1, 0, 1, 0],
      WD = RD.indexOf("note");

    function mD(CC) {
      return CC >= 0 ? Math.min(1, CC) : 0
    }
    class fD {
      constructor(CC, DC, lC, oC, aC) {
        this.group = CC, this.loudness = DC, this.startMs = lC, this.howl = oC, this.host = aC, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const CC = this.host.alive(this.id);
        return CC ? 1e3 * this.howl.duration(this.id) / CC.rate : 0
      }
      isAlive() {
        return void 0 !== this.host.alive(this.id)
      }
      canStop() {
        return this.isAlive() && (this.direct || this.host.started(this.id)) && this.howl.playing(this.id) && !this.howl._playLock
      }
      stop() {
        this.host.drop(this.id)
      }
    }
    class GD {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          oC = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = CC, this.listener = DC, this.now = lC, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new TD.e, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: CC => this.aliveVoice(CC),
          started: CC => this.started.has(CC),
          drop: CC => {
            var DC;
            null === (DC = this.live.get(CC)) || void 0 === DC || DC.howl.stop(CC), this.forget(CC)
          }
        }, this.handlers = {
          playSound: (CC, DC, lC, oC, aC, PC, AC, KC, LC) => {
            if (oC >= xD.length) return;
            const vC = 0 !== (aC & QC.Td.Loop);
            (0, sD.s)("audio") && xD[oC].startsWith("water") && (0, sD.m)("audio", `water: play ${xD[oC]} volume ${AC.toFixed(2)}${vC?" loop":""}${aC&QC.Td.TwoD?"":" spatial (not the local player's)"}`), aC & QC.Td.TwoD ? this.start(oC, !1, AC, PC, KC, vC, tD(oC)) : this.startSpatial(oC, AC, PC, KC, vC, CC, DC, lC, LC, this.earDistSq(CC, DC, lC), tD(oC))
          },
          soundPos: (CC, DC, lC, oC) => {
            const aC = this.core.get(oC);
            var PC;
            void 0 !== aC && (null === (PC = this.live.get(aC)) || void 0 === PC || PC.howl.pos(lC, DC, CC, aC))
          },
          soundSet: (CC, DC, lC, oC) => {
            const aC = this.core.get(CC),
              PC = void 0 === aC ? void 0 : this.live.get(aC);
            void 0 !== aC && PC && (this.setRel(aC, DC), PC.rate = lC, PC.howl.rate(lC, aC), PC.spatial && PC.howl.pannerAttr({
              refDistance: oC
            }, aC))
          },
          soundFade: (CC, DC, lC, oC) => {
            const aC = this.core.get(CC);
            void 0 !== aC && this.fade(aC, DC, lC, 0 !== (oC & QC.Qd.StopAfter))
          },
          soundStop: CC => {
            const DC = this.core.get(CC);
            var lC;
            void 0 !== DC && (null === (lC = this.live.get(DC)) || void 0 === lC || lC.howl.stop(DC), this.forget(DC))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new MD(((CC, DC) => this.howl(CC, DC)), (CC => {
          this.errors++, console.error("Audio preload failed", CC)
        }), oC)
      }
      preload(CC) {
        this.loader.preload(CC)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let CC = 0; CC < xD.length; CC++) {
          if (BD.e.has(RD[nD[CC]])) continue;
          const DC = [];
          for (const lC of [!1, !0]) {
            const oC = gD(CC, lC),
              aC = this.howls.get(oC);
            void 0 !== aC && "loading" !== aC.state() && DC.push({
              key: oC,
              howl: aC
            })
          }
          if (DC.some((CC => {
              let {
                howl: DC
              } = CC;
              return "loaded" === DC.state()
            })))
            for (const {
                key: CC,
                howl: lC
              }
              of DC) this.howls.delete(CC), "loaded" === lC.state() ? (0, SD.g)(lC) : lC.unload()
        }
      }
      onAudioEvent(CC, DC, lC, oC) {
        if (CC < QC.q.PlaySound || CC > QC.q.SoundReset) return !1;
        try {
          return (0, QC.ee)(CC, DC, lC, oC, this.handlers)
        } catch (aC) {
          return this.errors++, console.error("Audio event failed", aC), !0
        }
      }
      applyListener(CC) {
        const DC = 0 !== QC.x.underwater(CC, 0);
        DC !== this.underwater && (this.underwater = DC, this.listener.muffle(DC));
        const lC = 0 !== QC.x.waterNear(CC, 0);
        if (lC !== this.waterNear && (this.waterNear = lC, lC)) try {
          for (const CC of FD([UD.e])) {
            const DC = this.howl(CC, !1);
            "unloaded" === DC.state() && DC.load()
          }
        } catch (PC) {
          this.errors++, console.error("Audio preload failed", PC)
        }
        const oC = this.nextPose;
        for (let AC = 0; AC < 3; AC++) oC[2 - AC] = QC.x.listener(CC, 0, AC), oC[5 - AC] = QC.x.forward(CC, 0, AC), oC[8 - AC] = QC.x.up(CC, 0, AC);
        0 === oC[3] && 0 === oC[4] && 0 === oC[5] && oC.set(this.posed ? this.pose.subarray(3) : HD, 3);
        for (let AC = 0; AC < 9; AC++)
          if (!Number.isFinite(oC[AC])) return;
        const aC = this.pose;
        if (this.posed) {
          let CC = !0;
          for (let DC = 0; DC < 9 && CC; DC++) CC = oC[DC] === aC[DC];
          if (CC) return
        }
        this.listener.apply(oC) && (aC.set(oC), this.posed = !0)
      }
      playGame(CC, DC, lC, oC, aC, PC, AC) {
        const KC = eD(CC);
        if (null === KC) return ID.e;
        const LC = qD(KC),
          vC = KC[1] > 1 ? KC : null;
        if (!lC) {
          const {
            howl: CC,
            id: lC
          } = this.start(LC, !1, DC, 0, 1, AC, vC);
          return this.gameSound(CC, lC, !1)
        }
        const bC = lC[0],
          cC = lC[1] + VD,
          hC = lC[2];
        if (!Number.isFinite(bC) || !Number.isFinite(cC) || !Number.isFinite(hC)) return ID.e;
        let kC;
        if (oC) {
          const CC = bC - oC[0],
            DC = cC - oC[1],
            lC = hC - oC[2];
          if (kC = CC * CC + DC * DC + lC * lC, kC > aC * aC) return ID.e
        } else kC = this.earDistSq(bC, cC, hC);
        const QC = this.startSpatial(LC, DC, 0, 1, AC, bC, cC, hC, PC, kC, vC);
        return QC ? this.gameSound(QC.howl, QC.id, !0) : ID.e
      }
      setMaster(CC, DC) {
        this.level = mD(CC);
        const lC = DC ? this.level : 0;
        if (lC !== this.master) {
          this.master = lC;
          for (const [CC, DC] of this.live) DC.fadeMs = 0, DC.gain = DC.rel * this.master, DC.howl.volume(DC.gain, CC)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const DC of [...this.core.values()]) {
          var CC;
          null === (CC = this.live.get(DC)) || void 0 === CC || CC.howl.stop(DC)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [CC, DC] of [...this.live]) DC.howl.stop(CC), this.forget(CC);
        this.core.clear()
      }
      gameSound(CC, DC, lC) {
        const oC = {
          stop: () => (this.live.has(DC) && CC.stop(DC), oC),
          fade: (CC, lC, aC) => {
            var PC, AC;
            const KC = this.level > 0 ? lC / this.level : lC > 0 && null !== (PC = null === (AC = this.live.get(DC)) || void 0 === AC ? void 0 : AC.rel) && void 0 !== PC ? PC : 0;
            return this.fade(DC, KC, aC, !1), oC
          },
          rate: lC => {
            const aC = this.live.get(DC);
            return aC && (aC.rate = function(CC) {
              return CC > 0 && CC < 1 / 0 ? CC : 1
            }(lC), CC.rate(aC.rate, DC)), oC
          },
          getVolume: () => {
            var CC, lC;
            return (null !== (CC = null === (lC = this.live.get(DC)) || void 0 === lC ? void 0 : lC.rel) && void 0 !== CC ? CC : 0) * this.level
          },
          getRelativeVolume: () => {
            var CC, lC;
            return null !== (CC = null === (lC = this.live.get(DC)) || void 0 === lC ? void 0 : lC.rel) && void 0 !== CC ? CC : 0
          },
          setRelativeVolume: CC => (this.setRel(DC, CC), oC),
          setPannerAttr: aC => {
            if (lC && this.live.has(DC)) {
              const lC = {
                ...OD,
                refDistance: QD.i
              };
              for (const [CC, DC] of Object.entries(aC)) "number" !== typeof DC && "string" !== typeof DC || (lC[CC] = DC);
              CC.pannerAttr({
                coneOuterAngle: lC.coneOuterAngle
              }, DC), CC.pannerAttr(lC, DC)
            }
            return oC
          },
          setPosition: aC => (lC && this.live.has(DC) && Number.isFinite(aC[0] + aC[1] + aC[2]) && CC.pos(aC[2], aC[1], aC[0], DC), oC)
        };
        return oC
      }
      startSpatial(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
        const cC = this.howl(CC, !0);
        let hC = null;
        if (!aC) {
          if (this.failed.has(cC)) return null;
          const lC = nD[CC] === WD ? null : (0, TD.m)(xD[CC]),
            oC = (0, TD.i)(mD(DC), Math.sqrt(vC), LC);
          if (hC = new fD(lC, oC, this.now(), cC, this.voiceHost), !this.voices.admit(hC)) return null
        }
        const kC = this.start(CC, !0, DC, lC, oC, aC, bC);
        return hC && (hC.id = kC.id, hC.direct = "loaded" === cC.state() && !cC._playLock), cC.pannerAttr({
          coneOuterAngle: 360
        }, kC.id), cC.pannerAttr({
          ...OD,
          refDistance: LC
        }, kC.id), cC.pos(KC, AC, PC, kC.id), !aC && this.posed && (0, ZD.i)() && (0, ZD.f)(RD[nD[CC]], xD[CC], PC - this.pose[2], KC - this.pose[0]), kC
      }
      aliveVoice(CC) {
        const DC = this.live.get(CC);
        if (!DC) return;
        const lC = DC.howl._soundById(CC);
        if (lC && !lC._ended) return DC;
        this.forget(CC)
      }
      earDistSq(CC, DC, lC) {
        if (!this.posed) return 0;
        const oC = CC - this.pose[2],
          aC = DC - this.pose[1],
          PC = lC - this.pose[0];
        return oC * oC + aC * aC + PC * PC
      }
      start(CC, DC, lC, oC, aC, PC, AC) {
        const KC = mD(lC),
          LC = this.howl(CC, DC);
        "unloaded" === LC.state() && (LC.load(), null !== AC && this.loadPick(AC, DC));
        const vC = LC.play(SD.c),
          bC = KC * this.master;
        return LC.volume(bC, vC), this.live.set(vC, {
          howl: LC,
          rel: KC,
          gain: bC,
          fadeFrom: bC,
          fadeAt: 0,
          fadeMs: 0,
          rate: aC,
          handle: oC,
          spatial: DC,
          stopTimer: void 0
        }), 0 !== oC && this.core.set(oC, vC), 1 !== aC && LC.rate(aC, vC), PC && LC.loop(!0, vC), {
          howl: LC,
          id: vC
        }
      }
      loadPick(CC, DC) {
        let [lC, oC] = CC;
        for (let PC = lC; PC < lC + oC; PC++) {
          var aC;
          const CC = this.howl(PC, DC);
          "unloaded" === CC.state() && "loading" !== (null === (aC = this.howls.get(gD(PC, !DC))) || void 0 === aC ? void 0 : aC.state()) && CC.load()
        }
      }
      howl(CC, DC) {
        const lC = gD(CC, DC);
        let oC = this.howls.get(lC);
        if (!oC) {
          const aC = this.createHowl(xD[CC], DC);
          aC.on("end", (CC => {
            aC.loop(CC) || this.forget(CC)
          })), aC.on("stop", (CC => {
            this.forget(CC)
          })), aC.on("play", (CC => {
            this.live.has(CC) && this.started.add(CC)
          })), aC.on("loaderror", (CC => {
            if ("loaded" !== aC.state()) {
              this.failed.add(aC);
              for (const [CC, DC] of this.live) DC.howl === aC && this.forget(CC)
            } else "number" === typeof CC && this.forget(CC)
          })), this.howls.set(lC, aC), oC = aC
        }
        return oC
      }
      setRel(CC, DC) {
        const lC = this.live.get(CC);
        lC && (zD(lC), lC.fadeMs = 0, lC.rel = mD(DC), lC.gain = lC.rel * this.master, lC.howl.volume(lC.gain, CC))
      }
      fade(CC, DC, lC, oC) {
        const aC = this.live.get(CC);
        if (!aC) return;
        zD(aC);
        const {
          howl: PC
        } = aC, AC = this.gainNow(aC);
        aC.rel = mD(DC), aC.gain = aC.rel * this.master;
        const KC = lC > 0 ? Math.min(lC, 65535) : 0,
          LC = 0 === KC || AC === aC.gain;
        aC.fadeMs = LC ? 0 : KC, LC ? PC.volume(aC.gain, CC) : (aC.fadeFrom = AC, aC.fadeAt = this.now(), PC.fade(AC, aC.gain, KC, CC)), oC && (LC ? PC.stop(CC) : aC.stopTimer = setTimeout((() => {
          aC.stopTimer = void 0, PC.stop(CC)
        }), KC))
      }
      gainNow(CC) {
        if (CC.fadeMs > 0) {
          const DC = (this.now() - CC.fadeAt) / CC.fadeMs;
          if (DC < 1) return CC.fadeFrom + (CC.gain - CC.fadeFrom) * Math.max(0, DC);
          CC.fadeMs = 0
        }
        return CC.gain
      }
      forget(CC) {
        this.started.delete(CC);
        const DC = this.live.get(CC);
        DC && (zD(DC), this.live.delete(CC), 0 !== DC.handle && this.core.get(DC.handle) === CC && this.core.delete(DC.handle))
      }
    }

    function gD(CC, DC) {
      return 2 * CC + (DC ? 1 : 0)
    }

    function zD(CC) {
      void 0 !== CC.stopTimer && (clearTimeout(CC.stopTimer), CC.stopTimer = void 0)
    }
    var YD = lC(43122),
      ND = lC(41230);
    class pD {
      constructor(CC, DC, lC, oC) {
        this.key = CC, this.model = DC, this.host = oC, this.mc = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.oKC = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.uQ = !1, this.mc = Math.max(1, Math.ceil(lC)), this.records = new Float32Array(this.mc * cD.b), this.isDirty = new Uint8Array(this.mc), this.tail = new Uint8Array(this.mc * QC.lc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(oC.cmd())
      }
      setOrigin(CC, DC, lC) {
        this.origin[0] = CC, this.origin[1] = DC, this.origin[2] = lC
      }
      markDirty(CC) {
        !this.uQ && CC >= 0 && CC < this.mc && CC < QC.lc.Max && this.HQ(CC, CC + 1)
      }
      commit(CC) {
        if (this.uQ) return;
        (CC = Math.min(Math.max(Math.floor(CC), 0), this.mc, QC.lc.Max)) > this.count && this.HQ(this.count, CC), this.count = CC;
        const {
          origin: DC,
          sentOrigin: lC,
          dirtyList: oC
        } = this, aC = this.oKC !== CC, PC = lC[0] !== DC[0] || lC[1] !== DC[1] || lC[2] !== DC[2];
        if (0 === oC.length && !aC && !PC) return;
        const AC = this.host.cmd();
        if (!AC || !this.make(AC)) return;
        const KC = oC.length,
          {
            records: LC,
            tailView: vC
          } = this;
        for (let bC = 0; bC < KC; bC++) {
          const CC = oC[bC],
            DC = CC * cD.b,
            lC = bC * QC.lc.Bytes,
            aC = 0 !== LC[DC + cD.e] ? QC.lc.Hidden : 0;
          vC.setUint32(lC, (CC | aC) >>> 0, !0), vC.setFloat32(lC + 4, LC[DC], !0), vC.setFloat32(lC + 8, LC[DC + 1], !0), vC.setFloat32(lC + 12, LC[DC + 2], !0)
        }
        if ((0, QC.Oe)(AC, 0, this.key, CC, DC, KC, this.tailOf(KC))) {
          for (let CC = 0; CC < KC; CC++) this.isDirty[oC[CC]] = 0;
          oC.length = 0, this.oKC = CC, lC[0] = DC[0], lC[1] = DC[1], lC[2] = DC[2]
        }
      }
      grow(CC) {
        (CC = Math.ceil(CC)) <= this.mc || this.uQ || (this.records = (0, ND.c)(this.records, new Float32Array(CC * cD.b)), this.isDirty = (0, ND.c)(this.isDirty, new Uint8Array(CC)), this.tail = new Uint8Array(CC * QC.lc.Bytes), this.tailView = new DataView(this.tail.buffer), this.mc = CC)
      }
      dispose() {
        this.uQ || (this.uQ = !0, this.host.uQ(this, this.made ? this.key : null))
      }
      make(CC) {
        if (!this.made && CC) {
          const {
            item: DC,
            scale: lC,
            yaw: oC
          } = this.model;
          this.made = (0, QC.Re)(CC, 0, this.key, DC, lC, oC)
        }
        return this.made
      }
      tailOf(CC) {
        const DC = CC * QC.lc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === DC || (this.tailCut = this.tail.subarray(0, DC)), this.tailCut
      }
      HQ(CC, DC) {
        const {
          dirtyList: lC,
          isDirty: oC
        } = this;
        for (let aC = CC; aC < DC; aC++) 0 === oC[aC] && (oC[aC] = 1, lC.push(aC))
      }
    }
    var Cl = lC(693),
      Dl = lC(44257);
    const ll = new TextEncoder,
      ol = new Uint8Array(0),
      al = [0, 0, 0];
    class Pl {
      constructor(CC, DC) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: CC,
          serverId: DC,
          owes: CC => {
            this.owing.add(CC)
          },
          settled: (CC, DC) => {
            this.owing.delete(CC), DC && this.live.delete(CC)
          }
        }
      }
      create(CC, DC) {
        return lC = CC, Cl.m.includes(lC) ? this.add({
          lifeform: bC.k.indexOf(CC)
        }, DC) : null;
        var lC
      }
      createCosmetic(CC, DC) {
        const lC = Dl.COSMETIC_MODEL_KEYS.get(CC);
        return void 0 === lC ? null : this.add({
          attachment: lC
        }, DC)
      }
      add(CC, DC) {
        const lC = new Al(++this.keys, CC, DC, this.host);
        return this.live.add(lC), lC
      }
      disposeAll() {
        for (const CC of [...this.live]) CC.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const CC = this.host.cmd();
        for (const DC of this.owing)
          if (!DC.sync(CC)) return
      }
    }
    class Al {
      constructor(CC, DC, lC, oC) {
        this.key = CC, this.source = DC, this.scale = lC, this.host = oC, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = ol, this.perch = null, this.owed = 1, this.uQ = !1, this.sync()
      }
      setPose(CC, DC) {
        this.uQ || (this.feet[0] = CC[0], this.feet[1] = CC[1], this.feet[2] = CC[2], this.yaw = DC, this.owed |= 2, this.sync())
      }
      setVisible(CC) {
        this.uQ || CC === this.visible || (this.visible = CC, this.owed |= 4, this.sync())
      }
      setClip(CC) {
        this.uQ || CC === this.clip || (this.clip = CC, this.clipBytes = null === CC ? ol : ll.encode(CC), this.owed |= 16, this.sync())
      }
      setPerch(CC) {
        this.uQ || (this.perch = CC, this.owed |= 32, this.sync())
      }
      dispose() {
        this.uQ || (this.uQ = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(CC) ? (this.host.settled(this, this.uQ), !0) : (this.host.owes(this), !1)
      }
      write(CC) {
        if (!CC) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, QC._e)(CC, 0, this.key, this.source.lifeform, this.scale) : (0, QC.se)(CC, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: DC,
          perch: lC
        } = this, oC = (2 & DC ? QC.Mc.Pose : 0) | (4 & DC ? QC.Mc.Visible : 0) | (16 & DC ? QC.Mc.Clip : 0) | (32 & DC ? QC.Mc.Perch : 0);
        if (0 !== oC) {
          var aC, PC;
          if (!(0, QC.We)(CC, 0, this.key, oC, this.visible ? 1 : 0, lC ? 1 : 0, this.feet, this.yaw, lC ? this.host.serverId(lC.hP) : 0, null !== (aC = null === lC || void 0 === lC ? void 0 : lC.offset) && void 0 !== aC ? aC : al, null !== (PC = null === lC || void 0 === lC ? void 0 : lC.yaw) && void 0 !== PC ? PC : 0, 16 & DC ? this.clipBytes : ol)) return !1;
          this.owed &= -55
        }
        if (8 & this.owed) {
          if (!(0, QC.Ue)(CC, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var Kl = lC(43337);

    function Ll(CC, DC, lC, oC) {
      return (0, Kl.b)(), (0, QC.Mf)(CC, DC, lC, oC)
    }
    var vl = lC(43111),
      bl = lC(43348);
    const cl = [0, 0, 0],
      hl = [0, 0, 0],
      kl = [0, 0, 0],
      Ql = [0, 0, 0],
      rl = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      yl = [0, 0, 0],
      il = [0, 0],
      Xl = [1, 1, 1],
      Rl = 1 / 3;
    const El = hD.f;

    function xl(CC) {
      const DC = hD.e[CC],
        lC = DC && hD.f[DC.mainMultiblock];
      return lC && {
        main: lC,
        x: DC.compX,
        y: DC.compY,
        z: DC.compZ
      }
    }

    function nl(CC) {
      if (null === CC || void 0 === CC) return QC.Uc;
      const DC = +CC;
      return Number.isInteger(DC) && DC >= -2147483648 && DC <= 2147483647 && String(DC) === String(CC) ? DC : QC.Uc
    }

    function wl(CC, DC, lC) {
      return (0, QC.Pf)(CC, 0, DC, null !== lC && void 0 !== lC ? lC : Number.NaN)
    }
    class ul {
      constructor(CC) {
        this.deps = CC, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Pl((() => this.deps.cmd()), nl), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.poolHost = {
          cmd: () => this.deps.cmd(),
          uQ: (CC, DC) => {
            this.livePools.delete(CC), null !== DC && (this.owedFrees.push(DC), this.flushOwed())
          }
        }, this.api = CC.api, this.live = CC.live, this.chunks = CC.chunks, this.items = CC.items, this.tables = CC.tables
      }
      isLocal(CC) {
        return null !== CC && void 0 !== CC && +CC === this.api.localId
      }
      assertLocal(CC, DC) {
        if (!this.isLocal(CC)) throw new Error(`Attempted to ${DC} for a player that is not the local player`)
      }
      ZE(CC) {
        const DC = this.api.ZE(CC);
        if (!DC) throw new Error(`Entity ${CC} has no replicated position`);
        return DC
      }
      checkValid(CC) {
        return !!this.deps.isSessionLive() && (null === CC || void 0 === CC || this.api.checkValid(CC))
      }
      isAlive(CC) {
        return !1 !== this.api.isAlive(CC)
      }
      getItemStat(CC, DC, lC) {
        return this.isLocal(CC) || null !== CC && "Player" === this.api.getEntityType(CC) ? this.tables.getItemStat(DC, lC) : this.tables.getDefaultItemStat(DC, lC)
      }
      getClientOption(CC, DC) {
        return this.assertLocal(CC, "get a client option"), this.tables.getClientOption(DC)
      }
      openShop(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(CC, "open shop"), AC.h.zb("showShopFromServer", {
          toggle: DC,
          pP: lC
        }, !0)
      }
      sendMessage(CC, DC, lC) {
        this.assertLocal(CC, "send a message");
        const oC = "string" === typeof DC ? [{
          str: DC,
          style: lC
        }] : DC;
        AC.h.zb("chat", {
          content: oC
        }, !0)
      }
      getEntityType(CC) {
        return this.api.getEntityType(CC)
      }
      getEntityName(CC) {
        const DC = nl(CC);
        return DC === QC.Uc ? void 0 : (0, YD.i)(this.api, DC)
      }
      hasEffect(CC, DC) {
        const lC = nl(CC);
        return lC !== QC.Uc && (0, YD.f)(this.api, lC, DC)
      }
      getMetaInfo(CC) {
        return this.tables.getMetaInfo(CC)
      }
      getPlayerDbId(CC) {
        return this.assertLocal(CC, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(CC, DC, lC) {
        if (!this.chunks.dataCleared(CC, DC, lC)) return (0, YD.b)(this.api, CC, DC, lC)
      }
      zy(CC, DC, lC, oC) {
        this.setBlockId(CC, DC, lC, this.tables.getItemId(oC))
      }
      setOtherEntitySetting(CC, DC, lC, oC) {
        if (!this.isLocal(CC)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(QC.cd, lC)) throw new Error(`Unknown other-entity setting ${lC}`);
        const aC = QC.cd[lC],
          PC = nl(DC);
        if (PC === QC.Uc || !this.deps.beforeWrite()) return;
        const AC = (0, FC.e)(oC);
        if (AC.length > 16384) throw new Error(`The other-entity setting ${lC}'s value is over 16384 bytes`);
        const KC = this.api.memoryView(Uint8Array, this.api.scratch(), AC.length, "set_other_entity_setting's value");
        KC && (KC.set(AC), this.api.queries.setOtherEntitySetting(PC, aC, AC.length))
      }
      getPositionView(CC) {
        return this.live.position(+CC)
      }
      readDrawnPosition(CC, DC) {
        return this.api.readDrawnPosition(nl(CC), DC)
      }
      getDrawnHeading(CC) {
        const DC = this.drawnEntity(CC);
        if (!DC) return null;
        if (1 === QC.nb.headingIsDrawn(DC, 0)) return QC.nb.heading(DC, 0);
        const lC = this.api.apiView;
        return this.isLocal(CC) && 0 === (QC.v.playerFlags(lC, 0) & QC.wd.FreeCam) ? QC.v.heading(lC, 0) : null
      }
      getDrawnEyeHeight(CC) {
        const DC = this.drawnEntity(CC),
          lC = DC ? QC.nb.eyeHeight(DC, 0) : 0;
        return lC > 0 ? lC : null
      }
      drawnEntity(CC) {
        const DC = nl(CC);
        return DC === QC.Uc || this.api.queries.directorEntity(DC) < QC.nb.BYTES ? null : this.api.scratchData(QC.nb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(CC) {
        const DC = nl(CC);
        return DC !== QC.Uc && 1 === this.api.queries.entityDrawn(DC)
      }
      getPlayerIds() {
        return bl.c.ids()
      }
      getPlayerCosmetics(CC) {
        var DC;
        return null !== (DC = (0, bl.g)(CC)) && void 0 !== DC ? DC : null
      }
      getLocalPlayerMovement() {
        const CC = QC.v.playerFlags(this.api.apiView, 0);
        return 0 === (CC & QC.wd.Replay) && this.api.readDrawnPosition(this.api.localId, kl) ? {
          onGround: 0 !== (CC & QC.wd.OnGround),
          jumpHeld: 0 !== (CC & QC.wd.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, kD.x)(this.deps.localPhysicsType())
      }
      joC(CC) {
        return this.isLocal(CC) ? this.items.eK() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var CC, DC;
        return "Gun" === (null === (CC = this.aliveHeld()) || void 0 === CC || null === (DC = CC.typeObj) || void 0 === DC ? void 0 : DC.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.eK()
      }
      isCrosshairShown() {
        var CC, DC;
        const lC = (0, rD.e)(oC.e.get("crosshairGameView"), oC.e.get("crosshairShownOverride"));
        if (null !== lC) return lC;
        const aC = null === (CC = this.aliveHeld()) || void 0 === CC ? void 0 : CC.typeObj,
          PC = "Gun" === (null === aC || void 0 === aC ? void 0 : aC.type),
          AC = PC || !0 === (null === aC || void 0 === aC ? void 0 : aC.showsAimingUi),
          KC = 0 === (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.ZoomFirstPerson),
          LC = null !== (DC = this.tables.getClientOption("gunshotOrigin")) && void 0 !== DC ? DC : null;
        return (0, rD.j)({
          gun: PC,
          aimable: AC
        }, KC, (0, yD.b)(), LC)
      }
      setCrosshairShown(CC) {
        oC.e.set({
          crosshairShownOverride: CC
        })
      }
      getInventoryFreeSlotCount(CC) {
        return this.isLocal(CC) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(CC) {
        return this.isLocal(CC) ? this.items.selectedSlot : null
      }
      getItemSlot(CC, DC) {
        return this.isLocal(CC) ? this.items.slot(DC) : null
      }
      swapInventorySlots(CC, DC) {
        return this.items.swap(CC, DC)
      }
      isPlayerCrouching(CC) {
        if (this.isLocal(CC)) return 0 !== (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.Crouching);
        const DC = nl(CC);
        return DC !== QC.Uc && 1 === this.api.queries.entityCrouching(DC)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.KlC()
      }
      getActionRay() {
        const CC = this.api.apiView;
        for (let DC = 0; DC < 3; DC++) rl.origin[DC] = QC.v.wlC(CC, 0, DC), rl.direction[DC] = QC.v.actionDir(CC, 0, DC);
        return rl
      }
      canModifyBlockAt(CC, DC, lC) {
        return 1 === this.api.queries.canModify(CC, DC, lC)
      }
      isSolidToPlayerBlockId(CC) {
        return this.tables.isSolidBlockId(CC) && !this.chunks.isWalkThrough(CC)
      }
      blockNameToBlockId(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(CC, DC)
      }
      blockIdToBlockName(CC) {
        return this.tables.nameOfId(CC)
      }
      GlC(CC, DC, lC, oC, aC) {
        return 1 === this.api.queries.terrainBlocked(oC, CC, DC, lC, nl(null !== aC && void 0 !== aC ? aC : null))
      }
      getChunkVersion(CC, DC, lC) {
        return this.chunks.version(CC, DC, lC)
      }
      scanBlocks(CC, DC, lC, oC, aC, PC, AC, KC) {
        return this.chunks.scan(CC, DC, lC, oC, aC, PC, AC, KC)
      }
      readColumnTops(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        this.chunks.columnTops(CC, DC, lC, oC, aC, PC, AC, KC, LC)
      }
      isBlockInLoadedChunk(CC, DC, lC) {
        return this.chunks.isLoaded(CC, DC, lC)
      }
      getBlockId(CC, DC, lC) {
        return this.chunks.xK(CC, DC, lC)
      }
      playSound(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(CC)) return null;
        const AC = this.playSoundFrom(DC, lC, aC, PC);
        return 1 === oC ? AC : AC.rate(oC)
      }
      preloadSounds(CC) {
        var DC, lC;
        null === (DC = (lC = this.deps).preloadSounds) || void 0 === DC || DC.call(lC, CC)
      }
      playSoundFrom(CC, DC, lC, oC) {
        var aC, PC;
        const AC = this.deps.playSound;
        if (!AC) return ID.e;
        const KC = null === lC || void 0 === lC ? void 0 : lC.FC,
          LC = null !== (aC = null === lC || void 0 === lC ? void 0 : lC.maxHearDist) && void 0 !== aC ? aC : QD.f,
          vC = null !== (PC = null === lC || void 0 === lC ? void 0 : lC.refDistance) && void 0 !== PC ? PC : QD.i;
        let bC = null;
        if (Array.isArray(KC)) cl[0] = KC[0], cl[1] = KC[1], cl[2] = KC[2], bC = cl;
        else if (void 0 !== KC && null !== KC) {
          const CC = nl(KC);
          if (!this.api.isLocal(CC)) {
            if (!this.api.readPosition(CC, cl)) return ID.e;
            bC = cl
          }
        }
        return AC(CC, DC, bC, bC && this.ear(), LC, vC, oC)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, hl)) hl[1] += VD;
        else {
          const CC = this.api.apiView;
          if (0 === QC.v.viewProj(CC, 0, 3) && 0 === QC.v.viewProj(CC, 0, 7) && 0 === QC.v.viewProj(CC, 0, 11)) return null;
          for (let DC = 0; DC < 3; DC++) hl[DC] = QC.v.eye(CC, 0, DC)
        }
        return Number.isFinite(hl[0] + hl[1] + hl[2]) ? hl : null
      }
      setBlockId(CC, DC, lC, oC) {
        if (!Number.isInteger(oC) || oC < 0 || oC > 65535) throw new Error(`Invalid block id ${oC}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(CC, DC, lC)) return;
        const aC = Math.floor(CC),
          PC = Math.floor(DC),
          AC = Math.floor(lC),
          KC = this.predictedCells(aC, PC, AC, oC);
        if (1 === this.api.queries.zy(aC, PC, AC, oC)) {
          for (let CC = 0; CC < KC.length; CC += 5) this.chunks.setOverlay(KC[CC], KC[CC + 1], KC[CC + 2], KC[CC + 3], 1 === KC[CC + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      createParticles(CC, DC) {
        return this.deps.particles.create(CC, DC)
      }
      playParticleEffect(CC) {
        this.deps.particles.playEffect(CC)
      }
      burstParticlePreset(CC, DC, lC) {
        this.deps.particles.burstPreset(CC, DC, lC)
      }
      createGameMesh(CC, DC, lC) {
        const oC = ++this.meshKeys,
          aC = this.deps.cmd();
        if (!aC) return oC;
        const {
          look: PC,
          colour: AC
        } = function(CC) {
          switch (CC.kind) {
            case void 0:
            case "flatEmissive":
              return CC.onTop ? {
                look: QC.Pb.FlatOnTop,
                colour: [...CC.rgb, CC.alpha]
              } : CC.opaque ? {
                look: QC.Pb.FlatOpaque,
                colour: [...CC.rgb, 1]
              } : {
                look: QC.Pb.Flat,
                colour: [...CC.rgb, CC.alpha]
              };
            case "chevronPath":
              return {
                look: QC.Pb.Chevrons, colour: [...(0, iD.b)(CC.colour), CC.alpha]
              };
            case "furnaceFire":
              return {
                look: QC.Pb.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(DC), KC = Math.floor(CC.positions.length / 3), LC = function(CC, DC) {
          const lC = Math.floor(CC.positions.length / 3),
            oC = CC.indices.length,
            aC = lC * (DC ? 5 : 3),
            PC = new Uint8Array(4 * (aC + oC)),
            AC = new DataView(PC.buffer);
          for (let vC = 0; vC < 3 * lC; vC++) AC.setFloat32(4 * vC, CC.positions[vC], !0);
          if (DC) {
            var KC;
            const DC = null !== (KC = CC.uvs) && void 0 !== KC ? KC : [];
            for (let CC = 0; CC < 2 * lC; CC++) {
              var LC;
              AC.setFloat32(4 * (3 * lC + CC), null !== (LC = DC[CC]) && void 0 !== LC ? LC : 0, !0)
            }
          }
          for (let vC = 0; vC < oC; vC++) AC.setUint32(4 * (aC + vC), CC.indices[vC], !0);
          return PC
        }(CC, (0, cD.h)(DC));
        return (0, QC.Fe)(aC, 0, oC, PC, AC, lC, KC, CC.indices.length, LC) && this.liveMeshes.add(oC), oC
      }
      setGameMesh(CC, DC) {
        var lC;
        const oC = this.deps.cmd();
        if (!oC) return;
        let aC = 0;
        DC.anchor && (aC |= QC.Tb.Anchor, yl[0] = DC.anchor[0], yl[1] = DC.anchor[1], yl[2] = DC.anchor[2]), void 0 !== DC.visible && (aC |= QC.Tb.Visible), DC.uvOffset && (aC |= QC.Tb.UvOffset, il[0] = DC.uvOffset[0], il[1] = DC.uvOffset[1]);
        const PC = null !== (lC = DC.visibility) && void 0 !== lC ? lC : 1;
        void 0 !== DC.visibility && (aC |= QC.Tb.Visibility), DC.scale && (aC |= QC.Tb.Scale, Xl[0] = DC.scale[0], Xl[1] = DC.scale[1], Xl[2] = DC.scale[2]), 0 !== aC && (0, QC.Le)(oC, 0, CC, aC, DC.visible ? 1 : 0, yl, il, PC, Xl)
      }
      disposeGameMesh(CC) {
        const DC = this.deps.cmd();
        DC && !(0, QC.Je)(DC, 0, CC) || this.liveMeshes.delete(CC)
      }
      hasPackModel(CC) {
        var DC, lC, oC;
        return null !== (DC = null === (lC = (oC = this.deps).hasPackModel) || void 0 === lC ? void 0 : lC.call(oC, CC)) && void 0 !== DC && DC
      }
      disposeGameOutput() {
        const CC = CC => {
          try {
            CC()
          } catch (DC) {
            console.error("Error freeing client game output", DC)
          }
        };
        for (const DC of [...this.liveMeshes]) CC((() => {
          this.disposeGameMesh(DC)
        }));
        for (const DC of [...this.livePools]) CC((() => {
          DC.dispose()
        }));
        CC((() => {
          this.mobModels.disposeAll()
        })), CC((() => {
          this.setGroundArrowStyle(null)
        })), CC((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), CC((() => {
          this.setCrosshairShown(null)
        })), CC((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), CC((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(CC, DC) {
        const lC = this.tables.idOf(CC.item);
        if (void 0 === lC) return null;
        const oC = new pD(++this.poolKeys, {
          item: lC,
          scale: CC.scale,
          yaw: CC.yaw
        }, DC, this.poolHost);
        return this.livePools.add(oC), oC
      }
      createMobModel(CC, DC) {
        return this.mobModels.create(CC, DC)
      }
      createCosmeticModel(CC, DC) {
        return this.mobModels.createCosmetic(CC, DC)
      }
      setRouteChevrons(CC) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !CC || 0 === CC.cells.length) return;
        const DC = `${CC.colour} ${CC.alpha}`;
        DC !== this.routeLook && (this.routeLook = DC, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(CC) {
          const [DC, lC, oC] = CC[0].pos, aC = [], PC = [], AC = [];
          return CC.forEach(((CC, KC) => {
            let {
              pos: LC,
              way: [vC, bC]
            } = CC;
            const cC = LC[0] - DC + .5,
              hC = LC[1] - lC + .04,
              kC = LC[2] - oC + .5,
              [QC, rC] = [.35 * -bC, .35 * vC],
              [yC, iC] = [KC * Rl, (KC + 1) * Rl],
              XC = aC.length / 3;
            aC.push(cC - .5 * vC + QC, hC, kC - .5 * bC + rC), aC.push(cC - .5 * vC - QC, hC, kC - .5 * bC - rC), aC.push(cC + .5 * vC + QC, hC, kC + .5 * bC + rC), aC.push(cC + .5 * vC - QC, hC, kC + .5 * bC - rC), PC.push(0, yC, 1, yC, 0, iC, 1, iC), AC.push(XC, XC + 1, XC + 2, XC + 1, XC + 3, XC + 2)
          })), {
            positions: aC,
            uvs: PC,
            indices: AC
          }
        }(CC.cells), {
          kind: "chevronPath",
          colour: CC.colour,
          alpha: CC.alpha
        }, CC.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(CC) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(CC, 250) / 1e3 * 1.2 * Rl) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(CC) {
        this.pendingStyle = CC, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const CC = this.owedFrees;
        if (0 === CC.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
        const DC = this.deps.cmd();
        if (!DC) return CC.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
        let lC = 0;
        for (; lC < CC.length && (0, QC.Pe)(DC, 0, CC[lC]);) lC++;
        CC.splice(0, lC);
        const oC = this.pendingStyle;
        if (void 0 !== oC) {
          (oC ? (0, QC.Qf)(DC, 0, oC.width, oC.alpha, 1, oC.endAtSolidFace ? 1 : 0) : (0, QC.Qf)(DC, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const aC = this.pendingFar;
        void 0 !== aC && (0, QC.Of)(DC, 0, null !== aC && void 0 !== aC ? aC : 0, null === aC ? 1 : 0) && (this.pendingFar = void 0);
        const PC = this.pendingTurn;
        void 0 !== PC && (0, QC.le)(DC, 0, PC.direction, PC.ms) && (this.pendingTurn = void 0)
      }
      setNametagOffset(CC, DC) {
        const lC = this.deps.cmd(),
          oC = nl(CC);
        lC && oC !== QC.Uc && (0, QC.Yf)(lC, 0, oC, DC)
      }
      setFacingTolerance(CC, DC) {
        const lC = this.deps.cmd(),
          oC = nl(CC);
        lC && oC !== QC.Uc && wl(lC, oC, DC)
      }
      forEachEntity(CC) {
        const {
          api: DC
        } = this;
        for (let lC = 0; lC < DC.idStr.length; lC++) {
          const oC = DC.idStr[lC];
          null === oC || xC(DC.kinds[lC]) || CC(oC)
        }
      }
      getEntityInfo(CC) {
        return this.deps.entityInfo.get(CC)
      }
      isEntityInteractable(CC) {
        const DC = nl(CC);
        return DC !== QC.Uc && 1 === this.api.queries.entityInteractable(DC)
      }
      isLocalPlayer(CC) {
        return this.isLocal(CC)
      }
      getLineOwner(CC) {
        var DC;
        const lC = null === (DC = this.deps.entityInfo.get(CC)) || void 0 === DC ? void 0 : DC.meshOpts;
        if (!lC) return null;
        try {
          const {
            lineToEId: CC
          } = JSON.parse(lC);
          return null !== CC && void 0 !== CC ? CC : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const CC = this.api.apiView;
        return Ql[0] = QC.v.eye(CC, 0, 0), Ql[1] = QC.v.eye(CC, 0, 1), Ql[2] = QC.v.eye(CC, 0, 2), Ql
      }
      getCameraFar() {
        return QC.v.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(CC) {
        null !== CC && (this.farSet = !0), this.pendingFar = CC, this.flushOwed()
      }
      turnCamera(CC, DC) {
        this.writeTurn({
          direction: [CC[0], CC[1], CC[2]],
          ms: DC
        })
      }
      writeTurn(CC) {
        const DC = this.deps.cmd();
        this.pendingTurn = DC && !(0, QC.le)(DC, 0, CC.direction, CC.ms) ? CC : void 0
      }
      clearPickupDelay(CC) {
        const DC = this.deps.cmd(),
          lC = nl(CC);
        DC && lC !== QC.Uc && (0, QC.pe)(DC, 0, lC)
      }
      sendChat(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const lC = this.deps.sendCmd();
        return null !== lC && Ll(lC, 0, vl.b.Chat, (0, FC.e)((0, vl.h)({
          IA: CC,
          eA: DC
        })))
      }
      sendCommand(CC) {
        CC.length <= 119 && this.sendChat(`/${CC}`)
      }
      predictedCells(CC, DC, lC, oC) {
        const aC = this.chunks,
          PC = [],
          AC = (CC, DC, lC, oC, aC) => {
            PC.push(CC, DC, lC, oC, this.tables.blockRootId(aC) === this.tables.blockRootId(oC) ? 0 : 1)
          },
          KC = aC.xK(CC, DC, lC),
          LC = xl(KC);
        if (LC) {
          const [oC, PC, vC] = [CC - LC.x, DC - LC.y, lC - LC.z], bC = El[aC.xK(oC, PC, vC)], cC = null === bC || void 0 === bC ? void 0 : bC.positions.some((CC => CC.id === KC && CC.x === LC.x && CC.y === LC.y && CC.z === LC.z));
          for (const CC of (cC && bC ? bC : LC.main).positions) aC.xK(oC + CC.x, PC + CC.y, vC + CC.z) === CC.id && AC(oC + CC.x, PC + CC.y, vC + CC.z, 0, CC.id)
        }
        const vC = xl(oC);
        if (vC)
          for (const cC of vC.main.positions) {
            const [oC, PC, KC] = [CC + cC.x - vC.x, DC + cC.y - vC.y, lC + cC.z - vC.z];
            AC(oC, PC, KC, cC.id, aC.xK(oC, PC, KC))
          } else AC(CC, DC, lC, oC, KC);
        const bC = this.tables;
        if ((0 !== bC.attachedTopOf(KC) || 0 !== bC.attachedTopOf(oC)) && aC.isLoaded(CC, DC + 1, lC)) {
          let LC = aC.xK(CC, DC + 1, lC);
          for (let oC = 0; oC < PC.length; oC += 5) PC[oC] === CC && PC[oC + 1] === DC + 1 && PC[oC + 2] === lC && (LC = PC[oC + 3]);
          const vC = this.attachedTopWrite(KC, oC, LC);
          void 0 !== vC && AC(CC, DC + 1, lC, vC, LC)
        }
        return PC
      }
      attachedTopWrite(CC, DC, lC) {
        const oC = this.tables,
          aC = oC.attachedTopOf(CC),
          PC = oC.attachedTopOf(DC),
          AC = 0 !== aC && 0 !== lC && oC.blockRootId(lC) === oC.blockRootId(aC);
        return 0 !== aC && 0 !== PC && oC.blockRootId(CC) === oC.blockRootId(DC) ? AC && lC !== PC ? PC : void 0 : 0 === PC || !AC && 0 !== lC ? AC ? 0 : void 0 : PC
      }
    }
    const jl = QC.gc + QC.kc * QC.sc.BYTES,
      Sl = 2147483647,
      Bl = new TextDecoder,
      sl = new TextEncoder,
      Zl = Object.freeze({
        jK: 0,
        LL: null,
        amountAddedToSlot: 0
      }),
      Ul = new Proxy({}, {
        get: () => () => QC.ad
      });

    function Tl(CC) {
      return Number.isInteger(CC) && CC >= 0 && CC <= 65535
    }

    function dl(CC) {
      return Number.isInteger(CC) && CC >= 0 && CC <= 4294967295
    }
    class Ml {
      constructor(CC) {
        this.deps = CC, this.RC = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(QC.kc), this.ids = new Uint16Array(QC.kc), this.amounts = new Uint16Array(QC.kc), this.attrRead = new Float64Array(QC.kc).fill(-1), this.stale = new Uint16Array(QC.kc), this.staleVersion = new Uint32Array(QC.kc), this.instances = new Uint32Array(QC.kc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
      }
      get length() {
        return this.len
      }
      get selectedSlot() {
        return this.selected
      }
      get slotIcon() {
        return this.slotIconId
      }
      get changes() {
        return this.version
      }
      slot(CC) {
        var DC;
        return Number.isInteger(CC) && CC >= 0 && CC < this.len && 0 !== this.ids[CC] && null !== (DC = this.facades[CC]) && void 0 !== DC ? DC : null
      }
      eK() {
        return this.slot(this.selected)
      }
      playerItems() {
        const CC = [];
        for (let DC = 0; DC < Math.min(QC.jd, this.len); DC++) CC.push(this.slot(DC));
        return CC
      }
      freeSlots() {
        let CC = 0;
        for (let DC = 0; DC < Math.min(QC.jd - QC.i, this.len); DC++) 0 === this.ids[DC] && CC++;
        return CC
      }
      amountOf(CC) {
        let DC = 0;
        for (let oC = 0; oC < Math.min(QC.jd, this.len); oC++) {
          const aC = this.slot(oC);
          var lC;
          if ((null === aC || void 0 === aC ? void 0 : aC.name) === CC) DC += null !== (lC = aC.amount) && void 0 !== lC ? lC : 1
        }
        return DC
      }
      instance(CC) {
        var DC;
        return null !== (DC = this.instances[CC]) && void 0 !== DC ? DC : 0
      }
      watch(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      touch() {
        this.version++
      }
      flush(CC) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const lC of [...this.listeners]) try {
            lC()
          } catch (DC) {
            CC(DC)
          }
        }
      }
      chestOpened(CC, DC, lC) {
        this.RC[0] = CC, this.RC[1] = DC, this.RC[2] = lC, this.version++
      }
      refresh() {
        const CC = this.deps.api.apiView,
          DC = QC.v.inventoryViewPtr(CC, 0),
          lC = QC.v.inventoryVersion(CC, 0),
          oC = QC.v.selectedSlot(CC, 0);
        oC !== this.selected && (this.selected = oC, this.version++);
        const aC = QC.v.slotIcon(CC, 0);
        if (aC !== this.slotIconId && (this.slotIconId = aC, this.iconChanged = !0), DC === this.viewPtr && lC === this.viewVersion) return;
        this.viewPtr = DC, this.viewVersion = lC;
        const PC = this.deps.api.memoryData(DC, jl, 4, "the inventory view"),
          AC = PC ? Math.min(PC.getUint32(0, !0), QC.kc) : 0;
        AC !== this.len && (this.len = AC, this.version++);
        let KC = 0;
        for (let LC = 0; LC < QC.kc; LC++) {
          const CC = QC.gc + LC * QC.sc.BYTES,
            DC = null !== PC && LC < AC ? QC.sc.item(PC, CC) : 0;
          if (0 === DC || null === PC) {
            0 !== this.ids[LC] && (this.ids[LC] = 0, this.attrRead[LC] = -1, this.instances[LC]++, this.version++);
            continue
          }
          const lC = QC.sc.amount(PC, CC),
            oC = QC.sc.attrVersion(PC, CC);
          DC === this.ids[LC] && lC === this.amounts[LC] || this.fill(LC, DC, lC), oC !== this.attrRead[LC] && (this.stale[KC] = LC, this.staleVersion[KC] = oC, KC++)
        }
        KC > 0 && this.fetchAttributes(KC)
      }
      fill(CC, DC, lC) {
        const {
          tables: oC
        } = this.deps, aC = DC !== this.ids[CC];
        let PC = this.facades[CC];
        PC || (PC = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[CC] = PC), aC && (PC.name = oC.nameOfId(DC), PC.typeObj = oC.itemType(DC), PC.attributes = {
          customAttributes: {}
        }, this.attrRead[CC] = -1, this.instances[CC]++), PC.amount = 0 === lC ? null : lC, this.ids[CC] = DC, this.amounts[CC] = lC, this.version++
      }
      fetchAttributes(CC) {
        const {
          api: DC,
          onError: lC
        } = this.deps, oC = DC.memoryView(Uint16Array, DC.scratch(), CC, "item_attributes_batch's slots");
        if (!oC) return void this.markRead(CC);
        oC.set(this.stale.subarray(0, CC));
        const aC = DC.queries.itemAttributesBatch(CC),
          PC = 4294967295 === aC ? null : DC.memoryData(DC.scratch(), aC, 4, "item_attributes_batch's answer");
        if (!PC) return void this.markRead(CC);
        const AC = new Uint8Array(PC.buffer, PC.byteOffset, aC);
        for (let LC = 0; LC + 8 <= aC;) {
          const CC = PC.getUint16(LC, !0),
            DC = PC.getUint32(LC + 4, !0),
            oC = AC.subarray(LC + 8, LC + 8 + DC);
          LC += 8 + (0, hC.pe)(DC);
          const aC = this.facades[CC];
          if (aC && 0 !== this.ids[CC] && 0 !== DC) {
            try {
              aC.attributes = JSON.parse(Bl.decode(oC))
            } catch (KC) {
              lC(KC)
            }
            this.version++
          }
        }
        this.markRead(CC)
      }
      markRead(CC) {
        for (let DC = 0; DC < CC; DC++) this.attrRead[this.stale[DC]] = this.staleVersion[DC]
      }
      swap(CC, DC) {
        return Tl(CC) && Tl(DC) && this.settle(this.queries().invSwap(CC, DC))
      }
      move(CC, DC, lC) {
        return Tl(CC) && Tl(DC) && dl(lC) && this.settle(this.queries().invMove(CC, DC, lC))
      }
      quickMove(CC, DC, lC, oC) {
        var aC, PC;
        if (!Tl(CC) || !Tl(DC) || !Tl(lC) || null !== oC && !dl(oC)) return null;
        const AC = this.queries().invQuickMove(CC, DC, lC, null === oC ? -1 : Math.min(oC, Sl)),
          KC = AC === QC.ad ? QC.Bb : null !== (aC = null === (PC = this.extras()) || void 0 === PC ? void 0 : PC[1]) && void 0 !== aC ? aC : QC.Bb;
        return this.settle(AC), KC === QC.Bb ? null : KC
      }
      remove(CC, DC, lC) {
        return Tl(CC) && dl(DC) && this.settle(this.queries().invRemove(CC, DC, lC ? 1 : 0))
      }
      selectSlot(CC) {
        return Tl(CC) && this.settle(this.queries().selectSlot(CC))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(CC, DC, lC) {
        if (!Tl(CC) || !Number.isInteger(DC)) return !1;
        const [oC, aC, PC] = lC;
        return this.settle(this.queries().invEnchant(CC, DC, Math.floor(oC), Math.floor(aC), Math.floor(PC)))
      }
      craft(CC, DC, lC) {
        let oC;
        try {
          oC = this.deps.tables.getItemId(CC)
        } catch {
          return Zl
        }
        if (!Tl(DC) || null !== lC && (Number.isNaN(lC) || lC < 0)) return Zl;
        const aC = null === lC || lC > Sl ? -1 : Math.floor(lC),
          PC = this.queries().craft(oC, DC, aC);
        let AC = Zl;
        const KC = PC === QC.ad ? null : this.extras();
        if (KC) {
          const [CC, DC, lC] = KC;
          AC = {
            jK: CC,
            LL: DC === QC.Bb ? null : DC,
            amountAddedToSlot: lC
          }
        }
        return this.settle(PC), AC
      }
      salvage(CC, DC, lC) {
        let oC;
        try {
          oC = this.deps.tables.getItemId(DC)
        } catch {
          return !1
        }
        return Tl(CC) && Number.isInteger(lC) && this.settle(this.queries().salvage(CC, oC, Math.max(Math.min(lC, Sl), -Sl)))
      }
      craftingView(CC, DC, lC) {
        var oC;
        if (this.stopped) return null;
        const {
          api: aC,
          onError: PC
        } = this.deps, AC = CC ? sl.encode(CC) : null;
        if (null !== AC) {
          if (AC.length > 1024) return PC(new Error(`The crafting station ${CC}'s name is over 1024 bytes`)), null;
          const DC = aC.memoryView(Uint8Array, aC.scratch(), AC.length, "crafting_view's station");
          if (!DC) return null;
          DC.set(AC)
        }
        const KC = Tl(DC) && Tl(lC),
          LC = aC.queries.craftingView(null !== (oC = null === AC || void 0 === AC ? void 0 : AC.length) && void 0 !== oC ? oC : 0, KC ? DC : 0, KC ? lC : 0);
        return LC < QC.ib.BYTES ? (aC.reportCorruption(`crafting_view's answer of ${LC} bytes`), null) : aC.memoryData(aC.scratch(), LC, 1, "crafting_view's answer")
      }
      queries() {
        var CC, DC;
        return !1 === (null === (CC = (DC = this.deps).beforeOp) || void 0 === CC ? void 0 : CC.call(DC)) ? (this.stopped = !0, Ul) : this.deps.api.queries
      }
      extras() {
        const {
          api: CC
        } = this.deps;
        return CC.memoryView(Uint32Array, CC.scratch(), 3, "a sync query's extra words")
      }
      settle(CC) {
        if (CC === QC.$c)(0, Kl.b)();
        else if (CC !== QC.ad) {
          const DC = this.deps.cmd();
          DC && function(CC, DC, lC) {
            return (0, Kl.b)(), (0, QC.cg)(CC, DC, lC)
          }(DC, 0, CC) || this.deps.onError(new Error(`Sync op ${CC}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), CC !== QC.ad
      }
    }
    const Il = 1 / .6,
      el = [0, 1, 0],
      ql = [0, 0, 0],
      tl = new Uint8Array(0),
      Fl = 1.2 * XD.c.ii,
      Jl = new TextEncoder,
      Ol = [0, 0, 0],
      Vl = [0, 0, 0],
      Hl = new Map;

    function Wl(CC) {
      let DC = Hl.get(CC);
      return DC || (Hl.size >= 64 && Hl.clear(), DC = Jl.encode(`{"emitRate":${CC}}`), Hl.set(CC, DC)), DC
    }

    function ml(CC) {
      return Number.isFinite(CC) && CC > 0 ? CC : 0
    }

    function fl(CC, DC) {
      for (let lC = 0; lC < 3; lC++) {
        const oC = Math.abs(DC[lC]);
        Ol[lC] = CC[lC] - oC, Vl[lC] = 2 * oC
      }
      return Number.isFinite(Ol[0] + Ol[1] + Ol[2] + Vl[0] + Vl[1] + Vl[2])
    }

    function Gl(CC, DC) {
      return "pos1" === CC || "pos2" === CC ? void 0 : DC
    }

    function gl(CC, DC, lC) {
      return CC.length > QC.sd.MaxOpts ? (lC(new Error(`${DC}'s particle opts are over ${QC.sd.MaxOpts} bytes of JSON`)), null) : CC
    }
    const zl = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {}
    };
    class Yl {
      constructor(CC) {
        this.deps = CC, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(CC, DC) {
        var lC;
        const oC = this.sink(),
          aC = null !== (lC = DC.half) && void 0 !== lC ? lC : ql;
        if (!oC || this.live >= QC.sd.MaxLiveKeys || this.nextKey > QC.sd.MaxKey || !fl(DC.pos, aC)) return zl;
        const PC = this.nextKey,
          AC = gl(function(CC) {
            var DC, lC, oC;
            const aC = JSON.stringify({
              texture: "string" === typeof CC.texture ? CC.texture : "smokePuff",
              mc: CC.mc,
              minLifeTime: CC.minLifeTime,
              maxLifeTime: CC.maxLifeTime,
              minSize: CC.minSize,
              maxSize: CC.maxSize,
              minEmitPower: CC.minEmitPower,
              maxEmitPower: CC.maxEmitPower,
              emitRate: ml(CC.emitRate),
              gravity: null !== (DC = CC.gravity) && void 0 !== DC ? DC : ql,
              dir1: null !== (lC = CC.dir1) && void 0 !== lC ? lC : el,
              dir2: null !== (oC = CC.dir2) && void 0 !== oC ? oC : el,
              colorGradients: CC.colorGradients,
              blendMode: CC.blendMode
            });
            return Jl.encode(aC)
          }(CC), "createParticles", this.deps.onError);
        return AC && (0, QC.kf)(oC, 0, PC, 0, QC.sd.PresetNone, 0, Ol, Vl, AC) ? (this.nextKey++, this.live++, this.started = !0, new Nl(this, this.session, PC, CC, aC)) : zl
      }
      playEffect(CC) {
        const DC = this.sink(),
          {
            pos1: lC,
            pos2: oC
          } = CC;
        if (!DC || !lC || !oC) return;
        for (let PC = 0; PC < 3; PC++) Ol[PC] = Math.min(lC[PC], oC[PC]), Vl[PC] = Math.abs(oC[PC] - lC[PC]);
        if (!Number.isFinite(Ol[0] + Ol[1] + Ol[2] + Vl[0] + Vl[1] + Vl[2])) return;
        const aC = gl(Jl.encode(JSON.stringify(CC, Gl)), "playParticleEffect", this.deps.onError);
        aC && (0, QC.ef)(DC, 0, 0, QC.sd.PresetNone, QC.sd.HasBox, 0, Ol, Vl, aC)
      }
      burstPreset(CC, DC, lC) {
        const oC = this.sink(),
          aC = Math.min(Math.floor(lC), QC.sd.MaxBurst);
        if (!oC || !Object.hasOwn(QC.Wb, CC) || !(aC > 0)) return;
        const PC = Fl;
        for (let AC = 0; AC < 3; AC++) Ol[AC] = DC[AC] - PC / 2, Vl[AC] = PC;
        Number.isFinite(Ol[0] + Ol[1] + Ol[2]) && (0, QC.ef)(oC, 0, 0, QC.Wb[CC], QC.sd.HasBox, aC, Ol, Vl, tl)
      }
      sessionEnded() {
        this.session++;
        const CC = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !CC || (0, QC.of)(CC, 0)
      }
      sinkFor(CC) {
        return CC === this.session ? this.deps.cmd() : null
      }
      stop(CC, DC) {
        const lC = this.sinkFor(CC);
        lC && (0, QC.qf)(lC, 0, DC) && this.live--
      }
    }
    class Nl {
      constructor(CC, DC, lC, oC, aC) {
        this.owner = CC, this.session = DC, this.key = lC, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(aC[0]), Math.abs(aC[1]), Math.abs(aC[2])], this.rate = ml(oC.emitRate), this.emitted = this.rate > 0;
        const PC = oC.maxLifeTime * Il * 1e3 + 250;
        this.stopDelayMs = PC >= 0 ? Math.min(PC, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(CC, DC) {
        const lC = this.sink();
        if (lC) {
          if (DC)
            for (let CC = 0; CC < 3; CC++) this.half[CC] = Math.abs(DC[CC]);
          fl(CC, this.half) && (0, QC.uf)(lC, 0, this.key, QC.sd.HasBox, Ol, Vl, tl)
        }
      }
      setEmitRate(CC) {
        const DC = this.sink(),
          lC = ml(CC);
        DC && lC !== this.rate && (0, QC.uf)(DC, 0, this.key, 0, ql, ql, Wl(lC)) && (this.rate = lC, this.emitted ||= lC > 0)
      }
      emit(CC) {
        const DC = this.sink(),
          lC = Math.min(Math.floor(CC), QC.sd.MaxBurst);
        DC && lC > 0 && (0, QC.ef)(DC, 0, this.key, QC.sd.PresetNone, 0, lC, ql, ql, tl) && (this.emitted = !0)
      }
      emitPoints(CC, DC, lC) {
        const oC = this.sink(),
          aC = Math.min(Math.floor(lC), QC.sd.MaxPoints, Math.floor(DC.length / 4));
        if (!oC || !(aC > 0) || !Number.isFinite(CC[0] + CC[1] + CC[2])) return;
        const PC = new Uint8Array(DC.buffer, DC.byteOffset, aC * QC.sd.PointBytes);
        (0, QC.gf)(oC, 0, this.key, aC, CC, PC) && (this.emitted = !0)
      }
      setDirections(CC, DC) {
        const lC = this.sink();
        if (!lC || !Number.isFinite(CC[0] + CC[1] + CC[2] + DC[0] + DC[1] + DC[2])) return;
        const oC = Jl.encode(JSON.stringify({
          dir1: [CC[0], CC[1], CC[2]],
          dir2: [DC[0], DC[1], DC[2]]
        }));
        (0, QC.uf)(lC, 0, this.key, 0, ql, ql, oC)
      }
      stop() {
        const CC = this.sink();
        this.stopped = !0, CC && (this.emitted ? (this.rate > 0 && (0, QC.uf)(CC, 0, this.key, 0, ql, ql, Wl(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const pl = Cl.o,
      Co = new TextDecoder;

    function Do(CC, DC) {
      const {
        serverIds: lC,
        kinds: oC
      } = CC;
      let aC = 0;
      for (let PC = 0; PC < lC.length; PC++) {
        const CC = lC[PC];
        if (CC !== QC.Uc && !xC(oC[PC])) {
          if (aC === DC.length) {
            const CC = new Int32Array(Math.max(64, 2 * aC));
            CC.set(DC), DC = CC
          }
          DC[aC++] = CC
        }
      }
      return {
        ids: DC,
        count: aC
      }
    }

    function oo(CC, DC) {
      return CC.length >= DC ? CC : new Int32Array(Math.max(DC, 2 * CC.length))
    }

    function ao(CC, DC, lC, oC) {
      for (let aC = 0; aC < lC; aC += 4096) {
        const PC = Math.min(4096, lC - aC),
          AC = CC.memoryView(Int32Array, CC.scratch(), PC, "entity_info_batch's ids");
        if (!AC) return !1;
        AC.set(DC.subarray(aC, aC + PC));
        const KC = CC.queries.entityInfoBatch(PC),
          LC = 4294967295 === KC ? null : CC.memoryData(CC.scratch(), KC, 4, "entity_info_batch's records");
        if (!LC) return !1;
        for (let CC = 0; CC + QC.Ib.BYTES <= KC;) {
          const DC = QC.Ib.len(LC, CC);
          oC(QC.Ib.serverId(LC, CC), Po(LC, CC, DC)), CC += QC.Ib.BYTES + (0, hC.pe)(DC)
        }
      }
      return !0
    }

    function Po(CC, DC, lC) {
      var oC, aC, PC;
      const AC = QC.Ib.kind(CC, DC),
        KC = 0 === AC ? null : nC(AC);
      if (null === KC) return null;
      const LC = QC.Ib.variation(CC, DC),
        vC = QC.Ib.pose(CC, DC),
        bC = QC.Ib.meta(CC, DC),
        cC = QC.Ib.mesh(CC, DC),
        hC = 0 !== (QC.Ib.flags(CC, DC) & QC.Hb.HasOpts),
        kC = pl[KC];
      return Object.freeze({
        type: KC,
        variation: LC === QC.Yc ? void 0 : null !== (oC = null !== (aC = null === kC || void 0 === kC ? void 0 : kC[LC]) && void 0 !== aC ? aC : null === kC || void 0 === kC ? void 0 : kC[0]) && void 0 !== oC ? oC : "default",
        pose: vC === QC.cc ? void 0 : null !== (PC = QC.wb[vC]) && void 0 !== PC ? PC : QC.wb[0],
        metaInfo: bC === QC.cc ? void 0 : QC.Lc[bC],
        meshKind: cC === QC.cc ? void 0 : QC.Ic[cC],
        meshOpts: hC ? Co.decode(new Uint8Array(CC.buffer, CC.byteOffset + DC + QC.Ib.BYTES, lC)) : void 0
      })
    }
    const Ao = 1,
      Ko = 2;
    class Lo {
      constructor(CC) {
        this.deps = CC, this.wanted = 0, this.eK = !1, this.refused = !1
      }
      get on() {
        return this.eK
      }
      want(CC, DC) {
        this.wanted = DC ? this.wanted | CC : this.wanted & ~CC;
        const lC = 0 !== this.wanted;
        if (lC === this.eK) return;
        const oC = this.deps.cmd();
        null !== oC ? (0, QC.ig)(oC, 0, lC ? 1 : 0) ? (this.eK = lC, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.eK = !1
      }
    }
    class vo {
      constructor(CC) {
        this.deps = CC, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(CC) {
        var DC;
        return this.complete || this.fill(), null !== (DC = this.entries.get("string" === typeof CC ? CC : String(CC))) && void 0 !== DC ? DC : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(CC) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const CC = new Int32Array(2 * this.pending.length);
            CC.set(this.pending), this.pending = CC
          }
          this.pending[this.pendingCount++] = CC
        }
      }
      removed(CC) {
        this.entries.size > 0 && this.entries.delete(String(CC))
      }
      refresh() {
        const CC = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (CC > 0 && this.complete) {
          const {
            api: DC
          } = this.deps;
          let lC = 0;
          const oC = this.ids = oo(this.ids, CC);
          for (let aC = 0; aC < CC; aC++) {
            const CC = this.pending[aC],
              PC = DC.indexById.get(CC);
            void 0 === PC || xC(DC.kinds[PC]) ? this.entries.delete(String(CC)) : oC[lC++] = CC
          }
          lC > 0 && !this.batch(oC, lC) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(Ao, !1)
      }
      fill() {
        const {
          api: CC
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: CC
          } = this.deps, DC = CC.on;
          CC.want(Ao, !0), !DC && CC.on && (this.refill = this.midFrame)
        }
        const {
          ids: DC,
          count: lC
        } = Do(CC, this.ids);
        this.ids = DC, lC > 0 && !this.batch(DC, lC) && (this.refill = !0)
      }
      batch(CC, DC) {
        return ao(this.deps.api, CC, DC, ((CC, DC) => {
          null === DC ? this.entries.delete(String(CC)) : this.entries.set(String(CC), DC)
        }))
      }
    }
    var bo = lC(5932);

    function co(CC) {
      if ("message" !== CC.type || CC.IA !== bo.kc.NewClientOptions || CC.payloadKind !== hC.hc.Msgpack) return null;
      const DC = (0, FC.d)(CC.payload);
      if (null === DC || "object" !== typeof DC || Array.isArray(DC)) throw new Error("NewClientOptions whose body isn't an object of options");
      return DC
    }
    var ho = lC(1370),
      ko = lC(38785);

    function Qo(CC, DC, lC, oC, aC, PC, KC) {
      var LC, vC, bC;
      switch (CC) {
        case QC.Wd.ToggleMenu: {
          const CC = QC.H[DC];
          AC.h.zb("toggleMenu", void 0 === CC ? "inventory" : `inventory|${CC}`);
          break
        }
        case QC.Wd.EditBoard:
          AC.h.zb("EditBoard", {
            pos: 0 === DC ? null : lC
          });
          break;
        case QC.Wd.EditCodeBlock:
        case QC.Wd.ViewCodeBlock:
          AC.h.zb("EditCodeBlock", {
            pos: lC,
            canChangePos: CC === QC.Wd.EditCodeBlock
          });
          break;
        case QC.Wd.EditCustomLobbyBlock:
          AC.h.zb("EditCustomLobbyBlock", {
            pos: lC
          });
          break;
        case QC.Wd.OpenIronChest:
          AC.h.zb("OpenIronChest", {
            pos: lC
          });
          break;
        case QC.Wd.EditNameTag:
          AC.h.zb("EditNameTag", null !== (LC = null === (vC = aC.eK()) || void 0 === vC || null === (bC = vC.attributes.customAttributes) || void 0 === bC ? void 0 : bC.text) && void 0 !== LC ? LC : "");
          break;
        case QC.Wd.EditBook: {
          var cC, hC, rC;
          const CC = null === (cC = aC.eK()) || void 0 === cC ? void 0 : cC.attributes;
          AC.h.zb("EditBook", {
            pages: (0, ho.T)(null === CC || void 0 === CC || null === (hC = CC.customAttributes) || void 0 === hC ? void 0 : hC.pages),
            title: null !== (rC = null === CC || void 0 === CC ? void 0 : CC.customDisplayName) && void 0 !== rC ? rC : "Title",
            isPublished: !(null === CC || void 0 === CC || !CC.customDescription)
          });
          break
        }
        case QC.Wd.CantChangeBlock:
          ! function(CC, DC) {
            const lC = DC.getClientOption("cantChangeError"),
              oC = DC.getClientOption(CC ? "cantBuildError" : "cantBreakError"),
              aC = CC ? lC : oC;
            (DC.getClientOption("canChange") || aC || "You cannot modify this block" !== lC) && AC.h.zb("showBottomMessage", {
              message: oC || lC,
              type: "Error"
            })
          }(1 === DC, PC);
          break;
        case QC.Wd.MiddleBarStart:
          AC.h.zb("middleScreenBarInitiate", {
            duration: oC,
            WP: 1 === lC[0],
            horizBarRemOffset: DC
          });
          break;
        case QC.Wd.MiddleBarStop:
          AC.h.zb("middleScreenBarRemove");
          break;
        case QC.Wd.Hitmarker:
          AC.h.zb("localGunHitmarker", {
            OP: 1 === DC
          });
          break;
        case QC.Wd.ShotsLeft:
          AC.h.zb("localPlayerNewShotsLeft", oC);
          break;
        case QC.Wd.AimingOverlay:
          AC.h.zb("aimingOverlay", 3 === (3 & DC) ? "sniper" : "none");
          break;
        case QC.Wd.BottomMessage:
          AC.h.zb("showBottomMessage", JSON.parse(KC()));
          break;
        case QC.Wd.Crosshair:
          aC.inaccuracy = (0, JC.d)(oC), (0, ko.b)().crosshairAccuracy(aC.inaccuracy);
          break;
        case QC.Wd.ChargeStage:
          break;
        case QC.Wd.EmoteWheelClose:
          AC.h.zb("requestEmoteWheelClose");
          break;
        case QC.Wd.BlockMined:
          AC.h.zb("localBlockMined");
          break;
        default:
          throw new kC.d(`UiEvent of no kind: what ${CC}`)
      }
    }
    var ro = lC(40090),
      yo = lC(35833),
      io = lC(2250),
      Xo = lC(38862),
      Ro = lC(35846),
      Eo = lC(5912);
    const xo = 10,
      no = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      wo = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      uo = {
        gun: !1,
        aimable: !1,
        chargeName: null
      };

    function jo(CC, DC) {
      let lC, oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const PC = () => (lC = (0, io.o)(lC, DC()), lC);
      return {
        current: PC,
        watch(DC) {
          const lC = () => {
              DC(PC())
            },
            AC = [CC.watch(lC)];
          return null !== oC && AC.push((0, io.r)((CC => {
            CC.some(oC) && lC()
          }))), null !== aC && AC.push(aC(lC)), () => {
            for (const CC of AC) CC()
          }
        }
      }
    }

    function So(CC) {
      return CC && {
        name: CC.name,
        amount: CC.amount,
        attributes: CC.attributes
      }
    }
    const Bo = new WeakMap;

    function so(CC) {
      let DC = Bo.get(CC);
      return void 0 === DC && (DC = (0, Ro.creativeItemIds)().map((DC => ({
        name: CC.nameOfId(DC),
        amount: CC.isStackableId(DC) ? 1 : null,
        attributes: (0, ro.d)("Gun" === (0, Ro.itemTypeOf)(DC) ? {
          type: "Gun",
          clipSize: (0, Ro.clipSizeOf)(DC)
        } : void 0)
      }))), Bo.set(CC, DC)), DC
    }

    function Zo(CC, DC, lC, oC) {
      const aC = DC => (CC.flush(oC), DC),
        PC = lC => {
          var oC, aC, PC, AC, KC, LC, vC;
          const bC = CC.slot(lC);
          if (!bC) return null;
          const {
            rootName: cC,
            metaStr: hC
          } = DC.getMetaInfo(bC.name);
          return {
            name: bC.name,
            amount: bC.amount,
            attributes: bC.attributes,
            instance: CC.instance(lC),
            displayName: null !== (oC = bC.attributes.customDisplayName) && void 0 !== oC ? oC : DC.getDisplayName(cC),
            requiresAmmo: "RequiresAmmo" === hC,
            clipSize: null !== (aC = null !== (PC = null === (AC = bC.attributes.customAttributes) || void 0 === AC || null === (KC = AC.gunStats) || void 0 === KC ? void 0 : KC.clipSize) && void 0 !== PC ? PC : null === (LC = DC.getGunStats(cC)) || void 0 === LC ? void 0 : LC.clipSize) && void 0 !== aC ? aC : null === (vC = bC.typeObj) || void 0 === vC ? void 0 : vC.clipSize
          }
        },
        KC = function(CC, DC) {
          let lC = null,
            oC = {
              focus: null,
              recipes: [],
              detail: null
            },
            aC = -1;
          const PC = new Set;
          return {
            read() {
              var PC, AC;
              if (null === lC) return null !== oC.focus && (oC = {
                ...oC,
                focus: null
              }), oC;
              if (oC.focus === lC && aC === CC.changes) return oC;
              if (aC = CC.changes, 0 === CC.length) return oC = {
                focus: lC,
                recipes: [],
                detail: null
              }, oC;
              let KC = 0;
              if (null !== lC.recipe) try {
                KC = DC.getItemId(lC.recipe.name)
              } catch {}
              const LC = CC.craftingView(lC.station, KC, null !== (PC = null === (AC = lC.recipe) || void 0 === AC ? void 0 : AC.uK) && void 0 !== PC ? PC : 0);
              return oC = null === LC ? {
                focus: lC,
                recipes: [],
                detail: null
              } : function(CC, DC, lC) {
                let oC = QC.ib.BYTES;
                const aC = [];
                for (let bC = QC.ib.recipes(CC, 0); bC > 0; bC--) {
                  const lC = QC.eb.flags(CC, oC),
                    PC = {
                      name: DC.nameOfId(QC.eb.item(CC, oC)),
                      uK: QC.eb.recipe(CC, oC),
                      requires: [],
                      produces: QC.eb.produces(CC, oC),
                      haveIngredients: 0 !== (lC & QC.cb.HaveIngredients),
                      listed: 0 !== (lC & QC.cb.Listed)
                    };
                  let AC = QC.eb.requires(CC, oC);
                  for (oC += QC.eb.BYTES; AC > 0; AC--) {
                    const lC = QC.fb.items(CC, oC);
                    PC.requires.push({
                      items: Mo(CC, oC + QC.fb.BYTES, lC, DC),
                      amt: QC.fb.amount(CC, oC)
                    }), oC += QC.fb.BYTES + 2 * lC
                  }
                  aC.push(PC)
                }
                const PC = QC.ib.flags(CC, 0);
                if (null === lC.recipe || 0 === (PC & QC.hb.Detail)) return {
                  focus: lC,
                  recipes: aC,
                  detail: null
                };
                const AC = {},
                  KC = {};
                for (let bC = QC.ib.ingredients(CC, 0); bC > 0; bC--) {
                  const lC = QC.ab.item(CC, oC),
                    aC = QC.ab.from(CC, oC),
                    PC = QC.ab.amount(CC, oC);
                  oC += QC.ab.BYTES;
                  const LC = aC === QC.F ? null : Mo(CC, oC, aC, DC);
                  if (null !== LC && (oC += 2 * aC), 0 === lC) continue;
                  const vC = DC.nameOfId(lC);
                  AC[vC] = PC, null !== LC && (KC[vC] = LC)
                }
                const {
                  name: LC,
                  uK: vC
                } = lC.recipe;
                return {
                  focus: lC,
                  recipes: aC,
                  detail: {
                    name: LC,
                    uK: vC,
                    craftAllTimes: QC.ib.craftAllTimes(CC, 0),
                    roomForOne: 0 !== (PC & QC.hb.RoomForOne),
                    resultStackable: Boolean(DC.getItemStat(LC, "stackable")),
                    amounts: AC,
                    ingredientsCraftedFrom: KC
                  }
                }
              }(LC, DC, lC), oC
            },
            setFocus(CC) {
              lC = CC;
              for (const DC of [...PC]) DC()
            },
            watchFocus: CC => (PC.add(CC), () => {
              PC.delete(CC)
            })
          }
        }(CC, DC);
      return {
        states: {
          inventory: jo(CC, (() => {
            const lC = CC.length;
            if (0 === lC) return no;
            const oC = [];
            for (let DC = 0; DC < QC.jd; DC++) oC.push(So(CC.slot(DC)));
            const aC = CC.slotIcon,
              PC = oC[CC.selectedSlot];
            0 !== aC && PC && (oC[CC.selectedSlot] = {
              ...PC,
              icon: DC.nameOfId(aC)
            });
            const AC = !0 === DC.getClientOption("creative");
            let KC = [],
              LC = null;
            if (lC > QC.jd) {
              for (let DC = QC.jd; DC < lC; DC++) KC.push(So(CC.slot(DC)));
              LC = {
                type: null,
                pos: [...CC.RC],
                numSlots: lC - QC.jd,
                ironChest: null
              }
            } else AC && (KC = so(DC));
            return {
              player: oC,
              chestOrCreative: KC,
              chest: LC,
              creative: AC,
              selectedSlot: CC.selectedSlot,
              freeSlots: CC.freeSlots()
            }
          }), (0, io.i)("creative")),
          hotbar: jo(CC, (() => {
            if (0 === CC.length) return wo;
            const DC = [];
            for (let CC = 0; CC < xo; CC++) DC.push(PC(CC));
            return {
              items: DC,
              ammo: CC.amountOf("Ammo"),
              selectedSlot: CC.selectedSlot
            }
          }), (0, io.h)("DisplayName", "GunStats")),
          crafting: jo(CC, KC.read, null, KC.watchFocus),
          heldItemAim: jo(CC, (() => {
            var DC;
            if (!lC()) return uo;
            const oC = null === (DC = CC.eK()) || void 0 === DC ? void 0 : DC.typeObj,
              aC = "Gun" === (null === oC || void 0 === oC ? void 0 : oC.type);
            return {
              gun: aC,
              aimable: aC || !0 === (null === oC || void 0 === oC ? void 0 : oC.showsAimingUi),
              chargeName: "Chargeable" === (null === oC || void 0 === oC ? void 0 : oC.type) ? oC.name : null
            }
          }), null, (CC => function(CC, DC) {
            let lC = CC();
            return (0, Eo.v)((() => {
              const oC = CC();
              oC !== lC && (lC = oC, DC(oC))
            }))
          }(lC, CC)))
        },
        events: {
          hotbarSlotRequested: (0, io.c)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, io.c)("ScrollInventorySlot"),
          numberKeyPressed: (0, io.c)("numkeyPressed"),
          inventoryDropRequested: (0, io.c)("DropInvenItem"),
          chestToggled: (0, io.c)("chestToggleFromServer"),
          chestRefreshed: (0, io.c)("chestRefreshedFromServer", To),
          inventorySynced: (0, io.c)("syncedInvenFromServer", To),
          enchantingTableOpened: (0, io.c)("enchantingTable", (CC => {
            let {
              position: lC,
              xK: oC
            } = CC;
            return {
              position: [...lC],
              blockName: DC.getMetaInfo(oC).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(DC) {
            CC.selectSlot(DC), CC.flush(oC)
          },
          removeInventoryItem(DC) {
            let {
              slot: lC,
              amount: oC,
              drop: PC
            } = DC;
            return aC(CC.remove(lC, oC, PC))
          },
          swapInventorySlots(DC) {
            let {
              a: lC,
              b: oC
            } = DC;
            return aC(CC.swap(lC, oC))
          },
          moveInventoryItem(DC) {
            let {
              from: lC,
              to: oC,
              amount: PC
            } = DC;
            return aC(CC.move(lC, oC, PC))
          },
          quickMoveInventoryItem(DC) {
            let {
              slot: lC,
              start: oC,
              end: PC,
              amount: AC
            } = DC;
            return aC(CC.quickMove(lC, oC, PC, AC))
          },
          closeChest() {
            CC.closeChest(), CC.flush(oC), AC.h.zb("chestClosedByPlayer")
          },
          focusCrafting(CC) {
            KC.setFocus(CC)
          },
          craftRecipe(DC) {
            let {
              name: lC,
              uK: oC,
              times: PC
            } = DC;
            return aC(CC.craft(lC, oC, PC))
          },
          salvageItem(DC) {
            let {
              slot: lC,
              name: oC,
              amount: PC
            } = DC;
            return aC(CC.salvage(lC, oC, PC))
          },
          enchantItem(DC) {
            let {
              slot: lC,
              level: oC,
              tablePos: aC
            } = DC;
            CC.enchant(lC, oC, aC)
          }
        },
        queries: {
          enchantingOffer(lC) {
            let {
              slot: oC,
              blockName: aC
            } = lC;
            return function(CC, DC, lC, oC) {
              const aC = CC.slot(lC);
              if (!aC || !DC.getClientOption("canCraft") || !(0, yo.s)(oC) || (0, yo.p)(aC.attributes)) return Uo;
              const PC = (0, Ro.enchantmentPerksOf)(DC.getItemId(aC.name));
              if (0 === PC.length) return Uo;
              const AC = [];
              for (let KC = 0; KC < Xo.e; KC++) {
                const {
                  commonProb: CC,
                  uncommonProb: DC,
                  rareProb: lC,
                  epicProb: aC,
                  legendaryProb: PC,
                  level: LC
                } = (0, yo.f)(oC, KC);
                AC.push({
                  level: LC,
                  odds: [CC, DC, lC, aC, PC].map((CC => 100 * CC))
                })
              }
              return {
                perks: [...PC],
                options: AC
              }
            }(CC, DC, oC, aC)
          }
        }
      }
    }
    const Uo = Object.freeze({
      perks: [],
      options: []
    });

    function To() {
      return null
    }

    function Mo(CC, DC, lC, oC) {
      const aC = [];
      for (let PC = 0; PC < lC; PC++) {
        const lC = CC.getUint16(DC + 2 * PC, !0);
        0 !== lC && aC.push(oC.nameOfId(lC))
      }
      return aC
    }
    class Io {
      constructor(CC) {
        this.api = CC, this.positions = new Map, this.targeted = {
          ACC: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          Ry: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(CC) {
        let DC = this.positions.get(CC);
        return DC || (this.api.checkValid(CC) || this.api.isLocal(CC) ? (DC = [NaN, NaN, NaN], this.api.readPosition(CC, DC), this.positions.set(CC, DC), DC) : null)
      }
      KlC() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [DC, lC] of this.positions) this.api.readPosition(DC, lC) || this.api.checkValid(DC) || this.api.isLocal(DC) || this.positions.delete(DC);
        const CC = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (QC.v.playerFlags(CC, 0) & QC.wd.Breaking) && QC.v.breakingProgress(CC, 0) >= 0, this.isBreaking)
          for (let DC = 0; DC < 3; DC++) this.breaking[DC] = QC.v.breakingPos(CC, 0, DC)
      }
      refreshTarget() {
        const CC = this.api.apiView,
          DC = QC.v.targetBlockId(CC, 0);
        if (this.hasTarget = DC !== QC.Xc, this.hasTarget) {
          const lC = this.targeted;
          lC.ACC = DC;
          for (let DC = 0; DC < 3; DC++) lC.position[DC] = QC.v.targetBlock(CC, 0, DC), lC.normal[DC] = QC.v.targetNormal(CC, 0, DC), lC.Ry[DC] = QC.v.targetAdjacent(CC, 0, DC)
        }
      }
      despawned(CC) {
        const DC = this.positions.get(CC);
        DC && !this.api.isLocal(CC) && (DC.fill(NaN), this.positions.delete(CC))
      }
    }
    var eo = lC(43150),
      qo = lC(43129),
      to = lC(38441),
      Fo = lC(38541);
    const Jo = 1,
      Oo = 2;
    class Vo {
      constructor() {
        this.game = new Fo.f, this.client = new Fo.f, this.eK = 0, this.movesFly = null
      }
      setGame(CC) {
        if (null === CC || "object" !== typeof CC) return !1;
        const {
          key: DC,
          value: lC
        } = CC;
        return "string" === typeof DC && (this.game.setBooleanType(DC, Boolean(lC)), !0)
      }
      setClient(CC, DC) {
        this.client.setBooleanType(CC, DC)
      }
      clearGame() {
        this.game = new Fo.f, this.movesFly = null
      }
      setMovesFly(CC) {
        this.movesFly = CC
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? Jo : 0) | (this.client._getTotalBooleanVal() ? Oo : 0)
      }
      write(CC) {
        const DC = this.perms(),
          {
            movesFly: lC
          } = this;
        if (DC === this.eK && null === lC) return !0;
        let oC = QC.Mb.Keep;
        return null !== lC && (oC = lC ? QC.Mb.On : QC.Mb.Off), !(!CC || !(0, QC.ze)(CC, 0, oC, DC, lC ? 1 : 0)) && (this.eK = DC, this.movesFly = null, !0)
      }
    }
    var Ho = lC(43271);
    class Wo {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = CC, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: KC.b,
          get y() {
            return DC()
          }
        }
      }
      get hasView() {
        const CC = this.api.apiView,
          DC = QC.v.viewProj;
        return 0 !== DC(CC, 0, 3) || 0 !== DC(CC, 0, 7) || 0 !== DC(CC, 0, 11) || 0 !== DC(CC, 0, 15)
      }
      get cameraPosition() {
        const CC = this.api.apiView,
          {
            eye: DC
          } = this;
        for (let lC = 0; lC < 3; lC++) DC[lC] = QC.v.eye(CC, 0, lC);
        return DC
      }
      get cameraDirection() {
        const CC = this.api.apiView,
          DC = QC.v.viewProj,
          lC = DC(CC, 0, 3),
          oC = DC(CC, 0, 7),
          aC = DC(CC, 0, 11),
          PC = Math.hypot(lC, oC, aC),
          {
            forward: AC
          } = this;
        return PC > 0 && (AC[0] = lC / PC, AC[1] = oC / PC, AC[2] = aC / PC), AC
      }
      get cameraHeading() {
        return QC.v.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return QC.v.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return QC.v.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return QC.v.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(CC) {
        return this.screenPos(CC, !0)
      }
      screenPos(CC, DC) {
        this.clip(CC, DC);
        const {
          clipX: lC,
          clipY: oC,
          clipW: aC
        } = this;
        if (aC > 0) {
          const CC = lC / aC * 50,
            DC = -oC / aC * 50;
          return Math.abs(CC) <= this.screenBandPct.x && Math.abs(DC) <= this.screenBandPct.y ? {
            x: 50 + CC,
            y: 50 + DC
          } : this.clampToBand(CC, DC)
        }
        const PC = this.cameraPosition,
          AC = Math.hypot(CC[0] - PC[0], CC[1] - PC[1], CC[2] - PC[2]),
          KC = this.api.apiView,
          LC = QC.v.viewProj,
          vC = AC > 0 ? lC / AC : 0,
          bC = AC > 0 ? -oC / AC : 0,
          cC = Math.hypot(LC(KC, 0, 1), LC(KC, 0, 5), LC(KC, 0, 9)),
          hC = vC / Math.hypot(LC(KC, 0, 0), LC(KC, 0, 4), LC(KC, 0, 8)),
          kC = bC / cC,
          rC = !(Math.abs(hC) >= .001 || Math.abs(kC) >= .001);
        return this.clampToBand(vC, rC ? -(cC || 1) : bC)
      }
      projectDirectionToScreenPos(CC) {
        if (!this.hasView) return;
        const DC = this.cameraPosition,
          lC = this.along;
        for (let oC = 0; oC < 3; oC++) lC[oC] = DC[oC] + 10 * CC[oC];
        return this.screenPos(lC, !1)
      }
      projectWorldPosToViewport(CC) {
        this.clip(CC, !0);
        const {
          clipX: DC,
          clipY: lC,
          clipW: oC
        } = this;
        return oC > 0 ? {
          x: 50 + DC / oC * 50,
          y: 50 - lC / oC * 50
        } : null
      }
      clip(CC, DC) {
        DC && (0, Ho.c)();
        const lC = this.api.apiView,
          oC = CC[0] - QC.v.origin(lC, 0, 0),
          aC = CC[1] - QC.v.origin(lC, 0, 1),
          PC = CC[2] - QC.v.origin(lC, 0, 2),
          AC = QC.v.viewProj;
        this.clipX = AC(lC, 0, 0) * oC + AC(lC, 0, 4) * aC + AC(lC, 0, 8) * PC + AC(lC, 0, 12), this.clipY = AC(lC, 0, 1) * oC + AC(lC, 0, 5) * aC + AC(lC, 0, 9) * PC + AC(lC, 0, 13), this.clipW = AC(lC, 0, 3) * oC + AC(lC, 0, 7) * aC + AC(lC, 0, 11) * PC + AC(lC, 0, 15)
      }
      clampToBand(CC, DC) {
        return (0, KC.e)(CC, DC, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var mo = lC(5943);
    const fo = new TextEncoder,
      Go = new Uint8Array(QC.L * QC.J);
    class go {
      constructor() {
        this.buttons = [], this.eK = !0
      }
      set(CC) {
        this.buttons = CC, this.eK = !1
      }
      attached() {
        this.eK = 0 === this.buttons.length
      }
      write(CC) {
        if (this.eK) return;
        const DC = new Uint8Array(QC.L),
          lC = new Uint8Array(QC.L);
        let oC = 0,
          aC = 0;
        for (const {
            id: PC,
            keycode: AC
          }
          of this.buttons) {
          if (oC === QC.L) break;
          const {
            read: CC,
            written: KC
          } = fo.encodeInto(PC, Go.subarray(aC, aC + QC.J));
          if (CC < PC.length) continue;
          const LC = mo.n[AC];
          DC[oC] = "number" === typeof LC ? LC : 0, lC[oC] = KC, oC++, aC += KC
        }
        this.eK = (0, QC.he)(CC, 0, oC, DC, lC, Go.subarray(0, aC))
      }
    }

    function zo(CC, DC, lC) {
      const oC = fo.encode(DC);
      return oC.length <= QC.J && function(CC, DC, lC, oC) {
        return (0, Kl.b)(), (0, QC.wf)(CC, DC, lC, oC)
      }(CC, 0, lC ? 1 : 0, oC)
    }
    var Yo = lC(41345);
    const No = new TextDecoder,
      po = new TextEncoder,
      Ca = new Uint8Array(0),
      Da = [0, 0, 0],
      la = {
        off: QC.yd.Off,
        key: QC.yd.Key,
        touch: QC.yd.Touch
      };
    class oa {
      constructor(CC) {
        var DC;
        this.options = CC, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new go, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = SC.k.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new Vo, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.Pc = CC => {
          if ((0, kC.g)(CC)) throw CC;
          this.onError(CC)
        }, this.api = CC.api, this.tables = CC.tables, this.onError = null !== (DC = CC.onError) && void 0 !== DC ? DC : CC => {
          console.error("Error in client game callback", CC)
        }, this.renderFrame = new Wo(this.api, CC.screenBandY), this.live = new Io(this.api), this.chunks = new bD(this.api.memory, (() => this.api.apiView)), this.items = new Ml({
          api: this.api,
          tables: CC.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: CC.beforeOp
        });
        const lC = () => this.stopped() ? null : this.cmd,
          oC = () => this.sessionLive;
        this.entityInfoWatch = new Lo({
          cmd: lC,
          onError: this.onError
        }), this.entityInfo = new vo({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: oC
        }), this.particles = new Yl({
          cmd: lC,
          isSessionLive: oC,
          onError: this.onError
        }), this.clientApi = new ul({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: CC.tables,
          cmd: lC,
          sendCmd: () => this.sendCmd(),
          isSessionLive: oC,
          beforeWrite: () => {
            var DC;
            if (this.stopped()) return !1;
            const lC = this.generation;
            return !1 !== (null === (DC = CC.beforeWrite) || void 0 === DC ? void 0 : DC.call(CC)) && lC === this.generation
          },
          playerDbId: () => {
            const CC = this.session;
            if (null === CC) throw new Error("No game session has started, so the local player has no DB id");
            return CC.playerDbId
          },
          playSound: CC.playSound,
          preloadSounds: CC.preloadSounds,
          hasPackModel: CC.hasPackModel,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new GC({
          api: this.api,
          reportError: DC => {
            var lC;
            this.Pc(DC), null === (lC = CC.reportCameraFault) || void 0 === lC || lC.call(CC, DC)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: CC.cameraScreen,
          showFacing: CC.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= Zo(this.items, this.tables, (() => this.localPlayerAlive()), this.Pc), this.itemSources
      }
      get isSessionLive() {
        return this.sessionLive
      }
      get isCoreRunning() {
        return this.sessionLive && !this.stopped()
      }
      localPlayerAlive() {
        return !this.sessionLive || this.stopped() || !1 !== this.api.isAlive(this.boundId)
      }
      localDeaths() {
        return this.isCoreRunning ? this.api.localDeaths() : null
      }
      clickCodeBlock(CC) {
        const DC = this.sessionLive ? this.sendCmd() : null;
        return null !== DC && (lC = DC, oC = 0, aC = CC[0], PC = CC[1], AC = CC[2], (0, Kl.b)(), (0, QC.re)(lC, oC, aC, PC, AC));
        var lC, oC, aC, PC, AC
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(CC) {
        const DC = this.liveCmd();
        return null === DC ? (this.pendingZoom = CC, !1) : (this.pendingZoom = null, (0, QC.bg)(DC, 0, CC, 1))
      }
      vJ(CC) {
        const DC = this.stopped() ? null : this.cmd;
        return null !== DC && (0, QC._f)(DC, 0, CC ? 1 : 0)
      }
      respawn() {
        const CC = this.sessionLive ? this.sendCmd() : null;
        return null !== CC && (DC = CC, lC = 0, (0, Kl.b)(), (0, QC.Hf)(DC, lC));
        var DC, lC
      }
      bindCustomButtonKeys(CC) {
        this.customButtons.set(CC)
      }
      pressCustomButton(CC, DC) {
        const lC = this.sessionLive ? this.sendCmd() : null;
        return null !== lC && zo(lC, CC, DC)
      }
      padMove(CC, DC, lC, oC, aC, PC) {
        const AC = this.liveCmd();
        return null !== AC && (0, QC.af)(AC, 0, CC, DC, lC, oC, aC, PC)
      }
      thirdPersonFor(CC) {
        const DC = this.liveCmd();
        return null !== DC && (0, QC.fg)(DC, 0, null !== CC && void 0 !== CC ? CC : 1 / 0)
      }
      send(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== oC && Ll(oC, lC ? hC.vd : 0, CC, (0, FC.e)(DC))
      }
      socketAttached(CC) {
        this.openSocket = CC, this.socketLeftSinceAttach = !1
      }
      socketDetached(CC) {
        this.openSocket === CC && (this.openSocket = 0)
      }
      socketLeft() {
        this.openSocket = 0, this.socketLeftSinceAttach = !0
      }
      sendCmd() {
        return this.socketLeftSinceAttach || this.stopped() ? null : this.cmd
      }
      liveCmd() {
        return this.isCoreRunning ? this.cmd : null
      }
      attach(CC) {
        const DC = () => CC.isStopped;
        this.stopped = DC, this.cmd = CC.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const lC = this.api.apiView;
        this.overflowGen = QC.v.eventOverflowGen(lC, 0), this.resyncOwed = 0 !== QC.v.eventOverflowMask(lC, 0), CC.setGameHost(this), CC.setEventWalker((CC => {
          this.api.walk(CC, this, DC)
        }))
      }
      watchPromptPick(CC) {
        this.promptWatch = CC, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : aa(QC.v.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? QC.oc.None : QC.v.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : QC.v.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === CC || CC >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, CC, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(CC) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(CC)
      }
      netEvent(CC) {
        "connection" === CC.type ? CC.phase === hC.C.Activated && CC.conn !== this.activeConn && CC.conn > this.closedThrough ? (this.endSession(), this.activeConn = CC.conn, this.endGameGrants(), this.dropGameCamera()) : CC.phase !== hC.C.Left && CC.phase !== hC.C.Closed || CC.conn !== this.activeConn ? CC.phase === hC.C.Resumed && 0 !== this.activeConn && CC.conn > this.closedThrough && (this.activeConn = CC.conn) : this.closeGame() : CC.conn === this.activeConn && 0 !== CC.conn && (CC.IA === qo.s ? this.gunHit(CC.payload) : CC.IA === bo.kc.EditItemCraftingRecipes || CC.IA === qo.J ? this.items.touch() : (this.serverOptions(CC), this.gameMessage(CC)));
        const DC = this.options.onNetEvent;
        DC && this.guard((() => {
          DC(CC)
        }))
      }
      serverOptions(CC) {
        const DC = this.options.serverOptions,
          lC = DC ? this.decoded(co, CC) : null;
        if (DC && lC) {
          this.guard((() => {
            DC.applyNewClientOptions(lC)
          }));
          const CC = lC.holdThirdPerson;
          void 0 !== CC && (this.thirdPersonWanted = CC, this.writeOwedThirdPerson())
        }
      }
      gameMessage(CC) {
        let DC = null;
        try {
          DC = function(CC) {
            if ("message" !== CC.type || CC.IA !== bo.kc.GameCodeMessage || CC.payloadKind !== hC.hc.Msgpack) return null;
            const DC = (0, FC.d)(CC.payload);
            if (null === DC || "object" !== typeof DC || "string" !== typeof DC.messageType) throw new Error("GameCodeMessage without a messageType");
            return DC
          }(CC)
        } catch (lC) {
          this.sessionLive && this.onError(lC)
        }
        if (DC) {
          const {
            messageType: CC,
            data: lC
          } = DC;
          if ((0, UC.d)(CC)) return void this.guard((() => {
            (0, UC.c)(CC, lC)
          }));
          "freeCamPerms" === CC && this.freeCam.setGame(lC) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (DC => {
            DC.onReceivedMessageFromServer(CC, lC)
          }))
        }
      }
      decoded(CC, DC) {
        try {
          return CC(DC)
        } catch (lC) {
          return this.onError(lC), null
        }
      }
      setClientFreeCameraGrant(CC, DC) {
        this.freeCam.setClient(CC, DC), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(CC) {
        this.freeCam.setMovesFly(CC), this.writeFreeCam()
      }
      setBlockHighlight(CC) {
        this.highlight = CC, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const CC = this.thirdPersonWanted;
        CC !== this.thirdPersonHeld && this.thirdPersonFor(CC ? void 0 : 0) && (this.thirdPersonHeld = CC)
      }
      writeOwedHighlight() {
        const CC = this.liveCmd();
        if (null === CC || !this.highlightOwed) return;
        const DC = this.highlight;
        this.highlightOwed = null === DC ? !(0, QC.Me)(CC, 0, Da, Da, 0) : !(0, QC.Me)(CC, 0, DC.pos, DC.normal, 1)
      }
      localPlayerBound(CC) {
        var DC, lC;
        if (0 === this.activeConn || this.sessionLive && CC === this.boundId) return;
        const oC = this.sessionLive;
        let aC, PC, AC, KC;
        this.endSession(), oC && this.restartGameCamera();
        try {
          var LC;
          this.session = null;
          const CC = this.options.sessionInfo(this.activeConn);
          if (this.session = CC, !CC) return;
          aC = CC.gameNameWithVariation, PC = null !== (LC = (0, BC.Vb)(aC)) && void 0 !== LC ? LC : void 0, AC = (0, sC.s)(CC.lobbyName), KC = (0, sC.E)(CC.lobbyName)
        } catch (XC) {
          return void this.onError(XC)
        }
        const vC = {
          localPlayerId: String(CC)
        };
        let bC = {},
          cC = [];
        try {
          var hC, kC;
          bC = null !== (hC = null === (kC = this.options.gameFactory((0, BC._b)(aC))) || void 0 === kC ? void 0 : kC(KC, AC, PC, vC)) && void 0 !== hC ? hC : {}
        } catch (XC) {
          this.Pc(XC)
        }
        try {
          var QC, rC;
          cC = (0, ZC.c)(null === (QC = (rC = this.options).defaultPlugins) || void 0 === QC ? void 0 : QC.call(rC, KC, AC, PC, vC), bC.plugins)
        } catch (XC) {
          this.Pc(XC)
        }
        const yC = [bC, ...cC];
        this.owners = yC, this.tickers = yC.filter((CC => void 0 !== CC.jc)), this.renderers = yC.filter((CC => void 0 !== CC.onAfterRender)), this.receivers = yC.filter((CC => void 0 !== CC.onReceivedMessageFromServer)), this.writeAltVeto(yC), this.writeHooks(yC), this.writePublicLobby(KC), this.writeLocalDbId(null !== (DC = null === (lC = this.session) || void 0 === lC ? void 0 : lC.playerDbId) && void 0 !== DC ? DC : null), this.boundId = CC, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(yC, (CC => {
          var DC;
          null === (DC = CC.onCreate) || void 0 === DC || DC.call(CC, this.clientApi)
        }));
        const iC = this.generation;
        setTimeout((() => {
          iC === this.generation && !0 === this.tables.getClientOption("creative") && so(this.tables)
        }), 0)
      }
      chunkSlot(CC, DC, lC, oC, aC, PC) {
        this.chunks.apply(CC, DC, lC, oC, aC, PC)
      }
      entityAdded(CC) {
        var DC;
        this.entityInfo.stale(CC), null === (DC = this.options.replayEntities) || void 0 === DC || DC.entityAdded(CC)
      }
      entityInfoChanged(CC) {
        var DC;
        this.entityInfo.stale(CC), null === (DC = this.options.replayEntities) || void 0 === DC || DC.entityInfoChanged(CC)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const CC = performance.now();
          this.round(this.tickers, Pa), (0, Eo.d)(performance.now() - CC)
        }
      }
      afterWalk(CC) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const DC = this.options.replayEntities;
        DC && this.guard((() => {
          this.entityInfoWatch.want(Ko, DC.wantsWatch), DC.flush(this.entityInfoWatch.on)
        }));
        const lC = this.api.apiView,
          oC = QC.v.frameMs(lC, 0);
        to.l.frame(oC, QC.v.heading(lC, 0), QC.v.pitch(lC, 0), to.i[CC]);
        const aC = (0, Eo.g)(CC, oC);
        if (null !== aC) {
          const CC = this.renderFrame;
          this.guard((() => {
            (0, ko.b)().turnDamageIndicators(CC.cameraHeading), (0, ko.b)().turnSoundCues(CC.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(aC)
          })), this.round(this.renderers, (DC => {
            DC.onAfterRender(aC, CC)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== aC)
        } catch (AC) {
          this.Pc(AC)
        }
        this.showZoom(), this.items.flush(this.Pc), this.writePromptWatch(), this.writeCustomButtons();
        const PC = this.ticks;
        this.ticks = 0, (0, Eo.f)(PC, CC, aC, this.Pc)
      }
      entityRemoved(CC) {
        this.live.despawned(CC), this.entityInfo.removed(CC)
      }
      ackEventOverflow() {
        const CC = this.api.apiView,
          DC = QC.v.eventOverflowGen(CC, 0),
          lC = DC - this.overflowGen >>> 0;
        if (0 === lC && !this.resyncOwed) return;
        this.overflowGen = DC;
        const oC = QC.v.eventOverflowMask(CC, 0),
          aC = this.cmd;
        0 === oC || null === aC || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, QC.ve)(aC, 0, oC);
        const PC = this.options.onEventOverflow;
        0 !== lC && PC && this.guard((() => {
          PC(oC, lC)
        }))
      }
      gameCall(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        if (CC === QC.ac.Director) try {
          return this.scriptedCamera.call(DC, lC, oC, aC, PC, AC)
        } catch (vC) {
          return this.Pc(vC), QC.jb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return CC === QC.ac.AltVeto ? QC.l.Allow : 0;
        try {
          return this.callGames(CC, DC, lC, oC, aC, PC, AC, KC)
        } catch (vC) {
          throw (0, kC.g)(vC) && (this.fault = vC), vC
        }
      }
      takeFault() {
        const CC = this.fault;
        return this.fault = void 0, CC
      }
      callGames(CC, DC, lC, oC, aC, PC, AC, KC) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: LC
        } = this.options, vC = String(this.boundId);
        switch (CC) {
          case QC.ac.AltVeto:
          case QC.ac.AltAction: {
            const KC = 0 !== AC,
              [bC, cC, hC] = KC ? [DC, lC, oC] : [void 0, void 0, void 0],
              kC = KC ? LC.nameOfId(aC) : "Air",
              rC = aa(PC);
            if (CC === QC.ac.AltAction) return this.first((CC => {
              var DC;
              return null === (DC = CC.onPlayerAltAction) || void 0 === DC ? void 0 : DC.call(CC, vC, bC, cC, hC, kC, rC)
            })), 0;
            const yC = this.first((CC => {
              var DC;
              return null === (DC = CC.onPlayerAttemptAltAction) || void 0 === DC ? void 0 : DC.call(CC, vC, bC, cC, hC, kC, rC)
            }));
            return "preventAction" === yC ? QC.l.Prevent : "preventPlacement" === yC ? QC.l.PreventPlacement : QC.l.Allow
          }
          case QC.ac.Click: {
            const CC = KC,
              bC = 0 !== (CC & QC.X.Alt),
              cC = 0 !== (CC & QC.X.HasPos),
              hC = cC ? LC.nameOfId(aC) : "Air",
              [kC, rC, yC] = cC ? [DC, lC, oC] : [null, null, null],
              iC = aa(PC),
              XC = 0 !== (CC & QC.X.Up),
              RC = aa(AC);
            if (0 === (CC & QC.X.AttackOnly) && this.first((CC => {
                var DC, lC;
                return XC ? null === (DC = CC.onPlayerClickUp) || void 0 === DC ? void 0 : DC.call(CC, vC, bC, kC, rC, yC, hC, iC) : null === (lC = CC.onPlayerClick) || void 0 === lC ? void 0 : lC.call(CC, vC, bC, kC, rC, yC, hC, iC)
              })), !XC && !bC && null !== RC) {
              const CC = this.clientApi.getPositionView(RC),
                DC = CC ? [CC[0], CC[1], CC[2]] : [0, 0, 0];
              this.first((CC => {
                var lC;
                return null === (lC = CC.onPlayerAttackEntity) || void 0 === lC ? void 0 : lC.call(CC, vC, RC, DC)
              }))
            }
            return 0
          }
          case QC.ac.ChangeBlock: {
            const CC = LC.nameOfId(aC),
              AC = LC.nameOfId(PC);
            return this.first((aC => {
              var PC;
              return null === (PC = aC.onPlayerChangeBlock) || void 0 === PC ? void 0 : PC.call(aC, vC, DC, lC, oC, CC, AC)
            })), 0
          }
          case QC.ac.DropItem: {
            const CC = LC.nameOfId(DC);
            return this.first((DC => {
              var aC;
              return null === (aC = DC.onPlayerDropItem) || void 0 === aC ? void 0 : aC.call(DC, vC, CC, lC, oC)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${CC}`)), 0
        }
      }
      changeBlockFail(CC, DC, lC, oC, aC, PC, AC) {
        const KC = aC === QC.Qc ? null : No.decode(this.api.eventBytes(PC, Math.min(aC, AC)));
        this.failures.push({
          co: [CC, DC, lC],
          ho: oC,
          ko: KC
        })
      }
      changeBlockFailEnd() {
        const CC = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (DC => {
          var lC;
          null === (lC = DC.onChangeBlockFail) || void 0 === lC || lC.call(DC, CC)
        })), this.zb("blockChangeRefused", null), this.zb("EditBoard", {
          pos: null
        }), this.zb("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(CC, DC, lC, oC, aC, PC) {
        CC === QC.tc.ChestOpened ? this.items.chestOpened(lC, oC, aC) : CC !== QC.tc.Synced && CC !== QC.tc.ChestClosed && CC !== QC.tc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(CC, DC, lC, oC) {
            switch (CC) {
              case QC.tc.Synced:
                AC.h.zb("syncedInvenFromServer");
                break;
              case QC.tc.ChestOpened:
              case QC.tc.ChestClosed:
                AC.h.zb("chestToggleFromServer", CC === QC.tc.ChestOpened, !0);
                break;
              case QC.tc.ChestRefreshed:
                AC.h.zb("chestRefreshedFromServer");
                break;
              case QC.tc.EnchantingTable:
                AC.h.zb("enchantingTable", {
                  xK: oC,
                  position: lC
                });
                break;
              case QC.tc.HotbarRequest:
                AC.h.zb("setSelectedInventorySlotI", DC, !0);
                break;
              case QC.tc.Scrolled:
                AC.h.zb("ScrollInventorySlot", DC);
                break;
              case QC.tc.NumberKey:
                AC.h.zb("numkeyPressed", DC + 1);
                break;
              case QC.tc.DropRequested:
                AC.h.zb("DropInvenItem", 0 !== DC);
                break;
              default:
                throw new kC.d(`InventoryEvent of no kind: what ${CC}`)
            }
          }(CC, DC, [lC, oC, aC], PC)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(CC, DC, lC, oC) {
        this.zb("shotPlayer", {
          playerId: String(CC),
          damage: DC,
          wasCrit: 0 !== oC,
          distance: lC
        })
      }
      localHurt(CC, DC) {
        this.zb("closeShopOnDamaged", null), this.guard((() => {
          AC.h.zb("damagedByOtherPlayer", {
            ro: null,
            direction: Number.isNaN(DC) ? null : DC,
            ca: CC
          })
        }))
      }
      attackHit(CC, DC, lC, oC, aC) {
        this.guard((() => {
          AC.h.zb("yourAttackHit", {
            OP: oC,
            screenPos: this.renderFrame.projectDirectionToScreenPos([CC, DC, lC]),
            hitSelf: aC
          })
        }))
      }
      physicsType(CC) {
        this.localPhysicsType = CC, this.zb("PlayerPhysicsTypeUpdate", CC)
      }
      vehicleEffect(CC, DC, lC, oC, aC) {
        this.guard((() => {
          CC === hC.Id.UPDATE ? (0, dC.f)(DC, {
            icon: lC,
            level: oC,
            displayName: null,
            durationMs: aC
          }) : TC.e.remove(DC)
        }))
      }
      zoomChanged(CC) {
        this.zoom = CC, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.zb("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.zb("showBottomMessage", Yo.d)
      }
      showZoom() {
        const CC = this.scriptedCamera.holdsView();
        !this.zoomUnshown || CC && this.zoomHeld || (this.zoomUnshown = !1, this.zb("cameraZoomSet", this.zoom)), this.zoomHeld = CC
      }
      gunHit(CC) {
        this.guard((() => {
          const {
            ro: DC,
            yo: lC
          } = (0, eo.e)(qo.s, CC);
          AC.h.zb("damagedByOtherPlayer", {
            ro: DC,
            direction: lC
          })
        }))
      }
      uiEvent(CC, DC, lC, oC, aC, PC, AC, KC) {
        this.guard((() => {
          Qo(CC, DC, [lC, oC, aC], PC, this.items, this.options.tables, (() => No.decode(this.api.eventBytes(AC, KC))))
        }))
      }
      writeAltVeto(CC) {
        const DC = this.cmd;
        if (!DC) return;
        let lC;
        try {
          lC = function(CC, DC) {
            const lC = new Set;
            let oC = !1;
            for (const aC of CC)
              if (aC.onPlayerAttemptAltAction) {
                if (oC = !0, !aC.altVetoBlocks) return {
                  mode: QC._d.All,
                  roots: []
                };
                for (const CC of aC.altVetoBlocks) lC.add(DC.getMetaInfo(CC).rootId)
              } return oC ? lC.size > QC.Gc ? {
              mode: QC._d.All,
              roots: []
            } : {
              mode: QC._d.Filter,
              roots: [...lC]
            } : {
              mode: QC._d.Off,
              roots: []
            }
          }(CC, this.options.tables)
        } catch (aC) {
          this.onError(aC), lC = {
            mode: QC._d.All,
            roots: []
          }
        }
        if (lC.mode === QC._d.Off && !this.vetoSet) return;
        const oC = new Uint8Array(new Uint32Array(lC.roots).buffer);
        (0, QC.Nf)(DC, 0, lC.mode, lC.roots.length, oC) ? this.vetoSet = lC.mode !== QC._d.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(CC) {
        const DC = this.cmd;
        if (!DC) return;
        const lC = function(CC) {
          let DC = 0;
          for (const lC of CC) lC.onPlayerAltAction && (DC |= 1 << QC.ac.AltAction), (lC.onPlayerClick || lC.onPlayerClickUp || lC.onPlayerAttackEntity) && (DC |= 1 << QC.ac.Click), lC.onPlayerChangeBlock && (DC |= 1 << QC.ac.ChangeBlock), lC.onPlayerDropItem && (DC |= 1 << QC.ac.DropItem);
          return DC
        }(CC);
        (0 !== lC || this.hooksSet) && ((0, QC.Sf)(DC, 0, lC) ? this.hooksSet = 0 !== lC : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const CC = this.cmd;
        CC && !this.stopped() && this.customButtons.write(CC)
      }
      writePromptWatch() {
        const CC = this.cmd,
          DC = this.promptWatch;
        DC !== this.promptWatchSent && CC && !this.stopped() && (0, QC.lg)(CC, 0, la[DC]) && (this.promptWatchSent = DC)
      }
      writePublicLobby(CC) {
        const DC = this.cmd;
        DC && CC !== this.writtenPublicLobby && ((0, QC.$f)(DC, 0, CC ? 1 : 0) ? this.writtenPublicLobby = CC : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(CC) {
        const DC = this.cmd;
        DC && ((0, QC.Vf)(DC, 0, null === CC ? 0 : 1, null === CC ? Ca : po.encode(CC)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(CC) {
        const DC = this.generation;
        for (const oC of this.owners) {
          if (DC !== this.generation) break;
          try {
            const DC = CC(oC);
            if (void 0 !== DC) return DC
          } catch (lC) {
            this.Pc(lC)
          }
        }
      }
      zb(CC, DC) {
        this.guard((() => {
          AC.h.zb(CC, DC)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (CC) {
          this.Pc(CC)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (CC) {
          this.Pc(CC)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = SC.k.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const CC = this.owners;
        let DC;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (oC) {
          DC = oC
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (oC) {
          DC ??= oC
        }
        this.round(CC, Aa, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (oC) {
          DC ??= oC
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (oC) {
          DC ??= oC
        }
        const lC = this.options.onSessionEnd;
        if (lC) try {
          lC()
        } catch (oC) {
          this.onError(oC)
        }
        void 0 !== DC && this.Pc(DC)
      }
      round(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = this.generation;
        for (const PC of CC) {
          if (oC !== this.generation) break;
          try {
            DC(PC)
          } catch (aC) {
            lC ? this.onError(aC) : this.Pc(aC)
          }
        }
      }
      guard(CC) {
        try {
          CC()
        } catch (DC) {
          this.Pc(DC)
        }
      }
    }

    function aa(CC) {
      return CC === QC.Tc ? null : String(CC)
    }

    function Pa(CC) {
      CC.jc(hC.Cd)
    }

    function Aa(CC) {
      var DC;
      null === (DC = CC.onClose) || void 0 === DC || DC.call(CC)
    }

    function Ka(CC, DC) {
      CC.watch((() => {
        const lC = function(CC) {
          const DC = [],
            lC = Math.min(xo, CC.length);
          for (let aC = 0; aC < lC; aC++) {
            var oC;
            const lC = null === (oC = CC.slot(aC)) || void 0 === oC ? void 0 : oC.typeObj,
              PC = lC ? (0, Ro.gunTypeOf)(lC.id) : void 0;
            void 0 !== PC && DC.push(wD[PC])
          }
          return DC
        }(CC);
        lC.length > 0 && (DC.preload(lC.flatMap((CC => JD(CC)))), DC.preload(JD(uD)))
      }))
    }
    var La = lC(38491),
      va = lC(5990),
      ba = lC(38527),
      ca = lC(38480),
      ha = lC(38521);

    function ka(CC) {
      const DC = (0, La.countDecodesAs)(new va.Howl({
          src: [...(0, ca.y)(CC).src],
          pool: 15,
          preload: !1
        }), "sound"),
        lC = DC.load.bind(DC);
      return DC.load = () => (DC._preload = !0, (0, ha.d)(CC), lC()), DC
    }

    function Qa(CC, DC, lC) {
      const oC = CC.listener;
      if (oC.positionX) ra(oC.positionX, DC, lC, 0), ra(oC.positionY, DC, lC, 1), ra(oC.positionZ, DC, lC, 2), ra(oC.forwardX, DC, lC, 3), ra(oC.forwardY, DC, lC, 4), ra(oC.forwardZ, DC, lC, 5), ra(oC.upX, DC, lC, 6), ra(oC.upY, DC, lC, 7), ra(oC.upZ, DC, lC, 8);
      else {
        let CC = !1;
        for (let oC = 0; oC < 9; oC++) CC ||= DC[oC] !== lC[oC];
        CC && (oC.setPosition(DC[0], DC[1], DC[2]), oC.setOrientation(DC[3], DC[4], DC[5], DC[6], DC[7], DC[8]), lC.set(DC))
      }
    }

    function ra(CC, DC, lC, oC) {
      DC[oC] !== lC[oC] && (CC.value = DC[oC], lC[oC] = DC[oC])
    }
    class ya {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(CC) {
        this.pose.set(CC);
        const DC = va.Howler.ctx;
        return !!DC && (DC !== this.watchedCtx && (this.watchedCtx = DC, this.written.fill(Number.NaN), DC.addEventListener("statechange", (() => {
          "running" === DC.state && Qa(DC, this.pose, this.written)
        }))), "running" === DC.state && Qa(DC, CC, this.written), !0)
      }
      muffle(CC) {
        (0, ba.i)(CC)
      }
    }
    var ia = lC(38728),
      Xa = lC(41330);
    let Ra = null,
      Ea = null;

    function xa() {
      return null === Ra && (Ra = document.createElement("div"), Ra.className = "WasmCameraLayer", Ra.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Ra)), Ra
    }

    function na() {
      return Ea ??= new Xa.b(new ia.h(xa)), Ea
    }

    function wa() {
      var CC;
      null === (CC = Ea) || void 0 === CC || CC.clear(), ua(null)
    }

    function ua(CC) {
      oC.e.get("scriptedCameraFacing") !== CC && oC.e.set({
        scriptedCameraFacing: CC
      })
    }
    var ja = lC(10813),
      Sa = lC(10749),
      Ba = lC(41366),
      sa = lC(43386),
      Za = lC(4738);
    const Ua = Object.entries(QC.Zb).reduce(((CC, DC) => {
      let [lC, oC] = DC;
      return CC[oC] = lC, CC
    }), []);

    function Ta(CC, DC) {
      var lC;
      return 0 !== ((null !== (lC = CC.itemFlags[DC]) && void 0 !== lC ? lC : 0) & QC.xc.Stackable)
    }
    const da = /^(0|[1-9][0-9]*)$/,
      Ma = {
        displayName: (CC, DC) => (0, Ro.displayNameOf)(DC),
        description: (CC, DC) => (0, Ro.descriptionOf)(DC),
        type: (CC, DC) => (0, Ro.itemTypeOf)(DC),
        clipSize: (CC, DC) => (0, Ro.clipSizeOf)(DC),
        armourReduction: (CC, DC) => (0, Ro.armourReductionOf)(DC),
        scopeType: (CC, DC) => (0, Ro.scopeTypeOf)(DC),
        stackable: Ta,
        harvestType: (CC, DC) => Ua[CC.blockHarvestTypes[DC]],
        harvestLevel: (CC, DC) => {
          const lC = CC.blockHarvestLevels[DC];
          return lC === QC.Cc ? void 0 : lC
        },
        harvests: (CC, DC) => {
          var lC;
          const oC = null !== (lC = CC.itemHarvests[DC]) && void 0 !== lC ? lC : 0;
          return 0 !== oC ? Ua[oC] : void 0 === (0, Ro.harvestsNullLevelOf)(DC) ? void 0 : null
        },
        level: (CC, DC) => {
          var lC, oC;
          const aC = null !== (lC = CC.itemLevels[DC]) && void 0 !== lC ? lC : QC.Cc;
          return aC !== QC.Cc ? aC : null !== (oC = (0, Ro.harvestsNullLevelOf)(DC)) && void 0 !== oC ? oC : void 0
        }
      };

    function Ia(CC, DC, lC) {
      return qa(new Uint8Array(Math.floor(CC.length / DC)), CC, DC, lC)
    }

    function ea(CC, DC, lC) {
      return qa(new Uint16Array(Math.floor(CC.length / DC)), CC, DC, lC)
    }

    function qa(CC, DC, lC, oC) {
      const aC = new DataView(DC.buffer, DC.byteOffset, DC.byteLength);
      for (let PC = 0; PC < CC.length; PC++) CC[PC] = oC(aC, PC * lC);
      return CC
    }
    class ta {
      constructor(CC, DC) {
        this.options = DC, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = CC => {
          const DC = this.idOf(CC);
          if (void 0 === DC) throw new Error(`No item is named ${CC}, an item's root`);
          return DC
        };
        const lC = DC => {
            const lC = DC();
            return new Uint8Array(CC.memory().buffer, CC.scratch(), lC).slice()
          },
          oC = (new TextDecoder).decode(lC((() => CC.queries.itemNames()))).split("\n"),
          aC = lC((() => CC.queries.blockProps())),
          PC = lC((() => CC.queries.itemProps()));
        this.props = {
          blockFlags: Ia(aC, QC.B.BYTES, QC.B.flags),
          blockHarvestTypes: Ia(aC, QC.B.BYTES, QC.B.harvestType),
          blockHarvestLevels: Ia(aC, QC.B.BYTES, QC.B.harvestLevel),
          blockAttachedTops: ea(aC, QC.B.BYTES, QC.B.attachedTop),
          itemFlags: Ia(PC, QC.Ac.BYTES, QC.Ac.flags),
          itemHarvests: Ia(PC, QC.Ac.BYTES, QC.Ac.harvests),
          itemLevels: Ia(PC, QC.Ac.BYTES, QC.Ac.level)
        }, (0, Za.l)(Object.freeze(oC)), (0, sa.c)()
      }
      idOf(CC) {
        if ("number" === typeof CC) return void 0 === (0, Za.g)(CC) ? void 0 : CC;
        const DC = (0, Za.c)(CC);
        return void 0 === DC && da.test(CC) ? void 0 === (0, Za.g)(+CC) ? void 0 : +CC : DC
      }
      getMetaInfo(CC) {
        if (!CC || CC === ja.c) return ja.e;
        const DC = this.idOf(CC);
        if (void 0 === DC) throw new Error(`Item ${CC} not found in registry`);
        return this.metaOf(DC)
      }
      blockRootId(CC) {
        return 0 !== CC && void 0 !== (0, Za.g)(CC) ? this.metaOf(CC).rootId : CC
      }
      metaOf(CC) {
        return this.metas[CC] ??= (0, Sa.g)((0, Za.g)(CC), CC, this.rootIdOf, (0, Ro.rootMetaDescOf)(CC))
      }
      getItemId(CC) {
        if (!CC || CC === ja.c) return 0;
        const DC = this.idOf(CC);
        if (void 0 === DC) throw new Error(`Invalid block name. You sent ${CC}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return DC
      }
      getItemName(CC) {
        if (!CC || CC === ja.c) return ja.c;
        const DC = this.idOf(CC);
        if (void 0 === DC) throw new Error(`Item ${CC} not found in registry`);
        return (0, Za.g)(DC)
      }
      blockNameToBlockId(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (CC === ja.c) return 0;
        let lC = this.idOf(CC);
        if (void 0 === lC || !this.isBlockId(lC)) {
          const DC = CC.indexOf("|"),
            oC = DC > 0 ? (0, Za.c)(CC.slice(0, DC)) : void 0;
          lC = void 0 !== oC && this.isBlockId(oC) && (0, Ro.rootMetaDescOf)(oC) === CC ? oC : void 0
        }
        if (void 0 !== lC) return lC;
        if (!DC) throw new Error(`Invalid block name. You sent ${CC}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(CC) {
        return CC > 0 && CC < this.props.blockFlags.length
      }
      nameOfId(CC) {
        return 0 !== CC && (0, Za.g)(CC) || ja.c
      }
      itemType(CC) {
        const DC = CC ? this.idOf(CC) : void 0;
        if (!DC) return null;
        let lC = this.types.get(DC);
        return void 0 === lC && (lC = Object.freeze({
          id: DC,
          name: (0, Za.g)(DC),
          meta: this.getMetaInfo(DC),
          stackable: Ta(this.props, DC),
          type: (0, Ro.itemTypeNameOf)(DC),
          clipSize: (0, Ro.clipSizeOf)(DC),
          scopeType: (0, Ro.scopeTypeOf)(DC),
          showsAimingUi: (0, Ro.showsAimingUi)(DC)
        }), this.types.set(DC, lC)), lC
      }
      getItemStat(CC, DC) {
        if (Ba.c.has(DC)) {
          const lC = "minChargeStateToUse" === DC ? this.getMetaInfo(CC).rootName : this.getItemName(CC),
            oC = this.options.get((0, Ba.d)(lC, DC));
          if (null !== oC && void 0 !== oC) return oC
        }
        return this.defaultStat(CC, DC, this.statOf(DC))
      }
      getDisplayName(CC) {
        return this.getItemStat(CC, "displayName")
      }
      getDefaultItemStat(CC, DC) {
        return this.defaultStat(CC, DC, this.statOf(DC))
      }
      statOf(CC) {
        const DC = Ma[CC];
        return void 0 === DC && function(CC, DC) {
          throw new Error(`ClientApi.${CC} is not available yet in the wasm client (${DC})`)
        }(`getItemStat("${CC}")`, `a table of the stat: the wasm client answers ${Object.keys(Ma).join(", ")}`), DC
      }
      defaultStat(CC, DC, lC) {
        const oC = this.idOf(CC),
          aC = void 0 === oC ? void 0 : lC(this.props, oC);
        return null !== aC && void 0 !== aC || "displayName" !== DC ? aC : this.getItemName(CC)
      }
      getClientOption(CC) {
        return this.options.get(CC)
      }
      getGunStats(CC) {
        return this.getClientOption(`${CC}GunStats`)
      }
      watchClientOption(CC, DC) {
        return this.options.subscribe(CC, DC)
      }
      isSolidBlockId(CC) {
        var DC;
        return 0 !== ((null !== (DC = this.props.blockFlags[CC]) && void 0 !== DC ? DC : 0) & QC.z.Solid)
      }
      isStackableId(CC) {
        return Ta(this.props, CC)
      }
      isFluidBlockId(CC) {
        var DC;
        return 0 !== ((null !== (DC = this.props.blockFlags[CC]) && void 0 !== DC ? DC : 0) & QC.z.Fluid)
      }
      canPlaceOverBlockId(CC) {
        var DC;
        return 0 !== ((null !== (DC = this.props.blockFlags[CC]) && void 0 !== DC ? DC : 0) & QC.z.PlaceOver)
      }
      attachedTopOf(CC) {
        var DC;
        return null !== (DC = this.props.blockAttachedTops[CC]) && void 0 !== DC ? DC : 0
      }
      isDroplessBlockId(CC) {
        return (0, Ro.dropsNothing)(CC)
      }
    }

    function Fa(CC, DC) {
      const lC = new Map;
      return (oC, aC) => {
        const PC = DC.idOf(oC),
          AC = void 0 === PC ? null : (oC => {
            let aC = lC.get(oC);
            if (void 0 === aC) {
              const PC = CC.queries.salvageRecipe(oC),
                AC = new DataView(CC.memory().buffer, CC.scratch(), PC),
                KC = [];
              for (let CC = 0; CC + QC.Jd.BYTES <= PC; CC += QC.Jd.BYTES) KC.push(Object.freeze({
                item: DC.nameOfId(QC.Jd.item(AC, CC)),
                amt: QC.Jd.amount(AC, CC)
              }));
              aC = 0 === KC.length ? null : Object.freeze(KC), lC.set(oC, aC)
            }
            return aC
          })(PC);
        if (null === AC || void 0 === aC) return AC;
        const KC = aC <= 0 ? 1 : aC;
        return AC.map((CC => {
          let {
            item: DC,
            amt: lC
          } = CC;
          return {
            item: DC,
            amt: lC * KC
          }
        }))
      }
    }
    var Ja = lC(38282),
      Oa = lC(39004),
      Va = lC(35934),
      Ha = lC(10340),
      Wa = lC(38638),
      ma = lC(43212),
      fa = lC(52453);
    const Ga = -1,
      ga = new Uint8Array(0),
      za = new TextEncoder;

    function Ya(CC) {
      if (null === CC) return null;
      const DC = za.encode(CC);
      return DC.byteLength < hC.Gc ? DC : DC.subarray(0, hC.Gc - 1)
    }
    class Na {
      constructor(CC) {
        this.deps = CC, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ga, this.keyframesSettled = !1, this.reloadFrom = Ga
      }
      reloadKeyframes() {
        var CC, DC;
        this.keyframesVersion = Ga, this.reloadFrom = null !== (CC = null === (DC = this.view()) || void 0 === DC ? void 0 : DC.version) && void 0 !== CC ? CC : Ga
      }
      setPlayback(CC) {
        const DC = 1 === this.deps.core.XAC(CC);
        return DC && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = Ga, this.reloadFrom = Ga), DC
      }
      async open(CC, DC) {
        const lC = await this.deps.replay.open(CC, DC);
        return "opening" === lC && (this.reloadKeyframes(), this.deps.recorder.prefetch()), lC
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(CC)), DC)
      }
      setSpeed(CC) {
        this.deps.replay.setSpeed(CC)
      }
      setCameraMode(CC) {
        this.deps.replay.setCameraMode(fa.b.indexOf(CC))
      }
      view() {
        var CC;
        const DC = QC.v.replayViewPtr(this.deps.apiView(), 0);
        if (0 === DC) return this.lastView = null, null;
        const lC = new DataView(this.deps.buffer(), DC, QC.Cd.BYTES),
          oC = QC.Cd.version(lC, 0),
          aC = this.lastView;
        if (null !== aC && aC.version === oC) return aC;
        const PC = QC.Cd.markIn(lC, 0),
          AC = {
            version: oC,
            state: QC.Cd.state(lC, 0),
            cameraMode: null !== (CC = fa.b[QC.Cd.cameraMode(lC, 0)]) && void 0 !== CC ? CC : "recording",
            jc: QC.Cd.jc(lC, 0),
            totalTicks: QC.Cd.totalTicks(lC, 0),
            speed: QC.Cd.speed(lC, 0),
            mark: PC === QC.zd ? null : {
              inTick: PC,
              outTick: QC.Cd.markOut(lC, 0)
            },
            editVersion: QC.Cd.editVersion(lC, 0)
          };
        return this.lastView = AC, AC
      }
      keyframes() {
        const CC = this.view();
        if (null === CC) return [];
        CC.version !== this.reloadFrom && (this.reloadFrom = Ga);
        const DC = this.reloadFrom === Ga && CC.state !== hC.od.Cropping && CC.state !== hC.od.None,
          lC = DC ? CC.editVersion : CC.version;
        if (lC === this.keyframesVersion && DC === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: oC
        } = this.deps, aC = oC.CAC(), PC = oC.bi(), AC = [];
        if (0 !== PC && aC > 0) {
          const CC = new DataView(this.deps.buffer(), PC, aC * hC.rc);
          for (let DC = 0; DC < aC; DC++) {
            const lC = DC * hC.rc,
              oC = DC => CC.getFloat64(lC + DC, !0);
            AC.push({
              jc: CC.getUint32(lC + hC.Dc, !0),
              position: [oC(hC.Cc), oC(hC.Cc + 8), oC(hC.Cc + 16)],
              direction: [oC(hC.vc), oC(hC.vc + 8), oC(hC.vc + 16)],
              easing: [oC(hC.yc), oC(hC.yc + 8), oC(hC.yc + 16), oC(hC.yc + 24)]
            })
          }
        }
        return this.keyframesVersion = lC, this.keyframesSettled = DC, this.lastKeyframes = AC, AC
      }
      addKeyframe() {
        const CC = this.deps.apiView(),
          DC = [QC.v.eye(CC, 0, 0), QC.v.eye(CC, 0, 1), QC.v.eye(CC, 0, 2)];
        return this.deps.replay.addKeyframe(DC, function(CC, DC) {
          const lC = Math.cos(DC);
          return [lC * Math.sin(CC), -Math.sin(DC), lC * Math.cos(CC)]
        }(QC.v.heading(CC, 0), QC.v.pitch(CC, 0)))
      }
      setKeyframe(CC) {
        return this.deps.replay.setKeyframe(CC.jc, Float64Array.from([...CC.position, ...CC.direction, ...CC.easing]))
      }
      moveKeyframe(CC, DC) {
        return this.deps.replay.moveKeyframe(CC, DC)
      }
      deleteKeyframes(CC, DC) {
        return this.deps.replay.deleteKeyframes(CC, DC)
      }
      setMark(CC) {
        var DC, lC;
        return this.deps.replay.setMark(null !== (DC = null === CC || void 0 === CC ? void 0 : CC.inTick) && void 0 !== DC ? DC : -1, null !== (lC = null === CC || void 0 === CC ? void 0 : CC.outTick) && void 0 !== lC ? lC : -1)
      }
      crop(CC, DC) {
        const lC = this.deps.replay.crop(CC, DC);
        return lC && this.reloadKeyframes(), lC
      }
      save(CC) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(CC)
      }
      recorderControl(CC) {
        this.deps.recorder.control(CC)
      }
      recorderPrefs(CC, DC) {
        this.deps.recorder.prefs(CC, DC)
      }
      recorderOption(CC, DC) {
        const lC = this.deps.cmd();
        return null !== lC && (0, QC.Df)(lC, 0, CC, null === DC ? ga : za.encode(DC))
      }
      recordFlyingText(CC, DC, lC, oC) {
        const aC = this.deps.cmd(),
          PC = Math.max(0, Math.min(4294967295, Math.round(oC)));
        return null !== aC && (0, QC.yf)(aC, 0, DC, lC, PC, za.encode(CC))
      }
      recordPlayerKilled(CC, DC, lC, oC) {
        const aC = this.deps.cmd();
        return null !== aC && (0, QC.Ff)(aC, 0, CC, DC, Math.max(0, lC), za.encode(oC))
      }
      recordKillfeed(CC, DC, lC) {
        var oC, aC;
        const PC = this.deps.cmd(),
          AC = function(CC) {
            const DC = CC.reduce(((CC, DC) => {
                var lC;
                return CC + bo.Ab + (null !== (lC = null === DC || void 0 === DC ? void 0 : DC.byteLength) && void 0 !== lC ? lC : 0)
              }), 0),
              lC = new Uint8Array(DC),
              oC = new DataView(lC.buffer);
            let aC = 0;
            for (const AC of CC) {
              var PC;
              oC.setUint16(aC, null !== (PC = null === AC || void 0 === AC ? void 0 : AC.byteLength) && void 0 !== PC ? PC : hC.Gc, !0), aC += bo.Ab, null !== AC && (lC.set(AC, aC), aC += AC.byteLength)
            }
            return lC
          }([Ya(CC.name), Ya(CC.colour), Ya(DC.name), Ya(DC.colour), Ya(lC)]);
        return null !== PC && (0, QC.zf)(PC, 0, null !== (oC = CC.id) && void 0 !== oC ? oC : QC.Uc, null !== (aC = DC.id) && void 0 !== aC ? aC : QC.Uc, AC)
      }
      recorderSession(CC, DC) {
        this.deps.recorder.session({
          session: DC,
          lobbyType: CC.lobbyType,
          game: CC.gameNameWithVariation,
          lobby: CC.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.gPC()
      }
      filePartDone(CC, DC) {
        this.deps.recorder.filePartDone(CC, DC)
      }
      fileDone(CC) {
        this.deps.recorder.fileDone(CC)
      }
    }
    const pa = -2147483648;
    class CP {
      constructor(CC) {
        var DC;
        this.deps = CC, this.state = Xo.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (DC = CC.now) && void 0 !== DC ? DC : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var CC, DC, lC;
        return null === (CC = null === (DC = (lC = this.deps).live) || void 0 === DC ? void 0 : DC.call(lC)) || void 0 === CC || CC
      }
      activated(CC) {
        var DC, lC;
        this.live && (this.viewerShown(!0 === (null === (DC = (lC = this.deps).viewerOpen) || void 0 === DC ? void 0 : DC.call(lC))), this.deps.client.recorderSession(CC, (0, fa.e)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var CC, DC;
        this.live && (this.state.recording || !0 !== (null === (CC = (DC = this.deps).viewerOpen) || void 0 === CC ? void 0 : CC.call(DC))) ? (this.releaseOptions(), this.deps.client.recorderControl(hC.Xc.ToggleRecording)) : this.deps.notify(Ha.d.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.client.recorderControl(hC.Xc.SaveClip) : this.deps.notify(Ha.d.clippingNotOn)
      }
      viewerShown(CC) {
        this.live && this.deps.client.recorderControl(CC ? hC.Xc.ViewerOpened : hC.Xc.ViewerClosed)
      }
      setPrefs(CC, DC) {
        this.live && (CC && this.releaseOptions(), this.deps.client.recorderPrefs(CC, DC))
      }
      setAllOptions(CC) {
        var DC;
        this.live && (null === (DC = this.heldOptions) || void 0 === DC || DC.clear(), CC.forEach(((CC, DC) => {
          this.sendOption(DC, CC)
        })))
      }
      setOption(CC, DC) {
        this.live && (this.heldOptions ? this.heldOptions.set(CC, DC) : this.sendOption(CC, DC))
      }
      releaseOptions() {
        const CC = this.heldOptions;
        if (CC) {
          this.heldOptions = null;
          for (const [DC, lC] of CC) this.sendOption(DC, lC)
        }
      }
      sendOption(CC, DC) {
        var lC;
        this.deps.client.recorderOption(CC, void 0 === DC || null === DC ? null : null !== (lC = JSON.stringify(DC)) && void 0 !== lC ? lC : null)
      }
      recordFlyingText(CC, DC, lC, oC) {
        this.live && this.deps.client.recordFlyingText(CC, DC, lC, oC)
      }
      recordPlayerKilled(CC, DC, lC, oC) {
        this.live && this.deps.client.recordPlayerKilled(CC, DC, lC, oC)
      }
      recordKillfeed(CC, DC, lC) {
        this.live && this.deps.client.recordKillfeed(CC, DC, lC)
      }
      jc() {
        let CC = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, CC = {
            ...CC,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const DC = Math.floor((this.now() - this.recordingSince) / 1e3);
          DC !== CC.seconds && (CC = {
            ...CC,
            seconds: DC
          })
        }
        this.set(CC)
      }
      onEvent(CC) {
        var DC, lC;
        const {
          notify: oC
        } = this.deps, aC = Ha.d;
        switch (CC.what) {
          case hC.Wc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), oC(aC.recordingStarted);
            break;
          case hC.Wc.RecordingStopped:
            this.stopRecording(), oC(aC.recordingStopped), this.saveState(hC.gd.Recording, "saving");
            break;
          case hC.Wc.RecordingDiscarded:
            this.stopRecording(), oC(aC.recordingDiscarded);
            break;
          case hC.Wc.RecordingTurnedOff:
            this.stopRecording(), oC(aC.recordingTurnedOff);
            break;
          case hC.Wc.LimitReached:
            oC(aC.limitReached);
            break;
          case hC.Wc.ClipSaved:
            this.saveState(hC.gd.Clip, "saving");
            break;
          case hC.Wc.ClipEmpty:
            oC(aC.clipEmpty);
            break;
          case hC.Wc.ClippingNotOn:
            oC(aC.clippingNotOn);
            break;
          case hC.Wc.Disallowed:
            oC(aC.disallowed);
            break;
          case hC.Wc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case hC.Wc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case hC.Wc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case hC.Wc.SaveBusy:
            null === (DC = (lC = this.deps).onSaveState) || void 0 === DC || DC.call(lC, CC.kind, "busy"), oC(aC.saveBusy);
            break;
          case hC.Wc.CloseViewerFirst:
            oC(aC.closeViewerFirst)
        }
      }
      fileReady(CC, DC) {
        this.deps.download(DC), this.saveState(CC, "done"), this.deps.notify(CC === hC.gd.Clip ? Ha.d.clipSaved : Ha.d.recordingSaved)
      }
      failed(CC) {
        this.saveState(CC, "failed"), this.deps.notify(CC === hC.gd.Clip ? Ha.d.clipFailed : Ha.d.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(Xo.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(CC, DC) {
        var lC, oC;
        null === (lC = (oC = this.deps).onSaveState) || void 0 === lC || lC.call(oC, CC, DC)
      }
      set(CC) {
        CC !== this.state && (this.state = CC, this.deps.onState(CC))
      }
    }
    const DP = new TextDecoder;

    function lP(CC, DC, lC, oC) {
      const aC = [];
      for (let PC = 0; PC < oC; PC++) {
        if (DC + bo.Ab > lC) return null;
        const oC = CC.getUint16(DC, !0);
        if (DC += bo.Ab, oC !== hC.Gc) {
          if (DC + oC > lC) return null;
          aC.push(DP.decode(new Uint8Array(CC.buffer, CC.byteOffset + DC, oC))), DC += oC
        } else aC.push(null)
      }
      return DC === lC ? aC : null
    }

    function oP(CC, DC) {
      let lC = new DataView(new ArrayBuffer(0)),
        oC = !0;
      const aC = {
        replayFailed: (DC, lC, oC) => {
          CC.replayFailed({
            reason: DC,
            code: lC,
            version: oC
          })
        },
        replayOption: (DC, aC, PC, AC) => {
          const KC = function(CC, DC, lC, oC) {
            switch (DC) {
              case hC.jd.Cleared:
                return 0 === oC ? null : void 0;
              case hC.jd.Text:
                return DP.decode(new Uint8Array(CC.buffer, CC.byteOffset + lC, oC));
              case hC.jd.Int:
                return oC === Int32Array.BYTES_PER_ELEMENT ? CC.getInt32(lC, !0) : void 0;
              case hC.jd.Double:
                return oC === Float64Array.BYTES_PER_ELEMENT ? CC.getFloat64(lC, !0) : void 0;
              default:
                return
            }
          }(lC, aC, PC, AC);
          void 0 !== KC ? CC.replayOption({
            key: DC,
            value: KC
          }) : oC = !1
        },
        replayUiEvent: (DC, aC, PC, AC, KC, LC) => {
          const vC = function(CC, DC, lC, oC, aC, PC, AC) {
            const KC = PC + AC;
            switch (DC) {
              case hC.md.FlyingText: {
                const AC = lP(CC, PC, KC, 1);
                return null !== AC && null !== AC[0] ? {
                  what: DC,
                  MC: lC,
                  dC: oC,
                  angle: aC,
                  contentJson: AC[0]
                } : null
              }
              case hC.md.PlayerKilled: {
                const oC = lP(CC, PC, KC, 3);
                return oC ? {
                  what: DC,
                  killstreak: lC,
                  dead: oC[0],
                  killer: oC[1],
                  withItem: oC[2]
                } : null
              }
              case hC.md.Killfeed: {
                const lC = lP(CC, PC, KC, 7);
                return lC ? {
                  what: DC,
                  killerId: lC[0],
                  killerName: lC[1],
                  killerColour: lC[2],
                  victimId: lC[3],
                  victimName: lC[4],
                  victimColour: lC[5],
                  withItem: lC[6]
                } : null
              }
              default:
                return null
            }
          }(lC, DC, aC, PC, AC, KC, LC);
          null !== vC ? CC.replayUiEvent(vC) : oC = !1
        },
        replayFilePart: (lC, aC, PC, AC) => {
          const KC = DC();
          PC + AC > KC.byteLength ? oC = !1 : CC.filePart(lC, aC, new Uint8Array(KC, PC, AC).slice())
        },
        replayFileReady: (DC, lC, oC, aC) => {
          CC.fileReady({
            save: DC,
            kind: lC,
            parts: oC,
            bytes: aC
          })
        },
        recorderEvent: (DC, lC, oC) => {
          CC.recorderEvent({
            what: DC,
            kind: lC,
            save: oC
          })
        },
        replayOpened: (DC, oC, aC) => {
          CC.replayOpened(DP.decode(new Uint8Array(lC.buffer, lC.byteOffset + oC, aC)))
        }
      };
      return (CC, DC, PC, AC) => !(CC < hC.V.ReplayFailed || CC > hC.V.RecorderEvent) && (lC = DC, oC = !0, (0, QC.ee)(CC, DC, PC, AC, aC) && oC)
    }

    function aP(CC) {
      let DC = null;
      const lC = oP(CC, (() => {
        if (null === DC) throw new Error("a recorder event read outside recorderEventReader's call");
        return DC.buffer
      }));
      return (CC, oC) => {
        DC = oC;
        try {
          ! function(CC, DC) {
            const lC = CC.slice(),
              oC = new DataView(lC.buffer);
            for (let aC = 0; aC < lC.byteLength;) {
              if (aC + hC.T > lC.byteLength) throw new Error(`the recorder module's events end mid-head at ${aC}`);
              const CC = oC.getUint32(aC, !0),
                PC = 65535 & CC,
                AC = CC >>> 16,
                KC = aC + hC.T;
              if (KC + AC > lC.byteLength || !DC(PC, oC, KC, AC)) throw new Error(`the recorder module wrote a malformed event ${PC} (${AC} bytes) at ${aC}`);
              aC = KC + (0, hC.pe)(AC)
            }
          }(CC, lC)
        } finally {
          DC = null
        }
      }
    }
    class PP {
      constructor(CC, DC) {
        this.acks = CC, this.handlers = DC, this.parts = new Map
      }
      onPart(CC, DC, lC) {
        let oC = this.parts.get(CC);
        oC || (oC = [], this.parts.set(CC, oC)), oC[DC] = lC, this.acks.filePartDone(CC, DC)
      }
      onReady(CC) {
        var DC;
        const lC = null !== (DC = this.parts.get(CC.save)) && void 0 !== DC ? DC : [];
        this.parts.delete(CC.save);
        const oC = function(CC, DC, lC) {
          if (CC.length !== DC) return null;
          let oC = 0;
          for (let AC = 0; AC < DC; AC++) {
            if (void 0 === CC[AC]) return null;
            oC += CC[AC].byteLength
          }
          if (oC !== lC) return null;
          if (1 === DC) return CC[0];
          const aC = new Uint8Array(lC);
          let PC = 0;
          for (const AC of CC) aC.set(AC, PC), PC += AC.byteLength;
          return aC
        }(lC, CC.parts, CC.bytes);
        this.acks.fileDone(CC.save), null === oC ? this.handlers.fileIncomplete(CC.save, CC.kind) : this.handlers.fileReady(CC.save, CC.kind, oC)
      }
      onDiscarded(CC) {
        this.parts.delete(CC)
      }
    }

    function AP() {
      return lC.e(74).then((() => lC(65012)))
    }
    class KP {
      constructor(CC) {
        this.deps = CC, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: DC
        } = CC;
        this.recorder = new CP({
          client: DC,
          live: () => {
            var CC;
            return !0 !== (null === (CC = this.viewer) || void 0 === CC ? void 0 : CC.inPlayback)
          },
          viewerOpen: CC.viewerOpen,
          notify: CC.notify,
          download: DC => {
            var lC;
            null === (lC = CC.download) || void 0 === lC || lC.call(CC, DC)
          },
          onState: CC.onRecorderState,
          onSaveState: CC.onSaveState
        }), this.parts = new PP(DC, {
          fileReady: (CC, DC, lC) => {
            var oC;
            DC === hC.gd.Edited ? null === (oC = this.viewer) || void 0 === oC || oC.saveDone(lC) : this.recorder.fileReady(DC, lC)
          },
          fileIncomplete: (CC, DC) => {
            this.saveFailed(DC)
          }
        });
        const lC = {
          replayFailed: CC => {
            var DC;
            null === (DC = this.viewer) || void 0 === DC || DC.onFailed(CC)
          },
          replayOption: DC => {
            var lC;
            null === (lC = CC.onReplayOption) || void 0 === lC || lC.call(CC, DC)
          },
          replayUiEvent: DC => {
            var lC;
            null === (lC = CC.onReplayUiEvent) || void 0 === lC || lC.call(CC, DC)
          },
          filePart: (CC, DC, lC) => {
            this.parts.onPart(CC, DC, lC)
          },
          fileReady: CC => {
            this.parts.onReady(CC)
          },
          replayOpened: DC => {
            var lC;
            null === (lC = CC.onReplayOpened) || void 0 === lC || lC.call(CC, DC)
          },
          recorderEvent: CC => {
            var DC;
            switch (CC.what) {
              case hC.Wc.FileDiscarded:
                this.parts.onDiscarded(CC.save);
                break;
              case hC.Wc.SaveFailed:
                this.saveFailed(CC.kind);
                break;
              case hC.Wc.SaveBusy:
                if (null !== (DC = this.viewer) && void 0 !== DC && DC.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(CC);
                break;
              default:
                this.recorder.onEvent(CC)
            }
          }
        };
        this.sink = function(CC, DC) {
          return {
            onReplayEvent: oP(CC, DC)
          }
        }(lC, CC.buffer), this.recorderEvents = aP(lC)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var CC;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (CC = this.deps.loadViewer) && void 0 !== CC ? CC : AP)().catch((CC => {
          throw this.viewerChunk = null, CC
        })), this.viewerChunk.then((CC => (this.viewer ??= new CC.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var CC, DC;
            null === (CC = (DC = this.deps).onViewerChange) || void 0 === CC || CC.call(DC)
          }
        }), this.viewer))))
      }
      activated(CC) {
        this.recorder.activated(CC)
      }
      afterFrame(CC) {
        try {
          CC > 0 && this.recorder.jc()
        } finally {
          var DC;
          null === (DC = this.viewer) || void 0 === DC || DC.afterFrame()
        }
      }
      end() {
        var CC;
        null === (CC = this.viewer) || void 0 === CC || CC.end()
      }
      saveFailed(CC) {
        var DC;
        CC === hC.gd.Edited ? null === (DC = this.viewer) || void 0 === DC || DC.saveFailed(!1) : this.recorder.failed(CC)
      }
    }
    var LP = lC(43137),
      vP = lC(43154),
      bP = lC(5940),
      cP = lC(43280);
    class hP {
      constructor(CC) {
        this.deps = CC, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(CC, DC) {
        if (!this.deps.live() || 0 === CC && 0 === DC) return;
        const lC = (0, JC.l)(0, performance.now()),
          oC = this.deps.dragScale();
        (0, cP.k)((() => {
          (0, JC.o)(hC.ub.MouseDown, 0, 0, 0, lC), (0, JC.o)(hC.ub.MouseMove, 0, CC * oC, DC * oC, 0), (0, JC.o)(hC.ub.MouseUp, 0, 0, 0, lC)
        }))
      }
      move(CC) {
        var DC, lC;
        this.analogue[0] = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.x) && void 0 !== DC ? DC : 0, this.analogue[1] = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.y) && void 0 !== lC ? lC : 0, this.send()
      }
      holdVertical(CC, DC) {
        const lC = "freeCamUp" === CC ? QC.Nb.Up : QC.Nb.Down;
        this.keys = DC ? this.keys | lC : this.keys & ~lC, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const CC = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== CC && !(0, QC.Ce)(CC, 0, this.analogue, this.keys)
      }
    }
    var kP = lC(5118),
      QP = lC(839),
      rP = lC(305),
      yP = lC(125),
      iP = lC(35759),
      XP = lC(814),
      RP = lC(10262);

    function EP() {
      const CC = oC.e.get("clientEscMenuOptions"),
        DC = (0, QP.D)(CC);
      return {
        mouse: (0, yP.isMobile)() ? DC : CC.mouseSensitivity,
        touch: DC,
        fovPercent: (0, QP.r)(CC)
      }
    }

    function xP() {
      const CC = oC.e.get("clientEscMenuOptions"),
        DC = oC.e.get("isTouchScreen") ? (0, QP.D)(CC) : CC.mouseSensitivity,
        lC = EP().mouse;
      return lC > 0 ? DC / lC : 1
    }

    function nP(CC) {
      const DC = () => {
        CC.setSoundPrefs(oC.e.get("soundVolume"), oC.e.get("soundOnFromAd"))
      };
      let lC = null;
      const aC = () => {
        const {
          showFog: DC,
          enableLighting: aC,
          fogChunkDistance: PC,
          chunkFadeIn: AC
        } = oC.e.get("clientEscMenuOptions"), KC = {
          showFog: DC,
          lighting: aC,
          fogChunks: PC,
          chunkFade: AC,
          cellLight: (0, kP.k)("cellLight") ? (0, kP.k)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        lC && (0, hC.de)(lC) === (0, hC.de)(KC) && lC.fogChunks === PC || (lC = KC, CC.setEnvPrefs(lC))
      };
      let PC = null;
      const KC = () => {
        const DC = function() {
          const CC = oC.e.get("clientEscMenuOptions");
          return {
            nametagsHidden: oC.e.get("areNametagsHidden"),
            crouchToggle: CC.crouchIsToggle,
            bhopDisabled: CC.disableBunnyHopping,
            disableBobbing: CC.disableBobbing,
            hitFreezeOff: !CC.hitFreeze,
            hitFreezeFull: CC.hitFreezeFull,
            ezTowering: CC.ezTowering ? (0, rP.f)() : null,
            ezBridging: CC.ezBridging,
            showChunkBorders: CC.showChunkBorders,
            touchWalk: !(0, RP.i)(),
            edgeGuard: CC.touchEdgeGuard,
            edgeGuardLong: (0, XP.c)(),
            nametagCutDistance: (0, iP.e)()
          }
        }();
        (0, BC.ie)(PC, DC) || (PC = DC, CC.setUiPrefs(DC))
      };
      let LC = null;
      const vC = () => {
        const DC = EP();
        (0, BC.ie)(LC, DC) || (LC = DC, CC.setLookPrefs(DC))
      };
      DC(), aC(), KC(), vC();
      const bC = [(0, AC.j)("appManagerUpdated|soundVolume", DC), (0, AC.j)("appManagerUpdated|soundOnFromAd", DC), (0, AC.j)("appManagerUpdated|clientEscMenuOptions", (() => {
        aC(), KC(), vC()
      })), (0, AC.j)(RP.e, KC), (0, AC.j)("appManagerUpdated|enabledDebugFeatures", aC), (0, AC.j)("appManagerUpdated|areNametagsHidden", KC), (0, AC.j)("appManagerUpdated|showDistantNametags", KC), (0, QP.G)(vC)];
      return () => {
        for (const CC of bC) CC()
      }
    }
    var wP = lC(43255),
      uP = lC(43260);
    var jP = (0, uP.e)("lend"),
      SP = (0, uP.e)("starting"),
      BP = (0, uP.e)("generation"),
      sP = (0, uP.e)("end");
    class ZP {
      constructor(CC) {
        this.deps = CC, Object.defineProperty(this, sP, {
          value: UP
        }), Object.defineProperty(this, jP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, SP, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, BP, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, wP.d)(this, jP)[jP] || (0, wP.d)(this, SP)[SP]
      }
      async start(CC) {
        if (this.active) return "busy";
        const DC = (0, wP.d)(this, BP)[BP];
        (0, wP.d)(this, SP)[SP] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, wP.d)(this, SP)[SP] = !1
        }
        if (DC !== (0, wP.d)(this, BP)[BP]) return "refused";
        const lC = this.deps.beginSave();
        if (!lC) return "refused";
        const oC = Number(BigInt.asUintN(32, CC)),
          aC = Number(BigInt.asUintN(32, CC >> 32n));
        let PC = "refused";
        return this.deps.recorderCall(((CC, DC) => {
          const AC = lC.editState,
            KC = CC.stage(AC.length);
          0 !== KC ? (new Uint8Array(DC.buffer, KC, AC.length).set(AC), CC.PKC(lC.headLen, oC, aC) && (PC = "sealing")) : PC = "tooLarge"
        }), !0), "sealing" !== PC ? (lC.end(), PC) : ((0, wP.d)(this, jP)[jP] = lC, "sealing")
      }
      beforeRecorderStep() {
        const CC = (0, wP.d)(this, jP)[jP];
        if (!CC) return null;
        let DC = -1,
          lC = 0;
        if (!this.deps.recorderCall((CC => {
            DC = CC.KKC(), DC > 0 && (lC = CC.LKC())
          }))) return (0, wP.d)(this, sP)[sP](CC, "stopped");
        if (DC < 0) return (0, wP.d)(this, sP)[sP](CC, "read");
        if (0 === DC) return null;
        const oC = CC.head(lC, DC);
        let aC = !1;
        if (oC && this.deps.recorderCall(((CC, lC) => {
            const PC = CC.stage(DC);
            0 !== PC && (new Uint8Array(lC.buffer, PC, DC).set(oC), aC = !0)
          }), !0), aC) return null;
        const PC = CC.givenUp();
        this.deps.recorderCall((CC => {
          CC.vKC()
        }));
        const AC = (0, wP.d)(this, sP)[sP](CC, PC ? "givenUp" : "stopped");
        return PC && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), AC
      }
      stop() {
        (0, wP.d)(this, BP)[BP]++;
        const CC = (0, wP.d)(this, jP)[jP];
        CC && (this.deps.recorderCall((CC => {
          CC.vKC()
        })), (0, wP.d)(this, sP)[sP](CC, "stopped"))
      }
    }

    function UP(CC, DC) {
      return (0, wP.d)(this, jP)[jP] = null, CC.end(), DC
    }

    function TP(CC, DC) {
      const lC = new Uint8Array(4),
        oC = new DataView(lC.buffer);
      return oC.setUint8(0, CC ? 1 : 0), oC.setUint16(2, Math.max(0, Math.min(65535, Math.round(DC))), !0), lC
    }

    function dP(CC, DC) {
      return CC > function(CC) {
        return 16777216 + 314572.8 * Math.max(0, CC)
      }(DC) + 33554432
    }
    let MP = null;

    function IP(CC) {
      return MP ??= async function(CC) {
        const DC = CC.loadInFlight();
        DC && await DC.catch((() => {}));
        if (CC.trapped()) return "trapped";
        if (CC.busy() || !dP(CC.memoryBytes(), CC.clipSeconds())) return "pb";
        CC.unload();
        let lC = !1;
        try {
          lC = await CC.load()
        } catch {
          lC = !1
        }
        if (!lC) return CC.trapped() ? "trapped" : CC.uQ() ? "uQ" : "failed";
        return "recycled"
      }(CC).finally((() => {
        MP = null
      })), MP
    }
    const eP = "Replay recording couldn't load, so try again.",
      qP = "Replay recording stopped working, so reload the page to record replays again.",
      tP = new Set([hC.Xc.ToggleRecording, hC.Xc.SaveClip]);
    var FP = (0, uP.e)("bindings"),
      JP = (0, uP.e)("module"),
      OP = (0, uP.e)("memory"),
      VP = (0, uP.e)("trapped"),
      HP = (0, uP.e)("uQ"),
      WP = (0, uP.e)("recycleDue"),
      mP = (0, uP.e)("loading"),
      fP = (0, uP.e)("generation"),
      GP = (0, uP.e)("viewDrawn"),
      gP = (0, uP.e)("clip"),
      zP = (0, uP.e)("session"),
      YP = (0, uP.e)("control"),
      NP = (0, uP.e)("deferred"),
      pP = (0, uP.e)("coreU8"),
      CA = (0, uP.e)("coreU32"),
      DA = (0, uP.e)("moduleU8"),
      lA = (0, uP.e)("edited"),
      oA = (0, uP.e)("sendSession"),
      aA = (0, uP.e)("checkNotInEvents"),
      PA = (0, uP.e)("clipping"),
      AA = (0, uP.e)("busy"),
      KA = (0, uP.e)("use"),
      LA = (0, uP.e)("ensureLoaded"),
      vA = (0, uP.e)("loadOnce"),
      bA = (0, uP.e)("recycleAfterStep"),
      cA = (0, uP.e)("settleRecycle"),
      hA = (0, uP.e)("load"),
      kA = (0, uP.e)("attach"),
      QA = (0, uP.e)("resendHeld"),
      rA = (0, uP.e)("recycle"),
      yA = (0, uP.e)("send"),
      iA = (0, uP.e)("unload"),
      XA = (0, uP.e)("dropModule"),
      RA = (0, uP.e)("coreBytes"),
      EA = (0, uP.e)("coreWords"),
      xA = (0, uP.e)("moduleBytes"),
      nA = (0, uP.e)("loadFailed"),
      wA = (0, uP.e)("call"),
      uA = (0, uP.e)("guard"),
      jA = (0, uP.e)("trapOn");
    class SA {
      constructor(CC) {
        this.deps = CC, Object.defineProperty(this, jA, {
          value: YA
        }), Object.defineProperty(this, uA, {
          value: zA
        }), Object.defineProperty(this, wA, {
          value: gA
        }), Object.defineProperty(this, nA, {
          value: GA
        }), Object.defineProperty(this, xA, {
          value: fA
        }), Object.defineProperty(this, EA, {
          value: mA
        }), Object.defineProperty(this, RA, {
          value: WA
        }), Object.defineProperty(this, XA, {
          value: HA
        }), Object.defineProperty(this, iA, {
          value: VA
        }), Object.defineProperty(this, yA, {
          value: OA
        }), Object.defineProperty(this, rA, {
          value: JA
        }), Object.defineProperty(this, QA, {
          value: FA
        }), Object.defineProperty(this, kA, {
          value: tA
        }), Object.defineProperty(this, hA, {
          value: qA
        }), Object.defineProperty(this, cA, {
          value: eA
        }), Object.defineProperty(this, bA, {
          value: IA
        }), Object.defineProperty(this, vA, {
          value: MA
        }), Object.defineProperty(this, LA, {
          value: dA
        }), Object.defineProperty(this, KA, {
          value: TA
        }), Object.defineProperty(this, AA, {
          value: UA
        }), Object.defineProperty(this, PA, {
          value: ZA
        }), Object.defineProperty(this, aA, {
          value: sA
        }), Object.defineProperty(this, oA, {
          value: BA
        }), Object.defineProperty(this, FP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, JP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, VP, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, HP, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, WP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, mP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, fP, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, GP, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, gP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, zP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, YP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, NP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, pP, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, CA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, DA, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, lA, {
          writable: !0,
          value: void 0
        }), (0, wP.d)(this, lA)[lA] = new ZP({
          ensureLoaded: () => (0, wP.d)(this, LA)[LA](),
          recorderCall: (CC, DC) => {
            DC && (0, wP.d)(this, aA)[aA]("an edited save's stage");
            const lC = (0, wP.d)(this, wA)[wA](((DC, lC) => (CC(DC, lC), !0)));
            return null !== lC && void 0 !== lC && lC
          },
          beginSave: CC.beginSave,
          givenUp: CC.givenUp
        })
      }
      get active() {
        return null !== (0, wP.d)(this, JP)[JP]
      }
      get trapped() {
        return (0, wP.d)(this, VP)[VP]
      }
      get loading() {
        return null !== (0, wP.d)(this, mP)[mP]
      }
      prefetch() {
        (0, wP.d)(this, HP)[HP] || (0, wP.d)(this, VP)[VP] || (0, wP.d)(this, JP)[JP] || (0, wP.d)(this, mP)[mP] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, wP.d)(this, GP)[GP] = !0, (0, wP.d)(this, PA)[PA]() && (0, wP.d)(this, KA)[KA]()
      }
      prefs(CC, DC) {
        (0, wP.d)(this, gP)[gP] = {
          on: CC,
          seconds: DC
        }, (0, wP.d)(this, yA)[yA](hC.Sc.Prefs, TP(CC, DC)), CC && (0, wP.d)(this, GP)[GP] && (0, wP.d)(this, KA)[KA]()
      }
      control(CC) {
        const DC = function(CC) {
          return new Uint8Array([CC, 0, 0, 0])
        }(CC);
        if (tP.has(CC)) {
          if (!(0, wP.d)(this, VP)[VP]) return (0, wP.d)(this, JP)[JP] ? void(0, wP.d)(this, yA)[yA](hC.Sc.Control, DC) : ((0, wP.d)(this, YP)[YP] = DC, void(0, wP.d)(this, KA)[KA]());
          this.deps.failed(qP)
        } else(0, wP.d)(this, HP)[HP] || this.deps.coreCommand(hC.Sc.Control, DC)
      }
      session(CC) {
        (0, wP.d)(this, zP)[zP] = CC, (0, wP.d)(this, oA)[oA](CC)
      }
      filePartDone(CC, DC) {
        (0, wP.d)(this, yA)[yA](hC.Sc.FilePartDone, function(CC, DC) {
          const lC = new Uint8Array(8),
            oC = new DataView(lC.buffer);
          return oC.setUint32(0, CC, !0), oC.setUint32(4, DC, !0), lC
        }(CC, DC))
      }
      fileDone(CC) {
        return (0, wP.d)(this, yA)[yA](hC.Sc.FileDone, function(CC) {
          const DC = new Uint8Array(4);
          return new DataView(DC.buffer).setUint32(0, CC, !0), DC
        }(CC)), (0, wP.d)(this, bA)[bA]()
      }
      saveEdited(CC) {
        return (0, wP.d)(this, aA)[aA]("saveEdited"), (0, wP.d)(this, lA)[lA].start(CC)
      }
      afterFrame() {
        if (!(0, wP.d)(this, JP)[JP]) return;
        "read" === (0, wP.d)(this, lA)[lA].beforeRecorderStep() && (0, wP.d)(this, bA)[bA]();
        const CC = (0, wP.d)(this, WP)[WP];
        (0, wP.d)(this, WP)[WP] = null;
        const DC = (0, wP.d)(this, JP)[JP],
          lC = (0, wP.d)(this, OP)[OP];
        if (!DC || !lC) return void(null === CC || void 0 === CC || CC.resolve((0, wP.d)(this, VP)[VP] ? "trapped" : "pb"));
        const {
          core: oC
        } = this.deps, aC = oC.fPC(2);
        let PC, AC, KC, LC, vC = 0,
          bC = 0;
        if (0 !== aC) {
          var cC, hC;
          const CC = (0, wP.d)(this, EA)[EA]();
          vC = null !== (cC = CC[aC >>> 2]) && void 0 !== cC ? cC : 0, bC = null !== (hC = CC[1 + (aC >>> 2)]) && void 0 !== hC ? hC : 0
        }
        try {
          if (bC > 0) {
            const CC = DC.feed(bC);
            0 !== CC && (0, wP.d)(this, xA)[xA](lC).set((0, wP.d)(this, RA)[RA]().subarray(vC, vC + bC), CC)
          }
          PC = DC.step(), AC = DC.hKC(), KC = DC.kKC(), LC = DC.QKC()
        } catch (kC) {
          if (!(0, wP.d)(this, jA)[jA](kC)) throw null === CC || void 0 === CC || CC.resolve("pb"), kC;
          return void(null === CC || void 0 === CC || CC.resolve("trapped"))
        }
        if (PC > 0) {
          const CC = oC.WPC(2, PC);
          0 !== CC && (0, wP.d)(this, RA)[RA]().set((0, wP.d)(this, xA)[xA](lC).subarray(AC, AC + PC), CC)
        }
        if (KC > 0) {
          (0, wP.d)(this, NP)[NP] = [];
          try {
            this.deps.events(new Uint8Array(lC.buffer, LC, KC), lC)
          } catch (kC) {
            throw null === CC || void 0 === CC || CC.resolve("pb"), kC
          } finally {
            const CC = (0, wP.d)(this, NP)[NP];
            (0, wP.d)(this, NP)[NP] = null;
            for (const [DC, lC] of CC)(0, wP.d)(this, yA)[yA](DC, lC)
          }
        }
        if (!(0, wP.d)(this, PA)[PA]() && !(0, wP.d)(this, AA)[AA]()) return (0, wP.d)(this, iA)[iA](), void(null === CC || void 0 === CC || CC.resolve("pb"));
        null === CC || void 0 === CC || CC.resolve((0, wP.d)(this, rA)[rA]())
      }
      dispose() {
        (0, wP.d)(this, HP)[HP] = !0, (0, wP.d)(this, iA)[iA]()
      }
    }

    function BA(CC) {
      (0, wP.d)(this, yA)[yA](hC.Sc.Session, function(CC) {
        const DC = new TextEncoder,
          lC = DC.encode(CC.game).subarray(0, 65535),
          oC = DC.encode(CC.lobby).subarray(0, 65535),
          aC = new Uint8Array(22 + lC.length + 2 + oC.length),
          PC = new DataView(aC.buffer);
        PC.setFloat64(0, CC.unixMs, !0), PC.setBigUint64(8, BigInt.asUintN(64, CC.session), !0), PC.setUint8(16, CC.lobbyType);
        let AC = 20;
        for (const KC of [lC, oC]) PC.setUint16(AC, KC.length, !0), aC.set(KC, AC + 2), AC += 2 + KC.length;
        return aC
      }({
        ...CC,
        unixMs: this.deps.unixNow()
      }))
    }

    function sA(CC) {
      false
    }

    function ZA() {
      var CC, DC;
      return null !== (CC = null === (DC = (0, wP.d)(this, gP)[gP]) || void 0 === DC ? void 0 : DC.on) && void 0 !== CC && CC
    }

    function UA() {
      const CC = (0, wP.d)(this, JP)[JP];
      let DC = !0;
      if (CC) try {
        DC = CC.busy()
      } catch (lC) {
        if (!(0, wP.d)(this, jA)[jA](lC)) throw lC
      }
      return DC || (0, wP.d)(this, lA)[lA].active
    }
    async function TA() {
      !(0, wP.d)(this, HP)[HP] && this.deps.allowed() ? await (0, wP.d)(this, LA)[LA]() : (0, wP.d)(this, YP)[YP] = null
    }

    function dA() {
      return (0, wP.d)(this, VP)[VP] || (0, wP.d)(this, HP)[HP] ? Promise.resolve(!1) : (0, wP.d)(this, JP)[JP] ? Promise.resolve(!0) : ((0, wP.d)(this, mP)[mP] ??= (0, wP.d)(this, vA)[vA](), (0, wP.d)(this, mP)[mP])
    }
    async function MA() {
      let CC = !1;
      try {
        return CC = await (0, wP.d)(this, hA)[hA](), CC
      } finally {
        CC || ((0, wP.d)(this, YP)[YP] = null), (0, wP.d)(this, mP)[mP] = null
      }
    }

    function IA() {
      if (!(0, wP.d)(this, JP)[JP]) return Promise.resolve((0, wP.d)(this, VP)[VP] ? "trapped" : "pb");
      if (!(0, wP.d)(this, WP)[WP]) {
        let CC = () => {};
        const DC = new Promise((DC => {
          CC = DC
        }));
        (0, wP.d)(this, WP)[WP] = {
          promise: DC,
          resolve: CC
        }
      }
      return (0, wP.d)(this, WP)[WP].promise
    }

    function eA(CC) {
      const DC = (0, wP.d)(this, WP)[WP];
      (0, wP.d)(this, WP)[WP] = null, null === DC || void 0 === DC || DC.resolve(CC)
    }
    async function qA() {
      let CC = (0, wP.d)(this, FP)[FP];
      if (!CC) {
        const DC = (0, wP.d)(this, fP)[fP];
        try {
          CC = await this.deps.load()
        } catch (lC) {
          return DC === (0, wP.d)(this, fP)[fP] && await (0, wP.d)(this, nA)[nA](lC), !1
        }
        if (DC !== (0, wP.d)(this, fP)[fP]) return this.deps.unload(), !1;
        const oC = CC,
          aC = (0, wP.d)(this, uA)[uA]((() => oC.DAC()));
        if (void 0 === aC) return !1;
        const PC = this.deps.core.lAC();
        if (aC !== PC) return await (0, wP.d)(this, nA)[nA](new Error(`recorder port version ${aC}, the core's ${PC}`)), !1;
        (0, wP.d)(this, FP)[FP] = CC
      }
      const DC = CC;
      try {
        if (!(0, wP.d)(this, uA)[uA]((() => ((0, wP.d)(this, JP)[JP] = new DC.rKC, (0, wP.d)(this, OP)[OP] = DC.bKC(), !0)))) return !1;
        (0, wP.d)(this, QA)[QA]();
        const CC = (0, wP.d)(this, YP)[YP];
        return (0, wP.d)(this, YP)[YP] = null, CC && (0, wP.d)(this, yA)[yA](hC.Sc.Control, CC), (0, wP.d)(this, kA)[kA]()
      } catch (lC) {
        return (0, wP.d)(this, iA)[iA](), await (0, wP.d)(this, nA)[nA](lC), !1
      }
    }

    function tA() {
      return this.deps.core.mPC(0), 1 === this.deps.core.mPC(1) || ((0, wP.d)(this, iA)[iA](), this.deps.failed(eP), !1)
    }

    function FA() {
      (0, wP.d)(this, gP)[gP] && (0, wP.d)(this, yA)[yA](hC.Sc.Prefs, TP((0, wP.d)(this, gP)[gP].on, (0, wP.d)(this, gP)[gP].seconds)), (0, wP.d)(this, zP)[zP] && (0, wP.d)(this, oA)[oA]((0, wP.d)(this, zP)[zP])
    }

    function JA() {
      return IP({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var CC, DC;
          return null !== (CC = null === (DC = (0, wP.d)(this, gP)[gP]) || void 0 === DC ? void 0 : DC.seconds) && void 0 !== CC ? CC : 0
        },
        trapped: () => (0, wP.d)(this, VP)[VP],
        busy: () => (0, wP.d)(this, AA)[AA](),
        loadInFlight: () => (0, wP.d)(this, mP)[mP],
        uQ: () => (0, wP.d)(this, HP)[HP],
        unload: () => {
          (0, wP.d)(this, iA)[iA]()
        },
        load: () => (0, wP.d)(this, LA)[LA]()
      })
    }

    function OA(CC, DC) {
      (0, wP.d)(this, NP)[NP] ? (0, wP.d)(this, NP)[NP].push([CC, DC]): (0, wP.d)(this, wA)[wA](((lC, oC) => {
        const aC = lC.cKC(DC.length);
        0 !== aC && (new Uint8Array(oC.buffer, aC, DC.length).set(DC), lC.command(CC, DC.length))
      }))
    }

    function VA() {
      (0, wP.d)(this, fP)[fP]++, (0, wP.d)(this, cA)[cA]("pb"), (0, wP.d)(this, lA)[lA].stop(), this.deps.core.mPC(0), (0, wP.d)(this, XA)[XA](), (0, wP.d)(this, VP)[VP] || ((0, wP.d)(this, FP)[FP] = null, this.deps.unload())
    }

    function HA() {
      (0, wP.d)(this, wA)[wA]((CC => {
        CC.free()
      })), (0, wP.d)(this, JP)[JP] = null, (0, wP.d)(this, OP)[OP] = null, (0, wP.d)(this, DA)[DA] = null
    }

    function WA() {
      var CC;
      const DC = this.deps.coreBuffer();
      return (null === (CC = (0, wP.d)(this, pP)[pP]) || void 0 === CC ? void 0 : CC.buffer) !== DC && ((0, wP.d)(this, pP)[pP] = new Uint8Array(DC)), (0, wP.d)(this, pP)[pP]
    }

    function mA() {
      var CC;
      const DC = this.deps.coreBuffer();
      return (null === (CC = (0, wP.d)(this, CA)[CA]) || void 0 === CC ? void 0 : CC.buffer) !== DC && ((0, wP.d)(this, CA)[CA] = new Uint32Array(DC, 0, DC.byteLength >>> 2)), (0, wP.d)(this, CA)[CA]
    }

    function fA(CC) {
      var DC;
      const lC = CC.buffer;
      return (null === (DC = (0, wP.d)(this, DA)[DA]) || void 0 === DC ? void 0 : DC.buffer) !== lC && ((0, wP.d)(this, DA)[DA] = new Uint8Array(lC)), (0, wP.d)(this, DA)[DA]
    }
    async function GA(CC) {
      await this.deps.staleOr(CC, (() => {
        this.deps.failed(eP)
      }))
    }

    function gA(CC) {
      const DC = (0, wP.d)(this, JP)[JP],
        lC = (0, wP.d)(this, OP)[OP];
      if (DC && lC) return (0, wP.d)(this, uA)[uA]((() => CC(DC, lC)))
    }

    function zA(CC) {
      if (!(0, wP.d)(this, VP)[VP]) try {
        return CC()
      } catch (DC) {
        if (!(0, wP.d)(this, jA)[jA](DC)) throw DC;
        return
      }
    }

    function YA(CC) {
      return CC instanceof WebAssembly.RuntimeError && ((0, wP.d)(this, VP)[VP] = !0, (0, wP.d)(this, JP)[JP] = null, (0, wP.d)(this, OP)[OP] = null, (0, wP.d)(this, DA)[DA] = null, (0, wP.d)(this, FP)[FP] = null, (0, wP.d)(this, YP)[YP] = null, (0, wP.d)(this, cA)[cA]("trapped"), this.deps.core.mPC(0), (0, wP.d)(this, lA)[lA].stop(), this.deps.crash(this.deps.markTrapped(CC)), this.deps.failed(qP), !0)
    }
    var NA = lC(40787);
    const pA = new Map([
      ["skyblock", () => lC.e(61).then((() => lC(40783)))]
    ]);

    function CK(CC) {
      const DC = pA.get(CC);
      return DC ? DC().then((() => {
        const DC = (0, NA.c)(CC);
        if (!DC) throw new Error(`${CC}'s replay hook module registered no hook`);
        return DC
      })) : null
    }
    class DK {
      constructor(CC) {
        this.deps = CC, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(CC) {
        if (this.pending.clear(), CC === this.game && null !== this.hook) return void(this.all = !0);
        const DC = ++this.generation;
        this.game = CC, this.hook = null, this.all = !1;
        const lC = this.deps.loadHook(CC);
        null === lC || void 0 === lC || lC.then((CC => {
          DC === this.generation && (this.hook = CC, this.all = !0)
        }), (CC => {
          DC === this.generation && this.deps.onError(CC)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(CC) {
        null === this.hook || this.all || this.pending.set(CC, !0)
      }
      entityInfoChanged(CC) {
        null === this.hook || this.all || this.pending.has(CC) || this.pending.set(CC, !1)
      }
      flush(CC) {
        const {
          hook: DC
        } = this;
        if (null === DC || !CC || !this.all && 0 === this.pending.size) return;
        const lC = this.deps.cmd();
        if (null === lC) return;
        const {
          api: oC
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: CC,
            count: DC
          } = Do(oC, this.ids);
          this.ids = CC;
          for (let lC = 0; lC < DC; lC++) this.pending.set(CC[lC], !0)
        }
        const aC = this.ids = oo(this.ids, this.pending.size);
        let PC = 0;
        for (const vC of this.pending.keys()) aC[PC++] = vC;
        const AC = [],
          KC = ao(oC, aC, PC, ((CC, DC) => {
            null !== DC && AC.push({
              serverId: CC,
              info: DC,
              spawned: !0 === this.pending.get(CC)
            })
          }));
        if (KC) {
          this.pending.clear();
          for (const {
              serverId: CC,
              info: oC,
              spawned: aC
            }
            of AC) try {
            DC(oC, {
              setFacingTolerance: DC => {
                null === DC && aC || wl(lC, CC, DC) || this.pending.set(CC, aC)
              }
            })
          } catch (LC) {
            this.deps.onError(LC)
          }
        }
      }
    }
    var lK = (0, uP.e)("bindings"),
      oK = (0, uP.e)("module"),
      aK = (0, uP.e)("memory"),
      PK = (0, uP.e)("trapped"),
      AK = (0, uP.e)("generation"),
      KK = (0, uP.e)("loading"),
      LK = (0, uP.e)("lend"),
      vK = (0, uP.e)("givenUp"),
      bK = (0, uP.e)("afterSave"),
      cK = (0, uP.e)("opens"),
      hK = (0, uP.e)("saveAskedAt"),
      kK = (0, uP.e)("unload"),
      QK = (0, uP.e)("dropModule"),
      rK = (0, uP.e)("loadFailed"),
      yK = (0, uP.e)("saveReadsBody"),
      iK = (0, uP.e)("command"),
      XK = (0, uP.e)("call"),
      RK = (0, uP.e)("guard"),
      EK = (0, uP.e)("trapOn");
    class xK {
      constructor(CC) {
        this.deps = CC, Object.defineProperty(this, EK, {
          value: ZK
        }), Object.defineProperty(this, RK, {
          value: sK
        }), Object.defineProperty(this, XK, {
          value: BK
        }), Object.defineProperty(this, iK, {
          value: SK
        }), Object.defineProperty(this, yK, {
          get: jK,
          set: void 0
        }), Object.defineProperty(this, rK, {
          value: uK
        }), Object.defineProperty(this, QK, {
          value: wK
        }), Object.defineProperty(this, kK, {
          value: nK
        }), Object.defineProperty(this, lK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, oK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, aK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, PK, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, AK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, KK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, LK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, vK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, bK, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, cK, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, hK, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, wP.d)(this, oK)[oK] && null === (0, wP.d)(this, bK)[bK]
      }
      async open(CC, DC) {
        if ((0, wP.d)(this, PK)[PK]) return hC.cd.ModuleTrap;
        let lC = (0, wP.d)(this, lK)[lK];
        if (!lC) {
          const CC = (0, wP.d)(this, AK)[AK];
          (0, wP.d)(this, KK)[KK]++;
          try {
            lC = await this.deps.load()
          } catch (aC) {
            return (0, wP.d)(this, KK)[KK]--, CC !== (0, wP.d)(this, AK)[AK] ? "stopped" : (0, wP.d)(this, rK)[rK](aC, DC)
          }
          if ((0, wP.d)(this, KK)[KK]--, CC !== (0, wP.d)(this, AK)[AK]) return (0, wP.d)(this, lK)[lK] || 0 !== (0, wP.d)(this, KK)[KK] || (0, wP.d)(this, PK)[PK] || this.deps.unload(), "stopped";
          if ((0, wP.d)(this, PK)[PK]) return hC.cd.ModuleTrap;
          const oC = lC.DAC(),
            PC = this.deps.core.lAC();
          if (oC !== PC) return (0, wP.d)(this, rK)[rK](new Error(`replay port version ${oC}, the core's ${PC}`), DC);
          (0, wP.d)(this, lK)[lK] = lC
        }
        if (!(0, wP.d)(this, oK)[oK]) {
          const CC = lC;
          if (!(0, wP.d)(this, RK)[RK]((() => {
              (0, wP.d)(this, oK)[oK] = new CC.yKC, (0, wP.d)(this, aK)[aK] = CC.iKC()
            }))) return hC.cd.ModuleTrap
        }
        let oC = !1;
        return (0, wP.d)(this, XK)[XK](((DC, lC) => {
          null !== (0, wP.d)(this, bK)[bK] && DC.step(0, 0);
          const aC = DC.stage(CC.length);
          0 !== aC && (new Uint8Array(lC.buffer, aC, CC.length).set(CC), DC.open(), (0, wP.d)(this, vK)[vK] = (0, wP.d)(this, LK)[LK], (0, wP.d)(this, bK)[bK] = null, (0, wP.d)(this, cK)[cK]++, oC = !0)
        })) ? oC ? "opening" : hC.cd.TooLarge : hC.cd.ModuleTrap
      }
      beforeFrame(CC) {
        const DC = (0, wP.d)(this, oK)[oK],
          lC = (0, wP.d)(this, aK)[aK];
        if (!DC || !lC || null !== (0, wP.d)(this, bK)[bK]) return;
        const {
          core: oC
        } = this.deps, aC = oC.pPC(CC);
        if (aC < 0) return;
        const PC = Math.floor(aC);
        let AC, KC;
        try {
          AC = DC.step(PC, aC - PC), KC = DC.hKC()
        } catch (vC) {
          return void(0, wP.d)(this, EK)[EK](vC)
        }
        const LC = oC.WPC(1, AC);
        if (0 === LC) {
          const CC = (0, wP.d)(this, XK)[XK]((CC => {
            CC.close()
          }));
          if (!CC) return;
          return (0, wP.d)(this, yK)[yK] ? (0, wP.d)(this, bK)[bK] = "drop" : (0, wP.d)(this, QK)[QK](), void oC.YPC(hC.cd.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), LC, AC).set(new Uint8Array(lC.buffer, KC, AC))
      }
      play() {
        (0, wP.d)(this, iK)[iK]((CC => {
          CC.play()
        }))
      }
      pause() {
        (0, wP.d)(this, iK)[iK]((CC => {
          CC.pause()
        }))
      }
      seek(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, wP.d)(this, iK)[iK]((lC => {
          lC.seek(CC, DC)
        }))
      }
      setMark(CC, DC) {
        return (0, wP.d)(this, iK)[iK]((lC => {
          lC.XKC(CC, DC)
        }))
      }
      addKeyframe(CC, DC) {
        return (0, wP.d)(this, iK)[iK]((lC => {
          lC.RKC(CC[0], CC[1], CC[2], DC[0], DC[1], DC[2])
        }))
      }
      setKeyframe(CC, DC) {
        return (0, wP.d)(this, iK)[iK]((lC => {
          lC.EKC(CC, DC)
        }))
      }
      moveKeyframe(CC, DC) {
        return (0, wP.d)(this, iK)[iK]((lC => {
          lC.xKC(CC, DC)
        }))
      }
      deleteKeyframes(CC, DC) {
        return (0, wP.d)(this, iK)[iK]((lC => {
          lC.nKC(CC, DC)
        }))
      }
      crop(CC, DC) {
        return null === (0, wP.d)(this, LK)[LK] && (0, wP.d)(this, iK)[iK]((lC => {
          lC.crop(CC, DC)
        }))
      }
      beginSave() {
        const CC = (0, wP.d)(this, hK)[hK];
        if ((0, wP.d)(this, hK)[hK] = null, null !== CC && CC !== (0, wP.d)(this, cK)[cK]) return null;
        let DC = 0,
          lC = null;
        if ((0, wP.d)(this, XK)[XK](((CC, oC) => {
            DC = CC.save(), 0 !== DC && (lC = new Uint8Array(oC.buffer, CC.wKC(), CC.uKC()).slice())
          })), 0 === DC || !lC) return null;
        const oC = {
          headLen: DC,
          editState: lC,
          givenUp: () => (0, wP.d)(this, vK)[vK] === oC,
          head: (CC, DC) => {
            if ((0, wP.d)(this, LK)[LK] !== oC || !(0, wP.d)(this, yK)[yK]) return null;
            let lC = null;
            return (0, wP.d)(this, XK)[XK](((oC, aC) => {
              const PC = oC.jKC();
              0 !== PC && CC >= 0 && DC >= 0 && CC + DC <= PC && (lC = new Uint8Array(aC.buffer, oC.SKC() + CC, DC))
            })), lC
          },
          end: () => {
            if ((0, wP.d)(this, LK)[LK] !== oC) return;
            (0, wP.d)(this, LK)[LK] = null, (0, wP.d)(this, vK)[vK] = null, (0, wP.d)(this, XK)[XK]((CC => {
              CC.BKC()
            }));
            const CC = (0, wP.d)(this, bK)[bK];
            (0, wP.d)(this, bK)[bK] = null, "unload" === CC ? (0, wP.d)(this, kK)[kK]() : "drop" === CC && (0, wP.d)(this, QK)[QK]()
          }
        };
        return (0, wP.d)(this, LK)[LK] = oC, oC
      }
      askSave() {
        (0, wP.d)(this, hK)[hK] = (0, wP.d)(this, cK)[cK]
      }
      setSpeed(CC) {
        (0, wP.d)(this, iK)[iK]((DC => {
          DC.sKC(CC)
        }))
      }
      setCameraMode(CC) {
        (0, wP.d)(this, iK)[iK]((DC => {
          DC.ZKC(CC)
        }))
      }
      close() {
        (0, wP.d)(this, iK)[iK]((CC => {
          CC.close()
        }))
      }
      stop() {
        (0, wP.d)(this, AK)[AK]++, (0, wP.d)(this, yK)[yK] && ((0, wP.d)(this, XK)[XK]((CC => {
          CC.close()
        })), (0, wP.d)(this, oK)[oK]) ? (0, wP.d)(this, bK)[bK] = "unload" : (0, wP.d)(this, kK)[kK]()
      }
    }

    function nK() {
      (0, wP.d)(this, QK)[QK](), (0, wP.d)(this, PK)[PK] || ((0, wP.d)(this, lK)[lK] = null, this.deps.unload())
    }

    function wK() {
      (0, wP.d)(this, XK)[XK]((CC => {
        CC.free()
      })), (0, wP.d)(this, oK)[oK] = null, (0, wP.d)(this, aK)[aK] = null
    }
    async function uK(CC, DC) {
      return await this.deps.staleOr(CC, (() => {}), {
        beforeReload: DC
      }) ? "reloading" : hC.cd.ModuleLoad
    }

    function jK() {
      return null !== (0, wP.d)(this, LK)[LK] && (0, wP.d)(this, vK)[vK] !== (0, wP.d)(this, LK)[LK]
    }

    function SK(CC) {
      return null === (0, wP.d)(this, bK)[bK] && (0, wP.d)(this, XK)[XK](CC)
    }

    function BK(CC) {
      const DC = (0, wP.d)(this, oK)[oK],
        lC = (0, wP.d)(this, aK)[aK];
      return !(!DC || !lC) && (0, wP.d)(this, RK)[RK]((() => {
        CC(DC, lC)
      }))
    }

    function sK(CC) {
      if ((0, wP.d)(this, PK)[PK]) return !1;
      try {
        return CC(), !0
      } catch (DC) {
        return (0, wP.d)(this, EK)[EK](DC), !1
      }
    }

    function ZK(CC) {
      if (!(CC instanceof WebAssembly.RuntimeError)) throw CC;
      (0, wP.d)(this, PK)[PK] = !0, (0, wP.d)(this, oK)[oK] = null, (0, wP.d)(this, aK)[aK] = null, (0, wP.d)(this, lK)[lK] = null, this.deps.crash(this.deps.markTrapped(CC)), this.deps.core.YPC(hC.cd.ModuleTrap)
    }
    var UK = lC(7675),
      TK = lC(43373);
    const dK = "[bloxd-wasm-client]";
    const MK = String(pa);

    function IK(CC) {
      return null === CC || CC === MK ? void 0 : CC
    }

    function eK(CC) {
      var DC, lC, oC, aC, PC, KC, LC;
      switch (CC.what) {
        case hC.md.FlyingText: {
          let DC;
          try {
            DC = JSON.parse(CC.contentJson)
          } catch (vC) {
            return void console.warn(`${dK} a replay's flying text isn't JSON`, vC)
          }
          AC.h.zb("forceFlyingMiddleMessage", {
            content: DC,
            dC: CC.dC,
            angle: CC.angle,
            MC: CC.MC
          });
          break
        }
        case hC.md.PlayerKilled:
          (0, TK.d)({
            kind: "killed",
            body: {
              deadEId: null !== (DC = IK(CC.dead)) && void 0 !== DC ? DC : "",
              killerEId: IK(CC.killer),
              withItem: null !== (lC = CC.withItem) && void 0 !== lC ? lC : "",
              killstreak: CC.killstreak
            }
          });
          break;
        case hC.md.Killfeed:
          (0, TK.d)({
            kind: "custom",
            body: {
              killer: {
                eId: IK(CC.killerId),
                name: null !== (oC = CC.killerName) && void 0 !== oC ? oC : void 0,
                colour: null !== (aC = CC.killerColour) && void 0 !== aC ? aC : void 0
              },
              victim: {
                eId: IK(CC.victimId),
                name: null !== (PC = CC.victimName) && void 0 !== PC ? PC : void 0,
                colour: null !== (KC = CC.victimColour) && void 0 !== KC ? KC : void 0
              },
              withItem: null !== (LC = CC.withItem) && void 0 !== LC ? LC : ""
            }
          })
      }
    }
    const qK = "[bloxd-wasm-client]";

    function tK(CC) {
      if (void 0 === CC || null === CC || "" === CC) return null;
      const DC = Number(CC);
      return Number.isInteger(DC) && DC > pa && DC <= 2147483647 ? DC : null
    }

    function FK(CC) {
      return {
        id: tK(CC.eId),
        name: "string" === typeof CC.name ? CC.name : null,
        colour: "string" === typeof CC.colour ? CC.colour : null
      }
    }

    function JK(CC) {
      const DC = (0, vP.m)(bo.kc.PlayerKilled, (DC => {
          var lC, oC;
          const aC = (0, LP.f)(DC);
          if (!(0, LP.b)(aC)) return;
          const {
            deadEId: PC,
            killerEId: AC,
            withItem: KC,
            killstreak: LC
          } = aC;
          CC.recordPlayerKilled(null !== (lC = tK(PC)) && void 0 !== lC ? lC : pa, null !== (oC = tK(AC)) && void 0 !== oC ? oC : pa, "number" === typeof LC ? LC : 0, "string" === typeof KC ? KC : "")
        })),
        lC = (0, vP.m)(bo.kc.CustomKillfeed, (DC => {
          const lC = (0, LP.f)(DC);
          if (!(0, LP.b)(lC) || !(0, LP.b)(lC.killer) || !(0, LP.b)(lC.victim)) return;
          const {
            killer: oC,
            victim: aC,
            withItem: PC
          } = lC;
          CC.recordKillfeed(FK(oC), FK(aC), "string" === typeof PC ? PC : null)
        }));
      return () => {
        DC(), lC()
      }
    }

    function OK(CC) {
      let DC = null;
      const lC = () => {
        const {
          enableClipping: lC,
          clipDurationSeconds: aC
        } = oC.e.get("clientEscMenuOptions"), PC = `${lC}:${aC}`;
        PC !== DC && (DC = PC, CC.recorder.setPrefs(lC, aC))
      };
      return lC(), (0, AC.j)("appManagerUpdated|clientEscMenuOptions", lC)
    }
    const VK = "replayModule",
      HK = "recorderModule",
      WK = 64 << 20;

    function mK(CC, DC, lC) {
      return function() {
        return CC.isStopped ? lC : DC(...arguments)
      }
    }
    const fK = {
      open: () => Promise.reject(new Error(Ha.d.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function GK() {
      return lC.e(78).then((() => lC(65071)))
    }

    function gK(CC) {
      (0, Ha.k)({
        text: CC,
        type: "Error"
      })
    }
    class zK {
      constructor(CC) {
        this.deps = CC, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: DC,
          api: oC,
          core: aC
        } = CC, PC = () => CC.memory().buffer, AC = () => DC.isStopped ? null : DC.rings.cmd, KC = mK(DC, ((CC, DC) => aC.WPC(CC, DC)), 0), LC = () => aC.lAC();
        let vC = null;
        this.replay = new xK({
          core: {
            pPC: mK(DC, (CC => aC.pPC(CC)), -1),
            WPC: KC,
            lAC: LC,
            YPC: mK(DC, (CC => {
              aC.YPC(CC)
            }), void 0)
          },
          coreBuffer: PC,
          load: async () => (vC = await lC.e(79).then((() => lC(65082))), vC.loadReplayModule()),
          unload: () => {
            var CC;
            null === (CC = vC) || void 0 === CC || CC.unloadReplayModule()
          },
          markTrapped: CC => vC ? vC.markReplayTrapped(CC) : new Error(String(CC)),
          staleOr: (DC, lC, oC) => CC.staleOr(VK, DC, lC, oC),
          crash: DC => {
            CC.reportFault(VK, DC)
          }
        });
        let bC = null;
        this.recorder = new SA({
          core: {
            mPC: mK(DC, (CC => aC.mPC(CC)), 0),
            fPC: mK(DC, (CC => aC.fPC(CC)), 0),
            WPC: KC,
            lAC: LC
          },
          coreCommand: (CC, DC) => {
            var lC, oC;
            return null !== (lC = null === (oC = AC()) || void 0 === oC ? void 0 : oC.writeCmd(CC, 0, DC)) && void 0 !== lC && lC
          },
          coreBuffer: PC,
          load: async () => (bC = await GK(), bC.loadRecorderModule()),
          prefetch: () => {
            GK().then((CC => CC.prefetchRecorderModule())).catch((CC => {
              console.warn(`${qK} the recorder module didn't prefetch, so a save loads it:`, CC)
            }))
          },
          unload: () => {
            var CC;
            null === (CC = bC) || void 0 === CC || CC.unloadRecorderModule()
          },
          markTrapped: CC => bC ? bC.markRecorderTrapped(CC) : new Error(String(CC)),
          memoryBytes: () => {
            var CC, DC;
            return null !== (CC = null === (DC = bC) || void 0 === DC ? void 0 : DC.recorderMemoryBytes()) && void 0 !== CC ? CC : 0
          },
          staleOr: (DC, lC) => CC.staleOr(HK, DC, lC),
          crash: DC => {
            CC.reportFault(HK, DC)
          },
          allowed: () => !0 === CC.options.get("canRecordReplays"),
          failed: CC => {
            this.runtime.recorder.stopped(), gK(CC)
          },
          events: (CC, DC) => {
            this.runtime.recorderEvents(CC, DC)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: gK,
          unixNow: () => Date.now()
        });
        const cC = new Na({
          core: {
            XAC: mK(DC, (CC => aC.XAC(CC)), 0),
            gPC: mK(DC, (() => {
              aC.gPC()
            }), void 0),
            bi: mK(DC, (() => aC.bi()), 0),
            CAC: mK(DC, (() => aC.CAC()), 0)
          },
          buffer: PC,
          apiView: () => oC.apiView,
          cmd: AC,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new DK({
          api: oC,
          cmd: AC,
          loadHook: CK,
          onError: CC => {
            console.warn(`${qK} the recorded game's replay hooks:`, CC)
          }
        });
        const hC = new KP({
          client: cC,
          buffer: PC,
          setHoldDraws: CC => {
            DC.setHoldDraws(CC)
          },
          notify: Ha.k,
          onRecorderState: () => {
            var CC;
            null === (CC = (0, ma.g)()) || void 0 === CC || CC.recorderChanged()
          },
          onViewerChange: () => {
            var CC;
            null === (CC = (0, ma.g)()) || void 0 === CC || CC.viewerChanged()
          },
          onReplayOption: DC => {
            ! function(CC, DC) {
              var lC, oC;
              const aC = bo.yb[DC.key];
              if (void 0 === aC) return;
              let PC = null !== (lC = DC.value) && void 0 !== lC ? lC : JSON.parse(JSON.stringify(null !== (oC = UK.d[aC]) && void 0 !== oC ? oC : null));
              if (null !== DC.value && DC.key < bo.Rb.Environment && "string" === typeof PC) try {
                PC = JSON.parse(PC)
              } catch (AC) {
                return void console.warn(`${dK} a replay's ${aC} isn't JSON`, AC)
              }
              CC.applyNewClientOptions({
                [aC]: PC
              })
            }(CC.options, DC)
          },
          onReplayUiEvent: eK,
          onReplayOpened: DC => {
            this.entityHooks.opened((0, BC._b)(DC)), CC.replayShaderPack(DC)
          },
          meshPending: () => {
            var CC, lC;
            return null !== (CC = null === (lC = DC.lastHeader) || void 0 === lC ? void 0 : lC.renderPending) && void 0 !== CC ? CC : 0
          },
          viewerOpen: Wa.d,
          download: CC => {
            (0, Oa.l)(CC)
          }
        });
        this.runtime = hC, oC.replay = hC.sink, (0, ma.v)(hC);
        const kC = new hP({
          live: () => {
            var CC;
            return !DC.isStopped && !0 === (null === (CC = hC.currentViewer) || void 0 === CC ? void 0 : CC.inPlayback)
          },
          cmd: AC,
          dragScale: xP
        });
        this.freecam = kC, (0, ma.s)(kC), this.recordedOptions = function(CC, DC) {
          const lC = bo.yb,
            oC = lC.map(((lC, oC) => DC.subscribe(lC, (DC => {
              CC.setOption(oC, DC)
            }))));
          return {
            sendAll() {
              CC.setAllOptions(lC.map((CC => DC.get(CC))))
            },
            stop() {
              for (const CC of oC) CC()
            }
          }
        }(hC.recorder, CC.options), this.stops = [(0, Eo.j)((CC => {
          kC.flush();
          try {
            this.replay.beforeFrame(CC)
          } catch (DC) {
            this.deps.reportFault("replayFrame", DC)
          }
        })), (0, Eo.x)(((CC, DC) => {
          try {
            this.recorder.afterFrame(), DC && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (lC) {
            this.deps.reportFault("recorderFrame", lC)
          }
          try {
            hC.afterFrame(CC)
          } catch (lC) {
            this.deps.reportFault("replayRuntime", lC)
          }
        })), OK(hC), () => {
          this.recordedOptions.stop()
        }, JK(hC.recorder), (0, bP.h)((CC => {
          let {
            action: DC,
            down: lC
          } = CC;
          var oC;
          lC && (null === (oC = (0, ma.g)()) || void 0 === oC || oC.keyDown(DC))
        }))];
        const QC = () => {
          const CC = hC.currentViewer;
          return !0 === (null === CC || void 0 === CC ? void 0 : CC.isOpen) ? CC : null
        };
        (0, Va.g)({
          open: (CC, DC) => this.open(CC, DC),
          replayKey: () => {
            var CC, DC;
            return null !== (CC = null === (DC = QC()) || void 0 === DC ? void 0 : DC.id) && void 0 !== CC ? CC : null
          },
          maxBytes: WK,
          saveRefusal: () => {
            var CC, DC;
            return null !== (CC = null === (DC = QC()) || void 0 === DC ? void 0 : DC.saveRefusal) && void 0 !== CC ? CC : null
          },
          encode: () => {
            var CC, DC;
            return null !== (CC = null === (DC = QC()) || void 0 === DC ? void 0 : DC.save()) && void 0 !== CC ? CC : Promise.resolve(null)
          },
          fileHandle: () => {
            var CC, DC;
            return null !== (CC = null === (DC = hC.currentViewer) || void 0 === DC ? void 0 : DC.fileHandle) && void 0 !== CC ? CC : null
          },
          markSaved: (CC, DC) => {
            var lC;
            null === (lC = hC.currentViewer) || void 0 === lC || lC.markSaved(CC, DC)
          }
        })
      }
      netEvent(CC) {
        if ("connection" === CC.type)
          if (CC.phase === hC.C.Activated) {
            this.activeConn = CC.conn;
            const DC = this.deps.sessionInfo(CC.conn);
            null !== DC && (this.runtime.activated({
              lobbyType: (0, sC.s)(DC.lobbyName),
              gameNameWithVariation: DC.gameNameWithVariation,
              lobbyName: DC.lobbyName
            }), this.recordedOptions.sendAll())
          } else CC.phase !== hC.C.Left && CC.phase !== hC.C.Closed || CC.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const CC of this.stops) CC();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, ma.l)() === this.runtime && (0, ma.v)(null), (0, ma.h)() === this.freecam && (0, ma.s)(null), (0, Va.g)(fK), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(CC, DC) {
        const {
          running: lC
        } = this.deps;
        if (lC.isStopped) throw new Error(Ha.d.coreStopped.text);
        if (CC.byteLength > WK) throw new Error(Ha.d.cantOpen.text);
        let oC;
        try {
          oC = await async function(CC) {
            const DC = await CC.loadViewer();
            return DC.inPlayback || (0, Eo.F)().leaveGame(null), DC
          }(this.runtime)
        } catch (aC) {
          throw console.warn(`${qK} the replay viewer didn't load`, aC), new Error(Ha.d.viewerLoadFailed.text)
        }
        if (lC.isStopped) throw new Error(Ha.d.coreStopped.text);
        await oC.open(CC, DC)
      }
    }
    var YK = lC(38047),
      NK = lC(38131),
      pK = lC(43301),
      CL = lC(43335),
      DL = lC(2571);
    const lL = [1e3, 3e3, 9e3];
    class oL {
      constructor(CC) {
        this.host = CC, this.sets = new Map, this.table = [], this.generation = 0, this.uQ = !1
      }
      onEvent(CC) {
        const DC = function(CC) {
          if (CC.byteLength !== hC.xd) return null;
          const DC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
          return {
            want: DC.getUint16(0, !0),
            release: DC.getUint16(2, !0)
          }
        }(CC);
        DC && !this.uQ && (DC.release !== hC.Bd && this.release(DC.release), DC.want !== hC.Bd && this.want(DC.want))
      }
      reset(CC) {
        if (!this.uQ) {
          for (const [CC, DC] of this.sets) "ready" === DC.state && this.releaseAll(DC.distinct), this.sets.delete(CC);
          this.table = CC, this.generation++
        }
      }
      dispose() {
        if (this.uQ) return;
        this.uQ = !0, this.generation++, this.table = [];
        const CC = [...this.sets.values()];
        this.sets.clear();
        let DC = null;
        for (const oC of CC)
          for (const CC of "ready" === oC.state ? oC.distinct : []) try {
            this.host.zaC(CC)
          } catch (lC) {
            DC ??= {
              error: lC
            }
          }
        if (DC) throw DC.error
      }
      isReady(CC) {
        var DC;
        return "ready" === (null === (DC = this.sets.get(CC)) || void 0 === DC ? void 0 : DC.state)
      }
      want(CC) {
        const DC = this.sets.get(CC);
        if ("loading" === (null === DC || void 0 === DC ? void 0 : DC.state)) return DC.wanted = !0, void this.capAnswer(CC, DC);
        if ("ready" === (null === DC || void 0 === DC ? void 0 : DC.state)) return void this.host.sendReady(PL(CC, DC.images, DC.size));
        const lC = this.table[CC];
        if (!lC || 1 !== lC.urls.length && lC.urls.length !== bo.fc.CubeFaces) return this.host.sendReady(AL(CC)), void this.host.onLoadFailed(CC, "", new Error(`no image set ${CC}`));
        const oC = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(CC, oC), this.load(CC, lC, oC, this.generation, 0), this.capAnswer(CC, oC)
      }
      capAnswer(CC, DC) {
        this.host.wait(4e3, (() => {
          this.sets.get(CC) === DC && DC.wanted && this.host.sendReady(AL(CC))
        }))
      }
      load(CC, DC, lC, oC, aC) {
        const PC = [...new Set(DC.urls)];
        Promise.allSettled(PC.map((CC => this.host.loadImage(CC, DC.orientation)))).then((AC => {
          const KC = AC.flatMap((CC => "fulfilled" === CC.status ? [CC.value] : [])),
            LC = oC === this.generation && this.sets.get(CC) === lC,
            vC = AC.findIndex((CC => "rejected" === CC.status));
          if (!LC || !lC.wanted) return this.uQ ? void this.releaseAfterDispose(KC.map(aL)) : (this.releaseAll(KC.map(aL)), void(LC && this.sets.delete(CC)));
          vC < 0 ? this.loaded(CC, DC, PC, KC) : (this.releaseAll(KC.map(aL)), this.host.sendReady(AL(CC)), aC < lL.length ? this.host.wait(lL[aC], (() => {
            oC === this.generation && this.sets.get(CC) === lC && (lC.wanted ? this.load(CC, DC, lC, oC, aC + 1) : this.sets.delete(CC))
          })) : (this.sets.delete(CC), this.host.onLoadFailed(CC, PC[vC], AC[vC].reason)))
        }))
      }
      loaded(CC, DC, lC, oC) {
        const [aC] = oC, PC = [aC.width, aC.height], AC = oC.every((CC => CC.width === PC[0] && CC.height === PC[1])), KC = DC.urls.length === bo.fc.CubeFaces;
        if (!AC || PC[0] <= 0 || PC[1] <= 0 || PC[0] > 65535 || PC[1] > 65535 || KC && PC[0] !== PC[1]) {
          this.releaseAll(oC.map(aL)), this.sets.delete(CC), this.host.sendReady(AL(CC));
          const lC = oC.map((CC => `${CC.width}x${CC.height}`));
          return void this.host.onLoadFailed(CC, DC.urls[0], new Error(`set ${CC}'s images can't make its texture: ${lC.join(", ")}`))
        }
        const LC = DC.urls.map((CC => oC[lC.indexOf(CC)].id)),
          vC = oC.map(aL);
        this.sets.set(CC, {
          state: "ready",
          images: LC,
          distinct: vC,
          size: PC
        }), this.host.sendReady(PL(CC, LC, PC))
      }
      release(CC) {
        const DC = this.sets.get(CC);
        "loading" === (null === DC || void 0 === DC ? void 0 : DC.state) ? DC.wanted = !1: "ready" === (null === DC || void 0 === DC ? void 0 : DC.state) && (this.releaseAll(DC.distinct), this.sets.delete(CC))
      }
      releaseAll(CC) {
        for (const DC of CC) this.host.zaC(DC)
      }
      releaseAfterDispose(CC) {
        for (const DC of CC) try {
          this.host.zaC(DC)
        } catch {}
      }
    }

    function aL(CC) {
      return CC.id
    }

    function PL(CC, DC, lC) {
      const oC = new Uint8Array(bo.fc.SkyImagesReadyBytes),
        aC = new DataView(oC.buffer);
      return aC.setUint16(0, CC, !0), aC.setUint16(2, DC.length, !0), aC.setUint16(4, lC[0], !0), aC.setUint16(6, lC[1], !0), DC.slice(0, bo.fc.CubeFaces).forEach(((CC, DC) => {
        aC.setUint32(8 + 4 * DC, CC, !0)
      })), oC
    }

    function AL(CC) {
      const DC = new Uint8Array(bo.fc.SkyImagesReadyBytes),
        lC = new DataView(DC.buffer);
      return lC.setUint16(0, CC, !0), lC.setUint16(2, bo.fc.Failed, !0), DC
    }
    let KL = Promise.resolve();
    async function LL(CC, DC) {
      let lC;
      try {
        lC = await (0, DL.R)(CC)
      } catch (PC) {
        throw new pK.d("fetch", CC, {
          cause: PC
        })
      }
      const oC = KL.then((() => async function(CC, DC) {
        const lC = new Blob([CC.slice()]);
        let oC = await createImageBitmap(lC, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: DC
        });
        const aC = 1024 / Math.max(oC.width, oC.height);
        if (aC < 1) {
          const CC = oC;
          try {
            oC = await createImageBitmap(CC, {
              resizeWidth: Math.max(1, Math.round(CC.width * aC)),
              resizeHeight: Math.max(1, Math.round(CC.height * aC)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            CC.close()
          }
        }
        return oC
      }(lC, DC)));
      let aC;
      KL = oC.catch((() => {}));
      try {
        aC = await oC
      } catch (PC) {
        throw new pK.d("decode", CC, {
          cause: PC
        })
      }
      return {
        id: (0, pK.o)(aC),
        width: aC.width,
        height: aC.height
      }
    }
    var vL = lC(2479),
      bL = lC(35624),
      cL = lC(41337);
    const hL = vL.d.length,
      kL = new Set([...vL.d, "earth"]);

    function QL(CC) {
      const DC = [],
        lC = [],
        oC = (CC, oC) => {
          if ("custom" === oC.type) {
            lC.push({
              id: CC,
              kind: bo.fc.KindCustom,
              set: DC.length,
              earth: null
            });
            const aC = [oC.px, oC.py, oC.pz, oC.nx, oC.ny, oC.nz];
            DC.push({
              urls: (0, cL.g)(aC),
              orientation: "none"
            })
          } else lC.push({
            id: CC,
            kind: bo.fc.KindEarth,
            set: 0,
            earth: oC
          })
        };
      vL.d.forEach(((DC, lC) => {
        var aC;
        oC(lC, null !== (aC = rL(CC[DC])) && void 0 !== aC ? aC : bL.k[DC])
      }));
      const aC = rL(CC.earth);
      "earth" === (null === aC || void 0 === aC ? void 0 : aC.type) && oC(hL, aC);
      const PC = new TextEncoder,
        AC = [],
        KC = [];
      for (const [kC, QC] of Object.entries(CC)) {
        const CC = kL.has(kC) ? null : rL(QC);
        if (null === CC) continue;
        const DC = PC.encode(kC);
        DC.length > 255 ? KC.push(`Ignoring texture pack skybox ${kC}, whose name is over 255 bytes`) : AC.length === bo.fc.MaxAdded ? KC.push(`Ignoring texture pack skybox ${kC}, past the ${bo.fc.MaxAdded} skies a pack can add`) : (AC.push(DC), oC(bo.fc.AddedId, CC))
      }
      const LC = DC.length;
      DC.push({
        urls: bL.d.map((CC => bL.e + CC)),
        orientation: "none"
      }), DC.push({
        urls: [bL.g],
        orientation: "flipY"
      }), DC.push({
        urls: [bL.c],
        orientation: "flipY"
      });
      const vC = bo.fc.SkyTableHeaderBytes + lC.length * bo.fc.SkyTableEntryBytes,
        bC = new Uint8Array(vC + AC.reduce(((CC, DC) => CC + 1 + DC.length), 0)),
        cC = new DataView(bC.buffer);
      cC.setUint16(0, LC, !0), cC.setUint16(2, LC + 1, !0), cC.setUint16(4, LC + 2, !0), cC.setUint16(6, lC.length, !0), lC.forEach(((CC, DC) => {
        const lC = bo.fc.SkyTableHeaderBytes + DC * bo.fc.SkyTableEntryBytes;
        cC.setUint16(lC, CC.id, !0), cC.setUint8(lC + 2, CC.kind);
        const oC = lC + 4;
        CC.earth ? function(CC, DC, lC) {
          const oC = CC;
          let aC = 0,
            PC = 0;
          for (const [AC, KC] of yL) {
            const CC = oC[AC];
            "number" === typeof CC && Number.isFinite(CC) && (DC.setFloat32(lC + 4 * KC, CC, !0), aC |= 1 << KC)
          }
          for (const [AC, KC, LC] of iL) {
            const CC = oC[AC];
            Array.isArray(CC) && 3 === CC.length && CC.every((CC => "number" === typeof CC && Number.isFinite(CC))) && (CC.forEach(((CC, oC) => {
              DC.setFloat32(lC + LC + 4 * oC, CC, !0)
            })), aC |= KC)
          }
          XL.forEach(((CC, PC) => {
            let [AC, KC] = CC;
            const LC = oC[AC];
            "number" === typeof LC && Number.isFinite(LC) && (DC.setFloat32(lC + bo.t.CameraOffsetAt + 4 * PC, LC, !0), aC |= KC)
          }));
          for (const [AC, KC] of RL) {
            const CC = oC[AC];
            null !== CC && void 0 !== CC && (aC |= KC, CC && (PC |= KC >>> 14))
          }
          DC.setUint32(lC + bo.t.PresentAt, aC, !0), DC.setUint8(lC + bo.t.FlagsAt, PC)
        }(CC.earth, cC, oC) : cC.setUint16(oC, CC.set, !0)
      }));
      let hC = vC;
      for (const kC of AC) bC[hC] = kC.length, bC.set(kC, hC + 1), hC += 1 + kC.length;
      return {
        payload: bC,
        sets: DC,
        leftOut: KC
      }
    }

    function rL(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const DC = CC;
      if ("earth" === DC.type) return CC;
      return "custom" === DC.type && ["px", "py", "pz", "nx", "ny", "nz"].every((CC => {
        const lC = DC[CC];
        return "string" === typeof lC && lC.length > 0
      })) ? CC : null
    }
    const yL = [
        ["inclination", bo.t.Inclination],
        ["turbidity", bo.t.Turbidity],
        ["luminance", bo.t.Luminance],
        ["rayleigh", bo.t.Rayleigh],
        ["mieCoefficient", bo.t.MieCoefficient],
        ["mieDirectionalG", bo.t.MieDirectionalG],
        ["distance", bo.t.Distance],
        ["azimuth", bo.t.Azimuth]
      ],
      iL = [
        ["sunPosition", bo.t.SunPosition, bo.t.SunPositionAt],
        ["up", bo.t.Up, bo.t.UpAt],
        ["vertexTint", bo.t.VertexTint, bo.t.VertexTintAt]
      ],
      XL = [
        ["xCameraOffset", bo.t.CameraOffsetX],
        ["yCameraOffset", bo.t.CameraOffsetY],
        ["zCameraOffset", bo.t.CameraOffsetZ]
      ],
      RL = [
        ["useSunPosition", bo.t.UseSunPosition],
        ["dithering", bo.t.Dithering],
        ["infiniteDistance", bo.t.InfiniteDistance]
      ];

    function EL(CC, DC, lC) {
      const oC = new nL({
        writeCmd: CC,
        warn: DC,
        followPack: xL(lC, DC)
      });
      return oC.start(), oC
    }

    function xL(CC, DC) {
      return lC => {
        let oC = () => {};
        const aC = CC((CC => {
          oC(), oC = () => {}, null !== CC ? oC = CC.subscribe((CC => {
            lC(function(CC, DC, lC) {
              if ("object" !== typeof CC || null === CC) return null;
              const oC = CC.skyBoxes;
              if ("object" !== typeof oC || null === oC) return null;
              if ("player" === DC) return oC;
              return Object.fromEntries(Object.entries(oC).filter((CC => {
                let [DC, oC] = CC;
                return !! function(CC) {
                  if ("object" !== typeof CC || null === CC) return !1;
                  return "earth" === CC.type || Object.entries(CC).every((CC => {
                    let [DC, lC] = CC;
                    return "type" === DC || ("" === (oC = lC) || null !== function(CC) {
                      var DC, lC, oC;
                      return "string" !== typeof CC ? null : null !== (DC = null === (lC = wL.exec(CC)) || void 0 === lC || null === (oC = lC.groups) || void 0 === oC ? void 0 : oC.base64) && void 0 !== DC ? DC : null
                    }(oC));
                    var oC
                  }))
                }(oC) || (lC(`Ignoring texture pack skybox ${DC}, whose faces are not all data URLs`, null), !1)
              })))
            }(CC.pack, null === CC.gameSource ? "player" : "customGame", DC))
          })) : lC(null)
        }));
        return () => {
          aC(), oC()
        }
      }
    }
    class nL {
      constructor(CC) {
        var DC, lC, oC;
        this.host = CC, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.uQ = !1, this.wait = null !== (DC = CC.wait) && void 0 !== DC ? DC : (CC, DC) => {
          setTimeout(DC, CC)
        }, this.loader = new oL({
          loadImage: null !== (lC = CC.loadImage) && void 0 !== lC ? lC : LL,
          zaC: null !== (oC = CC.zaC) && void 0 !== oC ? oC : pK.p,
          sendReady: CC => {
            this.queue.push({
              kind: bo.fc.SkyImagesReady,
              payload: CC
            })
          },
          onLoadFailed: (DC, lC, oC) => {
            CC.warn(`sky image set ${DC} (${lC}) didn't load: the last sky stays`, oC)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(CL.b, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((CC => {
          this.write(null !== CC && void 0 !== CC ? CC : {})
        }))
      }
      onEvent(CC) {
        this.loader.onEvent(CC)
      }
      drain() {
        if (0 === this.queue.length) return;
        let CC = 0;
        for (; CC < this.queue.length && this.host.writeCmd(this.queue[CC].kind, 0, this.queue[CC].payload);) CC++;
        CC > 0 && this.queue.splice(0, CC)
      }
      dispose() {
        this.uQ = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(CC) {
        if (this.uQ) return;
        const DC = QL(CC);
        if (!(this.written && (lC = this.written, oC = DC, lC.payload.length === oC.payload.length && lC.payload.every(((CC, DC) => CC === oC.payload[DC])) && lC.sets.length === oC.sets.length && lC.sets.every(((CC, DC) => {
            const lC = oC.sets[DC];
            return CC.orientation === lC.orientation && CC.urls.length === lC.urls.length && CC.urls.every(((CC, DC) => CC === lC.urls[DC]))
          }))))) {
          var lC, oC;
          for (const CC of DC.leftOut) this.host.warn(CC, null);
          this.written = DC, this.loader.reset(DC.sets), this.queue = this.queue.filter((CC => CC.kind !== bo.fc.SkyImagesReady)), this.queue.push({
            kind: bo.fc.SkyTable,
            payload: DC.payload
          })
        }
      }
    }
    const wL = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var uL = lC(3156),
      jL = lC(3153),
      SL = lC(320),
      BL = lC(211),
      sL = lC(4080),
      ZL = lC(4091),
      UL = lC(295),
      TL = lC(299),
      dL = lC(4156),
      ML = lC(4188),
      IL = lC(4203),
      eL = lC(141),
      qL = lC(4299),
      tL = lC(4296),
      FL = lC(359),
      JL = lC(38373),
      OL = lC(1550);
    class VL {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, vP.m)(qo.D, (CC => {
          this.onReply((0, LP.e)(qo.D, CC), performance.now())
        }))
      }
      onFrame(CC, DC) {
        null === this.id ? this.id = CC : CC !== this.id && (this.id = CC, this.sentMs = document.hidden ? null : DC)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(CC, DC) {
        CC === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(DC - this.sentMs), (0, OL.f)(this.roundTripMs, DC), this.sentMs = null)
      }
      take() {
        const CC = this.roundTripMs;
        return this.roundTripMs = null, CC
      }
      stop() {
        this.stopReplies()
      }
    }
    class HL {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(CC, DC, lC, oC) {
        const aC = CC - this.sampled >>> 0,
          PC = DC - this.timed >>> 0,
          AC = lC - this.frameUs >>> 0,
          KC = this.primed;
        return this.sampled = CC, this.timed = DC, this.frameUs = lC, this.primed = !0, !(!KC || aC > 64 || PC > 64) && (oC && AC <= 1e6 * PC && (this.windowTimed += PC, this.windowUs += AC), oC && aC > 0)
      }
      reset() {}
      snapshotAndReset() {
        const CC = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: CC,
          submitToDoneMs: null
        }
      }
    }
    const WL = {
      lagP50Ms: null,
      lagP90Ms: null
    };
    class mL {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(CC, DC) {
        const lC = Math.min(4096, this.count + DC);
        this.samples.fill(CC, this.count, lC), this.count = lC
      }
      clear() {
        this.count = 0
      }
      take() {
        const CC = this.count;
        if (this.count = 0, CC < 30) return WL;
        const DC = this.samples.subarray(0, CC).sort(),
          lC = lC => DC[Math.min(CC - 1, Math.floor(lC * CC))];
        return {
          lagP50Ms: lC(.5),
          lagP90Ms: lC(.9)
        }
      }
    }
    class fL {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new mL
      }
      onFrame(CC, DC) {
        const lC = CC.headerWord(bo.J.Pacing),
          oC = CC.headerWord(bo.J.PacingLagUs),
          aC = (lC >>> bo.db.LagsShift) - (this.word >>> bo.db.LagsShift) & bo.db.CountMask,
          PC = aC > 0 ? (oC - this.lagUs >>> 0) / aC / 1e3 : 0,
          AC = this.primed && aC <= 64 && PC <= 6e4;
        this.word = lC, this.lagUs = oC, this.primed = !0, AC && DC && aC > 0 && 0 !== (lC & bo.db.Defaulted) && this.lags.add(PC, aC)
      }
      onJoin() {
        this.lags.clear()
      }
      snapshotAndReset(CC) {
        return CC ? this.lags.take() : (this.lags.clear(), WL)
      }
    }
    var GL = lC(4147),
      gL = lC(35752),
      zL = lC(4159),
      YL = lC(43240),
      NL = lC(35750),
      pL = lC(4098),
      Cv = lC(4163);
    const Dv = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      few_wasm_memories: !1,
      no_webgpu_api: !1,
      no_adapter: !0,
      compatibility_held: !0,
      software_adapter: !0,
      adapter_error: !0,
      load_failed: !0,
      start_no_adapter: !0,
      device_failed: !0,
      start_failed: !0,
      _unloaded: null
    };

    function lv(CC) {
      return new ov(CC)
    }
    class ov {
      constructor(CC) {
        this.shell = CC, this.tracker = new ZL.e, this.gpu = new HL, this.pacing = new fL, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new VL, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new GL.d(this.tracker, ((CC, DC, lC, oC) => {
          this.shell.mainStalled(CC, DC, lC, oC)
        }), (CC => this.shell.aJ(CC))), this.onVisibility = () => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now())
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, (0, gL.e)(CC.backend, CC.canvas, CC.adapterVendor), this.tracker.start((() => !CC.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, pL.c)("wasm", (() => {
          const {
            n: DC,
            sampleCount: lC
          } = (0, YL.h)();
          return `${CC.backend}, quality steps aim at up to ${Cv.c.target.maxFps} fps, pixel n ${DC}, msaa ${lC}`
        }), (DC => {
          DC.setLoadCounts(CC.readLoadCounts), this.frameDebug = DC
        })), this.timers.push(setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), setInterval((() => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0))
        }), 250))
      }
      animationFrame(CC) {
        var DC;
        this.mainStall.animationFrame(), this.tracker.onAnimationFrame(CC), null === (DC = this.frameDebug) || void 0 === DC || DC.animationFrame()
      }
      sendsWent(CC, DC, lC) {
        this.ping.onFrame(CC.headerWord(bo.J.PingSent), DC), this.sendsStartMs = DC, this.sendsEndMs = lC
      }
      frameRan(CC, DC, lC, oC) {
        var aC;
        this.ping.onFrame(CC.headerWord(bo.J.PingSent), lC);
        const PC = this.tracker;
        this.pacing.onFrame(CC, PC.isSampling());
        const AC = CC.headerWord(bo.J.TickUs) / 1e3 + (0, Eo.G)();
        var KC;
        (PC.uE(AC), null === (aC = this.frameDebug) || void 0 === aC || aC.wasmFrame(CC, DC, lC, oC, PC.isSampling(), AC), null !== this.game) && (null === (KC = this.frameDebug) || void 0 === KC || KC.inGame());
        const LC = this.sendsStartMs >= DC ? this.sendsEndMs - this.sendsStartMs : 0,
          vC = Math.max(0, lC - DC - AC - LC);
        if ("drawn" !== oC) return void("paced" === oC ? (this.pacedCpuMs += vC, this.mainStall.paced()) : "skipped" === oC && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(DC), PC.onFrameStart(DC);
        this.gpu.onFrame(CC.headerWord(bo.J.GpuSampled), CC.headerWord(bo.J.GpuTimed), CC.headerWord(bo.J.GpuFrameUs), PC.isSampling()) && PC.onGpuSampleStarted(), PC.onFrameCpu(vC + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(DC)
      }
      framePaced() {
        var CC;
        this.mainStall.paced(), null === (CC = this.frameDebug) || void 0 === CC || CC.wasmPeekPaced(this.tracker.isSampling())
      }
      stop() {
        for (const CC of this.timers) clearInterval(CC);
        this.timers.length = 0, document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const CC = this.shell.joinedGame();
        if (CC !== this.game) {
          var DC;
          if (this.game = CC, null !== CC) null === (DC = this.frameDebug) || void 0 === DC || DC.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, this.mainStall.reset()
        }
        return null !== CC
      }
      countFpsFrame(CC) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = CC
        }
        this.fpsFrames++;
        const DC = CC - this.fpsSpanStartMs;
        if (!(DC < IL.b)) {
          if (!document.hidden) {
            const lC = 1e3 * this.fpsFrames / DC;
            this.firstSpanFps ??= lC, this.initialFps = this.firstSpanFps, this.fpsOverTime = lC, (0, OL.d)(lC, CC)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = CC
        }
      }
      flush() {
        const CC = this.followGame(),
          {
            cpuFrameMs: DC,
            refreshHz: lC,
            cpuBottleneck: aC,
            frameIntervalCv: PC,
            ...AC
          } = this.tracker.snapshotAndReset(),
          KC = this.shell.inGame(),
          LC = KC && this.inGameAtLastFlush,
          vC = LC ? AC : (0, sL.g)(AC),
          bC = this.pacing.snapshotAndReset(LC);
        if (this.inGameAtLastFlush = KC, this.pendingLightFailures += this.shell.takeFailedMeshJobs(), !CC || !this.shell.canSend()) return;
        const cC = performance.now(),
          kC = (0, ML.t)((0, ML.s)(cC), this.unsentPage),
          rC = function(CC, DC, lC, aC, PC, AC, KC, LC) {
            var vC, bC, cC, hC, kC;
            const QC = {},
              {
                canvas: rC
              } = CC,
              yC = (0, dL.h)({
                refreshHz: DC.refreshHz,
                msaa: CC.msaa(),
                autoMsaaOff: (0, NL.c)()
              });
            for (const iC of (0, jL.h)()) {
              const XC = iC.name;
              let RC;
              if ((0, SL.W)(XC)) RC = (0, ML.c)(XC);
              else if ((0, ML.g)(XC)) RC = LC[XC];
              else if ((0, dL.l)(XC)) RC = yC[XC];
              else switch (XC) {
                case "fps":
                  RC = aC;
                  break;
                case "qL":
                  RC = PC;
                  break;
                case "VL":
                  RC = (0, zL.A)((0, YL.h)().n);
                  break;
                case "HL":
                  RC = Math.max(rC.width, rC.height);
                  break;
                case "WL":
                  RC = Math.min(rC.width, rC.height);
                  break;
                case "mL":
                  RC = navigator.hardwareConcurrency || null;
                  break;
                case "fL":
                  RC = (0, yP.getWebGpuSupported)();
                  break;
                case "GL":
                  RC = null === CC.fallbackReason ? null : Dv[CC.fallbackReason];
                  break;
                case "gL":
                  RC = DC.cpuFrameMs;
                  break;
                case "zL":
                  RC = DC.refreshHz;
                  break;
                case "YL":
                  RC = DC.cpuBottleneck;
                  break;
                case "NL":
                  RC = DC.frameIntervalCv;
                  break;
                case "pL":
                  RC = DC.frameMs;
                  break;
                case "Cv":
                  RC = DC.tickMs;
                  break;
                case "Av":
                  RC = DC.mainBusyShare;
                  break;
                case "Kv":
                  RC = DC.mainProbeDelayMs;
                  break;
                case "Dv":
                  RC = DC.longAnimationFramesPerMin;
                  break;
                case "lv":
                  RC = DC.longAnimationFrameTimeShare;
                  break;
                case "ov":
                  RC = DC.longAnimationFrameScriptShare;
                  break;
                case "av":
                  RC = DC.framesOver50msPerMin;
                  break;
                case "Pv":
                  RC = DC.framesOver100msPerMin;
                  break;
                case "Lv":
                  RC = DC.gpuPassMs;
                  break;
                case "vv":
                  RC = DC.gpuSubmitToDoneMs;
                  break;
                case "bv":
                  RC = lC.lagP50Ms;
                  break;
                case "cv":
                  RC = lC.lagP90Ms;
                  break;
                case "wv":
                  RC = (0, uL.g)(AC);
                  break;
                case "OL":
                  RC = KC;
                  break;
                case "hv":
                case "kv":
                case "Qv":
                case "rv":
                case "yv":
                case "iv":
                case "Xv":
                case "Rv":
                case "Ev":
                case "xv":
                case "nv":
                case "uv":
                case "jv":
                case "Sv":
                case "Bv":
                  RC = null;
                  break;
                case "Vv":
                  RC = (0, yP.getPlatformType)();
                  break;
                case "Hv":
                  RC = (0, yP.getGpuVendor)();
                  break;
                case "Wv":
                  RC = JL.d[CC.backend];
                  break;
                case "mv":
                  RC = (0, eL.c)();
                  break;
                case "fv":
                  RC = (0, yP.getOperatingSystem)();
                  break;
                case "Gv":
                  RC = (0, yP.getTrafficSource)();
                  break;
                case "gv":
                  RC = null !== (vC = oC.e.get("gameEntrySource")) && void 0 !== vC ? vC : BL.g;
                  break;
                case "zv":
                  RC = null !== (bC = DC.frameLimiter) && void 0 !== bC ? bC : BL.g;
                  break;
                case "Yv":
                  RC = (0, UL.h)();
                  break;
                case "Nv":
                  RC = null !== (cC = (0, TL.b)()) && void 0 !== cC ? cC : BL.g;
                  break;
                case "pv":
                  RC = (0, UL.d)(rC.width, rC.height);
                  break;
                case "Cb":
                  RC = (0, jL.l)(-(new Date).getTimezoneOffset());
                  break;
                case "Ab":
                  RC = null !== (hC = CC.fallbackReason) && void 0 !== hC ? hC : BL.g;
                  break;
                case "bb":
                  RC = "ready";
                  break;
                case "cb":
                  RC = (0, yP.getSoftwareRenderer)();
                  break;
                case "lb":
                  RC = (0, qL.d)();
                  break;
                case "ob":
                  RC = (0, tL.h)().replayState;
                  break;
                case "ab":
                  RC = (0, tL.h)().replaySelection;
                  break;
                case "Pb":
                  RC = null !== CC.shaderPackReach() ? "true" : "false";
                  break;
                case "hb":
                  RC = null !== (kC = CC.shaderPackReach()) && void 0 !== kC && kC.sceneDepth ? "true" : "false";
                  break;
                case "kb": {
                  const DC = CC.shaderPackReach();
                  RC = null !== DC && void 0 !== DC && DC.sunShadow ? "all" : null !== DC && void 0 !== DC && DC.airShadow ? "air" : "none";
                  break
                }
                case "Qb":
                  RC = FL.J;
                  break;
                case "xb":
                  RC = (0, ML.k)();
                  break;
                case "Db": {
                  const DC = CC.Jr();
                  RC = null === DC ? BL.g : String(DC);
                  break
                }
                case "Kb":
                case "Lb":
                  RC = BL.g;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${XC}`)
              }
              if (void 0 === RC) throw new Error(`Metric ${XC} has no value`);
              QC[XC] = RC
            }
            return QC
          }(this.shell, {
            cpuFrameMs: DC,
            refreshHz: lC,
            cpuBottleneck: aC,
            frameIntervalCv: PC,
            ...vC
          }, bC, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), kC);
        if (yC = this.shell.writeCmd, iC = hC.vd, XC = function(CC) {
            const DC = (0, FC.e)((0, vl.c)(CC)),
              lC = new Uint8Array(QC.Nd.BYTES + DC.length);
            return new DataView(lC.buffer).setUint16(0, vl.b.AnalyticsUpdate, !0), lC.set(DC, QC.Nd.BYTES), lC
          }(rC), (0, Kl.b)(), !yC(QC.o.Send, iC, XC)) return this.unsentPage = kC, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var yC, iC, XC;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, uL.e), (0, ML.o)(rC, "wasm", cC)
      }
    }
    var av = lC(41915);

    function Pv(CC, DC, lC) {
      const oC = new Map;
      return (0, av.c)(((CC, lC, oC) => DC.xK(CC, lC, oC)), ((DC, lC, aC) => {
        const PC = `${DC},${lC},${aC}`;
        return oC.has(PC) || oC.set(PC, (0, YD.b)(CC, DC, lC, aC)), oC.get(PC)
      }), lC)
    }
    var Av = lC(41918),
      Kv = lC(43234);

    function Lv(CC) {
      const DC = null !== CC && 0 !== (QC.v.playerFlags(CC.api.apiView, 0) & QC.wd.CursorAim);
      DC !== (0, Kv.o)() && (0, Kv.H)(DC, null !== CC)
    }

    function vv(CC) {
      return (0, eo.e)(qo.A, CC)
    }
    var bv = lC(43380);
    const cv = new PC.d((CC => lC(52457)(`./${CC}/${CC}Client`)));
    let hv = null,
      kv = null;
    async function Qv(CC) {
      hv ??= lC.e(33).then((() => lC(41251))).then((CC => {
        kv = CC.createDefaultClientPlugins
      }), (CC => {
        throw hv = null, CC
      })), await Promise.all([cv.load(CC), hv])
    }

    function rv(CC) {
      CC.load(new GD(ka, new ya))
    }
    let yv = !1;
    const iv = new WeakMap;

    function Xv(CC) {
      try {
        CC()
      } catch (DC) {
        console.error("[bloxd-wasm-client] a session-end step failed", DC)
      }
    }

    function Rv(CC, DC) {
      ! function() {
        var CC, DC;
        va.Howler.volume();
        const lC = va.Howler;
        null === (CC = lC._autoResume) || void 0 === CC || CC.call(lC), null === (DC = lC._autoSuspend) || void 0 === DC || DC.call(lC)
      }();
      const lC = new EC(DC.core, DC.memory, DC.audio);
      let PC;
      try {
        PC = new ta(lC, DC.options)
      } catch (hC) {
        return CC.crash(Ja.s, hC), null
      }(0, LC.i)(Fa(lC, PC));
      const bC = new zK({
        running: CC,
        api: lC,
        core: DC.core,
        memory: DC.memory,
        staleOr: DC.staleOr,
        reportFault: DC.reportReplayFault,
        options: DC.options,
        sessionInfo: DC.sessionInfo,
        replayShaderPack: DC.replayShaderPack
      });
      (0, Eo.z)();
      const cC = new oa({
        api: lC,
        tables: PC,
        sessionInfo: DC.sessionInfo,
        gameFactory: CC => cv.loadedFactory(CC),
        defaultPlugins: (CC, DC, lC, oC) => {
          if (null === kv) throw new Error("The default plugins started before they loaded");
          return kv(CC, DC, lC, oC)
        },
        serverOptions: DC.options,
        onNetEvent: CC => {
          bC.netEvent(CC), DC.onNetEvent(CC)
        },
        playSound: (CC, lC, oC, aC, PC, AC, KC) => DC.audio.playGame(CC, lC, oC, aC, PC, AC, KC),
        preloadSounds: CC => {
          DC.audio.preload(FD(CC))
        },
        onSessionEnd: () => {
          Xv(aC.o), Xv(wa), Xv((() => {
            oC.e.set({
              openInGameMenuName: null
            })
          })), Xv((() => {
            DC.audio.endSession()
          }))
        },
        beforeWrite: DC.beforeWrite,
        beforeOp: DC.beforeOp,
        cameraScreen: na,
        showCameraFacing: ua,
        reportCameraFault: DC.reportCameraFault,
        onEventOverflow: DC.onEventOverflow,
        screenBandY: KC.i,
        replayEntities: bC.entityHooks,
        hasPackModel: DC.hasPackModel
      });
      return cC.attach(CC), iv.set(cC, bC), Ka(cC.items, DC.audio), DC.audio.preload(FD(UD.g)),
        function(CC) {
          CC.setClientFreeCameraGrant("isDev", !1);
          const DC = DC => {
            CC.setClientFreeCameraGrant("hasDeveloperRank", DC.playerHasRank("developer"))
          };
          (0, AC.j)("userContextUpdated", DC)
        }(cC), yv || (yv = !0, (0, AC.j)("appManagerUpdated|openInGameMenuName", (CC => {
          !CC && (0, vC.r)().includes(vC.d) && (0, vC.t)(vC.d)
        }))), cC
    }

    function Ev(CC) {
      try {
        CC.closeGame()
      } finally {
        var DC;
        null === (DC = iv.get(CC)) || void 0 === DC || DC.stop(), iv.delete(CC)
      }
    }
  },
  43240: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => nC,
      h: () => hC,
      j: () => RC,
      n: () => xC,
      o: () => EC,
      p: () => wC
    });
    var oC = lC(202),
      aC = lC(22),
      PC = lC(29),
      AC = lC(4159),
      KC = lC(1450),
      LC = lC(35750),
      vC = lC(326),
      bC = lC(125),
      cC = lC(196);

    function hC() {
      var CC;
      const DC = (0, AC.G)(),
        lC = function(CC, DC) {
          return {
            sampleCount: CC.antiAliasing ? 4 : 1,
            n: (0, AC.x)(CC.pixelScale, DC),
            pixelated: (0, AC.w)(CC.pixelSmoothing)
          }
        }(aC.e.get("clientEscMenuOptions"), DC);
      return lC.sampleCount > 1 && (0, LC.c)() && (lC.sampleCount = 1), lC.n = null !== (CC = (0, LC.k)()) && void 0 !== CC ? CC : lC.n, oC.k.includes((0, bC.getSoftwareRenderer)()) && (lC.sampleCount = 1, lC.n = Math.max(lC.n, (0, AC.x)(cC.s.pixelScale, DC))), lC
    }
    let kC = null,
      QC = null;
    const rC = new Set;
    let yC = null;

    function iC() {
      for (const CC of rC) CC()
    }

    function XC() {
      if (null === kC) {
        const CC = document.createElement("div");
        CC.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", CC.setAttribute("aria-hidden", "true"), document.body.append(CC), QC = CC, kC = new AC.c(CC, iC)
      }
      return kC
    }

    function RC(CC) {
      const DC = (0, AC.m)(),
        [lC, oC] = XC().size(DC);
      return (0, AC.h)(lC, oC, DC, CC.n)
    }

    function EC(CC) {
      var DC, lC, oC, aC;
      const PC = (0, AC.m)(),
        [LC, vC] = XC().size(PC);
      if (LC <= 0 || vC <= 0) return null;
      const bC = (0, AC.h)(LC, vC, PC, hC().n);
      return (0, AC.f)(CC, bC), CC.style.left = `${null!==(DC=null===(lC=yC)||void 0===lC?void 0:lC.rect.left)&&void 0!==DC?DC:0}px`, CC.style.top = `${null!==(oC=null===(aC=yC)||void 0===aC?void 0:aC.rect.top)&&void 0!==oC?oC:0}px`, (0, KC.fb)(CC.style, yC), bC
    }

    function xC(CC) {
      yC = CC, XC(), (0, KC.Y)(QC.style, CC, ""), iC()
    }

    function nC(CC, DC) {
      CC.style.imageRendering = (0, AC.K)(DC.pixelated)
    }

    function wC(CC, DC) {
      const lC = (0, PC.j)("appManagerUpdated|clientEscMenuOptions", (() => {
          nC(CC, hC()), DC()
        })),
        oC = (0, LC.w)(DC),
        aC = (0, vC.k)(DC);
      return XC(), rC.add(DC), () => {
        lC(), oC(), aC(), rC.delete(DC)
      }
    }
  },
  43301: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      g: () => rC,
      j: () => LC,
      l: () => EC,
      o: () => RC,
      p: () => xC
    });
    var oC = lC(2571);
    const aC = 8388608,
      PC = 1e3,
      AC = 3e4;
    class KC extends Error {
      constructor(CC, DC, lC) {
        super(`${"fetch"===CC?"fetching":"decoding"} ${DC} failed`, lC), this.stage = CC, this.source = DC, this.name = "ShellImageError"
      }
    }
    async function LC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.R,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      return bC(await vC(CC, DC), "string" === typeof CC ? CC : null, lC)
    }
    async function vC(CC, DC) {
      if ("string" !== typeof CC) return CC;
      try {
        return await DC(CC)
      } catch (lC) {
        throw new KC("fetch", CC, {
          cause: lC
        })
      }
    }
    async function bC(CC, DC, lC) {
      try {
        const DC = new Blob([CC.slice()], {
          type: "image/png"
        });
        return await createImageBitmap(DC, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: lC
        })
      } catch (oC) {
        throw new KC("decode", null !== DC && void 0 !== DC ? DC : `${CC.byteLength} bytes`, {
          cause: oC
        })
      }
    }
    let cC = null;
    const hC = new Map;
    let kC = 1;
    const QC = new Map;

    function rC(CC) {
      var DC;
      if (cC = CC, null !== CC) {
        null === (DC = CC.WaC) || void 0 === DC || DC.call(CC, XC);
        for (const [DC, lC] of hC) yC(CC, DC, lC);
        hC.clear()
      }
    }

    function yC(CC, DC, lC) {
      QC.has(DC) && void 0 !== CC.gaC ? CC.gaC(DC, lC) : CC.maC(DC, lC)
    }

    function iC(CC, DC) {
      cC ? yC(cC, CC, DC) : hC.set(CC, DC)
    }

    function XC(CC) {
      const DC = QC.get(CC);
      void 0 === DC || DC.decoding || (DC.decoding = !0, bC(DC.bytes, DC.url, DC.orientation).then((lC => {
        DC.decoding = !1, QC.get(CC) === DC ? (DC.failures = 0, iC(CC, lC)) : lC.close()
      }), (lC => {
        DC.decoding = !1, DC.failures++, 1 === DC.failures && console.warn(`shellImages: decoding image ${CC} again failed; trying again until it decodes`, lC), setTimeout((() => {
          XC(CC)
        }), Math.min(PC * 2 ** (DC.failures - 1), AC))
      })))
    }

    function RC(CC) {
      const DC = kC++;
      return iC(DC, CC), DC
    }
    async function EC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.R,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none",
        PC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const AC = "string" === typeof CC ? CC : null,
        KC = await vC(CC, DC),
        LC = await bC(KC, AC, lC),
        {
          width: cC,
          height: hC
        } = LC,
        rC = kC++;
      return PC && cC * hC * 4 >= aC && QC.set(rC, {
        bytes: KC.slice(),
        url: AC,
        orientation: lC,
        decoding: !1,
        failures: 0
      }), iC(rC, LC), {
        id: rC,
        width: cC,
        height: hC
      }
    }

    function xC(CC) {
      var DC;
      QC.delete(CC);
      const lC = hC.get(CC);
      if (lC) return lC.close(), void hC.delete(CC);
      null === (DC = cC) || void 0 === DC || DC.zaC(CC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);