export const id = 174;
export const ids = [174];
export const modules = {
  37165: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      g: () => Zr
    });
    var mr = or(899),
      xr = or(765),
      Vr = or(37174);

    function Zr() {
      var rr, Wr, or;
      return null !== (rr = (0, mr.l)(null !== (Wr = null === (or = (0, xr.n)()) || void 0 === or ? void 0 : or.renderer) && void 0 !== Wr ? Wr : null, (0, xr.j)())) && void 0 !== rr ? rr : "unknown"
    }

    function dr(rr, Wr, or, mr, xr) {
      const Zr = null === Wr ? "untimed" : `${Math.round(Wr)} ms`;
      return `frames stalled, ${or}, gpu ${(0,Vr.b)(xr)}, blocking ${Zr}, drawn ${Math.round(rr)} ms apart, timers ${mr.timers}, timer gap ${Math.round(mr.longestGapMs)} ms`
    }
  },
  11519: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => Rr,
      j: () => Zr,
      l: () => Xr,
      p: () => nr,
      t: () => Er,
      v: () => Sr
    });
    var mr = or(860),
      xr = or(6364);

    function Vr(rr) {
      return Zr(rr) === mr.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Zr(rr) {
      return "object" === typeof rr && null !== rr ? rr.code : void 0
    }
    const dr = new Set([mr.b.failedConnectionArgs.code, mr.b.failedConnectionArgs2.code, mr.b.failedConnectionArgs4.code, mr.b.failedConnectionArgs5.code]);

    function Rr(rr) {
      return "refused" === (null === rr || void 0 === rr ? void 0 : rr.at) && dr.has(rr.code)
    }
    let gr = 0;

    function Xr() {
      return gr++, 1 === gr ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function nr(rr) {
      var Wr;
      return null !== (Wr = Object.keys(xr.d).find((Wr => xr.d[Wr] === rr))) && void 0 !== Wr ? Wr : null
    }

    function Sr(rr) {
      return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Er = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  39735: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr,
      e: () => xr
    });
    const mr = "renderer",
      xr = "bloxdRenderer"
  },
  37174: (rr, Wr, or) => {
    function mr(rr) {
      return String(rr).replace(/\d/g, (rr => String.fromCharCode(97 + Number(rr))))
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  39870: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      f: () => Zr
    });
    var mr = or(39860);
    const xr = ["boot", "core_ready", "joined"];
    class Vr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = rr, this.frames = Wr, this.onOver = or, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = rr, this.step = or, this.stepAtMs = rr, Wr || this.show(rr), !0)
      }
      reach(rr, Wr) {
        !this.open || xr.indexOf(rr) <= xr.indexOf(this.step) || (this.step = rr, this.stepAtMs = Wr, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Wr - this.visibleFromMs, 0), this.visibleFromMs = Wr, this.gap.restart(Wr)))
      }
      pageShown(rr) {
        this.open && null === this.visibleFromMs && this.show(rr)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(rr, Wr) {
        var or, mr, xr, Vr;
        const Zr = this.startMs;
        if (null === Zr || this.over) return null;
        const dr = null === this.visibleFromMs ? 0 : Math.max(Wr - this.visibleFromMs, 0);
        if (this.visibleMs + dr < 2e3) return "hidden" !== rr ? this.done() : null !== this.visibleFromMs && (this.hide(Wr), this.hides++), null;
        const Rr = null === this.visibleFromMs ? null : this.gap.seen(Wr),
          gr = {
            end: rr,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + dr,
            visibleMs: this.visibleMs + dr,
            waitedMs: Math.max(Wr - Zr, 0),
            stepWaitedMs: Math.max(Wr - this.stepAtMs, 0),
            hides: this.hides,
            page: null === Rr ? "" : this.gap.words(!1, Wr),
            seenMs: null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.spanMs) && void 0 !== or ? or : 0,
            rafs: null !== (mr = null === Rr || void 0 === Rr ? void 0 : Rr.rafs) && void 0 !== mr ? mr : 0,
            timers: null !== (xr = null === Rr || void 0 === Rr ? void 0 : Rr.timers) && void 0 !== xr ? xr : 0,
            timerGapMs: null !== (Vr = null === Rr || void 0 === Rr ? void 0 : Rr.longestGapMs) && void 0 !== Vr ? Vr : 0
          };
        return this.done(), gr
      }
      show(rr) {
        this.visibleFromMs = rr, this.gap.restart(rr), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(rr) {
        if (null === this.visibleFromMs) return;
        const Wr = Math.max(rr - this.visibleFromMs, 0);
        this.visibleMs += Wr, this.stepVisibleMs += Wr, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function Zr(rr, Wr) {
      const or = [
        ["", `boot unshown, ${rr.step}, ended ${rr.end}`], ...Wr.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...Wr.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === Wr.videoAd ? [] : [
          [", ", `ad:${Wr.videoAd}`]
        ],
        [", ", `step visible ${(0,mr.i)(rr.stepVisibleMs)}`],
        [", ", `visible ${(0,mr.i)(rr.visibleMs)}`], ...rr.page.split(" ").filter((rr => "" !== rr)).map(((rr, Wr) => [0 === Wr ? ", " : " ", rr])), [", ", `waited ${(0,mr.i)(rr.waitedMs)}`], ...rr.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, mr.e)(or)
    }
  },
  39903: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      g: () => gr,
      i: () => dr,
      j: () => Vr
    });
    var mr = or(860),
      xr = or(3107);

    function Vr(rr) {
      const Wr = rr.endsWith(mr.j);
      return {
        text: (Wr ? rr.slice(0, -mr.j.length) : rr) || null,
        dropsCache: Wr
      }
    }
    const Zr = "Either your internet isn't working or this is a bug.";

    function dr(rr, Wr) {
      const or = gr(rr);
      return null !== or.name && "" === mr.b[or.name].text && null !== Wr ? Wr : or.reason
    }
    const Rr = "You were removed from the game.";

    function gr(rr) {
      var Wr;
      let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Vr = null !== (Wr = Object.keys(mr.b).find((Wr => mr.b[Wr].code === rr))) && void 0 !== Wr ? Wr : null;
      if (null === Vr) return {
        code: rr,
        name: Vr,
        reason: null !== or && void 0 !== or ? or : `${Zr}\nCode: ${rr}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: dr,
        canReconnect: gr = !1
      } = mr.b[Vr], Xr = rr === mr.b.outdatedVersion.code || rr === mr.b.loadRecaptchaError.code;
      return {
        code: rr,
        name: Vr,
        reason: "" !== dr ? dr : null !== or && void 0 !== or ? or : rr === mr.b.gameOrPluginKick.code ? Rr : `Code: ${rr}`,
        canReconnect: gr,
        automaticallyReconnect: (0, xr.m)(rr),
        requiresRefresh: Xr
      }
    }
  },
  39841: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      g: () => Xr,
      h: () => Zr,
      k: () => xr,
      n: () => dr,
      o: () => gr
    });
    class mr extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function xr(rr) {
      return rr instanceof RangeError && /call stack/i.test(rr.message) || rr instanceof Error && "InternalError" === rr.name && /recursion/i.test(rr.message)
    }
    const Vr = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Zr(rr) {
      var Wr;
      return rr instanceof WebAssembly.RuntimeError || rr instanceof mr || xr(rr) && Vr.test(null !== (Wr = rr.stack) && void 0 !== Wr ? Wr : "")
    }

    function dr(rr, Wr) {
      if (Zr(rr)) throw rr;
      console.error(Wr, rr)
    }

    function Rr(rr, Wr, or, xr, Vr) {
      if (Wr % xr !== 0 || Wr + or > rr.byteLength) throw new mr(`${Vr}: ${or} bytes at ${Wr}, ${xr}-aligned, outside ${rr.byteLength} bytes of memory`)
    }

    function gr(rr, Wr, or, mr, xr) {
      return 0 === or ? null : (Rr(Wr, or, mr * rr.BYTES_PER_ELEMENT, rr.BYTES_PER_ELEMENT, xr), new rr(Wr, or, mr))
    }

    function Xr(rr, Wr, or, mr, xr) {
      return 0 === Wr ? null : (Rr(rr, Wr, or, mr, xr), new DataView(rr, Wr, or))
    }
  },
  39731: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => cW,
      Ab: () => nW,
      Bb: () => Ir,
      C: () => hW,
      Cb: () => vr,
      D: () => vW,
      E: () => EW,
      G: () => dW,
      K: () => xW,
      O: () => zW,
      S: () => UW,
      U: () => BW,
      X: () => pW,
      Y: () => KW,
      Z: () => GW,
      ab: () => LW,
      b: () => tW,
      cb: () => DW,
      eb: () => NW,
      f: () => MW,
      g: () => mW,
      hb: () => lW,
      ib: () => QW,
      j: () => XW,
      kb: () => er,
      l: () => gW,
      m: () => OW,
      ob: () => fW,
      p: () => WW,
      r: () => rW,
      s: () => bW,
      sb: () => yr,
      u: () => CW,
      vb: () => jr,
      x: () => AW,
      xb: () => kW
    });
    var mr = or(412),
      xr = or(896),
      Vr = or(899),
      Zr = or(20),
      dr = or(2763),
      Rr = or(1459),
      gr = or(6257),
      Xr = or(39735),
      nr = or(5215),
      Sr = or(103),
      Er = or(773),
      Br = or(964),
      Nr = or(37),
      Ur = or(958),
      zr = or(751),
      Dr = or(991),
      pr = or(1008),
      Kr = or(940),
      Lr = or(949),
      lr = or(765),
      Qr = or(756),
      Fr = or(7003),
      ar = or(39740),
      Cr = or(1079),
      Ar = or(39743),
      fr = or(39747),
      wr = or(39756),
      Or = or(39763),
      kr = or(37311),
      hr = or(39766),
      cr = or(39772);
    const br = "bloxd-webgpuOffAfterLoss",
      Gr = "context:webgl",
      tr = "probe:threw";

    function er(rr) {
      return rr.includes("Web page caused context loss and was blocked")
    }

    function Ir() {
      const rr = document.createElement("canvas");
      let Wr = "";
      rr.addEventListener("webglcontextcreationerror", (rr => {
        Wr = rr.statusMessage
      }));
      try {
        var or, mr;
        null === (or = rr.getContext("webgl")) || void 0 === or || null === (mr = or.getExtension("WEBGL_lose_context")) || void 0 === mr || mr.loseContext()
      } catch (xr) {
        return String(xr)
      }
      return Wr
    }

    function vr(rr) {
      let Wr;
      try {
        Wr = rr.getContext("webgl", {
          powerPreference: lr.d
        })
      } catch {
        Wr = null
      }
      if (null === Wr) return null;
      let or = null;
      try {
        const rr = Wr.getParameter(Wr.MAX_TEXTURE_SIZE);
        or = "number" === typeof rr && rr > 0 ? rr : null
      } catch {
        or = null
      }
      try {
        var mr;
        null === (mr = Wr.getExtension("WEBGL_lose_context")) || void 0 === mr || mr.loseContext()
      } catch {}
      return or
    }
    const Mr = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Jr = "mali_valhall",
      qr = "mali_bifrost",
      Hr = "adreno_6",
      ur = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const Tr = new Set(["nvidia_pre_turing"]),
      Yr = new Set(["intel_gen7_8"]),
      sr = new Set(["intel_gen11"]);

    function yr(rr, Wr) {
      return Yr.has(Wr) || "chrome_os" === rr && sr.has(Wr)
    }
    const ir = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const Pr = new Set(["powervr_rogue"]);

    function jr(rr, Wr) {
      if ("chrome_os" !== rr) return !1;
      const or = Wr();
      return null !== or && Pr.has((0, Vr.j)(or.vendor, or.renderer))
    }

    function rW(rr) {
      return Tr.has(rr)
    }

    function WW(rr, Wr, or) {
      if ("android_qualcomm" === rr && Wr === Hr && "mobileAndroid" === or) return "adreno6_webgl2";
      if (!Mr.has(rr)) return null;
      if ("android_arm" === rr && Wr === qr) return "bifrost_webgl2";
      const mr = "windows_intel_low" === rr ? ur.get(Wr) : void 0;
      return void 0 !== mr ? mr : "android_arm" === rr && Wr === Jr && "mobileAndroid" !== or ? "webgpu_default" : "webgl_default"
    }

    function oW(rr) {
      return function(rr) {
        try {
          return rr()
        } catch {
          return null
        }
      }((() => {
        var Wr, or, mr, Zr;
        const dr = null !== (Wr = null === (or = rr.info) || void 0 === or ? void 0 : or.vendor) && void 0 !== Wr ? Wr : "";
        return "windows" === (0, Sr.getOperatingSystem)() && "" !== dr && "intel" !== (0, Sr.normaliseGpuVendor)(dr) ? null : ((0, Sr.seedGpuVendor)(dr), (0, pr.i)() ? "webgl_default" : WW((0, xr.g)(), function(rr, Wr, or) {
          return or !== qr || "" !== rr && !(0, Vr.n)(rr, qr) ? (0, Vr.h)(rr, Wr) : qr
        }(dr, null !== (mr = null === (Zr = rr.info) || void 0 === Zr ? void 0 : Zr.architecture) && void 0 !== mr ? mr : "", (0, Vr.q)()), Er.siteUsed))
      }))
    }

    function mW() {
      var rr;
      return {
        gpu: null !== (rr = navigator.gpu) && void 0 !== rr ? rr : null,
        webgl2: hr.g,
        webgl1: () => function(rr) {
          let Wr, or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ar.c;
          try {
            Wr = rr.getContext("webgl")
          } catch {
            Wr = null
          }
          if (null === Wr) return [Gr];
          const mr = [];
          try {
            for (const xr of or.extensions) null === Wr.getExtension(xr) && mr.push(xr);
            for (const [xr, Vr] of Object.entries(or.limits)) {
              const rr = Wr[xr],
                or = "number" === typeof rr ? Wr.getParameter(rr) : null;
              ("number" !== typeof or || or < Vr) && mr.push(`limit:${xr}`)
            }
            const rr = Wr.getShaderPrecisionFormat(Wr.VERTEX_SHADER, Wr.HIGH_FLOAT);
            (null === rr || rr.precision < or.vertexHighFloatBits) && mr.push("precision:vertex_high_float")
          } catch {
            mr.push(tr)
          }
          try {
            var xr;
            null === (xr = Wr.getExtension("WEBGL_lose_context")) || void 0 === xr || xr.loseContext()
          } catch {}
          return mr
        }(document.createElement("canvas")),
        webgl1First: () => VW((() => jr((0, Sr.getOperatingSystem)(), lr.D))),
        offAfterLoss: rr => VW((() => rr ? (0, Ur.J)() : Zr.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: Lr.c,
        firefox148: Kr.c,
        oldIntelDriver: rr => VW((() => (0, zr.e)(rr))),
        intelGen9: rr => VW((() => (0, zr.v)(rr))),
        storeIntelGen9Verdict: rr => {
          Nr.g.setItem(zr.M, rr)
        },
        gpuClassWebGlArm: oW,
        storeGpuClassVerdict: rr => {
          Nr.g.setItem(zr.J, rr)
        },
        gpuClassOnWebGl: rr => (0, Dr.b)(rr),
        webGlDefaultFamily: rr => {
          var Wr;
          const or = (0, Vr.h)(rr.vendor, rr.architecture),
            mr = null !== (Wr = (0, Sr.pageOperatingSystem)()) && void 0 !== Wr ? Wr : "other";
          return yr(mr, or) || VW((() => function(rr, Wr, or) {
            const mr = Wr.architecture.toLowerCase(),
              Vr = rr => "" === mr || rr.includes(mr);
            if ("windows" !== rr || "amd" !== (0, Sr.normaliseGpuVendor)(Wr.vendor) || ![...ir.values()].some(Vr)) return !1;
            const Zr = or(),
              dr = null === Zr ? void 0 : (0, xr.m)(Zr.renderer),
              Rr = void 0 === dr ? void 0 : ir.get(dr);
            return void 0 !== Rr && Vr(Rr)
          }(mr, rr, (() => {
            var rr;
            return null !== (rr = (0, lr.n)()) && void 0 !== rr ? rr : (0, lr.D)()
          }))))
        },
        storeWebGlDefaultFamilyVerdict: rr => {
          Nr.g.setItem(zr.R, rr)
        },
        override: () => xW(),
        claimed: () => {
          const rr = ZW((0, Rr.j)());
          return "webgpu" === rr && (0, pr.i)() ? null : rr
        },
        webGpuSetting: () => {
          if ((0, pr.i)()) return null;
          const rr = Nr.g.getItem(mr.fc);
          return "boolean" === typeof rr ? rr : null
        },
        heldBack: () => Dr.d,
        storeHoldbackSpared: rr => {
          Nr.g.setItem(zr.E, rr)
        },
        intelGen9OnWebGl: () => Dr.f,
        vS: () => VW((() => (0, nr.g)(Sr.featureFlags.settings.canUseShaderPacks))),
        windows: () => VW((() => "windows" === (0, Sr.getOperatingSystem)())),
        defaultCompatibility: kr.e
      }
    }

    function xW() {
      let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, dr.q)("render") && "webgl1" === (0, dr.n)("renderer")) return "webgl1";
      const Wr = [() => new URLSearchParams(window.location.search).get(Xr.c), () => Nr.g.getItem(Xr.e), () => {
        const Wr = localStorage.getItem(br);
        return null !== Wr && rr && localStorage.removeItem(br), "1" === Wr ? "webgl2" : null
      }];
      for (const or of Wr) {
        let rr = null;
        try {
          rr = ZW(or())
        } catch {}
        if (null !== rr) return rr
      }
      return null
    }

    function VW(rr) {
      try {
        return rr()
      } catch {
        return !1
      }
    }

    function ZW(rr) {
      return "lite" === rr ? "webgpu" : "webgl2" === rr || "babylon" === rr ? "webgl" : null
    }

    function dW(rr) {
      return "none" === rr || "compatibility_mode" === rr
    }
    async function RW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mW();
      const Wr = await async function(rr) {
        var Wr;
        const or = nW(rr),
          {
            source: mr
          } = or,
          xr = !or.asked,
          Zr = "gpu" in or && or.heldBack,
          dr = function(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Zr && !dW(rr) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: mr
            } : {
              reason: rr,
              adapter: Wr,
              source: mr
            }
          };
        if (!("gpu" in or)) return dr(or.refused);
        let Rr;
        try {
          Rr = await (0, Cr.k)((0, Qr.q)(or.gpu, {
            compatibility: XW(rr, or)
          }), eW, `requestAdapter didn't settle in ${eW/1e3} s`)
        } catch {
          return dr("adapter_error")
        }
        if ("string" === typeof Rr) return dr(Rr);
        const {
          adapter: gr,
          compatibility: Xr
        } = Rr, nr = (0, Qr.d)(gr);
        if ((0, Qr.j)(gr)) return dr("software_adapter", nr);
        const Sr = rr.windows() && rW((0, Vr.h)(nr.vendor, nr.architecture));
        if (rr.storeHoldbackSpared(Sr), Zr && !Sr) return dr("webgl_holdback");
        const Er = rr.intelGen9(gr);
        rr.storeIntelGen9Verdict(Er);
        const Br = Er ? null : rr.gpuClassWebGlArm(gr);
        rr.storeGpuClassVerdict(null !== Br && void 0 !== Br && Br);
        const Nr = rr.webGlDefaultFamily(nr);
        if (rr.storeWebGlDefaultFamilyVerdict(Nr), xr && rr.oldIntelDriver(gr)) return dr("old_intel_driver", nr);
        return dr(null !== (Wr = gW(mr, {
          intelGen9: Er,
          webGlArm: Br,
          webGlDefaultFamily: Nr
        }, rr)) && void 0 !== Wr ? Wr : Xr ? "compatibility_mode" : "none", nr)
      }(rr);
      if (dW(Wr.reason)) return {
        backend: "webgpu",
        ...Wr
      };
      const or = "webgl1" === rr.override(),
        mr = "not_requested" === Wr.reason && ("override" === Wr.source || "claim" === Wr.source),
        xr = !or && !mr && rr.webgl1First();
      if (!or && !xr && rr.webgl2()) return {
        backend: "webgl",
        ...Wr
      };
      const Zr = rr.webgl1();
      return 0 === Zr.length ? {
        backend: "webgl1",
        ...Wr
      } : xr && rr.webgl2() ? {
        backend: "webgl",
        ...Wr
      } : {
        missing: Zr
      }
    }

    function gW(rr, Wr, or) {
      let {
        intelGen9: mr,
        webGlArm: xr,
        webGlDefaultFamily: Vr
      } = Wr;
      return "default" !== rr ? null : mr && or.intelGen9OnWebGl() ? "intel_gen9" : null !== xr && or.gpuClassOnWebGl(xr) ? "gpu_class_webgl" : Vr ? "gpu_wasm_arm" : null
    }

    function XW(rr, Wr) {
      let {
        source: or
      } = Wr;
      return "pack" === or || "claim" === or ? void 0 : (0, kr.h)(or, rr.defaultCompatibility)
    }

    function nW(rr) {
      const Wr = rr.override(),
        or = rr.webGpuSetting(),
        mr = null === Wr && !0 !== or && rr.vS(),
        xr = null !== Wr || null !== or || mr ? null : rr.claimed(),
        Vr = null !== Wr ? "override" : !0 === or ? "setting" : mr ? "pack" : !1 === or ? "setting" : null !== xr ? "claim" : "default",
        Zr = function(rr) {
          return "override" === rr || "setting" === rr
        }(Vr);
      if ("webgl" === Wr || "webgl1" === Wr || "webgl" === xr || "setting" === Vr && !1 === or) return {
        source: Vr,
        asked: Zr,
        refused: "not_requested"
      };
      if (!rr.gpu) return {
        source: Vr,
        asked: Zr,
        refused: "no_webgpu_api"
      };
      const dr = "default" === Vr && rr.heldBack();
      if (dr && !rr.windows()) return {
        source: Vr,
        asked: Zr,
        refused: "webgl_holdback"
      };
      const Rr = Zr ? null : function(rr, Wr) {
        if (rr.offAfterLoss(Wr)) return "off_after_loss";
        if (rr.fewWasmMemories()) return "few_wasm_memories";
        return rr.firefox148() ? "firefox_148" : null
      }(rr, "pack" === Vr);
      return null !== Rr ? {
        source: Vr,
        asked: Zr,
        refused: dr ? "webgl_holdback" : Rr
      } : {
        source: Vr,
        asked: Zr,
        heldBack: dr,
        gpu: rr.gpu
      }
    }
    let SW = !1;
    async function EW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mW();
      if (null === rr) return null;
      const or = await RW(Wr);
      return SW = !("missing" in or) && "webgpu" === or.backend && "claim" === or.source, "missing" in or ? or : {
        ...or,
        load: rr[or.backend]
      }
    }
    async function BW(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mW().gpu,
        mr = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== rr.backend) return !1;
      const xr = aW(rr, Wr, "indirectDraws", "off", "on");
      if (null !== xr) return xr;
      if (null !== rr.adapter && (0, zr.w)(rr.adapter, mr)) return !0;
      if (null === or) return !1;
      try {
        var Vr;
        const rr = await (0, Cr.k)(or.requestAdapter({
          powerPreference: "low-power"
        }).then((async rr => (null !== rr && await (0, Qr.f)(rr), rr))), eW, `the low-power requestAdapter didn't settle in ${eW/1e3} s`);
        return (0, zr.w)(null !== (Vr = null === rr || void 0 === rr ? void 0 : rr.info) && void 0 !== Vr ? Vr : {}, mr)
      } catch (Zr) {
        return Zr instanceof Cr.f
      }
    }

    function NW(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Sr.pageOperatingSystem)();
      if ("webgpu" !== rr.backend) return !1;
      const xr = aW(rr, Wr, "terrainFetch", "texture", "storage");
      return null !== xr ? xr : null !== rr.adapter && ((0, zr.n)(rr.adapter, or) || (0, zr.j)(rr.adapter, mr))
    }

    function UW(rr, Wr) {
      if ("webgpu" !== rr.backend) return !1;
      const or = aW(rr, Wr, "skyOrder", "early", "last");
      return null !== or ? or : null !== rr.adapter && (0, Vr.h)(rr.adapter.vendor, rr.adapter.architecture) === Jr
    }

    function zW(rr, Wr) {
      if ("webgpu" !== rr.backend) return !1;
      const or = aW(rr, Wr, "uploadCopies", "off", "on");
      return null !== or ? or : null !== rr.adapter && "powervr_rogue" === (0, Vr.h)(rr.adapter.vendor, rr.adapter.architecture)
    }

    function DW(rr, Wr, or) {
      if ("webgpu" !== rr.backend) return !1;
      const mr = aW(rr, Wr, "sceneDepth", "off", "on");
      return null !== mr ? mr : null !== rr.adapter && (0, zr.r)(rr.adapter, or)
    }

    function pW(rr, Wr) {
      return "webgl" === rr.backend ? aW(rr, Wr, "instancedTerrain", "1", "0") : null
    }

    function KW(rr, Wr) {
      return "webgl" === rr.backend ? aW(rr, Wr, "lifeformFold", "1", "0") : null
    }

    function LW(rr, Wr) {
      if ("webgl" === rr.backend) {
        const or = !0 === aW(rr, Wr, "glFenceTrim", "on", "off"),
          mr = !0 === aW(rr, Wr, "constantArrays", "on", "off");
        return (or ? Or.g : 0) | (mr ? Or.d : 0)
      }
      return "webgpu" === rr.backend && !0 === aW(rr, Wr, "gpuWorkDoneTrim", "on", "off") ? Or.h : 0
    }

    function lW(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Sr.pageOperatingSystem)();
      if ("webgl" !== rr.backend) return 0;
      const mr = aW(rr, Wr, "vaoPool", "1", "0");
      if (!(null !== mr && void 0 !== mr ? mr : "ios" === or)) return 0;
      const xr = !0 === aW(rr, Wr, "vaoPoolSize", "256", "64");
      return Or.l | (xr ? Or.j : 0)
    }

    function QW(rr, Wr) {
      return "webgpu" !== rr.backend || Wr && (null === rr.adapter || !(0, Ur.K)(rr.adapter))
    }

    function FW(rr, Wr, or, mr) {
      const xr = new URLSearchParams(Wr).get(or),
        Vr = null !== xr && void 0 !== xr ? xr : null === rr ? null : (0, Rr.g)(or);
      return null !== Vr && mr(Vr) ? (SW ||= null === xr && "webgpu" === (null === rr || void 0 === rr ? void 0 : rr.backend), Vr) : null
    }

    function aW(rr, Wr, or, mr, xr) {
      const Vr = FW(rr, Wr, or, (rr => rr === mr || rr === xr));
      return null === Vr ? null : Vr === mr
    }

    function CW(rr) {
      return null !== rr && "missing" in rr
    }

    function AW(rr) {
      return 1 === rr.missing.length && rr.missing[0] === Gr
    }

    function fW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !kW(),
        or = arguments.length > 2 ? arguments[2] : void 0;
      return Wr ? function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr.d,
          or = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const mr = "start_failed" === rr || "pipeline_failed" === rr,
            xr = (0, cr.j)(rr, or),
            Vr = Wr.turnOffWebGpuAfterDeviceLoss(mr ? "visible" : (0, Ur.m)((0, Br.i)()), mr, xr);
          return SW && (0, Rr.o)("webgpuLoss"), Wr.isWebGpuOffAfterLoss() && "webgpu" === ZW(Nr.g.getItem(Xr.e)) && Nr.g.removeItem(Xr.e), (0, dr.q)("webgpuloss") && (0, gr.e)((Wr => {
            var or;
            Wr.noteWebGpuLoss("wasm", Vr ? rr : `${rr}, which storage didn't keep`, null !== (or = xr.message) && void 0 !== or ? or : null)
          })), Vr
        } catch {
          return !1
        }
      }(rr, Zr.d, or) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const wW = "framePacing";

    function OW(rr, Wr) {
      const or = FW("webgpu" === (null === Wr || void 0 === Wr ? void 0 : Wr.backend) ? Wr : null, rr, wW, (rr => /^\d{1,9}$/.test(rr)));
      return null === or ? void 0 : Number(or)
    }

    function kW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === ZW(new URLSearchParams(rr).get(Xr.c))
      } catch {
        return !1
      }
    }

    function hW(rr) {
      return !!cW(rr) || rr instanceof Error && !(rr instanceof WebAssembly.RuntimeError) && rr.message.startsWith(`${Fr.m.RenderSurfaceUnusable}:`)
    }

    function cW(rr) {
      const {
        name: Wr,
        message: or
      } = null !== rr && void 0 !== rr ? rr : {};
      return "InvalidStateError" === Wr && "string" === typeof or && or.startsWith("GPUDevice.")
    }

    function bW(rr) {
      const Wr = rr;
      return "function" === typeof Wr.v_ && "function" === typeof Wr.q_ ? Wr : null
    }

    function GW(rr) {
      return "function" === typeof rr.pE ? rr : null
    }
    const tW = "openRenderer";
    const eW = 5e3,
      IW = 15e3;
    async function vW(rr, Wr, or, mr, xr, Vr) {
      const Zr = () => (0, Cr.k)(function(rr, Wr, or, mr, xr, Vr) {
          const Zr = (0, Ar.i)(rr, Wr, (() => rr.pE(or, mr, xr, Vr.indirectHangs, Vr.storagePullBreaks, Vr.splitPassBreaks, Vr.earlySky, Vr.instancedTerrain, Vr.cellLight, Vr.framesAhead, Vr.webGpuRestores, Vr.bufferCopiesCrash, Vr.khrWarmLinks, Vr.heldFrames, Vr.lifeformFold, Vr.underwaterTwins, Vr.khrWarmGate, Vr.iosWebKit15))),
            {
              firstVertex: dr
            } = Vr;
          return void 0 === dr ? Zr : Zr.then((rr => ((0, wr.d)(or, dr), rr)))
        }(rr, Wr, or, mr, xr, Vr), IW, `${Fr.m.RenderSurfaceUnusable}: the renderer didn't open in ${IW/1e3} s`, JW),
        dr = new fr.f(or);
      try {
        return await Zr()
      } catch (Rr) {
        if (!(0, fr.i)(Rr)) throw Rr;
        const rr = await dr.waitForRestore();
        if ("restored" !== rr) throw Rr.message += "not_restored" === rr ? `; not restored in ${fr.c/1e3} s` : "; no loss event", Rr;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Zr()
      } finally {
        dr.stop()
      }
    }
    async function MW(rr, Wr, or, mr, xr, Vr) {
      if ("function" !== typeof rr.NWr) throw new Error("this core has no set_renderer");
      const Zr = await vW(Wr, tW, or, xr, mr, Vr);
      try {
        rr.NWr(Zr)
      } catch (dr) {
        throw JW(Zr), dr
      }
    }

    function JW(rr) {
      try {
        rr.free()
      } catch {}
    }
  },
  39955: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    const mr = {
      destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
      destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
      destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
      destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
      destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
      destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
      destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
      destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
      destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
      destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
    }
  },
  39822: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Br,
      e: () => Nr,
      g: () => Sr,
      i: () => nr
    });
    const mr = 2e3,
      xr = "unavailable";
    let Vr = () => Promise.resolve().then((() => or(2142))),
      Zr = null,
      dr = null,
      Rr = gr();

    function gr() {
      let rr = () => {};
      return {
        promise: new Promise((Wr => {
          rr = () => {
            Wr(null)
          }
        })),
        resolve: rr
      }
    }

    function Xr() {
      if (null === Zr) {
        const rr = Vr();
        Zr = rr, rr.then((Wr => {
          Zr === rr && (dr = Wr)
        }), (() => {
          Zr === rr && (Zr = null)
        }))
      }
      return Zr
    }

    function nr() {
      Xr().catch((() => {}))
    }

    function Sr() {
      Rr.resolve()
    }

    function Er(rr, Wr, or, mr) {
      if (null === rr) return {
        errorKind: Wr,
        fingerprint: xr,
        dedupe: `${Wr}|${mr}`
      };
      const {
        fingerprint: Vr
      } = rr.clientErrorKey(Wr, or, mr);
      return {
        errorKind: Wr,
        fingerprint: Vr,
        dedupe: Vr
      }
    }

    function Br(rr, Wr, or, mr) {
      return null === dr ? mr ? (nr(), Er(null, rr, Wr, or)) : null : Er(dr, rr, Wr, or)
    }
    async function Nr(rr, Wr, or) {
      let xr;
      const Vr = new Promise((rr => {
        xr = setTimeout((() => {
          rr(null)
        }), mr)
      }));
      try {
        return Er(await Promise.race([Xr(), Vr, Rr.promise]), rr, Wr, or)
      } catch {
        return Er(null, rr, Wr, or)
      } finally {
        clearTimeout(xr)
      }
    }
  },
  39816: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BUILT_IN_ANIMATIONS_SITE: () => WW,
      CAMERA_DIRECTOR_SITE: () => dW,
      CORE_ERRORS_SITE: () => Hr,
      EVENT_OVERFLOW_SITE: () => rW,
      FIRST_VIEW_SITE: () => xW,
      GraphicsLostError: () => Ro,
      JOIN_SITE: () => Tr,
      LEAVE_SITE: () => Yr,
      MAIN_THREAD_SITE: () => VW,
      MODEL_FEED_SITE: () => sr,
      MODEL_POOL_SITE: () => yr,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => XW,
      NON_FATAL_REPORTS_PER_SESSION: () => kW,
      PREVIEW_ANIMATIONS_SITE: () => jr,
      RENDER_RELOAD_SITE: () => Pr,
      REQUEST_DEVICE_SITE: () => ZW,
      TEXTURE_NAMES_SITE: () => ir,
      TEXTURE_PACK_FEED_SITE: () => oW,
      TEXTURE_PACK_SWAP_SITE: () => mW,
      TurnstilePageError: () => Ko,
      WASM_LOAD_SITE: () => ur,
      countRenderLost: () => Vm,
      crashError: () => eW,
      crashReportsSettled: () => sW,
      deviceLossFields: () => ro,
      deviceLossWords: () => Wm,
      flushCrashReports: () => TW,
      joinFailureCode: () => Lo,
      loadRecoveryCode: () => Eo,
      lokiTransport: () => EW,
      modelFailureCode: () => wo,
      readTrap: () => mo,
      renderLoss: () => xm,
      renderReloadMessage: () => om,
      reportBootUnshown: () => To,
      reportCameraDirectorFault: () => io,
      reportCoreErrors: () => PW,
      reportCrash: () => IW,
      reportDataLoadFailure: () => nm,
      reportDisconnect: () => Ao,
      reportDroppedRequiredLimits: () => No,
      reportEventOverflow: () => to,
      reportFirstViewNoTerrain: () => Ho,
      reportFirstViewUnshown: () => uo,
      reportGlOpenReload: () => Uo,
      reportLightFault: () => vo,
      reportLoadRecovery: () => Bo,
      reportLoadReload: () => Do,
      reportMainStall: () => Yo,
      reportMemoryShed: () => Jo,
      reportModelFailure: () => Oo,
      reportModelPoolFailure: () => ko,
      reportModelsModuleRetry: () => ho,
      reportNoBackendRetry: () => no,
      reportPageJoinFailure: () => Fo,
      reportReconnectGaveUp: () => fo,
      reportRenderRecovery: () => qW,
      reportRenderReload: () => Rm,
      reportReplayFault: () => yo,
      reportStaleBuildReload: () => Em,
      reportStoppedCore: () => Vo,
      reportTerrainTextureFailure: () => gm,
      reportTexturePackFeedLoadFailure: () => bo,
      reportTexturePackKeptOut: () => Go,
      reportUnstreamedCoreLoad: () => po,
      reportUnusedSeat: () => Co,
      reportWorkerLost: () => eo,
      reportWorkerStartTimeout: () => so,
      reportWorldgenGaveUp: () => Mo,
      reportWorldgenLoadFailure: () => co,
      reportWorldgenWorkerLost: () => Io,
      resetCrashReports: () => yW,
      setCrashAdPreload: () => QW,
      setCrashBackend: () => lW,
      setCrashCoreRecycles: () => FW,
      setCrashScreen: () => DW,
      setCrashTransport: () => UW,
      showCrash: () => xo,
      showJoinFailure: () => Qo,
      showUnsupported: () => go,
      unknownSkyWords: () => iW,
      unsupportedCrashScreen: () => Xo,
      warmCrashCounts: () => MW
    });
    var mr = or(707),
      xr = or(119),
      Vr = or(845),
      Zr = or(1587),
      dr = or(1452),
      Rr = or(2158),
      gr = or(899),
      Xr = or(2151),
      nr = or(6013),
      Sr = or(39822),
      Er = or(6995),
      Br = or(39826),
      Nr = or(37174),
      Ur = or(3107),
      zr = or(37165),
      Dr = or(6194),
      pr = or(773),
      Kr = or(765),
      Lr = or(3116),
      lr = or(8699),
      Qr = or(1079),
      Fr = or(39837),
      ar = or(39860),
      Cr = or(39870),
      Ar = or(39879),
      fr = or(39887),
      wr = or(39894),
      Or = or(39798),
      kr = or(3042),
      hr = or(3050),
      cr = or(39928),
      br = or(39868),
      Gr = or(39946),
      tr = or(39957),
      er = or(5578),
      Ir = or(39962),
      vr = or(39743),
      Mr = or(39539),
      Jr = or(39964);
    const qr = "[bloxd-wasm-client]",
      Hr = "coreErrors",
      ur = "wasmLoad",
      Tr = "join",
      Yr = "leave",
      sr = "modelFeed",
      yr = "modelWorkerPool",
      ir = "textureNames",
      Pr = "renderReload",
      jr = "previewAnimations",
      rW = "eventOverflow",
      WW = "builtInAnimations",
      oW = "texturePackFeed",
      mW = "texturePackSwap",
      xW = "firstView",
      VW = "mainThread",
      ZW = "requestDevice",
      dW = "cameraDirector",
      RW = 300,
      gW = 64,
      XW = 8;
    let nW = 0;
    const SW = new Set,
      EW = (rr, Wr) => {
        const or = aW[rr.kind],
          mr = {
            backend: pW,
            adPreload: KW,
            coreRecycles: LW
          };
        if (null === or) return void BW(rr, Wr, mr, null);
        const xr = (0, Sr.b)(or, rr.message, rr.code, rr.fatal);
        null === xr ? uW("Loki", (async () => {
          BW(rr, Wr, mr, await (0, Sr.e)(or, rr.message, rr.code))
        })) : BW(rr, Wr, mr, xr)
      };

    function BW(rr, Wr, or, mr) {
      let {
        backend: xr,
        adPreload: Vr,
        coreRecycles: Zr
      } = or;
      const {
        kind: Rr,
        code: gr,
        site: nr,
        fatal: Sr,
        details: Er
      } = rr;
      if (!Sr)
        if (null === mr || (0, Xr.b)(mr.errorKind) || SW.has(mr.dedupe)) {
          if (nW >= XW) return;
          nW++
        } else SW.add(mr.dedupe);
      const Br = {
        ...Er,
        kind: Rr,
        code: gr,
        site: nr,
        fatal: String(Sr),
        backend: xr
      };
      Vr && (Br.adPreload = "true"), Zr > 0 && (Br.coreRecycles = String(Zr)), null !== mr && (Br.errorKind = mr.errorKind, Br.fingerprint = mr.fingerprint), Wr instanceof Error && "string" === typeof Wr.stack && (Br.causeStack = Wr.stack.slice(0, 2e3)), (0, dr.WK)(eW(rr, Wr), Br)
    }
    let NW = EW;

    function UW(rr) {
      const Wr = NW;
      return NW = rr, Wr
    }
    let zW = () => {};

    function DW(rr) {
      const Wr = zW;
      return zW = rr, Wr
    }
    let pW = "unpicked",
      KW = !1,
      LW = 0;

    function lW(rr) {
      pW = rr
    }

    function QW(rr) {
      KW = rr
    }

    function FW(rr) {
      LW = rr
    }
    const aW = {
        crash: "wasm_load",
        unsupported: "wasm_load",
        model: "wasm_load",
        join: "matchmake_failed",
        pageJoin: null,
        coreError: null,
        meshHeap: null,
        recovered: null,
        unstreamedLoad: null,
        modelLate: null,
        worldgenLoad: null,
        texturePackLoad: null,
        texturePackKeptOut: null,
        terrainTexture: null,
        previewAnimations: null,
        builtInAnimations: null,
        seat: null,
        noTerrain: null,
        viewUnshown: null,
        bootUnshown: null,
        mainStall: null,
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load"
      },
      CW = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      AW = new Set(["unstreamedLoad"]),
      fW = new Set(["linkCensus", "linksReadAfterView"]);

    function wW(rr) {
      return fW.has(rr) || AW.has(rr)
    }
    let OW = !1;
    const kW = 20,
      hW = new Map;
    let cW = 0,
      bW = 0;
    const GW = new Set,
      tW = new Set;

    function eW(rr, Wr) {
      const or = Object.assign(new Error(`${rr.code}: ${rr.message}`), {
        name: "WasmClientCrash",
        cause: null !== Wr && void 0 !== Wr ? Wr : void 0
      });
      return Wr instanceof Error && Wr.stack && (or.stack = Wr.stack), or
    }

    function IW(rr) {
      var Wr, mr;
      const {
        kind: xr,
        code: Vr,
        site: Zr,
        fatal: dr,
        message: gr,
        error: Xr
      } = rr, nr = !1 !== rr.toTransport && !AW.has(xr), Sr = !dr && nr && !fW.has(xr), Er = {
        kind: xr,
        code: Vr,
        site: Zr,
        fatal: dr,
        message: gr,
        details: null !== (Wr = rr.details) && void 0 !== Wr ? Wr : {}
      }, Br = `${Vr}@${Zr}${void 0===rr.instance?"":`#${rr.instance}`}${dr?"!":""}`, Nr = (null !== (mr = hW.get(Br)) && void 0 !== mr ? mr : 0) + 1;
      if (hW.set(Br, Nr), 1 === Nr && (wW(xr) || HW((() => {
          const Wr = rr.countAs;
          void 0 === Wr || GW.has(Wr.errorKind) ? (0, Rr.k)(xr, Vr, gr) : (0, Rr.h)(Wr.errorKind, Wr.code, `${Wr.error.name}: ${Wr.error.message}`)
        }))), void 0 !== rr.countAs && 1 === Nr && JW(rr.countAs), Nr > 1 ? 0 === (Nr & Nr - 1) && HW((() => {
          console.warn(`${qr} ${Vr} at ${Zr} reported ${Nr} times`)
        })) : Sr && cW >= kW ? HW((() => {
          console.warn(`${qr} ${xr} ${Vr} at ${Zr}: ${gr} (not sent: the session's ${kW} went)`, Er.details, null !== Xr && void 0 !== Xr ? Xr : "")
        })) : (Sr && cW++, function(rr, Wr, mr, xr) {
          var Vr, Zr;
          const {
            kind: dr,
            code: gr,
            site: Xr,
            fatal: nr,
            message: Sr,
            details: Er
          } = rr;
          HW((() => {
            (nr ? console.error : console.warn)(`${qr} ${dr} ${gr} at ${Xr}: ${Sr}`, Er, null !== Wr && void 0 !== Wr ? Wr : "")
          }));
          const Br = CW[dr],
            Nr = null !== (Vr = null !== (Zr = aW[dr]) && void 0 !== Zr ? Zr : Br) && void 0 !== Vr ? Vr : null;
          xr || null === Nr || vW((async () => {
            const {
              reportCappedWasmFailure: Wr,
              reportUncappedWasmFailure: mr,
              reportWasmFailure: xr
            } = await or.e(247).then((() => or(37161))), Vr = fW.has(dr) ? mr : void 0 === Br ? xr : Wr, Zr = function(rr) {
              let {
                kind: Wr,
                site: or,
                fatal: mr,
                details: xr
              } = rr;
              if ("crash" !== Wr) return;
              return {
                ...xr,
                site: or,
                fatal: String(mr)
              }
            }(rr), Xr = () => {
              void 0 === Zr ? Vr(Nr, Sr, gr) : Vr(Nr, Sr, gr, Zr)
            };
            wW(dr) ? (0, Rr.b)(Xr) : Xr()
          }));
          mr && HW((() => {
            NW(rr, Wr)
          }))
        }(Er, Xr, nr, void 0 !== rr.countAs)), dr) {
        var Ur;
        const Wr = null !== (Ur = rr.screen) && void 0 !== Ur ? Ur : {
          text: (0, tr.f)(Er, !0),
          reload: !0,
          stillBlocked: null
        };
        HW((() => {
          zW(Wr)
        }))
      }
      return Er
    }

    function vW(rr) {
      uW("counts", (async () => {
        const {
          peekVisitSessionId: Wr
        } = await Promise.resolve().then((() => or(1135)));
        null !== Wr() && (await rr(), OW = !0)
      }))
    }

    function MW() {
      Promise.all([Promise.resolve().then((() => or(1135))), or.e(247).then((() => or(37161)))]).catch((rr => {
        console.warn(`${qr} the counts' modules didn't load ahead`, rr)
      }))
    }

    function JW(rr) {
      GW.has(rr.errorKind) || (GW.add(rr.errorKind), vW((async () => {
        const {
          reportClientError: Wr
        } = await Promise.resolve().then((() => or(2136)));
        Wr(rr.errorKind, rr.error, rr.code, !0, void 0, rr.fields)
      })))
    }

    function qW(rr, Wr) {
      uW("render_lost", (async () => {
        const [{
          reportClientError: mr
        }, {
          CAPPED_COUNTS_VISIT_CAP: xr
        }] = await Promise.all([Promise.resolve().then((() => or(2136))), or.e(247).then((() => or(37161)))]);
        mr("render_lost", Wr, rr, !0, xr)
      }))
    }

    function HW(rr) {
      try {
        rr()
      } catch (Wr) {
        try {
          console.warn(`${qr} could not send a report`, Wr)
        } catch {}
      }
    }

    function uW(rr, Wr) {
      try {
        const or = Wr().catch((Wr => {
          console.warn(`${qr} could not send the report to ${rr}`, Wr)
        })).finally((() => {
          tW.delete(or)
        }));
        tW.add(or)
      } catch (or) {
        console.warn(`${qr} could not send the report to ${rr}`, or)
      }
    }
    async function TW(rr) {
      let Wr;
      (0, Sr.g)();
      const or = new Promise((or => {
        Wr = setTimeout(or, rr)
      }));
      await Promise.race([YW(), or]), clearTimeout(Wr)
    }
    async function YW() {
      if (await Promise.allSettled([...tW]), OW) try {
        const {
          flushClientAnalyticsEvents: rr
        } = await Promise.resolve().then((() => or(1787)));
        await rr()
      } catch (rr) {
        console.warn(`${qr} could not send the counts`, rr)
      }
    }
    async function sW() {
      for (; tW.size > 0;) await Promise.allSettled([...tW])
    }

    function yW() {
      hW.clear(), cW = 0, OW = !1, nW = 0, SW.clear(), bW = 0, GW.clear(), (0, Br.u)()
    }

    function iW(rr) {
      const Wr = "object" === typeof rr && null !== rr ? rr.type : rr;
      return "string" !== typeof Wr ? "sky not named" : `sky ${JSON.stringify(Array.from(Wr).slice(0,gW).join(""))}`
    }

    function PW(rr, Wr, or, mr) {
      bW += Wr;
      for (const {
          code: dr,
          detail: Rr
        }
        of rr) {
        var xr, Vr, Zr;
        const rr = (0, Er.ne)(dr),
          Wr = (0, Br.e)(dr, Rr),
          gr = (0, Br.m)(dr, Rr),
          Xr = Wr ? "CORE-RenderLinkPending" : null !== gr ? (0, Br.k)(gr) : `CORE-${rr}`,
          nr = (0, Br.b)(dr, Rr),
          Sr = null === mr || void 0 === mr ? void 0 : mr(dr, Rr),
          Ur = void 0 !== (null === nr || void 0 === nr ? void 0 : nr.gpuDetails),
          zr = Ur ? null === (xr = (0, Kr.z)()) || void 0 === xr ? void 0 : xr.renderer : void 0,
          Dr = Ur ? ` ${(0,Br.n)()}` : "",
          pr = Array.from([zr && `gpu ${(0,Nr.b)(zr)}`, Sr].filter(Boolean).join("; ")).slice(0, RW).join(""),
          Lr = `core error ${rr}${null!==(Vr=null===nr||void 0===nr?void 0:nr.words)&&void 0!==Vr?Vr:""}${Dr}${pr?`: ${pr}`:""}`,
          lr = {
            errorCode: String(dr),
            detail: String(Rr),
            droppedBefore: String(bW),
            wasmBuild: or.wasm,
            clientVersion: or.client,
            ...null === nr || void 0 === nr ? void 0 : nr.gpuDetails,
            ...ro(dr, Rr)
          };
        (0, Br.g)(dr, Rr) ? HW((() => {
          console.info(`${qr} coreError ${Xr}: ${Lr} (not sent: a session's underwater twins note, no failure)`, lr)
        })): null !== nr && (0, Br.r)(nr) ? HW((() => {
          console.warn(`${qr} coreError ${Xr}: ${Lr} (not sent: the session's render warnings of its kind went)`, lr)
        })) : jW(dr) ? HW((() => {
          console.warn(`${qr} coreError ${Xr}: ${Lr} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, lr)
        })) : IW({
          kind: Wr || "recovered" === gr ? "recovered" : oo(dr, Rr),
          code: Xr,
          site: Hr,
          fatal: !1,
          message: Lr,
          details: lr,
          instance: null !== (Zr = null === nr || void 0 === nr ? void 0 : nr.instance) && void 0 !== Zr ? Zr : Wo(dr, Rr)
        })
      }
    }

    function jW(rr) {
      if (rr !== Er.N.AudioUnknownSound && rr !== Er.N.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Wr,
        lobbyName: or
      } = (0, Zr.c)();
      return null !== Wr && (!!(0, mr.l)(Wr) || rr === Er.N.AudioUnknownSound && (0, xr.d)(Wr, or))
    }

    function ro(rr, Wr) {
      if (rr !== Er.N.RenderDeviceLost) return;
      const or = Wr >>> Er.Y.LINKS_IN_FLIGHT_SHIFT & Er.Y.LINKS_IN_FLIGHT_MAX,
        mr = Wr >>> Er.Y.OLDEST_LINK_SHIFT & Er.Y.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(or),
        oldestLinkMs: String(mr * Er.Y.OLDEST_LINK_UNIT_MS)
      }
    }

    function Wo(rr, Wr) {
      return rr === Er.N.RenderDeviceLost && 0 !== (Wr & Er.Y.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function oo(rr, Wr) {
      return rr === Er.N.JobsHeapGaveUp ? "meshHeap" : (0, Br.f)(rr, Wr) ? "linksReadAfterView" : (0, Br.d)(rr, Wr) ? "linkCensus" : "coreError"
    }

    function mo(rr) {
      return (0, Ir.i)(rr instanceof vr.e ? rr.trap : rr, kr.J, kr.hb)
    }

    function xo(rr, Wr, or) {
      return Zo(rr, Wr, or, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function Vo(rr, Wr, or) {
      return Zo(rr, Wr, or, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Zo(rr, Wr, or, mr, xr) {
      let {
        memoryDetails: Vr = {},
        memoryStep: Zr
      } = mr;
      const {
        code: dr,
        details: Rr,
        message: gr
      } = (0, Fr.N)(rr, Wr), Xr = [];
      Object.assign(Rr, (0, Mr.d)(rr.error)), null !== or && (Rr.trapKind = or.kind, null !== or.panic && (Rr.panic = (0, Ir.h)(or.panic)), or.refusedBytes > 0 && (Rr.refusedAllocation = String(or.refusedBytes)), Xr.push((0, Ir.m)(or.kind, or.refusedBytes))), void 0 !== Zr && Xr.push(`memory=${Zr}`);
      const nr = rr.error instanceof Ro;
      return IW({
        kind: "crash",
        code: dr,
        site: rr.site,
        fatal: xr,
        message: [...Xr, gr].join("; "),
        details: {
          ...Rr,
          ...Vr,
          ...void 0 === Zr ? {} : {
            memoryStep: Zr
          }
        },
        error: rr.error,
        screen: nr ? Xo("graphicsLost") : void 0
      })
    }
    class Ro extends Error {}

    function go(rr, Wr, or) {
      return IW({
        kind: "unsupported",
        code: Wr,
        site: ur,
        fatal: !0,
        message: or,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: rr,
          status: Wr
        },
        screen: Xo(rr)
      })
    }

    function Xo(rr) {
      const Wr = (0, Vr.A)(pr.siteUsed),
        or = (0, tr.o)(rr, Wr),
        mr = "noContext" === rr || "graphicsLost" === rr ? (0, tr.j)(rr, Wr) : null;
      return {
        text: or,
        reload: "general:tryAgain" === or.confirm,
        stillBlocked: mr
      }
    }

    function no(rr, Wr, or) {
      return IW({
        kind: "recovered",
        code: "reprobed" === rr ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: ur,
        fatal: !1,
        message: or,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Wr,
          step: rr
        }
      })
    }
    const So = 9;

    function Eo(rr) {
      const Wr = "recovered" === rr.outcome ? "recovered" : "gave_up",
        or = "load" === rr.step ? `wasm_load_${Wr}${rr.oom?"_oom":""}` : `no_context_${Wr}`;
      return "recovered" === rr.outcome ? `${or}_t${Math.min(rr.tries,So)}` : "load" === rr.step ? `${or}_${rr.stage}` : or
    }

    function Bo(rr) {
      const {
        step: Wr,
        outcome: or,
        tries: mr,
        detail: xr,
        details: Vr = {}
      } = rr, Zr = "load" === rr.step ? {
        stage: rr.stage,
        ...rr.oom ? {
          oom: "true"
        } : {}
      } : {};
      return IW({
        kind: "recovered",
        code: Eo(rr),
        site: ur,
        fatal: !1,
        message: xr,
        details: {
          ...Vr,
          step: Wr,
          outcome: or,
          tries: String(mr),
          ...Zr
        }
      })
    }

    function No(rr) {
      return IW({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: ZW,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: rr.join(",")
        }
      })
    }

    function Uo(rr) {
      return IW({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: ur,
        fatal: !1,
        message: rr
      })
    }
    const zo = "reload=wasm";

    function Do(rr, Wr, or) {
      return IW({
        kind: "unsupported",
        code: Wr,
        site: ur,
        fatal: !1,
        message: [zo, or].join("; "),
        details: {
          cause: rr,
          status: Wr,
          fallback: "wasmReload"
        }
      })
    }

    function po() {
      const {
        code: rr,
        message: Wr
      } = er.b;
      return IW({
        kind: "unstreamedLoad",
        code: rr,
        site: ur,
        fatal: !1,
        message: Wr
      })
    }
    class Ko extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Lo(rr) {
      return rr instanceof fr.q ? 0 === rr.code ? "JOIN-matchmake" : `JOIN-${rr.code}` : rr instanceof fr.e ? 0 === rr.code ? `JOIN-${rr.stage}` : `JOIN-${rr.stage}-${rr.code}` : rr instanceof Ar.e ? "JOIN-gameCode" : rr instanceof Ko ? "JOIN-turnstilePage" : rr instanceof fr.z ? "JOIN-trafficCheck" : rr instanceof lr.e ? "JOIN-timeout" : "JOIN-network"
    }

    function Qo(rr, Wr) {
      const or = (0, Mr.j)(rr),
        mr = {
          wasmBuild: Wr.wasm,
          clientVersion: Wr.client
        },
        xr = rr instanceof Ko ? {
          text: (0, tr.m)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Vr = (0, wr.f)(rr),
        Zr = "expected" !== Vr;
      return IW({
        kind: "join",
        code: Lo(rr),
        site: Tr,
        fatal: !0,
        message: or,
        details: mr,
        error: rr,
        screen: xr,
        toTransport: Zr,
        instance: Vr
      })
    }

    function Fo(rr, Wr, or) {
      var mr;
      const xr = (0, wr.f)(rr),
        Vr = {
          cause: (rr instanceof fr.e || rr instanceof fr.q) && null !== (mr = rr.serverText) && void 0 !== mr ? mr : "",
          sinceJoinStart: (0, Lr.c)(or.sinceJoinStartMs),
          game: or.game,
          ...(0, Lr.f)(),
          wasmBuild: Wr.wasm,
          clientVersion: Wr.client
        };
      return IW({
        kind: "pageJoin",
        code: Lo(rr),
        site: Tr,
        fatal: !1,
        message: (0, Mr.j)(rr),
        details: Vr,
        error: rr,
        toTransport: "unrecognised" === xr,
        instance: xr
      })
    }
    const ao = {
      renewed: {
        code: "CORE-seatRenewed",
        message: "the early seat outlasted the room's hold, so the join reserved another"
      },
      lost: {
        code: "CORE-seatAbandoned",
        message: "the early seat's request failed before the join, so the join reserved another"
      },
      rematched: {
        code: "CORE-seatAbandoned",
        message: "the early seat was for a place matchmaking replaced"
      },
      abandoned: {
        code: "CORE-seatAbandoned",
        message: "the early seat was abandoned by a leave or a failed boot or join"
      }
    };

    function Co(rr, Wr) {
      let {
        unused: or,
        answered: mr,
        gJ: xr
      } = rr;
      const {
        code: Vr,
        message: Zr
      } = ao[or], dr = {
        unused: or,
        answered: String(mr),
        gJ: String(xr),
        wasmBuild: Wr.wasm,
        clientVersion: Wr.client
      };
      return IW({
        kind: "seat",
        code: Vr,
        site: Tr,
        fatal: !1,
        message: Zr,
        details: dr
      })
    }

    function Ao(rr, Wr, or) {
      var mr;
      let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (mr = rr.name) && void 0 !== mr ? mr : String(rr.code);
      const Vr = {
          closeCode: String(rr.code),
          recognised: String(null !== rr.name),
          closeReason: or.closeReason,
          sinceJoined: (0, Lr.c)(or.sinceJoinedMs),
          game: or.game,
          ...(0, Lr.f)(),
          wasmBuild: Wr.wasm,
          clientVersion: Wr.client
        },
        Zr = null === rr.name && !(0, Lr.d)(rr.code);
      return IW({
        kind: "disconnect",
        code: xr,
        site: Yr,
        fatal: !1,
        message: "Left room",
        details: Vr,
        toTransport: Zr
      })
    }

    function fo(rr, Wr) {
      const or = {
        ...(0, Ur.u)(rr),
        wasmBuild: Wr.wasm,
        clientVersion: Wr.client
      };
      return IW({
        kind: "disconnect",
        code: `reconnect-${(0,Ur.q)(rr)}`,
        site: Tr,
        fatal: !1,
        message: "Reconnect failed",
        details: or
      })
    }

    function wo(rr) {
      return rr.error instanceof hr.g ? `MODEL-${rr.error.status}` : rr.error instanceof cr.p ? "MODEL-ring" : "MODEL-network"
    }

    function Oo(rr, Wr) {
      const or = wo(rr),
        mr = `model file ${rr.file} ${rr.startup?"(startup) ":""}could not load`,
        xr = {
          file: String(rr.file),
          url: rr.url,
          wasmBuild: Wr.wasm,
          clientVersion: Wr.client
        };
      return IW({
        kind: rr.startup ? "model" : "modelLate",
        code: or,
        site: sr,
        fatal: rr.startup,
        message: mr,
        details: xr,
        error: rr.error
      })
    }

    function ko(rr, Wr) {
      const or = {
        wasmBuild: Wr.wasm,
        clientVersion: Wr.client
      };
      return IW({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: yr,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: or,
        error: rr
      })
    }

    function ho(rr, Wr, or) {
      const mr = {
        delayMs: String(Wr),
        wasmBuild: or.wasm,
        clientVersion: or.client
      };
      rr instanceof hr.g && (mr.status = String(rr.status));
      return IW({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: yr,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: mr,
        error: rr
      })
    }

    function co(rr, Wr) {
      const or = {
        wasmBuild: Wr.wasm,
        clientVersion: Wr.client
      };
      return IW({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Fr.G,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: or,
        error: rr
      })
    }

    function bo(rr, Wr) {
      const or = {
        wasmBuild: Wr.wasm,
        clientVersion: Wr.client
      };
      return IW({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: oW,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: or,
        error: rr
      })
    }

    function Go(rr, Wr, or, mr) {
      const xr = {
        wasmBuild: mr.wasm,
        clientVersion: mr.client
      };
      return IW({
        kind: "texturePackKeptOut",
        code: (0, nr.g)("wasm", rr, Wr),
        site: mW,
        fatal: !1,
        message: Wr.detail,
        details: xr,
        error: or
      })
    }

    function to(rr, Wr) {
      const {
        frames: or,
        acks: mr,
        mask: xr,
        outcome: Vr
      } = rr, Zr = {
        frames: String(or),
        acks: String(mr),
        mask: String(xr),
        outcome: null !== Vr && void 0 !== Vr ? Vr : "resynced",
        wasmBuild: Wr.wasm,
        clientVersion: Wr.client
      };
      return IW({
        kind: "recovered",
        code: "rejoined" === Vr ? "CORE-eventOverflowRejoin" : "failed" === Vr ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: rW,
        fatal: !1,
        message: `the event buffer refused records in ${or} frames`,
        details: Zr
      })
    }

    function eo(rr, Wr, or) {
      return IW({
        kind: "recovered",
        code: "CORE-workerLost",
        site: rr,
        fatal: !1,
        message: `a ${rr} worker was lost`,
        details: {
          reason: Wr,
          wasmBuild: or.wasm,
          clientVersion: or.client
        }
      })
    }

    function Io(rr, Wr, or, mr) {
      const xr = {
          reason: rr,
          pageBuild: mr.build,
          pageAgeMin: String(Math.floor(mr.ageMs / 6e4)),
          wasmBuild: or.wasm,
          clientVersion: or.client
        },
        Vr = Wr ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return IW({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Fr.G,
        fatal: !1,
        message: Vr,
        details: xr
      })
    }

    function vo(rr, Wr, or) {
      const mr = {
        wasmBuild: or.wasm,
        clientVersion: or.client
      };
      return IW({
        kind: "recovered",
        code: rr,
        site: Fr.p,
        fatal: !1,
        message: Wr,
        details: mr
      })
    }

    function Mo(rr, Wr) {
      const or = {
        lastReason: rr,
        wasmBuild: Wr.wasm,
        clientVersion: Wr.client
      };
      return IW({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Fr.G,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: or
      })
    }

    function Jo(rr, Wr, or) {
      return IW({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Fr.n,
        fatal: !1,
        message: `${(0,Or.r)(rr)}: the session shed load`,
        details: {
          cause: rr,
          ...Wr,
          wasmBuild: or.wasm,
          clientVersion: or.client
        }
      })
    }

    function qo(rr, Wr, or, mr) {
      var xr, Vr;
      return {
        game: rr,
        cause: Wr,
        census: null === or ? "none" : JSON.stringify(or),
        gpu: null !== (xr = null === (Vr = (0, Kr.z)()) || void 0 === Vr ? void 0 : Vr.renderer) && void 0 !== xr ? xr : "",
        browser: (0, Br.n)(),
        wasmBuild: mr.wasm,
        clientVersion: mr.client
      }
    }

    function Ho(rr, Wr, or, mr) {
      const xr = (0, Br.q)(),
        Vr = {
          ...qo(rr, Wr, or, mr),
          renderWarned: String(xr)
        },
        Zr = `first view drew no whole terrain in ${br.h/1e3} s, ${Wr}${xr?", render warned":""}`;
      return IW({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: xW,
        fatal: !1,
        message: Zr,
        details: Vr
      })
    }

    function uo(rr, Wr, or, mr, xr) {
      const Vr = {
          ...qo(rr, or.cause, mr, xr),
          waitedMs: String(Math.round(Wr.waitedMs)),
          visibleMs: String(Math.round(Wr.visibleMs)),
          drawnMs: String(Math.round(Wr.drawnMs)),
          frames: String(Wr.frames),
          renderPending: String(or.renderPending),
          viewWait: null === or.wait ? "none" : or.wait.slice(0, 6).join(",")
        },
        Zr = (0, ar.f)(Wr, or);
      return IW({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: xW,
        fatal: !1,
        message: Zr,
        details: Vr
      })
    }

    function To(rr, Wr, or, mr) {
      var xr, Vr;
      const Zr = {
          game: rr,
          step: Wr.step,
          end: Wr.end,
          matchmaking: String(or.matchmaking),
          pack: String(or.pack),
          videoAd: or.videoAd,
          stepVisibleMs: String(Math.round(Wr.stepVisibleMs)),
          visibleMs: String(Math.round(Wr.visibleMs)),
          stepWaitedMs: String(Math.round(Wr.stepWaitedMs)),
          waitedMs: String(Math.round(Wr.waitedMs)),
          hides: String(Wr.hides),
          seenMs: String(Math.round(Wr.seenMs)),
          rafs: String(Wr.rafs),
          timers: String(Wr.timers),
          timerGapMs: String(Math.round(Wr.timerGapMs)),
          gpu: null !== (xr = null === (Vr = (0, Kr.z)()) || void 0 === Vr ? void 0 : Vr.renderer) && void 0 !== xr ? xr : "",
          browser: (0, Br.n)(),
          wasmBuild: mr.wasm,
          clientVersion: mr.client
        },
        dr = (0, Cr.f)(Wr, or);
      return IW({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: xW,
        fatal: !1,
        message: dr,
        details: Zr
      })
    }

    function Yo(rr, Wr, or, mr, xr) {
      const Vr = (0, zr.g)(),
        Zr = (0, zr.e)(rr, Wr, or, mr, Vr),
        dr = {
          gpuModel: Vr,
          wasmBuild: xr.wasm,
          clientVersion: xr.client
        };
      return IW({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: VW,
        fatal: !1,
        message: Zr,
        details: dr
      })
    }

    function so(rr, Wr, or) {
      return IW({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: rr,
        fatal: !1,
        message: `a ${rr} worker did not start`,
        details: {
          waitedMs: String(Math.round(Wr)),
          wasmBuild: or.wasm,
          clientVersion: or.client
        }
      })
    }

    function yo(rr, Wr, or) {
      return IW({
        kind: "recovered",
        code: "CORE-replayFault",
        site: rr,
        fatal: !1,
        message: `the replay's ${rr} failed`,
        details: {
          wasmBuild: or.wasm,
          clientVersion: or.client
        },
        error: Wr
      })
    }

    function io(rr, Wr) {
      const or = {
          wasmBuild: Wr.wasm,
          clientVersion: Wr.client
        },
        mr = rr instanceof Error ? rr.message : String(rr);
      return IW({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: dW,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: or,
        instance: mr,
        error: rr
      })
    }
    const Po = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function jo(rr) {
      if (0 === rr) return "none";
      const Wr = [60, 600, 3600].find((Wr => rr < Wr));
      return void 0 === Wr ? "ge3600" : `lt${Wr}`
    }

    function rm(rr, Wr) {
      return null === rr ? "unbound" : (0, Dr.h)(Wr - rr)
    }

    function Wm(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (rr & Er.Y.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (rr & Er.Y.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Nr.b)(jo(rr&Er.Y.FRAMES))}`, `up ${(0,Nr.b)(rm(Wr,or))}`].filter(Boolean).join(", ")
    }

    function om(rr, Wr, or) {
      const mr = "lost" === Wr && void 0 !== or ? ` (${or})` : "";
      return `the ${rr} ${Po[Wr]}${mr}`
    }
    const mm = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function xm(rr, Wr, or, mr) {
      var xr;
      let {
        restoreLost: Vr = !1,
        adapterRemembered: Zr = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, dr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Rr = null === or || void 0 === or ? void 0 : or.message,
        gr = "pipeline_failed" === Wr ? Wr : or instanceof Qr.f ? "timeout" : (0, Dr.n)("frames_refused" === Wr, "string" === typeof Rr ? Rr : ""),
        Xr = null === mr.boundAtMs ? "unbound" : `up${(0,Dr.g)(dr-mr.boundAtMs)}`,
        nr = null === mr.adapter ? "no adapter" : (0, Dr.j)(mr.adapter),
        Sr = `${!0===mr.indirectHangs?" ih":""}${!0===mr.restoresSkipped?" nr":""}${Vr?" rl":""}${Zr?" ar":""}`,
        Er = `${gr} ${(0,Qr.i)()?"hidden":"visible"} ${Xr}${Sr} ${nr}`;
      if ("webgpu" !== rr || "lost" !== Wr && "frames_refused" !== Wr) return {
        detail: Er,
        count: void 0
      };
      return {
        detail: Er,
        count: {
          errorKind: "render_lost",
          error: new Error(Er),
          code: (0, Dr.t)(gr, null !== (xr = mr.boundAtMs) && void 0 !== xr ? xr : dr, dr).code,
          fields: {
            renderBackend: Jr.e.webgpu
          }
        }
      }
    }

    function Vm(rr, Wr, or) {
      const {
        count: mr
      } = xm("webgpu", rr, Wr, or);
      void 0 !== mr && JW(mr)
    }
    const Zm = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function dm(rr) {
      var Wr;
      return null !== (Wr = rr instanceof Error ? rr.reason : void 0) && void 0 !== Wr ? Wr : ""
    }

    function Rm(rr, Wr, mr) {
      var xr, Vr, Zr, dr, Rr;
      let {
        from: Xr,
        cause: nr = "lost",
        restoreLost: Sr = !1,
        adapterRemembered: Er = !1,
        error: Ur,
        context: zr = mm,
        session: Kr = Zm
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, Lr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: lr,
        count: Qr
      } = xm(rr, nr, Ur, zr, {
        restoreLost: Sr,
        adapterRemembered: Er
      }, Lr), Fr = {
        reloadFrom: null !== Xr && void 0 !== Xr ? Xr : "",
        losses: String(Wr),
        cause: nr,
        detail: lr,
        vendor: null !== (xr = null === (Vr = zr.adapter) || void 0 === Vr ? void 0 : Vr.vendor) && void 0 !== xr ? xr : "",
        architecture: null !== (Zr = null === (dr = zr.adapter) || void 0 === dr ? void 0 : dr.architecture) && void 0 !== Zr ? Zr : "",
        indirectHangs: String(zr.indirectHangs),
        restoresSkipped: String(zr.restoresSkipped),
        restoreLost: String(Sr),
        adapterRemembered: String(Er),
        lossReason: dm(Ur),
        samples: String(Kr.samples),
        sunShadows: String(Kr.sunShadows),
        renderDistance: String(Kr.renderDistance),
        gpuFamily: null !== (Rr = (0, gr.e)()) && void 0 !== Rr ? Rr : "",
        browser: (0, Br.n)(),
        siteUsed: pr.siteUsed,
        wasmBuild: mr.wasm,
        clientVersion: mr.client
      }, ar = "webgpu" !== rr && void 0 !== Xr ? function(rr, Wr, or, mr) {
        return `: ${rr}, ${Wr?"restore lost":"not restored"}, up ${(0,Nr.b)(rm(or,mr))}`
      }(Xr, Sr, zr.boundAtMs, Lr) : "", Cr = `${om(rr,nr)}${ar}`, Ar = IW({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Pr,
        fatal: !1,
        message: Cr,
        details: Fr,
        error: Ur,
        countAs: Qr
      });
      return uW("ga", (async () => {
        const {
          logError: Wr
        } = await Promise.resolve().then((() => or(5303))), mr = `${Dr.d["webgpu"===rr?"WebGPU":"WebGL2"]}\n Error: ${lr}`;
        Wr("warning", mr), Wr("error", mr)
      })), Ar
    }

    function gm(rr, Wr) {
      var or, mr;
      const xr = null === rr.name ? "TEXTURE-sources" : null === rr.url ? "TEXTURE-nourl" : rr.error instanceof Gr.b ? `TEXTURE-${rr.error.status}` : "TEXTURE-network",
        Vr = null === rr.name ? "terrain textures could not load" : `terrain texture ${rr.name} could not load`,
        Zr = {
          texture: null !== (or = rr.name) && void 0 !== or ? or : "",
          url: null !== (mr = rr.url) && void 0 !== mr ? mr : "",
          wasmBuild: Wr.wasm,
          clientVersion: Wr.client
        };
      return IW({
        kind: "terrainTexture",
        code: xr,
        site: Fr.C,
        fatal: !1,
        message: Vr,
        details: Zr,
        error: rr.error
      })
    }
    const Xm = {
      previewAnimations: {
        site: jr,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: WW,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function nm(rr, Wr, or, mr) {
      const {
        site: xr,
        prefix: Vr,
        name: Zr
      } = Xm[rr], {
        stage: dr,
        error: Rr
      } = or;
      return IW({
        kind: rr,
        code: "decode" === dr ? null === Rr ? `${Vr}-decode` : `${Vr}-trap` : Rr instanceof hr.g ? `${Vr}-${Rr.status}` : `${Vr}-network`,
        site: xr,
        fatal: !1,
        message: "decode" === dr ? `${Zr} did not decode` : `${Zr} could not load`,
        details: {
          url: Wr,
          wasmBuild: mr.wasm,
          clientVersion: mr.client
        },
        error: Rr
      })
    }
    const Sm = "staleBuild";

    function Em(rr, Wr, or) {
      const mr = {
          failedSite: rr.site,
          url: rr.url,
          from: rr.from,
          sameBuild: String(rr.from === Wr),
          reloadMs: String(Math.max(0, Date.now() - rr.at)),
          wasmBuild: or.wasm,
          clientVersion: or.client
        },
        xr = `reloaded into a newer build after ${rr.site} failed to load: ${rr.error}`;
      return IW({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Sm,
        fatal: !1,
        message: xr,
        details: mr
      })
    }
  },
  39868: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      h: () => xr,
      i: () => Zr,
      k: () => Rr
    });
    var mr = or(7003);
    const xr = 3e4,
      Vr = 900;

    function Zr(rr, Wr) {
      const or = null === rr ? 0 : Wr - rr;
      return or <= Vr ? or : 0
    }
    class dr {
      constructor(rr) {
        this.Cn = rr, this.waitedMs = 0, this.lastMs = null
      }
      frame(rr, Wr) {
        return !!Wr || (this.waitedMs += Zr(this.lastMs, rr), this.lastMs = rr, !(this.waitedMs < xr) && (this.Cn(), !0))
      }
    }

    function Rr(rr, Wr) {
      return 0 === (rr & mr.U.ChunkRequested) ? "no_chunk_request" : 0 === (rr & mr.U.ChunkStored) ? "chunk_not_stored" : 0 === (rr & mr.U.MeshLanded) ? "not_meshed" : null === Wr ? "no_frame_drawn" : 0 === Wr.terrainParts ? "no_terrain_parts" : Wr.terrainCompiling > 0 ? "terrain_compiling" : Wr.terrainOpaque + Wr.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39860: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr,
      d: () => Zr,
      e: () => nr,
      f: () => Xr,
      i: () => gr
    });
    var mr = or(852),
      xr = or(39868);
    const Vr = ["view", "startup", "skipped"];

    function Zr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
      return 0 === rr.clientWidth || 0 === rr.clientHeight || 0 === Wr.width || 0 === Wr.height
    }

    function dr(rr) {
      if (null === rr) return "none";
      const [Wr, or, mr, xr] = rr, Vr = [
        ["link", Wr],
        ["terrain", or],
        ["held", mr],
        ["other", xr]
      ];
      let Zr = "none",
        dr = 0;
      for (const [Rr, gr] of Vr) gr > dr && (Zr = Rr, dr = gr);
      return Zr
    }
    class Rr {
      constructor(rr) {
        this.gap = rr, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(rr, Wr) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = rr, Wr || this.pageShown(rr))
      }
      pageShown(rr) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = rr, this.gap.restart(rr))
      }
      animationFrame(rr, Wr, or) {
        !this.open || null === this.visibleFromMs || rr <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Wr ? this.gap.paced() : "skipped" === Wr ? this.undrawn.skipped++ : "none" === Wr && this.undrawn[or ? "startup" : "view"]++)
      }
      frame(rr) {
        this.open && (this.drawnMs += (0, xr.i)(this.lastFrameMs, rr), this.lastFrameMs = rr, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(rr, Wr) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const or = null === this.visibleFromMs ? null : this.gap.words(!1, Wr);
        return this.gap.stop(), {
          end: rr,
          waitedMs: Math.max(Wr - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Wr - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: or
        }
      }
    }

    function gr(rr) {
      return rr < 5e3 ? "brief" : rr < 15e3 ? "short" : rr < 6e4 ? "long" : "very_long"
    }

    function Xr(rr, Wr) {
      var or, mr;
      const xr = [...null === rr.page ? [] : rr.page.split(" "), ...Vr.filter((Wr => rr.undrawn[Wr] > 0)).map((rr => `undrawn:${rr}`)), ...Wr.canvasEmpty ? ["canvas:empty"] : []];
      return nr([
        ["", `first view unshown, ${Wr.cause}, ended ${rr.end}`],
        [", ", 0 === rr.visibleMs ? "visible none" : `visible ${gr(rr.visibleMs)}`],
        [", ", 0 === rr.frames ? "no frames" : `drew ${gr(rr.drawnMs)}`], ...xr.map(((rr, Wr) => [0 === Wr ? ", " : " ", rr])), [", ", `waited ${gr(rr.waitedMs)}`],
        [", ", Wr.bound ? "bound" : "unbound"], ...Wr.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", Wr.startupLoaded ? "startup in" : "startup out"],
        [", ", Wr.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${dr(Wr.wait)}${(null!==(or=null===(mr=Wr.wait)||void 0===mr?void 0:mr[4])&&void 0!==or?or:0)>0?" gapped":""}`]
      ])
    }

    function nr(rr) {
      let Wr = "";
      for (const [or, xr] of rr) {
        const rr = Wr + or + xr;
        if (rr.length > mr.Y) break;
        Wr = rr
      }
      return Wr
    }
  },
  39879: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      h: () => zr,
      i: () => Nr,
      k: () => Ur,
      m: () => Sr,
      o: () => Er,
      q: () => Xr,
      s: () => nr,
      t: () => Br
    });
    class mr extends Error {
      constructor(rr) {
        super(`the join's code did not load: ${rr instanceof Error?rr.message:String(rr)}`, {
          cause: rr
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === rr || void 0 === rr ? void 0 : rr.request
      }
    }
    let xr = null,
      Vr = null,
      Zr = null;
    const dr = [];
    let Rr = null;

    function gr(rr, Wr) {
      try {
        rr(Wr)
      } catch (or) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", or)
      }
    }

    function Xr() {
      return Rr
    }

    function nr(rr) {
      null === Rr ? dr.push(rr) : gr(rr, Rr)
    }

    function Sr(rr) {
      return xr ??= Promise.all([or.e(97), or.e(131), or.e(190), or.e(104), or.e(253), or.e(284), or.e(129), or.e(272), or.e(308), or.e(125), or.e(309), or.e(118), or.e(251), or.e(107), or.e(56), or.e(122), or.e(198), or.e(290), or.e(152), or.e(310), or.e(79)]).then((() => or(44174))).then((Wr => {
        Wr.loadAudio(rr), Rr = Wr;
        for (const rr of dr.splice(0)) gr(rr, Wr);
        return Wr
      })).catch((rr => {
        throw xr = null, rr
      })), xr
    }
    async function Er(rr, Wr) {
      try {
        const or = await Sr(rr);
        await or.loadClientGame(Wr)
      } catch (or) {
        throw new mr(or)
      }
    }

    function Br(rr, Wr) {
      Vr = {
        running: rr,
        shell: Wr
      }
    }

    function Nr() {
      return Zr
    }
    async function Ur(rr) {
      const Wr = Vr;
      if ((null === Wr || void 0 === Wr ? void 0 : Wr.running) !== rr) throw new Error("the core's session has ended");
      const or = await Sr(Wr.shell.audio).catch((rr => {
        throw new mr(rr)
      }));
      if (null !== Zr) return Zr;
      if (Vr !== Wr || rr.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Zr = or.startGameHost(rr, Wr.shell), null === Zr) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Zr
    }

    function zr() {
      null !== Zr && (null !== Rr ? Rr.endGameHost(Zr) : Zr.closeGame()), Zr = null, Vr = null
    }
  },
  39740: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = {
      extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
      limits: {
        MAX_VERTEX_ATTRIBS: 16,
        MAX_TEXTURE_SIZE: 2048,
        MAX_TEXTURE_IMAGE_UNITS: 8,
        MAX_VARYING_VECTORS: 8,
        MAX_VERTEX_UNIFORM_VECTORS: 128,
        MAX_FRAGMENT_UNIFORM_VECTORS: 34
      },
      vertexHighFloatBits: 23
    }
  },
  39747: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr,
      f: () => Zr,
      i: () => xr,
      j: () => Vr
    });
    const mr = 1e4;

    function xr(rr) {
      return rr instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(rr.message)
    }

    function Vr(rr) {
      return rr instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(rr.message)
    }
    class Zr {
      constructor(rr) {
        var Wr, or;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = rr => {
          var Wr;
          rr.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Wr = this.wake) || void 0 === Wr || Wr.call(this)
        }, this.onRestored = () => {
          var rr;
          this.restoredSeen = !0, null === (rr = this.wake) || void 0 === rr || rr.call(this)
        };
        const mr = rr;
        this.target = "function" === typeof(null === mr || void 0 === mr ? void 0 : mr.addEventListener) && "function" === typeof mr.removeEventListener ? mr : null, null === (Wr = this.target) || void 0 === Wr || Wr.addEventListener("webglcontextlost", this.onLost), null === (or = this.target) || void 0 === or || or.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const rr = Date.now();
        return new Promise((Wr => {
          let or = null;
          const xr = rr => {
              this.wake = null, null !== or && clearTimeout(or), Wr(rr)
            },
            Vr = () => {
              if (this.restoredSeen) return void xr("restored");
              null !== or && clearTimeout(or);
              const Wr = Date.now() - rr,
                Zr = this.lossSeen ? mr : 1e3;
              Wr >= Zr ? xr(this.lossSeen ? "not_restored" : "no_loss_event") : or = setTimeout(Vr, Zr - Wr)
            };
          this.wake = Vr, Vr()
        }))
      }
      stop() {
        var rr, Wr;
        this.wake = null, null === (rr = this.target) || void 0 === rr || rr.removeEventListener("webglcontextlost", this.onLost), null === (Wr = this.target) || void 0 === Wr || Wr.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  39763: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Xr,
      g: () => Rr,
      h: () => gr,
      j: () => Sr,
      l: () => nr,
      o: () => Br,
      s: () => Er
    });
    var mr = or(906),
      xr = or(103);
    const Vr = 1,
      Zr = 2,
      dr = 3,
      Rr = 4,
      gr = 8,
      Xr = 16,
      nr = 32,
      Sr = 64;

    function Er(rr, Wr) {
      return 0 === Wr ? rr : (null !== rr && void 0 !== rr ? rr : 0) | Wr
    }

    function Br(rr) {
      var Wr;
      const or = (0, xr.pageOperatingSystem)();
      return null !== (Wr = function(rr, Wr, or, mr) {
        if ("android" === Wr && !or) return "flush" === mr ? "webgl" === rr ? Vr : void 0 : "pause_compiles" !== mr || "webgl" !== rr && "webgpu" !== rr ? void 0 : Zr
      }(rr, or, (0, xr.isMobileApp)(), mr.b.android_held_frames_v1)) && void 0 !== Wr ? Wr : function(rr, Wr, or) {
        return "windows" !== Wr || "webgl" !== rr && "webgpu" !== rr || "capped" !== or ? void 0 : dr
      }(rr, or, mr.b.cpu_warm_links_v1)
    }
  },
  39887: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => dr,
      e: () => gr,
      h: () => Vr,
      l: () => Zr,
      n: () => xr,
      q: () => Er,
      r: () => Xr,
      t: () => Rr,
      x: () => Sr,
      z: () => nr
    });
    var mr = or(2196);
    const xr = new Uint8Array([12]),
      Vr = 2e3,
      Zr = 257;

    function dr(rr) {
      const Wr = new Uint8Array(4);
      return new DataView(Wr.buffer).setUint32(0, rr, !0), Wr
    }
    class Rr extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class gr extends Error {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(rr), this.stage = Wr, this.code = or, this.serverText = mr, this.socketOpened = xr, this.name = "JoinError"
      }
    }
    class Xr extends Error {
      constructor(rr) {
        super(rr), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class nr extends Error {
      constructor(rr) {
        super((0, mr.g)(rr), {
          cause: rr
        }), this.name = "TrafficCheckError"
      }
    }
    class Sr extends Error {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(rr, {
          cause: or
        }), this.networkLost = Wr, this.httpStatus = mr, this.name = "SeatRequestError"
      }
    }
    class Er extends Error {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(rr), this.code = Wr, this.serverText = or, this.name = "MatchmakeError"
      }
    }
  },
  39894: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ur,
      h: () => zr,
      f: () => Nr
    });
    var mr = or(4485),
      xr = or(3116),
      Vr = or(11519),
      Zr = or(8699),
      dr = or(39903);
    const Rr = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      gr = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Xr(rr, Wr) {
      if (rr instanceof Zr.e) return {
        at: Rr[Wr],
        code: 0
      };
      const or = (0, Vr.j)(rr),
        mr = "number" === typeof or ? or : 0;
      return null !== (0, dr.g)(mr).name ? {
        at: "refused",
        code: mr
      } : {
        at: gr[Wr],
        code: mr
      }
    }
    var nr = or(39887),
      Sr = or(39906);
    const Er = "seat reservation expired.",
      Br = "early_leave";

    function Nr(rr) {
      if (rr instanceof Zr.e) return "expected";
      if (rr instanceof nr.x) return rr.networkLost ? "expected" : "unrecognised";
      if (rr instanceof nr.e) {
        if ("closed" === rr.stage && (0 === rr.code || (0, xr.d)(rr.code))) return "expected";
        if ("roomError" === rr.stage && (rr.serverText === Er || rr.serverText === Br)) return "expected"
      }
      return rr instanceof nr.e || rr instanceof nr.q ? null === (0, dr.g)(rr.code).name ? "unrecognised" : "known" : (0, mr.d)(rr) ? "expected" : rr instanceof nr.z || rr instanceof Sr.b ? "known" : "unrecognised"
    }

    function Ur(rr) {
      return rr instanceof Zr.e ? "timedOut" : "expected" !== Nr(rr) || (0, mr.d)(rr) || rr instanceof nr.e && 1001 === rr.code ? void 0 : "failed"
    }

    function zr(rr) {
      return rr instanceof nr.e && "attach" !== rr.stage ? Xr(rr, "closed" !== rr.stage || rr.socketOpened ? "socket" : "socket_unopened") : rr instanceof nr.x ? {
        at: "seat_lost",
        code: rr.httpStatus
      } : rr instanceof nr.q || rr instanceof Zr.e ? Xr(rr, rr instanceof Zr.e ? rr.leg : "seat") : void 0
    }
  },
  39913: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Xr,
      e: () => Sr,
      i: () => nr
    });
    var mr = or(37);
    const xr = "wasmJoinWarm",
      Vr = 8,
      Zr = 64;

    function dr(rr) {
      return "number" === typeof rr && Number.isInteger(rr) && rr >= 0 && rr <= 4294967295
    }

    function Rr(rr) {
      if ("object" !== typeof rr || null === rr) return !1;
      const {
        game: Wr,
        codes: or
      } = rr;
      return "string" === typeof Wr && "" !== Wr && Array.isArray(or) && or.every(dr)
    }

    function gr(rr) {
      const Wr = rr.getItem(xr);
      return Array.isArray(Wr) ? Wr.filter(Rr).slice(0, Vr) : []
    }

    function Xr(rr) {
      var Wr;
      const or = gr(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.g),
        xr = null === rr ? or[0] : or.find((Wr => Wr.game === rr));
      return Uint32Array.from(null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.codes.slice(0, Zr)) && void 0 !== Wr ? Wr : [])
    }

    function nr() {
      var rr, Wr;
      return null !== (rr = null === (Wr = gr(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mr.g)[0]) || void 0 === Wr ? void 0 : Wr.game) && void 0 !== rr ? rr : null
    }

    function Sr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr.g;
      const Rr = Array.from(Wr).filter(dr).slice(0, Zr);
      if ("" === rr || 0 === Rr.length) return;
      const Xr = gr(or).filter((Wr => Wr.game !== rr));
      or.setItem(xr, [{
        game: rr,
        codes: Rr
      }, ...Xr].slice(0, Vr))
    }
  },
  39928: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr,
      i: () => gr,
      l: () => Er,
      p: () => nr
    });
    var mr = or(3050),
      xr = or(6995),
      Vr = or(39934),
      Zr = or(39937),
      dr = or(39539);
    const Rr = 395,
      gr = 2147483648,
      Xr = new Uint8Array(0);
    class nr extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class Sr extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Er {
      constructor(rr, Wr, or) {
        var mr, xr, Zr, dr;
        let Rr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = rr, this.build = Wr, this.onFailure = or, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.pn = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (mr = Rr.fetchFile) && void 0 !== mr ? mr : rr => (0, Vr.k)(rr), this.onWritten = null !== (xr = Rr.onWritten) && void 0 !== xr ? xr : null, this.onTaken = null !== (Zr = Rr.onTaken) && void 0 !== Zr ? Zr : null, this.onPackFileFailed = null !== (dr = Rr.onPackFileFailed) && void 0 !== dr ? dr : null, this.startupLeft = new Set(rr.startup);
        for (const Vr of rr.startup) this.request(Vr)
      }
      get startupDone() {
        return 0 === this.startupLeft.size
      }
      get waiting() {
        return this.ready.length
      }
      get asking() {
        return this.pending.size
      }
      get inFlight() {
        return this.pending.size - this.ready.length
      }
      get unanswered() {
        return this.written.size
      }
      get keptBytes() {
        return this.keptTotal
      }
      drawnUrl(rr) {
        return this.drawn.get(rr)
      }
      request(rr) {
        const Wr = this.pending.get(rr);
        if (!0 === (null === Wr || void 0 === Wr ? void 0 : Wr.ask)) return;
        const or = this.vn(rr, !0);
        or.recheck = void 0 !== Wr;
        const mr = this.drawn.get(rr);
        if (void 0 !== mr) return or.held = !0, or.recheck = !0, void this.fetch(rr, or, mr);
        this.fetchWanted(rr, or)
      }
      async refresh() {
        const rr = ++this.refreshes,
          Wr = new Set;
        for (const Zr of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const rr of Zr) 0 === (rr & Vr.h) && Wr.add(rr);
        const or = [...Wr];
        let mr;
        try {
          mr = await Promise.all(or.map((rr => this.wanted(rr))))
        } catch {
          return null
        }
        if (rr !== this.refreshes) return null;
        const xr = {
          resent: 0,
          refetched: 0,
          delivered: or.filter((rr => this.drawn.has(rr))).length
        };
        return or.forEach(((rr, Wr) => {
          const {
            url: or,
            inPlaceOf: Vr
          } = mr[Wr], Zr = this.pending.get(rr);
          if (void 0 !== Zr) {
            if (Zr.held || void 0 === Zr.url) return void(Zr.recheck = !0);
            if (Zr.url === or) return;
            xr.refetched++;
            const Wr = this.vn(rr, Zr.ask);
            return Wr.recheck = Zr.recheck, void this.fetch(rr, Wr, or, Vr)
          }
          const dr = this.written.get(rr);
          void 0 === dr ? this.drawn.get(rr) !== (null !== or && void 0 !== or ? or : void 0) && (xr.resent++, this.fetch(rr, this.vn(rr, !1), or, Vr)) : dr.url !== (null !== or && void 0 !== or ? or : "") && (dr.attempt.recheck = !0)
        })), xr
      }
      taken(rr, Wr) {
        const or = new Set,
          mr = new Set;
        for (const xr of Array.from(Wr)) 0 === (xr & gr) ? or.add(xr) : mr.add((xr & ~gr) >>> 0);
        for (const [xr, Vr] of this.written) Vr.seq > rr || (this.written.delete(xr), or.has(Vr.seq) ? this.refusedFile(xr, Vr) : this.takenFile(xr, Vr, !Vr.empty && !mr.has(Vr.seq)))
      }
      takenFile(rr, Wr, or) {
        const {
          attempt: mr
        } = Wr;
        if (or) {
          var xr;
          this.drawn.set(rr, Wr.url), this.undrawn.delete(rr), void 0 !== mr.inPlaceOf ? this.refusedPack.set(rr, mr.inPlaceOf) : mr.held || this.refusedPack.delete(rr), null === (xr = this.onTaken) || void 0 === xr || xr.call(this, rr, !0);
          const or = this.pending.get(rr);
          if (!0 === (null === or || void 0 === or ? void 0 : or.held) && or.url !== Wr.url) {
            const or = this.vn(rr, !0);
            or.held = !0, or.recheck = !0, this.fetch(rr, or, Wr.url)
          }
        } else {
          var Vr;
          this.drawn.has(rr) || this.undrawn.add(rr), null === (Vr = this.onTaken) || void 0 === Vr || Vr.call(this, rr, !1)
        }
        mr.recheck && this.resendIfChanged(rr)
      }
      refusedFile(rr, Wr) {
        var or, mr;
        if (null === (or = this.onTaken) || void 0 === or || or.call(this, rr, !1), this.refusedPack.set(rr, Wr.url), this.pending.has(rr)) return void(null === (mr = this.onPackFileFailed) || void 0 === mr || mr.call(this, rr, Br(Wr.url)));
        const xr = this.vn(rr, Wr.attempt.ask);
        xr.recheck = Wr.attempt.recheck, this.afterRefusal(rr, xr, Wr.url)
      }
      async afterRefusal(rr, Wr, or) {
        var mr;
        let xr;
        try {
          xr = await this.wanted(rr)
        } catch (Vr) {
          return void(this.pending.get(rr) === Wr && this.giveUp(rr, Wr, or, Vr))
        }
        this.pending.get(rr) === Wr && (xr.inPlaceOf !== or ? Wr.ask || (null !== (mr = xr.url) && void 0 !== mr ? mr : void 0) !== this.drawn.get(rr) ? this.fetch(rr, Wr, xr.url, xr.inPlaceOf) : this.pending.delete(rr) : this.fallBack(rr, Wr, or, Br(or)))
      }
      vn(rr, Wr) {
        const or = {
          url: void 0,
          ask: Wr,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(rr, or);
        for (let mr = this.ready.length - 1; mr >= 0; mr--) this.ready[mr].file === rr && this.ready.splice(mr, 1);
        return or
      }
      async wanted(rr) {
        const Wr = await this.files.url(rr);
        return null !== Wr && this.refusedPack.get(rr) === Wr ? {
          url: await this.files.shippedUrl(rr),
          inPlaceOf: Wr
        } : {
          url: Wr,
          inPlaceOf: void 0
        }
      }
      fetchWanted(rr, Wr) {
        const or = this.files.url(rr);
        or instanceof Promise ? or.then((or => {
          this.fetchFound(rr, Wr, or)
        }), (or => {
          this.pending.get(rr) === Wr && this.giveUp(rr, Wr, "", or)
        })) : this.fetchFound(rr, Wr, or)
      }
      fetchFound(rr, Wr, or) {
        null !== or && this.refusedPack.get(rr) === or ? Promise.resolve(this.files.shippedUrl(rr)).then((mr => {
          this.fetch(rr, Wr, mr, or)
        }), (mr => {
          this.pending.get(rr) === Wr && this.giveUp(rr, Wr, or, mr)
        })) : this.fetch(rr, Wr, or)
      }
      fetch(rr, Wr, or, mr) {
        this.pending.get(rr) === Wr && (Wr.url = or, Wr.inPlaceOf = mr, null !== or ? this.load(rr, Wr, or) : this.buildFile(rr, Wr, "", Xr))
      }
      load(rr, Wr, or) {
        const mr = this.pn.get(rr);
        (null === mr || void 0 === mr ? void 0 : mr.url) !== or ? this.fetchFile(or).then((mr => {
          var xr, Vr;
          this.pending.get(rr) === Wr && (this.keptTotal += mr.byteLength - (null !== (xr = null === (Vr = this.pn.get(rr)) || void 0 === Vr ? void 0 : Vr.glb.byteLength) && void 0 !== xr ? xr : 0), this.pn.set(rr, {
            url: or,
            glb: mr
          }), this.buildFile(rr, Wr, or, mr))
        }), (mr => {
          this.pending.get(rr) === Wr && this.fallBack(rr, Wr, or, mr)
        })) : this.buildFile(rr, Wr, or, mr.glb)
      }
      buildFile(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Zr = mr.byteLength > 0 && (0, Vr.n)(or) ? (rr | Vr.d) >>> 0 : rr;
        this.queueRecord(rr, Wr, or, mr, this.build(Zr, mr), xr)
      }
      queueRecord(rr, Wr, or, mr, Vr, dr) {
        Vr.then((Vr => {
          if (this.pending.get(rr) !== Wr) return;
          if (xr.t + (0, xr.Je)(Vr.byteLength) > xr.Wc) return void this.ringRefused(rr, Wr, or, new nr(`${Nr(or)}'s record is ${Vr.byteLength-Zr.d} bytes, past the cmd ring's ${xr.Wc}`), dr);
          const Rr = {
            file: rr,
            url: or,
            payload: Vr,
            glb: mr,
            attempt: Wr
          };
          dr ? this.ready.unshift(Rr) : this.ready.push(Rr)
        }))
      }
      async fallBack(rr, Wr, or, mr) {
        var xr;
        let Vr = null,
          Zr = mr;
        try {
          Vr = await this.files.shippedUrl(rr)
        } catch (dr) {
          Zr = dr
        }
        this.pending.get(rr) === Wr && (null !== Vr && Vr !== or ? (null === (xr = this.onPackFileFailed) || void 0 === xr || xr.call(this, rr, mr), Wr.ask || this.drawn.get(rr) !== Vr ? (Wr.url = Vr, Wr.inPlaceOf = or, this.load(rr, Wr, Vr)) : this.pending.delete(rr)) : this.giveUp(rr, Wr, or, Zr))
      }
      ringRefused(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Vr.n)(or) ? this.fallBack(rr, Wr, or, mr): this.giveUp(rr, Wr, or, mr, xr)
      }
      giveUp(rr, Wr, or, xr) {
        let Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: rr,
          url: Nr(or),
          error: xr,
          startup: this.startupLeft.has(rr)
        }), Wr.ask || !this.drawn.has(rr) ? (0, mr.U)(xr) ? this.queueRecord(rr, Wr, or, Xr, Promise.resolve((0, Zr.l)(rr, (0, dr.j)(xr))), Vr) : this.buildFile(rr, Wr, or, Xr, Vr) : this.pending.delete(rr)
      }
      async resendIfChanged(rr) {
        var Wr;
        if (0 !== (rr & Vr.h)) return;
        let or;
        try {
          or = await this.wanted(rr)
        } catch {
          return
        }(null !== (Wr = or.url) && void 0 !== Wr ? Wr : void 0) === this.drawn.get(rr) || this.pending.has(rr) || this.written.has(rr) || this.fetch(rr, this.vn(rr, !1), or.url, or.inPlaceOf)
      }
      drain(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === rr) return;
        let or = 0,
          mr = 0;
        for (; mr < this.ready.length && or < 262144;) {
          const dr = this.ready[mr];
          if (this.written.has(dr.file)) {
            mr++;
            continue
          }
          const Xr = this.nextSeq;
          new DataView(dr.payload.buffer, dr.payload.byteOffset, dr.payload.byteLength).setUint32(Zr.g, Xr, !0);
          const Sr = dr.attempt.held && dr.glb.byteLength > 0 && this.drawn.get(dr.file) === dr.url;
          if (rr(Rr, Sr ? 1 : 0, dr.payload)) {
            if (this.nextSeq = Xr >= gr - 1 ? 1 : Xr + 1, this.ready.splice(mr, 1), or += dr.payload.byteLength, this.pending.delete(dr.file), this.startupLeft.delete(dr.file), this.written.set(dr.file, {
                seq: Xr,
                url: dr.url,
                empty: 0 === dr.glb.byteLength,
                attempt: dr.attempt
              }), dr.glb.byteLength > 0) try {
              var xr;
              null === (xr = this.onWritten) || void 0 === xr || xr.call(this, dr.file, dr.glb)
            } catch (Vr) {
              console.warn("ModelFeed: reading the file's images failed", Vr)
            }
          } else {
            if (null === Wr || 0 === dr.glb.byteLength || Wr(dr.payload.byteLength)) return;
            this.ready.splice(mr, 1);
            const rr = new nr(`${Nr(dr.url)}'s record is ${dr.payload.byteLength-Zr.d} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(dr.file, dr.attempt, dr.url, rr, !0)
          }
        }
      }
    }

    function Br(rr) {
      return new Sr(`presentation refused ${Nr(rr)}`)
    }

    function Nr(rr) {
      return rr.startsWith("data:") ? `${rr.slice(0,Math.min(Math.max(rr.indexOf(","),5),64))},...` : rr
    }
  },
  39934: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr,
      k: () => Xr,
      n: () => dr,
      o: () => gr,
      r: () => Rr
    });
    var mr = or(3050),
      xr = or(5559);
    const Vr = 2147483648,
      Zr = 1073741824;

    function dr(rr) {
      return rr.startsWith("data:")
    }

    function Rr(rr) {
      let {
        onTableFailed: Wr,
        packUrl: or
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const mr = gr();
      mr.catch((rr => {
        null === Wr || void 0 === Wr || Wr(rr)
      }));
      const xr = async Wr => (await mr).fileUrl((Wr & ~Vr) >>> 0, rr);
      return {
        startup: [],
        url: async rr => {
          if (or && 0 === (rr & Vr)) {
            const Wr = await mr,
              xr = Wr.filePackName(rr),
              Vr = null === xr || "lifeform" === Wr.fileSource(rr) ? null : or(xr);
            if (null !== Vr) return Vr
          }
          return xr(rr)
        },
        shippedUrl: xr
      }
    }

    function gr() {
      return or.e(56).then((() => or(44189)))
    }
    async function Xr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return rr.startsWith("data:") ? (0, xr.b)(rr.slice(rr.indexOf(",") + 1), Wr) : (0, mr.G)(rr, {
        spare: Wr
      })
    }
  },
  39937: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      g: () => gr,
      k: () => Br,
      l: () => Sr,
      n: () => nr,
      q: () => Er
    });
    const mr = 826427981,
      xr = 1,
      Vr = 2,
      Zr = 44,
      dr = 58,
      Rr = 8,
      gr = 4;

    function Xr(rr, Wr, or) {
      const xr = (new TextEncoder).encode(or),
        Vr = Rr + 4 * (Wr.length + 2),
        Zr = new Uint8Array(Vr + (xr.byteLength + 3 & -4)),
        dr = new DataView(Zr.buffer);
      return dr.setUint32(0, rr, !0), dr.setUint32(Rr, mr, !0), Wr.forEach(((rr, Wr) => {
        dr.setUint32(Rr + 4 * (Wr + 1), rr, !0)
      })), dr.setUint32(Vr - 4, xr.byteLength, !0), Zr.set(xr, Vr), Zr
    }

    function nr(rr, Wr) {
      return Xr(rr, [Vr], Wr)
    }

    function Sr(rr, Wr) {
      return Xr(rr, [xr, dr], Wr)
    }

    function Er(rr, Wr) {
      return Xr(rr, [xr, Zr], Wr)
    }

    function Br(rr) {
      const Wr = Rr;
      if (rr.byteLength < Wr + 12) return !1;
      const or = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
      return or.getUint32(Wr, !0) === mr && or.getUint32(Wr + 4, !0) === xr && or.getUint32(Wr + 8, !0) === Zr
    }
  },
  39743: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      i: () => Xr,
      m: () => Zr,
      q: () => Rr
    });
    var mr = or(39539);
    class xr extends Error {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${rr}: the module trapped${or?" in an earlier call":""}: ${String(Wr)}`, {
          cause: Wr
        }), this.site = rr, this.trap = Wr, this.earlier = or, this.name = "ModuleTrapError", Wr instanceof Error && void 0 !== Wr.stack && (this.stack = `${this.name}: ${this.message}\n${Wr.stack}`)
      }
    }
    const Vr = new WeakMap;

    function Zr(rr) {
      return Vr.has(rr)
    }

    function dr(rr, Wr) {
      Vr.has(rr) || Vr.set(rr, Wr)
    }

    function Rr(rr, Wr) {
      return !!(0, mr.g)(Wr) && (dr(rr, Wr), !0)
    }
    const gr = [
      ["error", rr => rr.error],
      ["unhandledrejection", rr => rr.reason]
    ];

    function Xr(rr, Wr, or) {
      let Zr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Vr.has(rr) ? Promise.reject(new xr(Wr, Vr.get(rr), !0)) : new Promise(((Vr, Rr) => {
        const Xr = or => {
            dr(rr, or), Er(), Rr(new xr(Wr, or))
          },
          nr = rr => {
            rr instanceof WebAssembly.RuntimeError ? Xr(rr) : (Er(), Rr(rr))
          },
          Sr = gr.map((rr => {
            let [Wr, or] = rr;
            return [Wr, rr => {
              const Wr = or(rr);
              (0, mr.g)(Wr) && Xr(Wr)
            }]
          })),
          Er = () => {
            for (const [rr, Wr] of Sr) null === Zr || void 0 === Zr || Zr.removeEventListener(rr, Wr)
          };
        for (const [rr, Wr] of Sr) null === Zr || void 0 === Zr || Zr.addEventListener(rr, Wr);
        let Br;
        try {
          Br = or()
        } catch (Nr) {
          return void nr(Nr)
        }
        Br.then((rr => {
          Er(), Vr(rr)
        }), nr)
      }))
    }
  },
  39726: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => WW,
      d: () => Yr,
      f: () => dW,
      i: () => Hr,
      m: () => gW,
      q: () => VW,
      r: () => qr,
      u: () => Tr,
      x: () => Mr,
      z: () => ir,
      D: () => jr,
      F: () => NW,
      I: () => BW,
      L: () => xW,
      M: () => sr,
      N: () => oW,
      P: () => UW,
      S: () => mW,
      W: () => XW,
      _: () => ZW,
      cb: () => rW,
      db: () => zW
    });
    var mr = or(128),
      xr = or(20),
      Vr = or(5899),
      Zr = or(103),
      dr = or(765),
      Rr = or(2192),
      gr = or(964),
      Xr = or(37),
      nr = or(2184),
      Sr = or(949),
      Er = or(39731),
      Br = or(39756),
      Nr = or(39781),
      Ur = or(39763),
      zr = or(906),
      Dr = or(39804);
    const pr = 1,
      Kr = new Set(["intel_gen7_8", "intel_gen9"]),
      Lr = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      lr = Kr;

    function Qr(rr) {
      return function(rr, Wr, or, mr) {
        if ("webgl" !== rr || "windows" !== Wr) return;
        const xr = mr();
        return null !== xr && (Kr.has(xr) || Lr.has(xr) && "capped" === or) ? pr : void 0
      }(rr.backend, (0, Zr.pageOperatingSystem)(), zr.b.khr_warm_links_v1, (() => (0, Dr.b)(rr)))
    }

    function Fr(rr) {
      return function(rr, Wr, or) {
        if ("android" === Wr) return !1;
        if ("webgl" !== rr || "windows" !== Wr) return;
        const mr = or();
        return (null === mr || !lr.has(mr)) && void 0
      }(rr.backend, (0, Zr.pageOperatingSystem)(), (() => (0, Dr.b)(rr)))
    }
    var ar = or(39812),
      Cr = (or(39849), or(39964)),
      Ar = or(896),
      fr = or(899),
      wr = or(773),
      Or = or(826);
    const kr = new Set(["windows", "macos", "chrome_os"]);

    function hr() {
      const rr = (0, Zr.getOperatingSystem)();
      if ((0, Zr.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === rr ? "ios" : "other",
        os: rr
      };
      if (!(0, Zr.isBlink)() || !kr.has(rr)) return null;
      const Wr = (0, dr.v)();
      if (!Wr || "none" !== (0, Or.b)(Wr)) return null;
      const or = (0, fr.j)(Wr.vendor, Wr.renderer),
        mr = (0, Ar.n)("");
      return "unknown" === or || "other" === or || null === mr ? null : {
        vendor: (0, Zr.normaliseGpuVendor)(Wr.vendor),
        family: or,
        gpuClass: mr,
        os: rr
      }
    }

    function cr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Er.g)(),
          override: () => (0, Er.K)(!1)
        },
        Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hr;
      try {
        const or = Wr();
        if (null === or) return !1;
        const mr = (0, Er.Ab)(rr);
        if (!("gpu" in mr) || mr.heldBack && (!rr.windows() || !(0, Er.r)(or.family))) return !1;
        if ("windows" === or.os && "qualcomm" === or.vendor && void 0 === (0, Er.j)(rr, mr)) return !1;
        const xr = "windows" === or.os && "intel_gen9" === or.family,
          Vr = {
            intelGen9: xr,
            webGlArm: xr ? null : (0, Er.p)(or.gpuClass, or.family, wr.siteUsed),
            webGlDefaultFamily: (0, Er.sb)(or.os, or.family)
          };
        return null === (0, Er.l)(mr.source, Vr, rr)
      } catch (or) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", or), !1
      }
    }
    var br = or(39828),
      Gr = or(39766);
    const tr = "wasmJoinBuild";
    let er = null,
      Ir = null,
      vr = null;

    function Mr(rr) {
      vr = rr
    }
    let Jr = !1;

    function qr() {
      Jr = !0
    }

    function Hr() {
      return Jr
    }
    let ur = !1;

    function Tr() {
      ur = !0
    }

    function Yr() {
      return ur
    }

    function sr() {
      return vr
    }
    let yr = null;

    function ir(rr) {
      yr = rr, (0, gr.b)(rr), nr.d.noteOpened()
    }
    const Pr = "wasmClientRenderLost";

    function jr() {
      Xr.j.setItem(Pr, !0)
    }

    function rW() {
      return !0 === Xr.j.getItem(Pr)
    }

    function WW() {
      yr = null
    }

    function oW() {
      return yr
    }

    function mW() {
      if (null === er) {
        Xr.g.removeItem("wasmLastPick"), Xr.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, gr.l)(), er = (0, Sr.l)().then((() => (0, Er.E)(ar.g))).then((rr => (nr.d.notePick(rr, (0, Zr.pageOperatingSystem)()), null === rr || (0, Er.u)(rr) || (Ir = Cr.e[rr.backend], xr.d.followGameGpu("webgpu" === rr.backend ? rr.adapter : null), "webgpu" === rr.backend && (0, br.d)()), rr)))
      }
      return er
    }

    function xW() {
      return Ir
    }

    function VW(rr) {
      return rr ? rr.load() : Promise.resolve().then((function() {
        var rr = new Error("Cannot find module '@bloxd/wasm/client'");
        throw rr.code = "MODULE_NOT_FOUND", rr
      })).then((rr => rr.bloxdWasmClient))
    }

    function ZW(rr) {
      Xr.g.setItem(tr, rr)
    }

    function dW() {
      return null !== Xr.g.getItem(tr)
    }

    function RW(rr, Wr) {
      const or = Xr.g.getItem(tr);
      return null === or ? function(rr) {
        if (!1 === (0, dr.r)()) return "webgl1";
        if (void 0 !== (0, mr.d)(rr, "webgpu") && cr()) return "webgpu";
        return function() {
          try {
            return (0, Er.vb)((0, Zr.getOperatingSystem)(), dr.n)
          } catch (rr) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", rr), !1
          }
        }() ? "webgl1" : "webgl"
      }(rr) : "none" === or ? null : "string" === typeof or && void 0 !== (0, mr.d)(rr, or) ? or : (Wr && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(or)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function gW() {
      if (null === ar.g) return VW(null);
      const rr = RW(ar.g, !0);
      return null === rr ? null : ar.g[rr]()
    }

    function XW() {
      if (null !== er || null === ar.g) return;
      const rr = RW(ar.g, !1);
      ("webgl" === rr || "webgpu" === rr && (0, dr.q)()) && (0, Gr.e)()
    }
    let nW = null,
      SW = null,
      EW = null;

    function BW() {
      return nW ??= mW().then((async rr => {
        const Wr = null !== rr && !(0, Er.u)(rr),
          or = Wr ? Qr(rr) : void 0,
          mr = {
            indirectHangs: Wr && await (0, Er.U)(rr, window.location.search),
            storagePullBreaks: Wr && (0, Er.eb)(rr, window.location.search),
            splitPassBreaks: Wr && (0, Er.cb)(rr, window.location.search),
            earlySky: Wr && (0, Er.S)(rr, window.location.search),
            instancedTerrain: Wr ? (0, Er.X)(rr, window.location.search) : null,
            cellLight: Wr && await (0, Vr.i)("cellLight"),
            framesAhead: (0, Er.m)(window.location.search, Wr ? rr : null),
            webGpuRestores: !Wr || (0, Er.ib)(rr, (0, Nr.d)()),
            bufferCopiesCrash: Wr && (0, Er.O)(rr, window.location.search),
            firstVertex: Wr ? (0, Br.g)(rr.backend, window.location.search) : void 0,
            khrWarmLinks: or,
            khrWarmGate: (xr = or, function(rr, Wr) {
              return (void 0 === rr || "gate_off" !== Wr) && void 0
            }(xr, zr.b.khr_warm_gate_v1)),
            underwaterTwins: Wr ? Fr(rr) : void 0,
            heldFrames: Wr ? (0, Ur.s)((0, Ur.o)(rr.backend), (0, Er.ab)(rr, window.location.search) | (0, Er.hb)(rr, window.location.search)) : void 0,
            lifeformFold: Wr ? (0, Er.Y)(rr, window.location.search) : null,
            iosWebKit15: Wr ? (0, Rr.c)() : void 0
          };
        var xr;
        return SW = mr.indirectHangs, EW = !mr.webGpuRestores, mr
      })), nW
    }

    function NW() {
      return SW
    }

    function UW() {
      return EW
    }
    async function zW() {
      const rr = null === er ? null : await er;
      return null !== rr && (0, Er.u)(rr) && (er = null, nW = null, SW = null, EW = null), mW()
    }
  },
  39756: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Vr
    });
    var mr = or(899);
    const xr = "provokingVertex";

    function Vr(rr, Wr) {
      if ("webgl" !== rr) return;
      const or = new URLSearchParams(Wr).get(xr);
      return "first" === or || "last" !== or && null
    }
    const Zr = new WeakSet;

    function dr(rr, Wr) {
      var or, xr;
      let Vr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (or = null === (xr = globalThis.navigator) || void 0 === xr ? void 0 : xr.userAgent) && void 0 !== or ? or : "";
      try {
        !1 === Wr || Zr.has(rr) || (Zr.add(rr), rr.addEventListener("webglcontextrestored", (() => {
          dr(rr, Wr, Vr)
        })));
        const or = rr.getContext("webgl2");
        if (null === or || or.isContextLost()) return !1;
        if (!(null !== Wr && void 0 !== Wr ? Wr : function(rr, Wr) {
            var or, xr;
            const Vr = rr.getExtension("WEBGL_debug_renderer_info");
            if (null === Vr) return !1;
            return function(rr, Wr, or) {
              return or.includes("Windows") && "adreno_6" === (0, mr.j)(rr, Wr)
            }(String(null !== (or = rr.getParameter(Vr.UNMASKED_VENDOR_WEBGL)) && void 0 !== or ? or : ""), String(null !== (xr = rr.getParameter(Vr.UNMASKED_RENDERER_WEBGL)) && void 0 !== xr ? xr : ""), Wr)
          }(or, Vr))) return !1;
        const xr = or.getExtension("WEBGL_provoking_vertex");
        return null !== xr && (xr.provokingVertexWEBGL(xr.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Rr) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Rr), !1
      }
    }
  },
  39772: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      f: () => dr,
      j: () => Xr,
      k: () => Zr
    });
    var mr = or(971),
      xr = or(982);
    let Vr;

    function Zr(rr) {
      var Wr;
      const or = Vr;
      return Vr = void 0, null !== (Wr = Rr(rr)) && void 0 !== Wr ? Wr : or
    }

    function dr(rr) {
      try {
        const Wr = Rr(rr);
        void 0 !== Wr && (Vr = Wr, (0, xr.e)((0, mr.q)(Wr.reason, Wr.message)))
      } catch (Wr) {
        console.warn("Couldn't keep the WebGPU loss's cause", Wr)
      }
    }

    function Rr(rr) {
      var Wr;
      const or = null === rr || void 0 === rr || null === (Wr = rr.j_) || void 0 === Wr ? void 0 : Wr.call(rr),
        mr = null === rr || void 0 === rr ? void 0 : rr.P_();
      if (void 0 === mr) return;
      const xr = new Error(mr);
      return void 0 !== or && (xr.reason = or), xr
    }

    function gr(rr) {
      return rr instanceof Error ? rr : void 0
    }

    function Xr(rr, Wr) {
      return "lost" !== rr && "frames_refused" !== rr ? {} : (0, mr.q)("frames_refused" === rr ? rr : null === Wr || void 0 === Wr ? void 0 : Wr.reason, null === Wr || void 0 === Wr ? void 0 : Wr.message)
    }
  },
  39826: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => br,
      d: () => Or,
      e: () => wr,
      f: () => fr,
      g: () => Cr,
      k: () => Kr,
      m: () => pr,
      n: () => cr,
      q: () => Ir,
      r: () => er,
      u: () => vr
    });
    var mr = or(7003),
      xr = or(39828),
      Vr = or(37174);
    const Zr = 1,
      dr = 18,
      Rr = 19,
      gr = 20,
      Xr = 21,
      nr = 22,
      Sr = 23,
      Er = 24,
      Br = {
        [Zr]: "link",
        2: "draw",
        3: "draw base vertex",
        4: "draw no index buffer",
        7: "draw missing block",
        8: "draw small binding",
        9: "draw missing texture",
        10: "draw no texture storage",
        11: "draw missing sampler",
        12: "draw missing vertex buffer",
        13: "draw short constant",
        15: "draw no zero buffer",
        16: "draw feedback loop",
        17: "draw range past end",
        [dr]: "retry linked",
        [Rr]: "fallback linked",
        [gr]: "fallback failed",
        [Xr]: "link stalled",
        [nr]: "link left pending",
        [Sr]: "moved to general",
        [Er]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Nr(rr, Wr, or) {
      return rr === dr ? "program retry" : rr === Zr ? "program link" : rr === Xr ? "program link stall" : rr === nr ? "program link pending" : rr === Rr || rr === gr || rr === Sr || rr === Er ? `program ${Wr} ${or}` : "program"
    }
    const Ur = 6,
      zr = 7,
      Dr = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Ur]: "meshes pack retry recovered",
        [zr]: "meshes pack retry failed"
      };

    function pr(rr, Wr) {
      return rr !== mr.m.RenderInternal ? null : Wr === Ur ? "recovered" : Wr === zr ? "failed" : null
    }

    function Kr(rr) {
      return "recovered" === rr ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Lr = {
        0: "transform",
        1: "object",
        2: "instance batch",
        3: "material",
        4: "terrain part",
        5: "particle system",
        6: "geometry",
        7: "texture",
        9: "shader pack",
        10: "text plane",
        11: "object chunk"
      },
      lr = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Qr = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      Fr = {
        11: "none read after view",
        12: "some read after view"
      },
      ar = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...Fr,
        ...Qr,
        14: "underwater twins tripped"
      };

    function Cr(rr, Wr) {
      return rr === mr.m.RenderSerialLinks && void 0 !== Qr[Wr]
    }
    const Ar = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function fr(rr, Wr) {
      return rr === mr.m.RenderSerialLinks && void 0 !== Fr[Wr]
    }

    function wr(rr, Wr) {
      return rr === mr.m.RenderInternal && (Wr >>> 8 & 255) === nr
    }

    function Or(rr, Wr) {
      return rr === mr.m.RenderSerialLinks && void 0 !== Ar[15 & Wr]
    }
    const kr = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function hr(rr, Wr) {
      var or;
      return null !== (or = rr[Wr]) && void 0 !== or ? or : (0, Vr.b)(Wr)
    }

    function cr() {
      return (0, Vr.b)((0, xr.b)())
    }

    function br(rr, Wr) {
      switch (rr) {
        case mr.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${hr(Lr,Wr)}`, instance: String(Wr), group: String(rr)
          };
        case mr.m.RenderChunkMeshNotDrawn: {
          const or = 0 === (128 & Wr) ? "" : " shortage",
            mr = Wr >>> 8;
          return {
            words: ` ${hr(lr,127&Wr)}${or}${0===mr?"":` kind ${(0,Vr.b)(mr)}`}`,
            instance: String(Wr),
            group: String(rr)
          }
        }
        case mr.m.RenderInternal: {
          const or = hr(Dr, 255 & Wr),
            mr = Wr >>> 8 & 255;
          if (0 === mr) {
            const mr = pr(rr, Wr);
            return null !== mr ? {
              words: ` ${or}`,
              instance: String(Wr),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: mr
              }
            } : {
              words: ` ${or}`,
              instance: String(Wr),
              group: String(rr)
            }
          }
          const xr = hr(Br, mr),
            Zr = Wr >>> 16;
          return {
            words: ` ${or} ${xr} program ${(0,Vr.b)(Zr)}`,
            instance: `${or} ${xr} ${Zr}`,
            group: Nr(mr, xr, or),
            gpuDetails: {
              programFailure: xr,
              program: String(Zr)
            }
          }
        }
        case mr.m.RenderSerialLinks: {
          if (Or(rr, Wr)) {
            const rr = function(rr) {
              const Wr = (Wr, or) => (0, Vr.b)(rr >>> Wr & (1 << or) - 1),
                or = rr >>> 30 & 1 ? " restored" : "";
              return `link census ${Ar[15&rr]} linked ${Wr(22,8)} failed ${Wr(4,6)} retried ${Wr(10,6)} fallback ${Wr(16,6)}${or}`
            }(Wr);
            return {
              words: ` ${rr}`,
              instance: String(15 & Wr),
              group: "link census",
              gpuDetails: {
                linkCensus: rr
              }
            }
          }
          const or = hr(ar, Wr);
          return {
            words: ` ${or}`,
            instance: String(Wr),
            group: String(rr),
            gpuDetails: {
              serialLinks: or
            }
          }
        }
        case mr.m.RenderGlErrorAfterRestore: {
          const or = hr(kr, 65535 & Wr),
            mr = Wr >>> 16,
            xr = 65535 !== mr;
          return {
            words: ` ${or}${xr?` program ${(0,Vr.b)(mr)}`:""}`,
            instance: String(Wr),
            group: String(rr),
            gpuDetails: xr ? {
              glError: or,
              program: String(mr)
            } : {
              glError: or
            }
          }
        }
        default:
          return null
      }
    }
    const Gr = 2,
      tr = new Map;

    function er(rr) {
      let {
        group: Wr,
        instance: or
      } = rr, mr = tr.get(Wr);
      return void 0 === mr && (mr = [], tr.set(Wr, mr)), !mr.includes(or) && (mr.length >= Gr || (mr.push(or), !1))
    }

    function Ir() {
      return tr.size > 0
    }

    function vr() {
      tr.clear()
    }
  },
  39812: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      g: () => Vr
    });
    var mr = or(39816);
    const xr = new WeakSet;
    const Vr = {
        webgpu: async () => (function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === rr || xr.has(rr.prototype)) return;
          xr.add(rr.prototype);
          const Wr = rr.prototype.requestDevice;
          rr.prototype.requestDevice = function(rr) {
            var or;
            const xr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.requiredLimits) && void 0 !== or ? or : {},
              Vr = Object.keys(xr).filter((rr => !(rr in this.limits)));
            if (0 === Vr.length) return Wr.call(this, rr);
            const Zr = Object.fromEntries(Object.entries(xr).filter((rr => {
              let [Wr] = rr;
              return Wr in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Vr.join(", ")}`), (0, mr.reportDroppedRequiredLimits)(Vr), Wr.call(this, {
              ...rr,
              requiredLimits: Zr
            })
          }
        }(), (await or.e(8).then((() => or(44116)))).bloxdWasmWebgpu),
        webgl: async () => (await or.e(6).then((() => or(44131)))).bloxdWasmWebgl,
        webgl1: async () => (await or.e(7).then((() => or(44148)))).bloxdWasmWebgl1
      },
      Zr = async () => (await or.e(5).then((() => or(44163)))).compileAnimationPackInWasm
  },
  39804: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => gr
    });
    var mr = or(899),
      xr = or(103),
      Vr = or(765);
    const Zr = new Set(["android", "ios"]);
    let dr = null;

    function Rr() {
      return dr ??= function() {
        let rr = null;
        try {
          var Wr, or, xr;
          const Zr = document.createElement("canvas"),
            dr = {
              powerPreference: Vr.d
            };
          if (rr = null !== (Wr = Zr.getContext("webgl2", dr)) && void 0 !== Wr ? Wr : Zr.getContext("webgl", dr), !rr) return null;
          const Rr = rr.getExtension("WEBGL_debug_renderer_info");
          if (!Rr) return "unknown";
          const gr = String(null !== (or = rr.getParameter(Rr.UNMASKED_RENDERER_WEBGL)) && void 0 !== or ? or : "");
          return "" === gr ? "unknown" : (0, mr.j)(String(null !== (xr = rr.getParameter(Rr.UNMASKED_VENDOR_WEBGL)) && void 0 !== xr ? xr : ""), gr)
        } catch {
          return null
        } finally {
          try {
            var Zr, dr;
            null === (Zr = rr) || void 0 === Zr || null === (dr = Zr.getExtension("WEBGL_lose_context")) || void 0 === dr || dr.loseContext()
          } catch {}
        }
      }(), dr
    }

    function gr(rr) {
      const Wr = (0, xr.pageOperatingSystem)();
      return null === Wr ? null : function(rr, Wr, or) {
        const xr = "software_adapter" === rr.reason ? null : rr.adapter,
          Vr = null === xr || "" === xr.vendor ? null : (0, mr.h)(xr.vendor, xr.architecture);
        return null !== Vr && "other_intel" !== Vr ? Vr : Zr.has(Wr) ? null : or()
      }(rr, Wr, Rr)
    }
  },
  39906: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ur,
      e: () => lr
    });
    var mr = or(8851),
      xr = or(25),
      Vr = or(6004),
      Zr = or(7003),
      dr = or(39913),
      Rr = or(8845),
      gr = or(39920);

    function Xr(rr, Wr) {
      const or = (0, Rr.b)(Wr.variants);
      return rr.setShaderPack(or.variantFlags, or.hooks, or.moduleCodes, (0, gr.D)(Wr.layers), gr.k[Wr.policy], Wr.keepCircleShadows)
    }
    const nr = 0,
      Sr = 1,
      Er = 2,
      Br = 4,
      Nr = "shaderPack:failedToCompile";
    class Ur extends Error {
      constructor(rr) {
        super(`the shader pack can't run in this game: ${rr}`), this.messageKey = rr, this.name = "ShaderPackJoinError"
      }
    }
    const zr = "strict";

    function Dr(rr) {
      var Wr;
      return null !== (Wr = rr.harnessPolicy) && void 0 !== Wr ? Wr : zr
    }
    class pr {
      constructor(rr) {
        this.deps = rr, this.pagePack = void 0, this.loaded = null, this.policy = zr, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = rr.load().catch((Wr => (rr.warn("the shader pack could not load: the game draws without it", Wr), {
          status: "none"
        }))).then((async rr => (this.loaded = rr, "active" === rr.status && (this.handOverToPreviews(rr.pack, Dr(rr)), this.policy = await this.homePolicy(rr), this.handOver()), rr)))
      }
      async join(rr) {
        this.leave();
        const Wr = this.game,
          [or, xr] = await Promise.all([this.pagePack, this.policyOf(rr)]);
        if (Wr !== this.game || "none" === or.status) return null;
        const Vr = "active" === or.status ? or.pack.variants : or.variants,
          Zr = (0, mr.r)(Vr, xr);
        if (Zr && "active" === or.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Zr) {
          const rr = this.cantRun(or, xr);
          if (null !== rr) return rr
        } else if ("blocked" === or.status || null === this.deps.core) return null;
        return this.policy = xr, this.handOver(), Zr && this.refused ? Nr : (this.joined = !0, this.offInThisGame = !Zr, null)
      }
      async joinWithoutGame() {
        this.leave();
        const rr = await this.pagePack;
        if ("active" !== rr.status) return;
        const Wr = Dr(rr);
        Wr !== this.policy && (this.policy = Wr, this.handOver())
      }
      async replay(rr) {
        const Wr = this.join(rr);
        this.replayGame = this.game;
        const or = await Wr;
        null === or ? this.playable() : this.deps.failInGame(or, !1)
      }
      cantRun(rr, Wr) {
        const {
          core: or,
          noWebGpu: mr
        } = this.deps;
        if ("blocked" === rr.status) {
          return "shaderPack:failedUnchecked" === rr.messageKey && null === or && mr.noAdapter ? mr.messageKey : rr.messageKey
        }
        return this.refused || this.failedPolicies.has(Wr) ? Nr : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var rr;
        return this.runsInJoinedGame() && "active" === (null === (rr = this.loaded) || void 0 === rr ? void 0 : rr.status) ? function(rr, Wr) {
          const or = rr.filter((rr => (0, mr.r)([rr], Wr))),
            xr = rr => or.some((Wr => Wr[rr]));
          return {
            sceneDepth: xr("sceneDepth"),
            sunShadow: xr("sunShadow"),
            airShadow: xr("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Nr);
          else {
            null !== this.couldntRun ? this.notify(Vr.e, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [rr, Wr] of this.fallbackPolicies) Wr.has(this.policy) && this.notifyFallback(rr)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(rr) {
        for (const {
            code: Wr,
            detail: or
          }
          of rr) {
          if (Wr !== Zr.m.RenderShaderPackNotRun) continue;
          const rr = 255 & or;
          switch (rr) {
            case nr:
              this.refused = !0, this.failed();
              break;
            case Sr:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Er:
            case Br: {
              const Wr = rr === Br ? "sky" : "model";
              let or = this.fallbackPolicies.get(Wr);
              or || (or = new Set, this.fallbackPolicies.set(Wr, or)), or.add(this.policy), this.playing && this.notifyFallback(Wr);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Nr) : this.failedWhileJoining = !0)
      }
      fail(rr) {
        const Wr = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(rr, Wr)
      }
      notifyFallback(rr) {
        this.notified.has(rr) || (this.notified.add(rr), this.notify(Vr.i[rr].notice))
      }
      notify(rr, Wr) {
        const or = this.game;
        this.deps.notify(rr, (() => or === this.game && this.joined), Wr)
      }
      handOver() {
        var rr;
        const {
          core: Wr
        } = this.deps;
        null !== Wr && "active" === (null === (rr = this.loaded) || void 0 === rr ? void 0 : rr.status) && (Xr(Wr, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(rr, Wr) {
        const {
          previews: or
        } = this.deps;
        null !== or && Xr(or, {
          ...rr,
          policy: Wr
        })
      }
      homePolicy(rr) {
        const Wr = this.deps.likelyGame();
        return null !== rr.harnessPolicy || null === Wr ? Promise.resolve(Dr(rr)) : this.policyOf(Wr)
      }
      policyOf(rr) {
        return this.deps.policyOf(rr).catch((rr => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", rr), zr)))
      }
    }
    const Kr = "wasmShaderPackNotice";
    let Lr = !1;

    function lr(rr, Wr, mr, Zr) {
      return Promise.resolve().then((() => or(5227))).then((Wr => {
        let {
          noteShaderPackPresetRenderer: or
        } = Wr;
        or((() => Promise.resolve(null !== rr)))
      })).catch((rr => {
        Zr("the shader pack preset test could not load", rr)
      })), Lr || (Lr = !0, xr.l.subscribe(Kr, (rr => {
        let {
          translationKey: Wr,
          stillCurrent: or,
          reasonKey: mr
        } = rr;
        or() && xr.l.Un("chat", (0, Vr.m)(Wr, mr))
      }))), new pr({
        load: Qr,
        policyOf: Fr,
        likelyGame: dr.i,
        core: rr,
        previews: Wr,
        noWebGpu: mr,
        notify: (rr, Wr, or) => {
          const mr = {
            translationKey: rr,
            stillCurrent: Wr,
            reasonKey: or
          };
          xr.l.Un(Kr, mr, !0)
        },
        failInGame: (rr, Wr) => {
          Wr && or.e(289).then((() => or(42062))).then((rr => {
            let {
              reportShaderPackFailedInGame: Wr
            } = rr;
            Wr()
          })).catch((rr => {
            Zr("the shader pack's failure could not be reported", rr)
          })), xr.l.Un(Vr.f, rr)
        },
        warn: Zr
      })
    }
    async function Qr() {
      const [{
        shaderPackPage: rr,
        harnessShaderPackMode: Wr
      }, {
        shaderPackTextures: mr
      }] = await Promise.all([Promise.resolve().then((() => or(5189))), Promise.resolve().then((() => or(5236)))]), xr = await rr.load();
      return "active" !== xr.status ? xr : {
        status: "active",
        pack: {
          variants: xr.pack.variants,
          layers: mr().layers,
          keepCircleShadows: xr.pack.keepCircleShadows
        },
        harnessPolicy: Wr()
      }
    }
    async function Fr(rr) {
      var Wr;
      const [{
        shaderPackPage: mr,
        harnessShaderPackMode: xr
      }, {
        getShaderPackPolicy: Vr
      }] = await Promise.all([Promise.resolve().then((() => or(5189))), or.e(124).then((() => or(52845)))]);
      return await mr.load(), null !== (Wr = xr()) && void 0 !== Wr ? Wr : Vr(rr)
    }
  },
  39946: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      d: () => Ur,
      g: () => Rr,
      i: () => gr,
      m: () => Xr,
      q: () => Sr
    });
    var mr = or(39610),
      xr = or(39955);
    const Vr = "atlas:",
      Zr = 3e4;
    class dr extends Error {
      constructor(rr, Wr) {
        super(`fetching ${rr} answered HTTP ${Wr}`), this.url = rr, this.status = Wr, this.name = "TerrainTextureFetchError"
      }
    }

    function Rr(rr) {
      if (!rr.startsWith(Vr)) return null;
      const Wr = Number(rr.slice(Vr.length));
      return Number.isInteger(Wr) && Wr >= 0 ? Wr : null
    }
    async function gr() {
      const rr = await or.e(10).then((() => or(37635)));
      return {
        atlasSheets: rr.blockAtlasUrls,
        texture: Wr => {
          var or, mr, Vr;
          return null !== (or = null !== (mr = null !== (Vr = rr.animatedBlockTextures[Wr]) && void 0 !== Vr ? Vr : rr.rotatedBlockTextures[Wr]) && void 0 !== mr ? mr : xr.d[Wr]) && void 0 !== or ? or : null
        }
      }
    }
    async function Xr(rr) {
      const Wr = new AbortController,
        or = setTimeout((() => {
          Wr.abort(new DOMException(`${rr} took over ${Zr} ms`, "TimeoutError"))
        }), Zr);
      let mr;
      try {
        const or = await fetch(rr, {
          signal: Wr.signal
        });
        if (!or.ok) throw new dr(rr, or.status);
        mr = await or.blob()
      } finally {
        clearTimeout(or)
      }
      const xr = await createImageBitmap(mr, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return Sr(xr)
      } finally {
        xr.close()
      }
    }
    const nr = 8192;

    function Sr(rr) {
      const {
        width: Wr,
        height: or
      } = rr, xr = Math.max(1, Math.min(or, nr)), Vr = (0, mr.e)(Wr, xr, {
        willReadFrequently: !0
      });
      if (!Vr) throw new Error("no 2D context to read the texture back");
      Vr.globalCompositeOperation = "copy";
      const Zr = new Uint8Array(Wr * or * 4);
      for (let mr = 0; mr < or; mr += xr) {
        const dr = Math.min(xr, or - mr);
        Vr.drawImage(rr, 0, mr, Wr, dr, 0, 0, Wr, dr), Zr.set(Vr.getImageData(0, 0, Wr, dr).data, mr * Wr * 4)
      }
      return {
        width: Wr,
        height: or,
        pixels: Zr
      }
    }
    async function Er(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xr;
      const mr = [],
        xr = await Promise.all(rr.map((async rr => {
          var xr, Zr;
          const dr = null !== (xr = null === (Zr = Wr.decoded) || void 0 === Zr ? void 0 : Zr.call(Wr, rr)) && void 0 !== xr ? xr : null,
            gr = null === dr ? function(rr, Wr) {
              if (rr.startsWith(Vr)) {
                var or;
                const mr = Rr(rr);
                return null === mr ? null : null !== (or = Wr.atlasSheets[mr]) && void 0 !== or ? or : null
              }
              return Wr.texture(rr)
            }(rr, Wr) : null,
            Xr = null !== dr && void 0 !== dr ? dr : null === gr ? null : or(gr);
          if (null === Xr) return mr.push({
            name: rr,
            url: gr,
            error: new Error(`no URL for terrain texture ${rr}`)
          }), null;
          try {
            const Wr = await Xr;
            if (Wr.pixels.byteLength !== Wr.width * Wr.height * 4) throw new Error(`decoded ${Wr.pixels.byteLength} bytes for ${Wr.width}x${Wr.height} texels`);
            return {
              name: rr,
              texture: Wr
            }
          } catch (nr) {
            return mr.push({
              name: rr,
              url: gr,
              error: nr
            }), null
          }
        }))),
        Zr = xr.filter((rr => null !== rr)),
        dr = new Uint32Array(2 * Zr.length);
      Zr.forEach(((rr, Wr) => {
        let {
          texture: or
        } = rr;
        dr[2 * Wr] = or.width, dr[2 * Wr + 1] = or.height
      }));
      return {
        handOver: {
          names: Zr.map((rr => {
            let {
              name: Wr
            } = rr;
            return Wr
          })),
          textures: Zr.map((rr => {
            let {
              texture: Wr
            } = rr;
            return Wr.pixels
          })),
          sizes: dr
        },
        failures: mr
      }
    }
    const Br = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Nr() {}
    class Ur {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Br,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = rr, this.retryMs = Wr, this.keepBelow = or, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gr,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const mr = ++this.started,
          xr = {
            decode: or.decode,
            wholeAtlas: or.wholeAtlas
          };
        return this.loadAndHandOver(Wr, xr, rr, (() => {
          var rr;
          return mr < this.landed || !1 === (null === (rr = or.wanted) || void 0 === rr ? void 0 : rr.call(or))
        }), {
          onTaken: (rr, or) => {
            this.landed = mr, this.current = {
              mine: mr,
              sources: Wr,
              load: xr,
              pn: rr,
              failed: or
            }
          }
        })
      }
      restore(rr) {
        var Wr;
        const or = this.current;
        if (null === or) return Promise.resolve(null);
        if ((null === (Wr = this.restoring) || void 0 === Wr ? void 0 : Wr.mine) === or.mine) return this.restoring.done;
        const mr = {
          mine: or.mine,
          done: this.restoreLanded(or, rr).finally((() => {
            this.restoring === mr && (this.restoring = null)
          }))
        };
        return this.restoring = mr, mr.done
      }
      async restoreLanded(rr, Wr) {
        const or = () => this.landed !== rr.mine,
          {
            pn: mr
          } = rr;
        if (null !== mr) return this.stopped() ? null : this.core.setTerrainTextures(mr.names, mr.textures, mr.sizes);
        let xr = Wr;
        for (let Vr = 0;; Vr++) {
          const Wr = this.retryMs.at(Vr),
            mr = {
              allOrNothingExcept: void 0 === Wr ? void 0 : rr.failed
            },
            Zr = await this.loadAndHandOver(rr.sources, rr.load, xr, or, mr);
          if (!1 !== Zr || void 0 === Wr || this.stopped()) return Zr;
          if (xr = Nr, await new Promise((rr => {
              setTimeout(rr, Wr)
            })), or()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Vr = this.core.terrainTextureNames();
        var Zr;
        if (0 === Vr.length) return null === (Zr = xr.onTaken) || void 0 === Zr || Zr.call(xr, null, new Set), !0;
        let dr, gr;
        try {
          dr = await rr(), gr = await Er(Vr, dr, Wr.decode)
        } catch (Ur) {
          return mr() ? null : (or({
            name: null,
            url: null,
            error: Ur
          }), !1)
        }
        if (mr() || this.stopped()) return null;
        for (const Rr of gr.failures) or(Rr);
        const Xr = xr.allOrNothingExcept;
        if (void 0 !== Xr && gr.failures.some((rr => {
            let {
              name: Wr
            } = rr;
            return null === Wr || !Xr.has(Wr)
          })) || !0 === Wr.wholeAtlas && gr.failures.some((rr => {
            let {
              name: Wr
            } = rr;
            return null === Wr || null !== Rr(Wr)
          }))) return !1;
        const {
          handOver: nr
        } = gr, Sr = function(rr) {
          return rr.textures.reduce(((rr, Wr) => rr + Wr.byteLength), 0)
        }(nr) < this.keepBelow, Br = this.core.setTerrainTextures(nr.names, nr.textures, nr.sizes, Sr ? void 0 : () => {
          !async function(rr, Wr) {
            await Wr;
            for (const {
                buffer: mr
              }
              of rr) {
              const rr = mr;
              var or;
              if (!rr.detached) null === (or = rr.transfer) || void 0 === or || or.call(rr, 0)
            }
          }(nr.textures, dr.heldUntil)
        });
        if (Br) {
          var Nr;
          const rr = new Set(gr.failures.flatMap((rr => {
            let {
              name: Wr
            } = rr;
            return null === Wr ? [] : [Wr]
          })));
          null === (Nr = xr.onTaken) || void 0 === Nr || Nr.call(xr, Sr ? nr : null, rr)
        }
        return Br
      }
    }
  },
  39957: (rr, Wr, or) => {
    function mr(rr) {
      return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
    }
    or.d(Wr, {
      b: () => xr,
      f: () => Rr,
      g: () => Xr,
      h: () => dr,
      j: () => Zr,
      m: () => gr,
      n: () => mr,
      o: () => Vr
    });
    const xr = "https://discord.gg/playbloxd";

    function Vr(rr, Wr) {
      return "download" === rr ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === rr || "noContext" === rr || "graphicsLost" === rr ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${rr}Title`,
        help: `wasmUnsupported:${rr}Help${Wr?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Wr ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Wr ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === rr ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Zr(rr, Wr) {
      return {
        ...Vr(rr, Wr),
        help: Wr ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${rr}StillHelp`
      }
    }

    function dr(rr) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${rr}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function Rr(rr, Wr) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Wr ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: rr.code
        },
        discordLink: Wr,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function gr() {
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

    function Xr(rr, Wr, or) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: or ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: rr.reason
        },
        discordLink: null === rr.name,
        confirm: Wr ? "general:reconnect" : rr.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  37311: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      f: () => nr,
      h: () => Xr
    });
    var mr = or(899),
      xr = or(103),
      Vr = or(756),
      Zr = or(991);
    const dr = new Set(["mali_bifrost"]);

    function Rr() {
      return !1
    }

    function gr() {
      if (Zr.d) return;
      const rr = (0, xr.pageOperatingSystem)();
      if ("android" !== rr && "windows" !== rr) return;
      if ("windows" === rr) {
        if ((0, Zr.b)("webgl_default")) return;
        return rr => "qualcomm" === (0, xr.normaliseGpuVendor)((0, Vr.d)(rr).vendor)
      }
      const Wr = (0, mr.q)();
      return null !== Wr && dr.has(Wr) ? (0, Zr.b)("bifrost_webgl2") ? void 0 : rr => (0, mr.n)((0, Vr.d)(rr).vendor, Wr) : (0, Zr.b)("webgl_default") ? void 0 : Rr
    }

    function Xr(rr, Wr) {
      if ("override" === rr) return () => !0;
      const or = Wr();
      return "setting" === rr && or === Rr ? void 0 : or
    }
    async function nr() {
      try {
        const rr = gr(),
          Wr = navigator.gpu;
        if (void 0 === rr || rr === Rr || void 0 === Wr) return !1;
        const or = await (0, Vr.q)(Wr, {
          seed: !1,
          compatibility: rr
        });
        return "string" !== typeof or && or.compatibility && !(0, Vr.j)(or.adapter)
      } catch (rr) {
        return console.error("WebGPU compatibility-mode adapter request failed.", rr), !1
      }
    }
  },
  39828: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      d: () => gr
    });
    var mr = or(103),
      xr = or(6194);
    const Vr = "webgpuPipeline";

    function Zr(rr) {
      return rr.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let dr = null;

    function Rr() {
      if (null === dr) try {
        rr = (0, mr.getBrowserName)(), Wr = (0, mr.getBrowserVersion)(), or = (0, mr.getOperatingSystem)(), xr = (0, mr.getOperatingSystemVersion)(), dr = `${rr.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Wr?"unknown":Zr(Wr)}-${or}${void 0===xr?"":`_${Zr(xr)}`}`
      } catch (Vr) {
        console.warn("The user agent couldn't be read for its browser code", Vr), dr = "unknown"
      }
      var rr, Wr, or, xr;
      return dr
    }

    function gr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Wr = `WGPU-${Rr()}`,
        mr = (rr, mr) => {
          const {
            reason: Zr,
            message: dr
          } = mr, Rr = String(dr);
          if ((0, xr.s)(Zr, Rr)) return;
          const gr = {
            pipeline: null !== rr && void 0 !== rr ? rr : "",
            reason: String(Zr),
            browserMessage: Rr
          };
          Promise.resolve().then((() => or(39816))).then((rr => {
            let {
              reportCrash: or
            } = rr;
            or({
              kind: "coreError",
              code: Wr,
              site: Vr,
              fatal: !1,
              message: `${gr.pipeline} ${gr.reason}: ${gr.browserMessage}`,
              details: gr,
              error: mr
            })
          })).catch((rr => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", rr)
          }))
        },
        Zr = rr.createRenderPipelineAsync;
      rr.createRenderPipelineAsync = function(rr) {
        return Zr.call(this, rr).catch((Wr => {
          throw mr(rr.label, Wr), Wr
        }))
      };
      const dr = rr.createComputePipelineAsync;
      rr.createComputePipelineAsync = function(rr) {
        return dr.call(this, rr).catch((Wr => {
          throw mr(rr.label, Wr), Wr
        }))
      }
    }
  },
  39766: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      g: () => Rr
    });
    var mr = or(765);
    let xr = !1;

    function Vr() {
      let rr = null;
      try {
        return rr = document.createElement("canvas").getContext("webgl2"), null !== rr
      } catch {
        return !1
      } finally {
        try {
          var Wr, or;
          null === (Wr = rr) || void 0 === Wr || null === (or = Wr.getExtension("WEBGL_lose_context")) || void 0 === or || or.loseContext()
        } catch {}
      }
    }

    function Zr() {
      "hidden" === document.visibilityState && (xr = !1, document.removeEventListener("visibilitychange", Zr))
    }

    function dr() {
      xr || "visible" !== document.visibilityState || !(0, mr.q)() && !Vr() || (xr = !0, document.addEventListener("visibilitychange", Zr))
    }

    function Rr() {
      return xr || Vr()
    }
  },
  8845: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Ar,
      c: () => fr,
      f: () => Fr,
      j: () => Qr
    });
    var mr = or(8851);
    const xr = 8,
      Vr = 3,
      Zr = 1,
      dr = 2,
      Rr = 4,
      gr = 8,
      Xr = 16,
      nr = 32,
      Sr = 64,
      Er = 128,
      Br = 256,
      Nr = 512,
      Ur = 1024,
      zr = 2048,
      Dr = 16384,
      pr = 32768,
      Kr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", mr.l, mr.k];

    function Lr(rr) {
      if (!rr) return 0;
      const Wr = Kr.indexOf(rr);
      if (Wr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
      return Wr
    }

    function lr(rr) {
      if (0 === rr) return null;
      const Wr = Kr[rr];
      if (void 0 === Wr) throw new Error(`${rr} is not a shader pack hook function id`);
      return Wr
    }

    function Qr(rr) {
      const Wr = mr.c.length;
      return {
        strict: rr >= Wr,
        program: mr.c[rr % Wr]
      }
    }

    function Fr(rr) {
      return Number(rr.strict) * mr.c.length + mr.c.indexOf(rr.program)
    }

    function ar(rr) {
      return "" === rr ? [] : rr.split(" ")
    }

    function Cr(rr) {
      if (null === rr) return 0;
      if (rr === mr.l) return Br;
      if (rr === mr.k) return Nr;
      throw new Error(`"${rr}" is not what bloxdSky calls`)
    }

    function Ar(rr) {
      const Wr = {
        variantFlags: new Uint16Array(xr),
        hooks: new Uint8Array(xr * Vr),
        moduleCodes: Array(xr).fill(""),
        reads: Array(2 * xr).fill("")
      };
      for (const or of rr) {
        const rr = Fr(or.key),
          mr = (rr, Wr) => null === or.hooks.surface || or.reads.fragment.includes(rr) ? 0 : Wr;
        Wr.variantFlags[rr] = (or.sceneDepth ? Zr : 0) | (or.movesVertices ? dr : 0) | (or.sunShadow ? Rr : 0) | (or.airShadow ? gr : 0) | (or.discards ? Xr : 0) | mr("localPosition", nr) | mr("enchantSpeed", Sr) | mr("enchantTier", Er) | Cr(or.sky) | (or.noise ? Ur : 0) | (or.stars ? zr : 0) | (or.texel ? Dr : 0) | (or.skyCells ? pr : 0), Wr.hooks[rr * Vr] = Lr(or.hooks.vertex), Wr.hooks[rr * Vr + 1] = Lr(or.hooks.surface), Wr.hooks[rr * Vr + 2] = Lr(or.hooks.light), Wr.moduleCodes[rr] = or.moduleCode, Wr.reads[2 * rr] = or.reads.vertex.join(" "), Wr.reads[2 * rr + 1] = or.reads.fragment.join(" ")
      }
      if (rr.some((rr => void 0 !== rr.retryModuleCode))) {
        const or = Array(xr).fill("");
        for (const Wr of rr) or[Fr(Wr.key)] = Wr.retryModuleCode ?? "";
        Wr.moduleCodes.push(...or)
      }
      return Wr
    }

    function fr(rr) {
      const {
        hooks: Wr,
        moduleCodes: or,
        reads: nr
      } = rr;
      return Array.from(rr.variantFlags, ((rr, Sr) => {
        const Er = Sr * Vr,
          Kr = or[xr + Sr];
        return {
          key: Qr(Sr),
          hooks: {
            vertex: lr(Wr[Er]),
            surface: lr(Wr[Er + 1]),
            light: lr(Wr[Er + 2])
          },
          moduleCode: or[Sr],
          sceneDepth: 0 !== (rr & Zr),
          sunShadow: 0 !== (rr & Rr),
          airShadow: 0 !== (rr & gr),
          movesVertices: 0 !== (rr & dr),
          discards: 0 !== (rr & Xr),
          sky: 0 !== (rr & Br) ? mr.l : 0 !== (rr & Nr) ? mr.k : null,
          noise: 0 !== (rr & Ur),
          stars: 0 !== (rr & zr),
          texel: 0 !== (rr & Dr),
          skyCells: 0 !== (rr & pr),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(or[Sr]),
          reads: {
            vertex: ar(nr[2 * Sr]),
            fragment: ar(nr[2 * Sr + 1])
          },
          ...Kr ? {
            retryModuleCode: Kr
          } : {}
        }
      }))
    }
  },
  39920: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Rr,
      B: () => Zr,
      D: () => pr,
      E: () => Ur,
      H: () => zr,
      I: () => Dr,
      c: () => xr,
      d: () => mr,
      g: () => Nr,
      h: () => Er,
      k: () => Kr,
      o: () => Xr,
      s: () => nr,
      t: () => Vr,
      v: () => gr,
      y: () => dr
    });
    const mr = 3,
      xr = 0,
      Vr = 1,
      Zr = 2,
      dr = {
        uniform: 3,
        HS: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Rr = 10,
      gr = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Xr = {
        texture: 14,
        sampler: 15
      },
      nr = 256,
      Sr = "BloxdPackInputs",
      Er = "bloxdPackInputs",
      Br = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      Nr = 80;

    function Ur() {
      const rr = Br.map((rr => {
          let {
            name: Wr,
            type: or
          } = rr;
          return `    ${Wr}: ${or},\n`
        })).join(""),
        Wr = `@group(${mr})`,
        or = Xr;
      return `struct ${Sr} {\n${rr}}\n${Wr} @binding(${xr}) var<uniform> ${Er}: ${Sr};\n${Wr} @binding(${or.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Wr} @binding(${or.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function zr() {
      const rr = new Uint8Array(nr * nr * 4);
      for (let Wr = 0; Wr < rr.length; Wr++) {
        let or = Wr ^ Wr >>> 16;
        or = Math.imul(or, 2146121005), or ^= or >>> 15, or = Math.imul(or, 2221713035), rr[Wr] = (or ^ or >>> 16) >>> 24
      }
      return rr
    }

    function Dr(rr, Wr) {
      const or = new DataView(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Nr),
        [mr, xr, Vr, Zr, dr, Rr] = Br;
      or.setFloat32(mr.offset, Wr.seconds, !0), or.setUint32(xr.offset, Wr.lit ? 1 : 0, !0);
      for (let gr = 0; gr < 3; gr++) or.setInt32(Vr.offset + 4 * gr, Wr.renderOffset[gr], !0), or.setFloat32(Zr.offset + 4 * gr, Wr.sunDirection[gr], !0), or.setFloat32(dr.offset + 4 * gr, Wr.eyePosition[gr], !0), or.setFloat32(Rr.offset + 4 * gr, Wr.shadowDirection[gr], !0)
    }

    function pr(rr) {
      const Wr = new Uint32Array(Math.max(1, rr.length));
      return rr.forEach(((rr, or) => {
        let {
          id: mr,
          rotation: xr
        } = rr;
        Wr[or] = 65535 & mr | (3 & xr) << 16
      })), Wr
    }
    const Kr = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8851: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr,
      g: () => Vr,
      k: () => Zr,
      l: () => xr,
      o: () => gr,
      r: () => Xr,
      s: () => dr,
      v: () => Rr
    });
    const mr = ["terrain", "liquid", "model", "sky"],
      xr = "bloxdSkyLight",
      Vr = "bloxdSky",
      Zr = "bloxdDefaultSkyLight";

    function dr() {
      const rr = [];
      for (const Wr of [!1, !0])
        for (const or of mr) rr.push({
          strict: Wr,
          program: or
        });
      return rr
    }

    function Rr(rr) {
      return `${rr.strict?"strict":"allow"}.${rr.program}`
    }

    function gr(rr) {
      return !rr.hooks.vertex && !rr.hooks.surface && !rr.hooks.light
    }

    function Xr(rr, Wr) {
      return "off" !== Wr && (null === rr || rr.some((rr => rr.key.strict === ("strict" === Wr) && !gr(rr))))
    }
  },
  39962: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr,
      e: () => Vr,
      h: () => Rr,
      i: () => Zr,
      m: () => xr
    });
    const mr = /^alloc_failed (\d+) bytes$/;

    function xr(rr, Wr) {
      return Vr(rr, Wr) ? `trap=alloc_failed ${Wr} bytes` : `trap=${rr}`
    }

    function Vr(rr, Wr) {
      return "unreachable" === rr && Wr > 0
    }

    function Zr(rr, Wr, or) {
      const mr = function(rr) {
        return rr instanceof WebAssembly.RuntimeError ? /unreachable/i.test(rr.message) ? "unreachable" : /out of bounds/i.test(rr.message) ? "out_of_bounds" : "runtime_error" : (rr instanceof RangeError || rr instanceof Error && "InternalError" === rr.name) && /call stack|recursion/i.test(rr.message) ? "stack_overflow" : "js_error"
      }(rr);
      if ("unreachable" !== mr) return {
        kind: mr,
        panic: null,
        refusedBytes: 0
      };
      const xr = Wr(),
        Vr = or();
      return {
        kind: mr,
        panic: Vr > 0 ? null : xr,
        refusedBytes: Vr
      }
    }
    const dr = 300;

    function Rr(rr) {
      return rr.replace(/\s*\n\s*/g, " / ").slice(0, dr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);