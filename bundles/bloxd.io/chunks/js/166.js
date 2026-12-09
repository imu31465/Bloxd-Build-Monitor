export const id = 166;
export const ids = [166];
export const modules = {
  36908: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => Re
    });
    var le = je(909),
      Me = je(795),
      ae = je(36913);

    function Re() {
      var ee, Qe, je;
      return null !== (ee = (0, le.l)(null !== (Qe = null === (je = (0, Me.h)()) || void 0 === je ? void 0 : je.renderer) && void 0 !== Qe ? Qe : null, (0, Me.g)())) && void 0 !== ee ? ee : "unknown"
    }

    function ne(ee, Qe, je, le, Me) {
      const Re = null === Qe ? "untimed" : `${Math.round(Qe)} ms`;
      return `frames stalled, ${je}, gpu ${(0,ae.e)(Me)}, blocking ${Re}, drawn ${Math.round(ee)} ms apart, timers ${le.timers}, timer gap ${Math.round(le.longestGapMs)} ms`
    }
  },
  39749: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye
    });
    var le = je(11305),
      Me = je(8515),
      ae = je(39754);
    const Re = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      ne = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Ye(ee, Qe) {
      if (ee instanceof Me.h) return {
        at: Re[Qe],
        code: 0
      };
      const je = (0, le.h)(ee),
        Ye = "number" === typeof je ? je : 0;
      return null !== (0, ae.f)(Ye).name ? {
        at: "refused",
        code: Ye
      } : {
        at: ne[Qe],
        code: Ye
      }
    }
  },
  11305: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => Ye,
      h: () => Re,
      l: () => oe,
      n: () => Ke,
      r: () => Ae,
      t: () => ie
    });
    var le = je(862),
      Me = je(6265);

    function ae(ee) {
      return Re(ee) === le.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Re(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }
    const ne = new Set([le.e.failedConnectionArgs.code, le.e.failedConnectionArgs2.code, le.e.failedConnectionArgs4.code, le.e.failedConnectionArgs5.code]);

    function Ye(ee) {
      return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && ne.has(ee.code)
    }
    let re = 0;

    function oe() {
      return re++, 1 === re ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ke(ee) {
      var Qe;
      return null !== (Qe = Object.keys(Me.c).find((Qe => Me.c[Qe] === ee))) && void 0 !== Qe ? Qe : null
    }

    function ie(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ae = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36913: (ee, Qe, je) => {
    function le(ee) {
      return String(ee).replace(/\d/g, (ee => String.fromCharCode(97 + Number(ee))))
    }
    je.d(Qe, {
      e: () => le
    })
  },
  39754: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => re,
      j: () => ne,
      l: () => ae
    });
    var le = je(862),
      Me = je(3062);

    function ae(ee) {
      const Qe = ee.endsWith(le.o);
      return {
        text: (Qe ? ee.slice(0, -le.o.length) : ee) || null,
        dropsCache: Qe
      }
    }
    const Re = "Either your internet isn't working or this is a bug.";

    function ne(ee, Qe) {
      const je = re(ee);
      return null !== je.name && "" === le.e[je.name].text && null !== Qe ? Qe : je.reason
    }
    const Ye = "You were removed from the game.";

    function re(ee) {
      var Qe;
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ae = null !== (Qe = Object.keys(le.e).find((Qe => le.e[Qe].code === ee))) && void 0 !== Qe ? Qe : null;
      if (null === ae) return {
        code: ee,
        name: ae,
        reason: null !== je && void 0 !== je ? je : `${Re}\nCode: ${ee}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: ne,
        canReconnect: re = !1
      } = le.e[ae], oe = ee === le.e.outdatedVersion.code || ee === le.e.loadRecaptchaError.code;
      return {
        code: ee,
        name: ae,
        reason: "" !== ne ? ne : null !== je && void 0 !== je ? je : ee === le.e.gameOrPluginKick.code ? Ye : `Code: ${ee}`,
        canReconnect: re,
        automaticallyReconnect: (0, Me.o)(ee),
        requiresRefresh: oe
      }
    }
  },
  39696: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      g: () => oe,
      k: () => Re,
      l: () => Me,
      n: () => ne,
      p: () => re
    });
    class le extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Me(ee) {
      return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
    }
    const ae = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Re(ee) {
      var Qe;
      return ee instanceof WebAssembly.RuntimeError || ee instanceof le || Me(ee) && ae.test(null !== (Qe = ee.stack) && void 0 !== Qe ? Qe : "")
    }

    function ne(ee, Qe) {
      if (Re(ee)) throw ee;
      console.error(Qe, ee)
    }

    function Ye(ee, Qe, je, Me, ae) {
      if (Qe % Me !== 0 || Qe + je > ee.byteLength) throw new le(`${ae}: ${je} bytes at ${Qe}, ${Me}-aligned, outside ${ee.byteLength} bytes of memory`)
    }

    function re(ee, Qe, je, le, Me) {
      return 0 === je ? null : (Ye(Qe, je, le * ee.BYTES_PER_ELEMENT, ee.BYTES_PER_ELEMENT, Me), new ee(Qe, je, le))
    }

    function oe(ee, Qe, je, le, Me) {
      return 0 === Qe ? null : (Ye(ee, Qe, je, le, Me), new DataView(ee, Qe, je))
    }
  },
  39589: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => TQ,
      g: () => WQ,
      h: () => FQ,
      j: () => zQ,
      m: () => vQ,
      q: () => SQ,
      u: () => BQ,
      y: () => tQ,
      B: () => JQ,
      E: () => YQ,
      H: () => oQ,
      I: () => MQ,
      L: () => wQ,
      P: () => AQ,
      T: () => KQ,
      V: () => NQ,
      X: () => PQ,
      $: () => LQ,
      bb: () => fQ,
      fb: () => iQ,
      jb: () => mQ,
      kb: () => ye,
      ob: () => hQ,
      sb: () => gQ,
      zb: () => He,
      vb: () => Ie
    });
    var le = je(439),
      Me = je(907),
      ae = je(909),
      Re = je(20),
      ne = je(4462),
      Ye = je(1065),
      re = je(6140),
      oe = je(4970),
      Ke = je(4993),
      ie = je(117),
      Ae = je(799),
      we = je(991),
      fe = je(42),
      Ne = je(988),
      Pe = je(788),
      me = je(1009),
      pe = je(1103),
      ce = je(963),
      ve = je(976),
      Se = je(795),
      he = je(791),
      Ge = je(6839),
      Fe = je(39593),
      ge = je(1162),
      te = je(39601);
    const Be = 1e4;
    class ze {
      constructor(ee) {
        var Qe, je;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ee => {
          var Qe;
          ee.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Qe = this.wake) || void 0 === Qe || Qe.call(this)
        }, this.onRestored = () => {
          var ee;
          this.restoredSeen = !0, null === (ee = this.wake) || void 0 === ee || ee.call(this)
        };
        const le = ee;
        this.target = "function" === typeof(null === le || void 0 === le ? void 0 : le.addEventListener) && "function" === typeof le.removeEventListener ? le : null, null === (Qe = this.target) || void 0 === Qe || Qe.addEventListener("webglcontextlost", this.onLost), null === (je = this.target) || void 0 === je || je.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const ee = Date.now();
        return new Promise((Qe => {
          let je = null;
          const le = ee => {
              this.wake = null, null !== je && clearTimeout(je), Qe(ee)
            },
            Me = () => {
              if (this.restoredSeen) return void le("restored");
              null !== je && clearTimeout(je);
              const Qe = Date.now() - ee,
                ae = this.lossSeen ? Be : 1e3;
              Qe >= ae ? le(this.lossSeen ? "not_restored" : "no_loss_event") : je = setTimeout(Me, ae - Qe)
            };
          this.wake = Me, Me()
        }))
      }
      stop() {
        var ee, Qe;
        this.wake = null, null === (ee = this.target) || void 0 === ee || ee.removeEventListener("webglcontextlost", this.onLost), null === (Qe = this.target) || void 0 === Qe || Qe.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
    var Le = je(39608),
      Te = je(37031),
      Ue = je(39614),
      qe = je(39622);
    const Je = "bloxd-webgpuOffAfterLoss",
      We = "context:webgl",
      Ce = "probe:threw";

    function ye(ee) {
      return ee.includes("Web page caused context loss and was blocked")
    }

    function Ie() {
      const ee = document.createElement("canvas");
      let Qe = "";
      ee.addEventListener("webglcontextcreationerror", (ee => {
        Qe = ee.statusMessage
      }));
      try {
        var je, le;
        null === (je = ee.getContext("webgl")) || void 0 === je || null === (le = je.getExtension("WEBGL_lose_context")) || void 0 === le || le.loseContext()
      } catch (Me) {
        return String(Me)
      }
      return Qe
    }

    function He(ee) {
      let Qe;
      try {
        Qe = ee.getContext("webgl", {
          powerPreference: Se.b
        })
      } catch {
        Qe = null
      }
      if (null === Qe) return null;
      let je = null;
      try {
        const ee = Qe.getParameter(Qe.MAX_TEXTURE_SIZE);
        je = "number" === typeof ee && ee > 0 ? ee : null
      } catch {
        je = null
      }
      try {
        var le;
        null === (le = Qe.getExtension("WEBGL_lose_context")) || void 0 === le || le.loseContext()
      } catch {}
      return je
    }
    const se = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function be() {
      return "ios" === (0, ie.getOperatingSystem)() ? "ios" : "other"
    }
    const de = "mali_valhall",
      ke = "mali_bifrost",
      Oe = "adreno_6",
      Xe = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const xe = new Set(["nvidia_pre_turing"]),
      Ee = new Set(["intel_gen7_8"]),
      Ve = new Set(["intel_gen11"]);
    const ue = new Set(["powervr_rogue"]);

    function Ze(ee, Qe, je) {
      if ("android_qualcomm" === ee && Qe === Oe && "mobileAndroid" === je) return "adreno6_webgl2";
      if (!se.has(ee)) return null;
      if ("android_arm" === ee && Qe === ke) return "bifrost_webgl2";
      const le = "windows_intel_low" === ee ? Xe.get(Qe) : void 0;
      return void 0 !== le ? le : "android_arm" === ee && Qe === de && "mobileAndroid" !== je ? "webgpu_default" : "webgl_default"
    }

    function De(ee) {
      return function(ee) {
        try {
          return ee()
        } catch {
          return null
        }
      }((() => {
        var Qe, je, le, Re;
        const ne = null !== (Qe = null === (je = ee.info) || void 0 === je ? void 0 : je.vendor) && void 0 !== Qe ? Qe : "";
        return "windows" === (0, ie.getOperatingSystem)() && "" !== ne && "intel" !== (0, ie.normaliseGpuVendor)(ne) ? null : ((0, ie.seedGpuVendor)(ne), (0, pe.d)() ? "webgl_default" : Ze((0, Me.d)(), function(ee, Qe, je) {
          return je !== ke || "" !== ee && !(0, ae.m)(ee, ke) ? (0, ae.h)(ee, Qe) : ke
        }(ne, null !== (le = null === (Re = ee.info) || void 0 === Re ? void 0 : Re.architecture) && void 0 !== le ? le : "", (0, ae.q)()), Ae.siteUsed))
      }))
    }

    function eQ() {
      var ee;
      return {
        gpu: null !== (ee = navigator.gpu) && void 0 !== ee ? ee : null,
        webgl2: Ue.f,
        webgl1: () => function(ee) {
          let Qe, je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fe.e;
          try {
            Qe = ee.getContext("webgl")
          } catch {
            Qe = null
          }
          if (null === Qe) return [We];
          const le = [];
          try {
            for (const Me of je.extensions) null === Qe.getExtension(Me) && le.push(Me);
            for (const [Me, ae] of Object.entries(je.limits)) {
              const ee = Qe[Me],
                je = "number" === typeof ee ? Qe.getParameter(ee) : null;
              ("number" !== typeof je || je < ae) && le.push(`limit:${Me}`)
            }
            const ee = Qe.getShaderPrecisionFormat(Qe.VERTEX_SHADER, Qe.HIGH_FLOAT);
            (null === ee || ee.precision < je.vertexHighFloatBits) && le.push("precision:vertex_high_float")
          } catch {
            le.push(Ce)
          }
          try {
            var Me;
            null === (Me = Qe.getExtension("WEBGL_lose_context")) || void 0 === Me || Me.loseContext()
          } catch {}
          return le
        }(document.createElement("canvas")),
        webgl1First: () => jQ((() => function(ee, Qe) {
          if ("chrome_os" !== ee) return !1;
          const je = Qe();
          return null !== je && ue.has((0, ae.i)(je.vendor, je.renderer))
        }((0, ie.getOperatingSystem)(), Se.q))),
        offAfterLoss: ee => jQ((() => ee ? (0, Ne.G)() : Re.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: ve.h,
        firefox148: ce.b,
        oldIntelDriver: ee => jQ((() => (0, Pe.k)(ee))),
        intelGen9: ee => jQ((() => (0, Pe.C)(ee))),
        storeIntelGen9Verdict: ee => {
          fe.i.setItem(Pe._, ee)
        },
        gpuClassWebGlArm: De,
        storeGpuClassVerdict: ee => {
          fe.i.setItem(Pe.Y, ee)
        },
        gpuClassOnWebGl: ee => (0, me.d)(ee),
        webGlDefaultFamily: ee => {
          var Qe;
          const je = (0, ae.h)(ee.vendor, ee.architecture);
          return function(ee, Qe) {
            return Ee.has(Qe) || "chrome_os" === ee && Ve.has(Qe)
          }(null !== (Qe = (0, ie.pageOperatingSystem)()) && void 0 !== Qe ? Qe : "other", je)
        },
        storeWebGlDefaultFamilyVerdict: ee => {
          fe.i.setItem(Pe.gb, ee)
        },
        override: () => QQ(),
        claimed: () => {
          const ee = lQ((0, Ye.f)());
          return "webgpu" === ee && (0, pe.d)() ? null : ee
        },
        webGpuSetting: () => {
          if ((0, pe.d)()) return null;
          const ee = fe.i.getItem(le.lc);
          return "boolean" === typeof ee ? ee : null
        },
        heldBack: () => me.f,
        storeHoldbackSpared: ee => {
          fe.i.setItem(Pe.T, ee)
        },
        intelGen9OnWebGl: () => me.j,
        Uw: () => jQ((() => (0, Ke.e)(ie.featureFlags.settings.canUseShaderPacks))),
        windows: () => jQ((() => "windows" === (0, ie.getOperatingSystem)())),
        defaultCompatibility: Te.b
      }
    }

    function QQ() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, ne.v)("render") && "webgl1" === (0, ne.r)("renderer")) return "webgl1";
      const Qe = [() => new URLSearchParams(window.location.search).get(oe.b), () => fe.i.getItem(oe.e), () => {
        const Qe = localStorage.getItem(Je);
        return null !== Qe && ee && localStorage.removeItem(Je), "1" === Qe ? "webgl2" : null
      }];
      for (const je of Qe) {
        let ee = null;
        try {
          ee = lQ(je())
        } catch {}
        if (null !== ee) return ee
      }
      return null
    }

    function jQ(ee) {
      try {
        return ee()
      } catch {
        return !1
      }
    }

    function lQ(ee) {
      return "lite" === ee ? "webgpu" : "webgl2" === ee || "babylon" === ee ? "webgl" : null
    }

    function MQ(ee) {
      return "none" === ee || "compatibility_mode" === ee
    }
    async function aQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eQ();
      const Qe = await async function(ee) {
        const Qe = nQ(ee),
          {
            source: je
          } = Qe,
          le = !Qe.asked,
          Me = "gpu" in Qe && Qe.heldBack,
          Re = function(ee) {
            let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Me && !MQ(ee) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: je
            } : {
              reason: ee,
              adapter: Qe,
              source: je
            }
          };
        if (!("gpu" in Qe)) return Re(Qe.refused);
        let ne;
        try {
          ne = await (0, ge.i)((0, he.r)(Qe.gpu, {
            compatibility: RQ(ee, Qe)
          }), UQ, `requestAdapter didn't settle in ${UQ/1e3} s`)
        } catch {
          return Re("adapter_error")
        }
        if ("string" === typeof ne) return Re(ne);
        const {
          adapter: Ye,
          compatibility: re
        } = ne, oe = (0, he.c)(Ye);
        if ((0, he.j)(Ye)) return Re("software_adapter", oe);
        const Ke = ee.windows() && function(ee) {
          return xe.has((0, ae.h)(ee.vendor, ee.architecture))
        }(oe);
        if (ee.storeHoldbackSpared(Ke), Me && !Ke) return Re("webgl_holdback");
        const ie = ee.intelGen9(Ye);
        ee.storeIntelGen9Verdict(ie);
        const Ae = ie ? null : ee.gpuClassWebGlArm(Ye);
        ee.storeGpuClassVerdict(null !== Ae && void 0 !== Ae && Ae);
        const we = ee.webGlDefaultFamily(oe);
        if (ee.storeWebGlDefaultFamilyVerdict(we), le && ee.oldIntelDriver(Ye)) return Re("old_intel_driver", oe);
        if ("default" === je && ie && ee.intelGen9OnWebGl()) return Re("intel_gen9", oe);
        if ("default" === je && null !== Ae && ee.gpuClassOnWebGl(Ae)) return Re("gpu_class_webgl", oe);
        if ("default" === je && we) return Re("gpu_wasm_arm", oe);
        return Re(re ? "compatibility_mode" : "none", oe)
      }(ee);
      if (MQ(Qe.reason)) return {
        backend: "webgpu",
        ...Qe
      };
      const je = "webgl1" === ee.override(),
        le = "not_requested" === Qe.reason && ("override" === Qe.source || "claim" === Qe.source),
        Me = !je && !le && ee.webgl1First();
      if (!je && !Me && ee.webgl2()) return {
        backend: "webgl",
        ...Qe
      };
      const Re = ee.webgl1();
      return 0 === Re.length ? {
        backend: "webgl1",
        ...Qe
      } : Me && ee.webgl2() ? {
        backend: "webgl",
        ...Qe
      } : {
        missing: Re
      }
    }

    function RQ(ee, Qe) {
      let {
        source: je
      } = Qe;
      return "pack" === je || "claim" === je ? void 0 : (0, Te.j)(je, ee.defaultCompatibility)
    }

    function nQ(ee) {
      const Qe = ee.override(),
        je = ee.webGpuSetting(),
        le = null === Qe && !0 !== je && ee.Uw(),
        Me = null !== Qe || null !== je || le ? null : ee.claimed(),
        ae = null !== Qe ? "override" : !0 === je ? "setting" : le ? "pack" : !1 === je ? "setting" : null !== Me ? "claim" : "default",
        Re = function(ee) {
          return "override" === ee || "setting" === ee
        }(ae);
      if ("webgl" === Qe || "webgl1" === Qe || "webgl" === Me || "setting" === ae && !1 === je) return {
        source: ae,
        asked: Re,
        refused: "not_requested"
      };
      if (!ee.gpu) return {
        source: ae,
        asked: Re,
        refused: "no_webgpu_api"
      };
      const ne = "default" === ae && ee.heldBack();
      if (ne && !ee.windows()) return {
        source: ae,
        asked: Re,
        refused: "webgl_holdback"
      };
      const Ye = Re ? null : function(ee, Qe) {
        if (ee.offAfterLoss(Qe)) return "off_after_loss";
        if (ee.fewWasmMemories()) return "few_wasm_memories";
        return ee.firefox148() ? "firefox_148" : null
      }(ee, "pack" === ae);
      return null !== Ye ? {
        source: ae,
        asked: Re,
        refused: ne ? "webgl_holdback" : Ye
      } : {
        source: ae,
        asked: Re,
        heldBack: ne,
        gpu: ee.gpu
      }
    }

    function YQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...eQ(),
          override: () => QQ(!1)
        },
        Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ie.isWebKit,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : be;
      try {
        if (!Qe()) return !1;
        const le = nQ(ee);
        if (!("gpu" in le) || le.heldBack) return !1;
        const Me = "default" === le.source ? Ze(je(), "apple", Ae.siteUsed) : null;
        return null === Me || !ee.gpuClassOnWebGl(Me)
      } catch (le) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", le), !1
      }
    }
    let rQ = !1;
    async function oQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eQ();
      if (null === ee) return null;
      const je = await aQ(Qe);
      return rQ = !("missing" in je) && "webgpu" === je.backend && "claim" === je.source, "missing" in je ? je : {
        ...je,
        load: ee[je.backend]
      }
    }
    async function KQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eQ().gpu,
        le = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== ee.backend) return !1;
      const Me = cQ(ee, Qe, "indirectDraws", "off", "on");
      if (null !== Me) return Me;
      if (null !== ee.adapter && (0, Pe.G)(ee.adapter, le)) return !0;
      if (null === je) return !1;
      try {
        var ae;
        const ee = await (0, ge.i)(je.requestAdapter({
          powerPreference: "low-power"
        }).then((async ee => (null !== ee && await (0, he.g)(ee), ee))), UQ, `the low-power requestAdapter didn't settle in ${UQ/1e3} s`);
        return (0, Pe.G)(null !== (ae = null === ee || void 0 === ee ? void 0 : ee.info) && void 0 !== ae ? ae : {}, le)
      } catch (Re) {
        return Re instanceof ge.f
      }
    }

    function iQ(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ie.pageOperatingSystem)();
      if ("webgpu" !== ee.backend) return !1;
      const Me = cQ(ee, Qe, "terrainFetch", "texture", "storage");
      return null !== Me ? Me : null !== ee.adapter && ((0, Pe.v)(ee.adapter, je) || (0, Pe.s)(ee.adapter, le))
    }

    function AQ(ee, Qe) {
      if ("webgpu" !== ee.backend) return !1;
      const je = cQ(ee, Qe, "skyOrder", "early", "last");
      return null !== je ? je : null !== ee.adapter && (0, ae.h)(ee.adapter.vendor, ee.adapter.architecture) === de
    }

    function wQ(ee, Qe) {
      if ("webgpu" !== ee.backend) return !1;
      const je = cQ(ee, Qe, "uploadCopies", "off", "on");
      return null !== je ? je : null !== ee.adapter && "powervr_rogue" === (0, ae.h)(ee.adapter.vendor, ee.adapter.architecture)
    }

    function fQ(ee, Qe, je) {
      if ("webgpu" !== ee.backend) return !1;
      const le = cQ(ee, Qe, "sceneDepth", "off", "on");
      return null !== le ? le : null !== ee.adapter && (0, Pe.z)(ee.adapter, je)
    }

    function NQ(ee, Qe) {
      return "webgl" === ee.backend ? cQ(ee, Qe, "instancedTerrain", "1", "0") : null
    }

    function PQ(ee, Qe) {
      return "webgl" === ee.backend ? cQ(ee, Qe, "lifeformFold", "1", "0") : null
    }

    function mQ(ee, Qe) {
      return "webgpu" !== ee.backend || Qe && (null === ee.adapter || !(0, Ne.J)(ee.adapter))
    }

    function pQ(ee, Qe, je, le) {
      const Me = new URLSearchParams(Qe).get(je),
        ae = null !== Me && void 0 !== Me ? Me : null === ee ? null : (0, Ye.e)(je);
      return null !== ae && le(ae) ? (rQ ||= null === Me && "webgpu" === (null === ee || void 0 === ee ? void 0 : ee.backend), ae) : null
    }

    function cQ(ee, Qe, je, le, Me) {
      const ae = pQ(ee, Qe, je, (ee => ee === le || ee === Me));
      return null === ae ? null : ae === le
    }

    function vQ(ee) {
      return null !== ee && "missing" in ee
    }

    function SQ(ee) {
      return 1 === ee.missing.length && ee.missing[0] === We
    }

    function hQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !gQ(),
        je = arguments.length > 2 ? arguments[2] : void 0;
      return Qe ? function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re.d,
          je = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const le = "start_failed" === ee || "pipeline_failed" === ee,
            Me = (0, qe.j)(ee, je),
            ae = Qe.turnOffWebGpuAfterDeviceLoss(le ? "visible" : (0, Ne.j)((0, we.g)()), le, Me);
          return rQ && (0, Ye.p)("webgpuLoss"), Qe.isWebGpuOffAfterLoss() && "webgpu" === lQ(fe.i.getItem(oe.e)) && fe.i.removeItem(oe.e), (0, ne.v)("webgpuloss") && (0, re.e)((Qe => {
            var je;
            Qe.noteWebGpuLoss("wasm", ae ? ee : `${ee}, which storage didn't keep`, null !== (je = Me.message) && void 0 !== je ? je : null)
          })), ae
        } catch {
          return !1
        }
      }(ee, Re.d, je) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const GQ = "framePacing";

    function FQ(ee, Qe) {
      const je = pQ("webgpu" === (null === Qe || void 0 === Qe ? void 0 : Qe.backend) ? Qe : null, ee, GQ, (ee => /^\d{1,9}$/.test(ee)));
      return null === je ? void 0 : Number(je)
    }

    function gQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === lQ(new URLSearchParams(ee).get(oe.b))
      } catch {
        return !1
      }
    }

    function tQ(ee) {
      return !!BQ(ee) || ee instanceof Error && !(ee instanceof WebAssembly.RuntimeError) && ee.message.startsWith(`${Ge.m.RenderSurfaceUnusable}:`)
    }

    function BQ(ee) {
      const {
        name: Qe,
        message: je
      } = null !== ee && void 0 !== ee ? ee : {};
      return "InvalidStateError" === Qe && "string" === typeof je && je.startsWith("GPUDevice.")
    }

    function zQ(ee) {
      const Qe = ee;
      return "function" === typeof Qe.uRe && "function" === typeof Qe.ene ? Qe : null
    }

    function LQ(ee) {
      return "function" === typeof ee.vP ? ee : null
    }
    const TQ = "openRenderer";
    const UQ = 5e3,
      qQ = 15e3;
    async function JQ(ee, Qe, je, le, Me, ae) {
      const Re = () => (0, ge.i)(function(ee, Qe, je, le, Me, ae) {
          const Re = (0, te.c)(ee, Qe, (() => ee.vP(je, le, Me, ae.indirectHangs, ae.storagePullBreaks, ae.splitPassBreaks, ae.earlySky, ae.instancedTerrain, ae.cellLight, ae.framesAhead, ae.webGpuRestores, ae.bufferCopiesCrash, ae.khrWarmLinks, ae.heldFrames, ae.lifeformFold, ae.underwaterTwins, ae.khrWarmGate))),
            {
              firstVertex: ne
            } = ae;
          return void 0 === ne ? Re : Re.then((ee => ((0, Le.b)(je, ne), ee)))
        }(ee, Qe, je, le, Me, ae), qQ, `${Ge.m.RenderSurfaceUnusable}: the renderer didn't open in ${qQ/1e3} s`, CQ),
        ne = new ze(je);
      try {
        return await Re()
      } catch (Ye) {
        if (! function(ee) {
            return ee instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ee.message)
          }(Ye)) throw Ye;
        const ee = await ne.waitForRestore();
        if ("restored" !== ee) throw Ye.message += "not_restored" === ee ? `; not restored in ${Be/1e3} s` : "; no loss event", Ye;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Re()
      } finally {
        ne.stop()
      }
    }
    async function WQ(ee, Qe, je, le, Me, ae) {
      if ("function" !== typeof ee.vYe) throw new Error("this core has no set_renderer");
      const Re = await JQ(Qe, TQ, je, Me, le, ae);
      try {
        ee.vYe(Re)
      } catch (ne) {
        throw CQ(Re), ne
      }
    }

    function CQ(ee) {
      try {
        ee.free()
      } catch {}
    }
  },
  39803: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = {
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
  39674: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => we,
      g: () => fe,
      h: () => ie,
      l: () => Ke
    });
    const le = 2e3,
      Me = "unavailable";
    let ae = () => Promise.resolve().then((() => je(2180))),
      Re = null,
      ne = null,
      Ye = re();

    function re() {
      let ee = () => {};
      return {
        promise: new Promise((Qe => {
          ee = () => {
            Qe(null)
          }
        })),
        resolve: ee
      }
    }

    function oe() {
      if (null === Re) {
        const ee = ae();
        Re = ee, ee.then((Qe => {
          Re === ee && (ne = Qe)
        }), (() => {
          Re === ee && (Re = null)
        }))
      }
      return Re
    }

    function Ke() {
      oe().catch((() => {}))
    }

    function ie() {
      Ye.resolve()
    }

    function Ae(ee, Qe, je, le) {
      if (null === ee) return {
        errorKind: Qe,
        fingerprint: Me,
        dedupe: `${Qe}|${le}`
      };
      const {
        fingerprint: ae
      } = ee.clientErrorKey(Qe, je, le);
      return {
        errorKind: Qe,
        fingerprint: ae,
        dedupe: ae
      }
    }

    function we(ee, Qe, je, le) {
      return null === ne ? le ? (Ke(), Ae(null, ee, Qe, je)) : null : Ae(ne, ee, Qe, je)
    }
    async function fe(ee, Qe, je) {
      let Me;
      const ae = new Promise((ee => {
        Me = setTimeout((() => {
          ee(null)
        }), le)
      }));
      try {
        return Ae(await Promise.race([oe(), ae, Ye.promise]), ee, Qe, je)
      } catch {
        return Ae(null, ee, Qe, je)
      } finally {
        clearTimeout(Me)
      }
    }
  },
  39667: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      BUILT_IN_ANIMATIONS_SITE: () => eQ,
      CAMERA_DIRECTOR_SITE: () => RQ,
      CORE_ERRORS_SITE: () => de,
      EVENT_OVERFLOW_SITE: () => De,
      FIRST_VIEW_SITE: () => lQ,
      GraphicsLostError: () => Mj,
      JOIN_SITE: () => Oe,
      LEAVE_SITE: () => Xe,
      MAIN_THREAD_SITE: () => MQ,
      MODEL_FEED_SITE: () => xe,
      MODEL_POOL_SITE: () => Ee,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => rQ,
      NON_FATAL_REPORTS_PER_SESSION: () => BQ,
      PREVIEW_ANIMATIONS_SITE: () => Ze,
      RENDER_RELOAD_SITE: () => ue,
      REQUEST_DEVICE_SITE: () => aQ,
      TEXTURE_NAMES_SITE: () => Ve,
      TEXTURE_PACK_FEED_SITE: () => QQ,
      TEXTURE_PACK_SWAP_SITE: () => jQ,
      TurnstilePageError: () => fj,
      WASM_LOAD_SITE: () => ke,
      countRenderLost: () => Zj,
      crashError: () => JQ,
      crashReportsSettled: () => OQ,
      deviceLossFields: () => uQ,
      deviceLossWords: () => xj,
      flushCrashReports: () => dQ,
      joinFailureCode: () => Nj,
      loadRecoveryCode: () => rj,
      lokiTransport: () => iQ,
      modelFailureCode: () => hj,
      readTrap: () => ej,
      renderLoss: () => uj,
      renderReloadMessage: () => Ej,
      reportCameraDirectorFault: () => dj,
      reportCoreErrors: () => EQ,
      reportCrash: () => WQ,
      reportDataLoadFailure: () => Ml,
      reportDisconnect: () => vj,
      reportDroppedRequiredLimits: () => Kj,
      reportEventOverflow: () => Lj,
      reportFirstViewNoTerrain: () => yj,
      reportFirstViewUnshown: () => Ij,
      reportLightFault: () => qj,
      reportLoadRecovery: () => oj,
      reportLoadReload: () => Aj,
      reportMainStall: () => Hj,
      reportMemoryShed: () => Wj,
      reportModelFailure: () => Gj,
      reportModelPoolFailure: () => Fj,
      reportModelsModuleRetry: () => gj,
      reportNoBackendRetry: () => nj,
      reportPageJoinFailure: () => mj,
      reportReconnectGaveUp: () => Sj,
      reportRenderRecovery: () => HQ,
      reportRenderReload: () => Ql,
      reportReplayFault: () => bj,
      reportStaleBuildReload: () => Rl,
      reportStoppedCore: () => jj,
      reportTerrainTextureFailure: () => jl,
      reportTexturePackFeedLoadFailure: () => Bj,
      reportTexturePackKeptOut: () => zj,
      reportUnstreamedCoreLoad: () => wj,
      reportUnusedSeat: () => cj,
      reportWorkerLost: () => Tj,
      reportWorkerStartTimeout: () => sj,
      reportWorldgenGaveUp: () => Jj,
      reportWorldgenLoadFailure: () => tj,
      reportWorldgenWorkerLost: () => Uj,
      resetCrashReports: () => XQ,
      setCrashAdPreload: () => vQ,
      setCrashBackend: () => cQ,
      setCrashScreen: () => PQ,
      setCrashTransport: () => fQ,
      showCrash: () => Qj,
      showJoinFailure: () => Pj,
      showUnsupported: () => aj,
      unknownSkyWords: () => xQ,
      unsupportedCrashScreen: () => Rj,
      warmCrashCounts: () => yQ
    });
    var le = je(746),
      Me = je(136),
      ae = je(854),
      Re = je(1624),
      ne = je(1539),
      Ye = je(2201),
      re = je(909),
      oe = je(2194),
      Ke = je(5816),
      ie = je(39674),
      Ae = je(6834),
      we = je(39678),
      fe = je(36913),
      Ne = je(3062),
      Pe = je(36908),
      me = je(5969),
      pe = je(799),
      ce = je(795),
      ve = je(3067),
      Se = je(8515),
      he = je(1162),
      Ge = je(39691),
      Fe = je(39725),
      ge = je(39735),
      te = je(39742),
      Be = je(39747),
      ze = je(39643),
      Le = je(2999),
      Te = je(3003),
      Ue = je(39777),
      qe = je(39727),
      Je = je(39800),
      We = je(39811),
      Ce = je(5376),
      ye = je(39320),
      Ie = je(39601),
      He = je(39333),
      se = je(39820);
    const be = "[bloxd-wasm-client]",
      de = "coreErrors",
      ke = "wasmLoad",
      Oe = "join",
      Xe = "leave",
      xe = "modelFeed",
      Ee = "modelWorkerPool",
      Ve = "textureNames",
      ue = "renderReload",
      Ze = "previewAnimations",
      De = "eventOverflow",
      eQ = "builtInAnimations",
      QQ = "texturePackFeed",
      jQ = "texturePackSwap",
      lQ = "firstView",
      MQ = "mainThread",
      aQ = "requestDevice",
      RQ = "cameraDirector",
      nQ = 300,
      YQ = 64,
      rQ = 8;
    let oQ = 0;
    const KQ = new Set,
      iQ = (ee, Qe) => {
        const je = SQ[ee.kind],
          le = {
            backend: mQ,
            adPreload: pQ
          };
        if (null === je) return void AQ(ee, Qe, le, null);
        const Me = (0, ie.c)(je, ee.message, ee.code, ee.fatal);
        null === Me ? bQ("Loki", (async () => {
          AQ(ee, Qe, le, await (0, ie.g)(je, ee.message, ee.code))
        })) : AQ(ee, Qe, le, Me)
      };

    function AQ(ee, Qe, je, le) {
      let {
        backend: Me,
        adPreload: ae
      } = je;
      const {
        kind: Re,
        code: Ye,
        site: re,
        fatal: Ke,
        details: ie
      } = ee;
      if (!Ke)
        if (null === le || (0, oe.c)(le.errorKind) || KQ.has(le.dedupe)) {
          if (oQ >= rQ) return;
          oQ++
        } else KQ.add(le.dedupe);
      const Ae = {
        ...ie,
        kind: Re,
        code: Ye,
        site: re,
        fatal: String(Ke),
        backend: Me
      };
      ae && (Ae.adPreload = "true"), null !== le && (Ae.errorKind = le.errorKind, Ae.fingerprint = le.fingerprint), Qe instanceof Error && "string" === typeof Qe.stack && (Ae.causeStack = Qe.stack.slice(0, 2e3)), (0, ne.Ef)(JQ(ee, Qe), Ae)
    }
    let wQ = iQ;

    function fQ(ee) {
      const Qe = wQ;
      return wQ = ee, Qe
    }
    let NQ = () => {};

    function PQ(ee) {
      const Qe = NQ;
      return NQ = ee, Qe
    }
    let mQ = "unpicked",
      pQ = !1;

    function cQ(ee) {
      mQ = ee
    }

    function vQ(ee) {
      pQ = ee
    }
    const SQ = {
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
        mainStall: null,
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load"
      },
      hQ = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      GQ = new Set(["unstreamedLoad"]),
      FQ = new Set(["linkCensus", "linksReadAfterView"]);

    function gQ(ee) {
      return FQ.has(ee) || GQ.has(ee)
    }
    let tQ = !1;
    const BQ = 20,
      zQ = new Map;
    let LQ = 0,
      TQ = 0;
    const UQ = new Set,
      qQ = new Set;

    function JQ(ee, Qe) {
      const je = Object.assign(new Error(`${ee.code}: ${ee.message}`), {
        name: "WasmClientCrash",
        cause: null !== Qe && void 0 !== Qe ? Qe : void 0
      });
      return Qe instanceof Error && Qe.stack && (je.stack = Qe.stack), je
    }

    function WQ(ee) {
      var Qe, le;
      const {
        kind: Me,
        code: ae,
        site: Re,
        fatal: ne,
        message: re,
        error: oe
      } = ee, Ke = !1 !== ee.toTransport && !GQ.has(Me), ie = !ne && Ke && !FQ.has(Me), Ae = {
        kind: Me,
        code: ae,
        site: Re,
        fatal: ne,
        message: re,
        details: null !== (Qe = ee.details) && void 0 !== Qe ? Qe : {}
      }, we = `${ae}@${Re}${void 0===ee.instance?"":`#${ee.instance}`}${ne?"!":""}`, fe = (null !== (le = zQ.get(we)) && void 0 !== le ? le : 0) + 1;
      if (zQ.set(we, fe), 1 === fe && (gQ(Me) || sQ((() => {
          const Qe = ee.countAs;
          void 0 === Qe || UQ.has(Qe.errorKind) ? (0, Ye.l)(Me, ae, re) : (0, Ye.h)(Qe.errorKind, Qe.code, `${Qe.error.name}: ${Qe.error.message}`)
        }))), void 0 !== ee.countAs && 1 === fe && IQ(ee.countAs), fe > 1 ? 0 === (fe & fe - 1) && sQ((() => {
          console.warn(`${be} ${ae} at ${Re} reported ${fe} times`)
        })) : ie && LQ >= BQ ? sQ((() => {
          console.warn(`${be} ${Me} ${ae} at ${Re}: ${re} (not sent: the session's ${BQ} went)`, Ae.details, null !== oe && void 0 !== oe ? oe : "")
        })) : (ie && LQ++, function(ee, Qe, le, Me) {
          var ae, Re;
          const {
            kind: ne,
            code: re,
            site: oe,
            fatal: Ke,
            message: ie,
            details: Ae
          } = ee;
          sQ((() => {
            (Ke ? console.error : console.warn)(`${be} ${ne} ${re} at ${oe}: ${ie}`, Ae, null !== Qe && void 0 !== Qe ? Qe : "")
          }));
          const we = hQ[ne],
            fe = null !== (ae = null !== (Re = SQ[ne]) && void 0 !== Re ? Re : we) && void 0 !== ae ? ae : null;
          Me || null === fe || CQ((async () => {
            const {
              reportCappedWasmFailure: Qe,
              reportUncappedWasmFailure: le,
              reportWasmFailure: Me
            } = await je.e(239).then((() => je(36900))), ae = FQ.has(ne) ? le : void 0 === we ? Me : Qe, Re = function(ee) {
              let {
                kind: Qe,
                site: je,
                fatal: le,
                details: Me
              } = ee;
              if ("crash" !== Qe) return;
              return {
                ...Me,
                site: je,
                fatal: String(le)
              }
            }(ee), oe = () => {
              void 0 === Re ? ae(fe, ie, re) : ae(fe, ie, re, Re)
            };
            gQ(ne) ? (0, Ye.c)(oe) : oe()
          }));
          le && sQ((() => {
            wQ(ee, Qe)
          }))
        }(Ae, oe, Ke, void 0 !== ee.countAs)), ne) {
        var Ne;
        const Qe = null !== (Ne = ee.screen) && void 0 !== Ne ? Ne : {
          text: (0, We.g)(Ae, !0),
          reload: !0,
          stillBlocked: null
        };
        sQ((() => {
          NQ(Qe)
        }))
      }
      return Ae
    }

    function CQ(ee) {
      bQ("counts", (async () => {
        const {
          peekVisitSessionId: Qe
        } = await Promise.resolve().then((() => je(1039)));
        null !== Qe() && (await ee(), tQ = !0)
      }))
    }

    function yQ() {
      Promise.all([Promise.resolve().then((() => je(1039))), je.e(239).then((() => je(36900)))]).catch((ee => {
        console.warn(`${be} the counts' modules didn't load ahead`, ee)
      }))
    }

    function IQ(ee) {
      UQ.has(ee.errorKind) || (UQ.add(ee.errorKind), CQ((async () => {
        const {
          reportClientError: Qe
        } = await Promise.resolve().then((() => je(2174)));
        Qe(ee.errorKind, ee.error, ee.code, !0, void 0, ee.fields)
      })))
    }

    function HQ(ee, Qe) {
      bQ("render_lost", (async () => {
        const [{
          reportClientError: le
        }, {
          CAPPED_COUNTS_VISIT_CAP: Me
        }] = await Promise.all([Promise.resolve().then((() => je(2174))), je.e(239).then((() => je(36900)))]);
        le("render_lost", Qe, ee, !0, Me)
      }))
    }

    function sQ(ee) {
      try {
        ee()
      } catch (Qe) {
        try {
          console.warn(`${be} could not send a report`, Qe)
        } catch {}
      }
    }

    function bQ(ee, Qe) {
      try {
        const je = Qe().catch((Qe => {
          console.warn(`${be} could not send the report to ${ee}`, Qe)
        })).finally((() => {
          qQ.delete(je)
        }));
        qQ.add(je)
      } catch (je) {
        console.warn(`${be} could not send the report to ${ee}`, je)
      }
    }
    async function dQ(ee) {
      let Qe;
      (0, ie.h)();
      const je = new Promise((je => {
        Qe = setTimeout(je, ee)
      }));
      await Promise.race([kQ(), je]), clearTimeout(Qe)
    }
    async function kQ() {
      if (await Promise.allSettled([...qQ]), tQ) try {
        const {
          flushClientAnalyticsEvents: ee
        } = await Promise.resolve().then((() => je(1834)));
        await ee()
      } catch (ee) {
        console.warn(`${be} could not send the counts`, ee)
      }
    }
    async function OQ() {
      for (; qQ.size > 0;) await Promise.allSettled([...qQ])
    }

    function XQ() {
      zQ.clear(), LQ = 0, tQ = !1, oQ = 0, KQ.clear(), TQ = 0, UQ.clear(), (0, we.B)()
    }

    function xQ(ee) {
      const Qe = "object" === typeof ee && null !== ee ? ee.type : ee;
      return "string" !== typeof Qe ? "sky not named" : `sky ${JSON.stringify(Array.from(Qe).slice(0,YQ).join(""))}`
    }

    function EQ(ee, Qe, je, le) {
      TQ += Qe;
      for (const {
          code: ne,
          detail: Ye
        }
        of ee) {
        var Me, ae, Re;
        const ee = (0, Ae.fe)(ne),
          Qe = (0, we.j)(ne, Ye),
          re = (0, we.v)(ne, Ye),
          oe = Qe ? "CORE-RenderLinkPending" : null !== re ? (0, we.s)(re) : `CORE-${ee}`,
          Ke = (0, we.e)(ne, Ye),
          ie = null === le || void 0 === le ? void 0 : le(ne, Ye),
          Ne = void 0 !== (null === Ke || void 0 === Ke ? void 0 : Ke.gpuDetails),
          Pe = Ne ? null === (Me = (0, ce.m)()) || void 0 === Me ? void 0 : Me.renderer : void 0,
          me = Ne ? ` ${(0,we.y)()}` : "",
          pe = Array.from([Pe && `gpu ${(0,fe.e)(Pe)}`, ie].filter(Boolean).join("; ")).slice(0, nQ).join(""),
          ve = `core error ${ee}${null!==(ae=null===Ke||void 0===Ke?void 0:Ke.words)&&void 0!==ae?ae:""}${me}${pe?`: ${pe}`:""}`,
          Se = {
            errorCode: String(ne),
            detail: String(Ye),
            droppedBefore: String(TQ),
            wasmBuild: je.wasm,
            clientVersion: je.client,
            ...null === Ke || void 0 === Ke ? void 0 : Ke.gpuDetails,
            ...uQ(ne, Ye)
          };
        (0, we.r)(ne, Ye) ? sQ((() => {
          console.info(`${be} coreError ${oe}: ${ve} (not sent: a session's underwater twins note, no failure)`, Se)
        })): null !== Ke && (0, we.A)(Ke) ? sQ((() => {
          console.warn(`${be} coreError ${oe}: ${ve} (not sent: the session's render warnings of its kind went)`, Se)
        })) : VQ(ne) ? sQ((() => {
          console.warn(`${be} coreError ${oe}: ${ve} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, Se)
        })) : WQ({
          kind: Qe || "recovered" === re ? "recovered" : DQ(ne, Ye),
          code: oe,
          site: de,
          fatal: !1,
          message: ve,
          details: Se,
          instance: null !== (Re = null === Ke || void 0 === Ke ? void 0 : Ke.instance) && void 0 !== Re ? Re : ZQ(ne, Ye)
        })
      }
    }

    function VQ(ee) {
      if (ee !== Ae.J.AudioUnknownSound && ee !== Ae.J.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Qe,
        lobbyName: je
      } = (0, Re.d)();
      return null !== Qe && (!!(0, le.j)(Qe) || ee === Ae.J.AudioUnknownSound && (0, Me.e)(Qe, je))
    }

    function uQ(ee, Qe) {
      if (ee !== Ae.J.RenderDeviceLost) return;
      const je = Qe >>> Ae.P.LINKS_IN_FLIGHT_SHIFT & Ae.P.LINKS_IN_FLIGHT_MAX,
        le = Qe >>> Ae.P.OLDEST_LINK_SHIFT & Ae.P.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(je),
        oldestLinkMs: String(le * Ae.P.OLDEST_LINK_UNIT_MS)
      }
    }

    function ZQ(ee, Qe) {
      return ee === Ae.J.RenderDeviceLost && 0 !== (Qe & Ae.P.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function DQ(ee, Qe) {
      return ee === Ae.J.JobsHeapGaveUp ? "meshHeap" : (0, we.n)(ee, Qe) ? "linksReadAfterView" : (0, we.h)(ee, Qe) ? "linkCensus" : "coreError"
    }

    function ej(ee) {
      return (0, ye.n)(ee instanceof Ie.b ? ee.trap : ee, Le.G, Le.gb)
    }

    function Qj(ee, Qe, je) {
      return lj(ee, Qe, je, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function jj(ee, Qe, je) {
      return lj(ee, Qe, je, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function lj(ee, Qe, je, le, Me) {
      let {
        memoryDetails: ae = {},
        memoryStep: Re
      } = le;
      const {
        code: ne,
        details: Ye,
        message: re
      } = (0, Ge.Q)(ee, Qe), oe = [];
      Object.assign(Ye, (0, He.c)(ee.error)), null !== je && (Ye.trapKind = je.kind, null !== je.panic && (Ye.panic = (0, ye.k)(je.panic)), je.refusedBytes > 0 && (Ye.refusedAllocation = String(je.refusedBytes)), oe.push((0, ye.r)(je.kind, je.refusedBytes))), void 0 !== Re && oe.push(`memory=${Re}`);
      const Ke = ee.error instanceof Mj;
      return WQ({
        kind: "crash",
        code: ne,
        site: ee.site,
        fatal: Me,
        message: [...oe, re].join("; "),
        details: {
          ...Ye,
          ...ae,
          ...void 0 === Re ? {} : {
            memoryStep: Re
          }
        },
        error: ee.error,
        screen: Ke ? Rj("graphicsLost") : void 0
      })
    }
    class Mj extends Error {}

    function aj(ee, Qe, je) {
      return WQ({
        kind: "unsupported",
        code: Qe,
        site: ke,
        fatal: !0,
        message: je,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: ee,
          status: Qe
        },
        screen: Rj(ee)
      })
    }

    function Rj(ee) {
      const Qe = (0, ae.B)(pe.siteUsed),
        je = (0, We.u)(ee, Qe),
        le = "noContext" === ee || "graphicsLost" === ee ? (0, We.o)(ee, Qe) : null;
      return {
        text: je,
        reload: "general:tryAgain" === je.confirm,
        stillBlocked: le
      }
    }

    function nj(ee, Qe, je) {
      return WQ({
        kind: "recovered",
        code: "reprobed" === ee ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: ke,
        fatal: !1,
        message: je,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Qe,
          step: ee
        }
      })
    }
    const Yj = 9;

    function rj(ee) {
      const Qe = "recovered" === ee.outcome ? "recovered" : "gave_up",
        je = "load" === ee.step ? `wasm_load_${Qe}${ee.oom?"_oom":""}` : `no_context_${Qe}`;
      return "recovered" === ee.outcome ? `${je}_t${Math.min(ee.tries,Yj)}` : "load" === ee.step ? `${je}_${ee.stage}` : je
    }

    function oj(ee) {
      const {
        step: Qe,
        outcome: je,
        tries: le,
        detail: Me,
        details: ae = {}
      } = ee, Re = "load" === ee.step ? {
        stage: ee.stage,
        ...ee.oom ? {
          oom: "true"
        } : {}
      } : {};
      return WQ({
        kind: "recovered",
        code: rj(ee),
        site: ke,
        fatal: !1,
        message: Me,
        details: {
          ...ae,
          step: Qe,
          outcome: je,
          tries: String(le),
          ...Re
        }
      })
    }

    function Kj(ee) {
      return WQ({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: aQ,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ee.join(",")
        }
      })
    }
    const ij = "reload=wasm";

    function Aj(ee, Qe, je) {
      return WQ({
        kind: "unsupported",
        code: Qe,
        site: ke,
        fatal: !1,
        message: [ij, je].join("; "),
        details: {
          cause: ee,
          status: Qe,
          fallback: "wasmReload"
        }
      })
    }

    function wj() {
      const {
        code: ee,
        message: Qe
      } = Ce.d;
      return WQ({
        kind: "unstreamedLoad",
        code: ee,
        site: ke,
        fatal: !1,
        message: Qe
      })
    }
    class fj extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function Nj(ee) {
      return ee instanceof te.l ? 0 === ee.code ? "JOIN-matchmake" : `JOIN-${ee.code}` : ee instanceof te.d ? 0 === ee.code ? `JOIN-${ee.stage}` : `JOIN-${ee.stage}-${ee.code}` : ee instanceof ge.d ? "JOIN-gameCode" : ee instanceof fj ? "JOIN-turnstilePage" : ee instanceof te.y ? "JOIN-trafficCheck" : ee instanceof Se.h ? "JOIN-timeout" : "JOIN-network"
    }

    function Pj(ee, Qe) {
      const je = (0, He.h)(ee),
        le = {
          wasmBuild: Qe.wasm,
          clientVersion: Qe.client
        },
        Me = ee instanceof fj ? {
          text: (0, We.q)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        ae = (0, Be.i)(ee),
        Re = "expected" !== ae;
      return WQ({
        kind: "join",
        code: Nj(ee),
        site: Oe,
        fatal: !0,
        message: je,
        details: le,
        error: ee,
        screen: Me,
        toTransport: Re,
        instance: ae
      })
    }

    function mj(ee, Qe, je) {
      var le;
      const Me = (0, Be.i)(ee),
        ae = {
          cause: (ee instanceof te.d || ee instanceof te.l) && null !== (le = ee.serverText) && void 0 !== le ? le : "",
          sinceJoinStart: (0, ve.b)(je.sinceJoinStartMs),
          game: je.game,
          ...(0, ve.k)(),
          wasmBuild: Qe.wasm,
          clientVersion: Qe.client
        };
      return WQ({
        kind: "pageJoin",
        code: Nj(ee),
        site: Oe,
        fatal: !1,
        message: (0, He.h)(ee),
        details: ae,
        error: ee,
        toTransport: "unrecognised" === Me,
        instance: Me
      })
    }
    const pj = {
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

    function cj(ee, Qe) {
      let {
        unused: je,
        answered: le,
        ZH: Me
      } = ee;
      const {
        code: ae,
        message: Re
      } = pj[je], ne = {
        unused: je,
        answered: String(le),
        ZH: String(Me),
        wasmBuild: Qe.wasm,
        clientVersion: Qe.client
      };
      return WQ({
        kind: "seat",
        code: ae,
        site: Oe,
        fatal: !1,
        message: Re,
        details: ne
      })
    }

    function vj(ee, Qe, je) {
      var le;
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (le = ee.name) && void 0 !== le ? le : String(ee.code);
      const ae = {
          closeCode: String(ee.code),
          recognised: String(null !== ee.name),
          closeReason: je.closeReason,
          sinceJoined: (0, ve.b)(je.sinceJoinedMs),
          game: je.game,
          ...(0, ve.k)(),
          wasmBuild: Qe.wasm,
          clientVersion: Qe.client
        },
        Re = null === ee.name && !(0, ve.f)(ee.code);
      return WQ({
        kind: "disconnect",
        code: Me,
        site: Xe,
        fatal: !1,
        message: "Left room",
        details: ae,
        toTransport: Re
      })
    }

    function Sj(ee, Qe) {
      const je = {
        ...(0, Ne.s)(ee),
        wasmBuild: Qe.wasm,
        clientVersion: Qe.client
      };
      return WQ({
        kind: "disconnect",
        code: `reconnect-${ee.reason}`,
        site: Oe,
        fatal: !1,
        message: "Reconnect failed",
        details: je
      })
    }

    function hj(ee) {
      return ee.error instanceof Te.g ? `MODEL-${ee.error.status}` : ee.error instanceof Ue.l ? "MODEL-ring" : "MODEL-network"
    }

    function Gj(ee, Qe) {
      const je = hj(ee),
        le = `model file ${ee.file} ${ee.startup?"(startup) ":""}could not load`,
        Me = {
          file: String(ee.file),
          url: ee.url,
          wasmBuild: Qe.wasm,
          clientVersion: Qe.client
        };
      return WQ({
        kind: ee.startup ? "model" : "modelLate",
        code: je,
        site: xe,
        fatal: ee.startup,
        message: le,
        details: Me,
        error: ee.error
      })
    }

    function Fj(ee, Qe) {
      const je = {
        wasmBuild: Qe.wasm,
        clientVersion: Qe.client
      };
      return WQ({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Ee,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: je,
        error: ee
      })
    }

    function gj(ee, Qe, je) {
      const le = {
        delayMs: String(Qe),
        wasmBuild: je.wasm,
        clientVersion: je.client
      };
      ee instanceof Te.g && (le.status = String(ee.status));
      return WQ({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Ee,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: le,
        error: ee
      })
    }

    function tj(ee, Qe) {
      const je = {
        wasmBuild: Qe.wasm,
        clientVersion: Qe.client
      };
      return WQ({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Ge.M,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: je,
        error: ee
      })
    }

    function Bj(ee, Qe) {
      const je = {
        wasmBuild: Qe.wasm,
        clientVersion: Qe.client
      };
      return WQ({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: QQ,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: je,
        error: ee
      })
    }

    function zj(ee, Qe, je, le) {
      const Me = {
        wasmBuild: le.wasm,
        clientVersion: le.client
      };
      return WQ({
        kind: "texturePackKeptOut",
        code: (0, Ke.f)("wasm", ee, Qe),
        site: jQ,
        fatal: !1,
        message: Qe.detail,
        details: Me,
        error: je
      })
    }

    function Lj(ee, Qe) {
      const {
        frames: je,
        acks: le,
        mask: Me,
        outcome: ae
      } = ee, Re = {
        frames: String(je),
        acks: String(le),
        mask: String(Me),
        outcome: null !== ae && void 0 !== ae ? ae : "resynced",
        wasmBuild: Qe.wasm,
        clientVersion: Qe.client
      };
      return WQ({
        kind: "recovered",
        code: "rejoined" === ae ? "CORE-eventOverflowRejoin" : "failed" === ae ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: De,
        fatal: !1,
        message: `the event buffer refused records in ${je} frames`,
        details: Re
      })
    }

    function Tj(ee, Qe, je) {
      return WQ({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ee,
        fatal: !1,
        message: `a ${ee} worker was lost`,
        details: {
          reason: Qe,
          wasmBuild: je.wasm,
          clientVersion: je.client
        }
      })
    }

    function Uj(ee, Qe, je, le) {
      const Me = {
          reason: ee,
          pageBuild: le.build,
          pageAgeMin: String(Math.floor(le.ageMs / 6e4)),
          wasmBuild: je.wasm,
          clientVersion: je.client
        },
        ae = Qe ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return WQ({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Ge.M,
        fatal: !1,
        message: ae,
        details: Me
      })
    }

    function qj(ee, Qe, je) {
      const le = {
        wasmBuild: je.wasm,
        clientVersion: je.client
      };
      return WQ({
        kind: "recovered",
        code: ee,
        site: Ge.r,
        fatal: !1,
        message: Qe,
        details: le
      })
    }

    function Jj(ee, Qe) {
      const je = {
        lastReason: ee,
        wasmBuild: Qe.wasm,
        clientVersion: Qe.client
      };
      return WQ({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Ge.M,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: je
      })
    }

    function Wj(ee, Qe, je) {
      return WQ({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Ge.q,
        fatal: !1,
        message: `${(0,ze.C)(ee)}: the session shed load`,
        details: {
          cause: ee,
          ...Qe,
          wasmBuild: je.wasm,
          clientVersion: je.client
        }
      })
    }

    function Cj(ee, Qe, je, le) {
      var Me, ae;
      return {
        game: ee,
        cause: Qe,
        census: null === je ? "none" : JSON.stringify(je),
        gpu: null !== (Me = null === (ae = (0, ce.m)()) || void 0 === ae ? void 0 : ae.renderer) && void 0 !== Me ? Me : "",
        browser: (0, we.y)(),
        wasmBuild: le.wasm,
        clientVersion: le.client
      }
    }

    function yj(ee, Qe, je, le) {
      const Me = (0, we.z)(),
        ae = {
          ...Cj(ee, Qe, je, le),
          renderWarned: String(Me)
        },
        Re = `first view drew no whole terrain in ${qe.c/1e3} s, ${Qe}${Me?", render warned":""}`;
      return WQ({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: lQ,
        fatal: !1,
        message: Re,
        details: ae
      })
    }

    function Ij(ee, Qe, je, le, Me) {
      const ae = {
          ...Cj(ee, je.cause, le, Me),
          waitedMs: String(Math.round(Qe.waitedMs)),
          visibleMs: String(Math.round(Qe.visibleMs)),
          drawnMs: String(Math.round(Qe.drawnMs)),
          frames: String(Qe.frames),
          renderPending: String(je.renderPending),
          viewWait: null === je.wait ? "none" : je.wait.slice(0, 6).join(",")
        },
        Re = (0, Fe.i)(Qe, je);
      return WQ({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: lQ,
        fatal: !1,
        message: Re,
        details: ae
      })
    }

    function Hj(ee, Qe, je, le, Me) {
      const ae = (0, Pe.g)(),
        Re = (0, Pe.d)(ee, Qe, je, le, ae),
        ne = {
          gpuModel: ae,
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        };
      return WQ({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: MQ,
        fatal: !1,
        message: Re,
        details: ne
      })
    }

    function sj(ee, Qe, je) {
      return WQ({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ee,
        fatal: !1,
        message: `a ${ee} worker did not start`,
        details: {
          waitedMs: String(Math.round(Qe)),
          wasmBuild: je.wasm,
          clientVersion: je.client
        }
      })
    }

    function bj(ee, Qe, je) {
      return WQ({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ee,
        fatal: !1,
        message: `the replay's ${ee} failed`,
        details: {
          wasmBuild: je.wasm,
          clientVersion: je.client
        },
        error: Qe
      })
    }

    function dj(ee, Qe) {
      const je = {
          wasmBuild: Qe.wasm,
          clientVersion: Qe.client
        },
        le = ee instanceof Error ? ee.message : String(ee);
      return WQ({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: RQ,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: je,
        instance: le,
        error: ee
      })
    }
    const kj = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Oj(ee) {
      if (0 === ee) return "none";
      const Qe = [60, 600, 3600].find((Qe => ee < Qe));
      return void 0 === Qe ? "ge3600" : `lt${Qe}`
    }

    function Xj(ee, Qe) {
      return null === ee ? "unbound" : (0, me.i)(Qe - ee)
    }

    function xj(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (ee & Ae.P.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ee & Ae.P.LINKS_RUNNING) ? "links running" : "", `frames ${(0,fe.e)(Oj(ee&Ae.P.FRAMES))}`, `up ${(0,fe.e)(Xj(Qe,je))}`].filter(Boolean).join(", ")
    }

    function Ej(ee, Qe, je) {
      const le = "lost" === Qe && void 0 !== je ? ` (${je})` : "";
      return `the ${ee} ${kj[Qe]}${le}`
    }
    const Vj = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function uj(ee, Qe, je, le) {
      var Me;
      let {
        restoreLost: ae = !1,
        adapterRemembered: Re = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Ye = null === je || void 0 === je ? void 0 : je.message,
        re = "pipeline_failed" === Qe ? Qe : je instanceof he.f ? "timeout" : (0, me.p)("frames_refused" === Qe, "string" === typeof Ye ? Ye : ""),
        oe = null === le.boundAtMs ? "unbound" : `up${(0,me.h)(ne-le.boundAtMs)}`,
        Ke = null === le.adapter ? "no adapter" : (0, me.m)(le.adapter),
        ie = `${!0===le.indirectHangs?" ih":""}${!0===le.restoresSkipped?" nr":""}${ae?" rl":""}${Re?" ar":""}`,
        Ae = `${re} ${(0,he.h)()?"hidden":"visible"} ${oe}${ie} ${Ke}`;
      if ("webgpu" !== ee || "lost" !== Qe && "frames_refused" !== Qe) return {
        detail: Ae,
        count: void 0
      };
      return {
        detail: Ae,
        count: {
          errorKind: "render_lost",
          error: new Error(Ae),
          code: (0, me.v)(re, null !== (Me = le.boundAtMs) && void 0 !== Me ? Me : ne, ne).code,
          fields: {
            renderBackend: se.c.webgpu
          }
        }
      }
    }

    function Zj(ee, Qe, je) {
      const {
        count: le
      } = uj("webgpu", ee, Qe, je);
      void 0 !== le && IQ(le)
    }
    const Dj = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function el(ee) {
      var Qe;
      return null !== (Qe = ee instanceof Error ? ee.reason : void 0) && void 0 !== Qe ? Qe : ""
    }

    function Ql(ee, Qe, le) {
      var Me, ae, Re, ne, Ye;
      let {
        from: oe,
        cause: Ke = "lost",
        restoreLost: ie = !1,
        adapterRemembered: Ae = !1,
        error: Ne,
        context: Pe = Vj,
        session: ce = Dj
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, ve = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Se,
        count: he
      } = uj(ee, Ke, Ne, Pe, {
        restoreLost: ie,
        adapterRemembered: Ae
      }, ve), Ge = {
        reloadFrom: null !== oe && void 0 !== oe ? oe : "",
        losses: String(Qe),
        cause: Ke,
        detail: Se,
        vendor: null !== (Me = null === (ae = Pe.adapter) || void 0 === ae ? void 0 : ae.vendor) && void 0 !== Me ? Me : "",
        architecture: null !== (Re = null === (ne = Pe.adapter) || void 0 === ne ? void 0 : ne.architecture) && void 0 !== Re ? Re : "",
        indirectHangs: String(Pe.indirectHangs),
        restoresSkipped: String(Pe.restoresSkipped),
        restoreLost: String(ie),
        adapterRemembered: String(Ae),
        lossReason: el(Ne),
        samples: String(ce.samples),
        sunShadows: String(ce.sunShadows),
        renderDistance: String(ce.renderDistance),
        gpuFamily: null !== (Ye = (0, re.e)()) && void 0 !== Ye ? Ye : "",
        browser: (0, we.y)(),
        siteUsed: pe.siteUsed,
        wasmBuild: le.wasm,
        clientVersion: le.client
      }, Fe = "webgpu" !== ee && void 0 !== oe ? function(ee, Qe, je, le) {
        return `: ${ee}, ${Qe?"restore lost":"not restored"}, up ${(0,fe.e)(Xj(je,le))}`
      }(oe, ie, Pe.boundAtMs, ve) : "", ge = `${Ej(ee,Ke)}${Fe}`, te = WQ({
        kind: "recovered",
        code: "CORE-renderLost",
        site: ue,
        fatal: !1,
        message: ge,
        details: Ge,
        error: Ne,
        countAs: he
      });
      return bQ("ga", (async () => {
        const {
          logError: Qe
        } = await Promise.resolve().then((() => je(5121))), le = `${me.d["webgpu"===ee?"WebGPU":"WebGL2"]}\n Error: ${Se}`;
        Qe("warning", le), Qe("error", le)
      })), te
    }

    function jl(ee, Qe) {
      var je, le;
      const Me = null === ee.name ? "TEXTURE-sources" : null === ee.url ? "TEXTURE-nourl" : ee.error instanceof Je.c ? `TEXTURE-${ee.error.status}` : "TEXTURE-network",
        ae = null === ee.name ? "terrain textures could not load" : `terrain texture ${ee.name} could not load`,
        Re = {
          texture: null !== (je = ee.name) && void 0 !== je ? je : "",
          url: null !== (le = ee.url) && void 0 !== le ? le : "",
          wasmBuild: Qe.wasm,
          clientVersion: Qe.client
        };
      return WQ({
        kind: "terrainTexture",
        code: Me,
        site: Ge.J,
        fatal: !1,
        message: ae,
        details: Re,
        error: ee.error
      })
    }
    const ll = {
      previewAnimations: {
        site: Ze,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: eQ,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Ml(ee, Qe, je, le) {
      const {
        site: Me,
        prefix: ae,
        name: Re
      } = ll[ee], {
        stage: ne,
        error: Ye
      } = je;
      return WQ({
        kind: ee,
        code: "decode" === ne ? null === Ye ? `${ae}-decode` : `${ae}-trap` : Ye instanceof Te.g ? `${ae}-${Ye.status}` : `${ae}-network`,
        site: Me,
        fatal: !1,
        message: "decode" === ne ? `${Re} did not decode` : `${Re} could not load`,
        details: {
          url: Qe,
          wasmBuild: le.wasm,
          clientVersion: le.client
        },
        error: Ye
      })
    }
    const al = "staleBuild";

    function Rl(ee, Qe, je) {
      const le = {
          failedSite: ee.site,
          url: ee.url,
          from: ee.from,
          sameBuild: String(ee.from === Qe),
          reloadMs: String(Math.max(0, Date.now() - ee.at)),
          wasmBuild: je.wasm,
          clientVersion: je.client
        },
        Me = `reloaded into a newer build after ${ee.site} failed to load: ${ee.error}`;
      return WQ({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: al,
        fatal: !1,
        message: Me,
        details: le
      })
    }
  },
  39727: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      c: () => Me,
      d: () => Re,
      f: () => Ye
    });
    var le = je(6839);
    const Me = 3e4,
      ae = 900;

    function Re(ee, Qe) {
      const je = null === ee ? 0 : Qe - ee;
      return je <= ae ? je : 0
    }
    class ne {
      constructor(ee) {
        this.cK = ee, this.waitedMs = 0, this.lastMs = null
      }
      frame(ee, Qe) {
        return !!Qe || (this.waitedMs += Re(this.lastMs, ee), this.lastMs = ee, !(this.waitedMs < Me) && (this.cK(), !0))
      }
    }

    function Ye(ee, Qe) {
      return 0 === (ee & le.S.ChunkRequested) ? "no_chunk_request" : 0 === (ee & le.S.ChunkStored) ? "chunk_not_stored" : 0 === (ee & le.S.MeshLanded) ? "not_meshed" : null === Qe ? "no_frame_drawn" : 0 === Qe.terrainParts ? "no_terrain_parts" : Qe.terrainCompiling > 0 ? "terrain_compiling" : Qe.terrainOpaque + Qe.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39725: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      h: () => Re,
      i: () => oe
    });
    var le = je(856),
      Me = je(39727);
    const ae = ["view", "startup", "skipped"];

    function Re(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
      return 0 === ee.clientWidth || 0 === ee.clientHeight || 0 === Qe.width || 0 === Qe.height
    }

    function ne(ee) {
      if (null === ee) return "none";
      const [Qe, je, le, Me] = ee, ae = [
        ["link", Qe],
        ["terrain", je],
        ["held", le],
        ["other", Me]
      ];
      let Re = "none",
        ne = 0;
      for (const [Ye, re] of ae) re > ne && (Re = Ye, ne = re);
      return Re
    }
    class Ye {
      constructor(ee) {
        this.gap = ee, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ee, Qe) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ee, Qe || this.pageShown(ee))
      }
      pageShown(ee) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ee, this.gap.restart(ee))
      }
      animationFrame(ee, Qe, je) {
        !this.open || null === this.visibleFromMs || ee <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Qe ? this.gap.paced() : "skipped" === Qe ? this.undrawn.skipped++ : "none" === Qe && this.undrawn[je ? "startup" : "view"]++)
      }
      frame(ee) {
        this.open && (this.drawnMs += (0, Me.d)(this.lastFrameMs, ee), this.lastFrameMs = ee, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ee, Qe) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const je = null === this.visibleFromMs ? null : this.gap.words(!1, Qe);
        return this.gap.stop(), {
          end: ee,
          waitedMs: Math.max(Qe - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Qe - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: je
        }
      }
    }

    function re(ee) {
      return ee < 5e3 ? "brief" : ee < 15e3 ? "short" : ee < 6e4 ? "long" : "very_long"
    }

    function oe(ee, Qe) {
      var je, Me;
      const Re = [...null === ee.page ? [] : ee.page.split(" "), ...ae.filter((Qe => ee.undrawn[Qe] > 0)).map((ee => `undrawn:${ee}`)), ...Qe.canvasEmpty ? ["canvas:empty"] : []],
        Ye = [
          ["", `first view unshown, ${Qe.cause}, ended ${ee.end}`],
          [", ", 0 === ee.visibleMs ? "visible none" : `visible ${re(ee.visibleMs)}`],
          [", ", 0 === ee.frames ? "no frames" : `drew ${re(ee.drawnMs)}`], ...Re.map(((ee, Qe) => [0 === Qe ? ", " : " ", ee])), [", ", `waited ${re(ee.waitedMs)}`],
          [", ", Qe.bound ? "bound" : "unbound"], ...Qe.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", Qe.startupLoaded ? "startup in" : "startup out"],
          [", ", Qe.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${ne(Qe.wait)}${(null!==(je=null===(Me=Qe.wait)||void 0===Me?void 0:Me[4])&&void 0!==je?je:0)>0?" gapped":""}`]
        ];
      let oe = "";
      for (const [ae, ne] of Ye) {
        const ee = oe + ae + ne;
        if (ee.length > le.V) break;
        oe = ee
      }
      return oe
    }
  },
  39735: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      h: () => Pe,
      k: () => fe,
      l: () => Ne,
      p: () => ie,
      r: () => Ae,
      v: () => oe,
      w: () => Ke,
      z: () => we
    });
    class le extends Error {
      constructor(ee) {
        super(`the join's code did not load: ${ee instanceof Error?ee.message:String(ee)}`, {
          cause: ee
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ee || void 0 === ee ? void 0 : ee.request
      }
    }
    let Me = null,
      ae = null,
      Re = null;
    const ne = [];
    let Ye = null;

    function re(ee, Qe) {
      try {
        ee(Qe)
      } catch (je) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", je)
      }
    }

    function oe() {
      return Ye
    }

    function Ke(ee) {
      ne.push(ee), null !== Ye && re(ee, Ye)
    }

    function ie(ee) {
      return Me ??= Promise.all([je.e(94), je.e(127), je.e(97), je.e(181), je.e(101), je.e(246), je.e(286), je.e(125), je.e(274), je.e(105), je.e(146), je.e(342), je.e(270), je.e(343), je.e(104), je.e(245), je.e(55), je.e(188), je.e(118), je.e(231), je.e(147), je.e(344), je.e(78)]).then((() => je(46298))).then((Qe => {
        Qe.loadAudio(ee), Ye = Qe;
        for (const ee of ne) re(ee, Qe);
        return Qe
      })).catch((ee => {
        throw Me = null, ee
      })), Me
    }
    async function Ae(ee, Qe) {
      try {
        const je = await ie(ee);
        await je.loadClientGame(Qe)
      } catch (je) {
        throw new le(je)
      }
    }

    function we(ee, Qe) {
      ae = {
        running: ee,
        shell: Qe
      }
    }

    function fe() {
      return Re
    }
    async function Ne(ee) {
      const Qe = ae;
      if ((null === Qe || void 0 === Qe ? void 0 : Qe.running) !== ee) throw new Error("the core's session has ended");
      const je = await ie(Qe.shell.audio).catch((ee => {
        throw new le(ee)
      }));
      if (null !== Re) return Re;
      if (ae !== Qe || ee.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Re = je.startGameHost(ee, Qe.shell), null === Re) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Re
    }

    function Pe() {
      null !== Re && (null !== Ye ? Ye.endGameHost(Re) : Re.closeGame()), Re = null, ae = null
    }
  },
  39593: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    const le = {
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
  39742: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      e: () => ae,
      f: () => Re,
      j: () => Me,
      l: () => Ae,
      p: () => oe,
      s: () => Ye,
      w: () => ie,
      y: () => Ke,
      z: () => ne
    });
    var le = je(2218);
    const Me = new Uint8Array([12]),
      ae = 2e3,
      Re = 257;

    function ne(ee) {
      const Qe = new Uint8Array(4);
      return new DataView(Qe.buffer).setUint32(0, ee, !0), Qe
    }
    class Ye extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class re extends Error {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ee), this.stage = Qe, this.code = je, this.serverText = le, this.socketOpened = Me, this.name = "JoinError"
      }
    }
    class oe extends Error {
      constructor(ee) {
        super(ee), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Ke extends Error {
      constructor(ee) {
        super((0, le.h)(ee), {
          cause: ee
        }), this.name = "TrafficCheckError"
      }
    }
    class ie extends Error {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ee, {
          cause: je
        }), this.networkLost = Qe, this.httpStatus = le, this.name = "SeatRequestError"
      }
    }
    class Ae extends Error {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ee), this.code = Qe, this.serverText = je, this.name = "MatchmakeError"
      }
    }
  },
  39747: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ae,
      i: () => ie,
      l: () => we
    });
    var le = je(4386),
      Me = je(3067),
      ae = je(39749),
      Re = je(8515),
      ne = je(39754),
      Ye = je(39742),
      re = je(39759);
    const oe = "seat reservation expired.",
      Ke = "early_leave";

    function ie(ee) {
      if (ee instanceof Re.h) return "expected";
      if (ee instanceof Ye.w) return ee.networkLost ? "expected" : "unrecognised";
      if (ee instanceof Ye.d) {
        if ("closed" === ee.stage && (0 === ee.code || (0, Me.f)(ee.code))) return "expected";
        if ("roomError" === ee.stage && (ee.serverText === oe || ee.serverText === Ke)) return "expected"
      }
      return ee instanceof Ye.d || ee instanceof Ye.l ? null === (0, ne.f)(ee.code).name ? "unrecognised" : "known" : (0, le.e)(ee) ? "expected" : ee instanceof Ye.y || ee instanceof re.c ? "known" : "unrecognised"
    }

    function Ae(ee) {
      return ee instanceof Re.h ? "timedOut" : "expected" !== ie(ee) || (0, le.e)(ee) || ee instanceof Ye.d && 1001 === ee.code ? void 0 : "failed"
    }

    function we(ee) {
      return ee instanceof Ye.d && "attach" !== ee.stage ? (0, ae.c)(ee, "closed" !== ee.stage || ee.socketOpened ? "socket" : "socket_unopened") : ee instanceof Ye.w ? {
        at: "seat_lost",
        code: ee.httpStatus
      } : ee instanceof Ye.l || ee instanceof Re.h ? (0, ae.c)(ee, ee instanceof Re.h ? ee.leg : "seat") : void 0
    }
  },
  39762: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      g: () => ie,
      k: () => Ke
    });
    var le = je(42);
    const Me = "wasmJoinWarm",
      ae = 8,
      Re = 64;

    function ne(ee) {
      return "number" === typeof ee && Number.isInteger(ee) && ee >= 0 && ee <= 4294967295
    }

    function Ye(ee) {
      if ("object" !== typeof ee || null === ee) return !1;
      const {
        game: Qe,
        codes: je
      } = ee;
      return "string" === typeof Qe && "" !== Qe && Array.isArray(je) && je.every(ne)
    }

    function re(ee) {
      const Qe = ee.getItem(Me);
      return Array.isArray(Qe) ? Qe.filter(Ye).slice(0, ae) : []
    }

    function oe(ee) {
      var Qe;
      const je = re(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.i),
        Me = null === ee ? je[0] : je.find((Qe => Qe.game === ee));
      return Uint32Array.from(null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.codes.slice(0, Re)) && void 0 !== Qe ? Qe : [])
    }

    function Ke() {
      var ee, Qe;
      return null !== (ee = null === (Qe = re(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : le.i)[0]) || void 0 === Qe ? void 0 : Qe.game) && void 0 !== ee ? ee : null
    }

    function ie(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : le.i;
      const Ye = Array.from(Qe).filter(ne).slice(0, Re);
      if ("" === ee || 0 === Ye.length) return;
      const oe = re(je).filter((Qe => Qe.game !== ee));
      je.setItem(Me, [{
        game: ee,
        codes: Ye
      }, ...oe].slice(0, ae))
    }
  },
  39777: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      h: () => re,
      j: () => Ae,
      l: () => Ke
    });
    var le = je(3003),
      Me = je(6834),
      ae = je(39786),
      Re = je(39791),
      ne = je(39333);
    const Ye = 395,
      re = 2147483648,
      oe = new Uint8Array(0);
    class Ke extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class ie extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Ae {
      constructor(ee, Qe, je) {
        var le, Me, Re, ne;
        let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ee, this.build = Qe, this.onFailure = je, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.fK = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (le = Ye.fetchFile) && void 0 !== le ? le : ee => (0, ae.h)(ee), this.onWritten = null !== (Me = Ye.onWritten) && void 0 !== Me ? Me : null, this.onTaken = null !== (Re = Ye.onTaken) && void 0 !== Re ? Re : null, this.onPackFileFailed = null !== (ne = Ye.onPackFileFailed) && void 0 !== ne ? ne : null, this.startupLeft = new Set(ee.startup);
        for (const ae of ee.startup) this.request(ae)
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
      drawnUrl(ee) {
        return this.drawn.get(ee)
      }
      request(ee) {
        const Qe = this.pending.get(ee);
        if (!0 === (null === Qe || void 0 === Qe ? void 0 : Qe.ask)) return;
        const je = this.zK(ee, !0);
        je.recheck = void 0 !== Qe;
        const le = this.drawn.get(ee);
        if (void 0 !== le) return je.held = !0, je.recheck = !0, void this.fetch(ee, je, le);
        this.fetchWanted(ee, je)
      }
      async refresh() {
        const ee = ++this.refreshes,
          Qe = new Set;
        for (const Re of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ee of Re) 0 === (ee & ae.g) && Qe.add(ee);
        const je = [...Qe];
        let le;
        try {
          le = await Promise.all(je.map((ee => this.wanted(ee))))
        } catch {
          return null
        }
        if (ee !== this.refreshes) return null;
        const Me = {
          resent: 0,
          refetched: 0,
          delivered: je.filter((ee => this.drawn.has(ee))).length
        };
        return je.forEach(((ee, Qe) => {
          const {
            url: je,
            inPlaceOf: ae
          } = le[Qe], Re = this.pending.get(ee);
          if (void 0 !== Re) {
            if (Re.held || void 0 === Re.url) return void(Re.recheck = !0);
            if (Re.url === je) return;
            Me.refetched++;
            const Qe = this.zK(ee, Re.ask);
            return Qe.recheck = Re.recheck, void this.fetch(ee, Qe, je, ae)
          }
          const ne = this.written.get(ee);
          void 0 === ne ? this.drawn.get(ee) !== (null !== je && void 0 !== je ? je : void 0) && (Me.resent++, this.fetch(ee, this.zK(ee, !1), je, ae)) : ne.url !== (null !== je && void 0 !== je ? je : "") && (ne.attempt.recheck = !0)
        })), Me
      }
      taken(ee, Qe) {
        const je = new Set,
          le = new Set;
        for (const Me of Array.from(Qe)) 0 === (Me & re) ? je.add(Me) : le.add((Me & ~re) >>> 0);
        for (const [Me, ae] of this.written) ae.seq > ee || (this.written.delete(Me), je.has(ae.seq) ? this.refusedFile(Me, ae) : this.takenFile(Me, ae, !ae.empty && !le.has(ae.seq)))
      }
      takenFile(ee, Qe, je) {
        const {
          attempt: le
        } = Qe;
        if (je) {
          var Me;
          this.drawn.set(ee, Qe.url), this.undrawn.delete(ee), void 0 !== le.inPlaceOf ? this.refusedPack.set(ee, le.inPlaceOf) : le.held || this.refusedPack.delete(ee), null === (Me = this.onTaken) || void 0 === Me || Me.call(this, ee, !0);
          const je = this.pending.get(ee);
          if (!0 === (null === je || void 0 === je ? void 0 : je.held) && je.url !== Qe.url) {
            const je = this.zK(ee, !0);
            je.held = !0, je.recheck = !0, this.fetch(ee, je, Qe.url)
          }
        } else {
          var ae;
          this.drawn.has(ee) || this.undrawn.add(ee), null === (ae = this.onTaken) || void 0 === ae || ae.call(this, ee, !1)
        }
        le.recheck && this.resendIfChanged(ee)
      }
      refusedFile(ee, Qe) {
        var je, le;
        if (null === (je = this.onTaken) || void 0 === je || je.call(this, ee, !1), this.refusedPack.set(ee, Qe.url), this.pending.has(ee)) return void(null === (le = this.onPackFileFailed) || void 0 === le || le.call(this, ee, we(Qe.url)));
        const Me = this.zK(ee, Qe.attempt.ask);
        Me.recheck = Qe.attempt.recheck, this.afterRefusal(ee, Me, Qe.url)
      }
      async afterRefusal(ee, Qe, je) {
        var le;
        let Me;
        try {
          Me = await this.wanted(ee)
        } catch (ae) {
          return void(this.pending.get(ee) === Qe && this.giveUp(ee, Qe, je, ae))
        }
        this.pending.get(ee) === Qe && (Me.inPlaceOf !== je ? Qe.ask || (null !== (le = Me.url) && void 0 !== le ? le : void 0) !== this.drawn.get(ee) ? this.fetch(ee, Qe, Me.url, Me.inPlaceOf) : this.pending.delete(ee) : this.fallBack(ee, Qe, je, we(je)))
      }
      zK(ee, Qe) {
        const je = {
          url: void 0,
          ask: Qe,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ee, je);
        for (let le = this.ready.length - 1; le >= 0; le--) this.ready[le].file === ee && this.ready.splice(le, 1);
        return je
      }
      async wanted(ee) {
        const Qe = await this.files.url(ee);
        return null !== Qe && this.refusedPack.get(ee) === Qe ? {
          url: await this.files.shippedUrl(ee),
          inPlaceOf: Qe
        } : {
          url: Qe,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ee, Qe) {
        const je = this.files.url(ee);
        je instanceof Promise ? je.then((je => {
          this.fetchFound(ee, Qe, je)
        }), (je => {
          this.pending.get(ee) === Qe && this.giveUp(ee, Qe, "", je)
        })) : this.fetchFound(ee, Qe, je)
      }
      fetchFound(ee, Qe, je) {
        null !== je && this.refusedPack.get(ee) === je ? Promise.resolve(this.files.shippedUrl(ee)).then((le => {
          this.fetch(ee, Qe, le, je)
        }), (le => {
          this.pending.get(ee) === Qe && this.giveUp(ee, Qe, je, le)
        })) : this.fetch(ee, Qe, je)
      }
      fetch(ee, Qe, je, le) {
        this.pending.get(ee) === Qe && (Qe.url = je, Qe.inPlaceOf = le, null !== je ? this.load(ee, Qe, je) : this.buildFile(ee, Qe, "", oe))
      }
      load(ee, Qe, je) {
        const le = this.fK.get(ee);
        (null === le || void 0 === le ? void 0 : le.url) !== je ? this.fetchFile(je).then((le => {
          var Me, ae;
          this.pending.get(ee) === Qe && (this.keptTotal += le.byteLength - (null !== (Me = null === (ae = this.fK.get(ee)) || void 0 === ae ? void 0 : ae.glb.byteLength) && void 0 !== Me ? Me : 0), this.fK.set(ee, {
            url: je,
            glb: le
          }), this.buildFile(ee, Qe, je, le))
        }), (le => {
          this.pending.get(ee) === Qe && this.fallBack(ee, Qe, je, le)
        })) : this.buildFile(ee, Qe, je, le.glb)
      }
      buildFile(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Re = le.byteLength > 0 && (0, ae.j)(je) ? (ee | ae.d) >>> 0 : ee;
        this.queueRecord(ee, Qe, je, le, this.build(Re, le), Me)
      }
      queueRecord(ee, Qe, je, le, ae, ne) {
        ae.then((ae => {
          if (this.pending.get(ee) !== Qe) return;
          if (Me.q + (0, Me.ue)(ae.byteLength) > Me.Mc) return void this.ringRefused(ee, Qe, je, new Ke(`${fe(je)}'s record is ${ae.byteLength-Re.b} bytes, past the cmd ring's ${Me.Mc}`), ne);
          const Ye = {
            file: ee,
            url: je,
            payload: ae,
            glb: le,
            attempt: Qe
          };
          ne ? this.ready.unshift(Ye) : this.ready.push(Ye)
        }))
      }
      async fallBack(ee, Qe, je, le) {
        var Me;
        let ae = null,
          Re = le;
        try {
          ae = await this.files.shippedUrl(ee)
        } catch (ne) {
          Re = ne
        }
        this.pending.get(ee) === Qe && (null !== ae && ae !== je ? (null === (Me = this.onPackFileFailed) || void 0 === Me || Me.call(this, ee, le), Qe.ask || this.drawn.get(ee) !== ae ? (Qe.url = ae, Qe.inPlaceOf = je, this.load(ee, Qe, ae)) : this.pending.delete(ee)) : this.giveUp(ee, Qe, je, Re))
      }
      ringRefused(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, ae.j)(je) ? this.fallBack(ee, Qe, je, le): this.giveUp(ee, Qe, je, le, Me)
      }
      giveUp(ee, Qe, je, Me) {
        let ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ee,
          url: fe(je),
          error: Me,
          startup: this.startupLeft.has(ee)
        }), Qe.ask || !this.drawn.has(ee) ? (0, le.R)(Me) ? this.queueRecord(ee, Qe, je, oe, Promise.resolve((0, Re.i)(ee, (0, ne.h)(Me))), ae) : this.buildFile(ee, Qe, je, oe, ae) : this.pending.delete(ee)
      }
      async resendIfChanged(ee) {
        var Qe;
        if (0 !== (ee & ae.g)) return;
        let je;
        try {
          je = await this.wanted(ee)
        } catch {
          return
        }(null !== (Qe = je.url) && void 0 !== Qe ? Qe : void 0) === this.drawn.get(ee) || this.pending.has(ee) || this.written.has(ee) || this.fetch(ee, this.zK(ee, !1), je.url, je.inPlaceOf)
      }
      drain(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ee) return;
        let je = 0,
          le = 0;
        for (; le < this.ready.length && je < 262144;) {
          const ne = this.ready[le];
          if (this.written.has(ne.file)) {
            le++;
            continue
          }
          const oe = this.nextSeq;
          new DataView(ne.payload.buffer, ne.payload.byteOffset, ne.payload.byteLength).setUint32(Re.f, oe, !0);
          const ie = ne.attempt.held && ne.glb.byteLength > 0 && this.drawn.get(ne.file) === ne.url;
          if (ee(Ye, ie ? 1 : 0, ne.payload)) {
            if (this.nextSeq = oe >= re - 1 ? 1 : oe + 1, this.ready.splice(le, 1), je += ne.payload.byteLength, this.pending.delete(ne.file), this.startupLeft.delete(ne.file), this.written.set(ne.file, {
                seq: oe,
                url: ne.url,
                empty: 0 === ne.glb.byteLength,
                attempt: ne.attempt
              }), ne.glb.byteLength > 0) try {
              var Me;
              null === (Me = this.onWritten) || void 0 === Me || Me.call(this, ne.file, ne.glb)
            } catch (ae) {
              console.warn("ModelFeed: reading the file's images failed", ae)
            }
          } else {
            if (null === Qe || 0 === ne.glb.byteLength || Qe(ne.payload.byteLength)) return;
            this.ready.splice(le, 1);
            const ee = new Ke(`${fe(ne.url)}'s record is ${ne.payload.byteLength-Re.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(ne.file, ne.attempt, ne.url, ee, !0)
          }
        }
      }
    }

    function we(ee) {
      return new ie(`presentation refused ${fe(ee)}`)
    }

    function fe(ee) {
      return ee.startsWith("data:") ? `${ee.slice(0,Math.min(Math.max(ee.indexOf(","),5),64))},...` : ee
    }
  },
  39786: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      g: () => ae,
      h: () => oe,
      j: () => ne,
      k: () => re,
      m: () => Ye
    });
    var le = je(3003),
      Me = je(5354);
    const ae = 2147483648,
      Re = 1073741824;

    function ne(ee) {
      return ee.startsWith("data:")
    }

    function Ye(ee) {
      let {
        onTableFailed: Qe,
        packUrl: je
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const le = re();
      le.catch((ee => {
        null === Qe || void 0 === Qe || Qe(ee)
      }));
      const Me = async Qe => (await le).fileUrl((Qe & ~ae) >>> 0, ee);
      return {
        startup: [],
        url: async ee => {
          if (je && 0 === (ee & ae)) {
            const Qe = await le,
              Me = Qe.filePackName(ee),
              ae = null === Me || "lifeform" === Qe.fileSource(ee) ? null : je(Me);
            if (null !== ae) return ae
          }
          return Me(ee)
        },
        shippedUrl: Me
      }
    }

    function re() {
      return je.e(55).then((() => je(46300)))
    }
    async function oe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ee.startsWith("data:") ? (0, Me.d)(ee.slice(ee.indexOf(",") + 1), Qe) : (0, le.H)(ee, {
        spare: Qe
      })
    }
  },
  39791: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      f: () => re,
      g: () => we,
      i: () => ie,
      j: () => Ke,
      k: () => Ae
    });
    const le = 826427981,
      Me = 1,
      ae = 2,
      Re = 44,
      ne = 58,
      Ye = 8,
      re = 4;

    function oe(ee, Qe, je) {
      const Me = (new TextEncoder).encode(je),
        ae = Ye + 4 * (Qe.length + 2),
        Re = new Uint8Array(ae + (Me.byteLength + 3 & -4)),
        ne = new DataView(Re.buffer);
      return ne.setUint32(0, ee, !0), ne.setUint32(Ye, le, !0), Qe.forEach(((ee, Qe) => {
        ne.setUint32(Ye + 4 * (Qe + 1), ee, !0)
      })), ne.setUint32(ae - 4, Me.byteLength, !0), Re.set(Me, ae), Re
    }

    function Ke(ee, Qe) {
      return oe(ee, [ae], Qe)
    }

    function ie(ee, Qe) {
      return oe(ee, [Me, ne], Qe)
    }

    function Ae(ee, Qe) {
      return oe(ee, [Me, Re], Qe)
    }

    function we(ee) {
      const Qe = Ye;
      if (ee.byteLength < Qe + 12) return !1;
      const je = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      return je.getUint32(Qe, !0) === le && je.getUint32(Qe + 4, !0) === Me && je.getUint32(Qe + 8, !0) === Re
    }
  },
  39601: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      c: () => oe,
      e: () => Re,
      f: () => Ye
    });
    var le = je(39333);
    class Me extends Error {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ee}: the module trapped${je?" in an earlier call":""}: ${String(Qe)}`, {
          cause: Qe
        }), this.site = ee, this.trap = Qe, this.earlier = je, this.name = "ModuleTrapError", Qe instanceof Error && void 0 !== Qe.stack && (this.stack = `${this.name}: ${this.message}\n${Qe.stack}`)
      }
    }
    const ae = new WeakMap;

    function Re(ee) {
      return ae.has(ee)
    }

    function ne(ee, Qe) {
      ae.has(ee) || ae.set(ee, Qe)
    }

    function Ye(ee, Qe) {
      return !!(0, le.g)(Qe) && (ne(ee, Qe), !0)
    }
    const re = [
      ["error", ee => ee.error],
      ["unhandledrejection", ee => ee.reason]
    ];

    function oe(ee, Qe, je) {
      let Re = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return ae.has(ee) ? Promise.reject(new Me(Qe, ae.get(ee), !0)) : new Promise(((ae, Ye) => {
        const oe = je => {
            ne(ee, je), Ae(), Ye(new Me(Qe, je))
          },
          Ke = ee => {
            ee instanceof WebAssembly.RuntimeError ? oe(ee) : (Ae(), Ye(ee))
          },
          ie = re.map((ee => {
            let [Qe, je] = ee;
            return [Qe, ee => {
              const Qe = je(ee);
              (0, le.g)(Qe) && oe(Qe)
            }]
          })),
          Ae = () => {
            for (const [ee, Qe] of ie) null === Re || void 0 === Re || Re.removeEventListener(ee, Qe)
          };
        for (const [ee, Qe] of ie) null === Re || void 0 === Re || Re.addEventListener(ee, Qe);
        let we;
        try {
          we = je()
        } catch (fe) {
          return void Ke(fe)
        }
        we.then((ee => {
          Ae(), ae(ee)
        }), Ke)
      }))
    }
  },
  39583: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => se,
      e: () => ye,
      h: () => QQ,
      l: () => Ze,
      p: () => Ce,
      t: () => He,
      u: () => Je,
      x: () => ke,
      B: () => Xe,
      E: () => nQ,
      F: () => RQ,
      H: () => ue,
      I: () => be,
      L: () => Ee,
      O: () => YQ,
      R: () => Ve,
      T: () => jQ,
      U: () => De,
      Y: () => xe,
      $: () => rQ
    });
    var le = je(151),
      Me = je(20),
      ae = je(5711),
      Re = je(795),
      ne = je(991),
      Ye = je(42),
      re = je(1057),
      oe = je(976),
      Ke = je(39589),
      ie = je(39608),
      Ae = je(39628),
      we = je(918),
      fe = je(117);
    const Ne = 1,
      Pe = 2;

    function me(ee) {
      return function(ee, Qe, je, le) {
        if ("android" === Qe && !je) return "flush" === le ? "webgl" === ee ? Ne : void 0 : "pause_compiles" !== le || "webgl" !== ee && "webgpu" !== ee ? void 0 : Pe
      }(ee, (0, fe.pageOperatingSystem)(), (0, fe.isMobileApp)(), we.e.android_held_frames_v1)
    }
    var pe = je(39651);
    const ce = 1,
      ve = new Set(["intel_gen7_8", "intel_gen9"]),
      Se = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      he = ve;

    function Ge(ee) {
      return function(ee, Qe, je, le) {
        if ("webgl" !== ee || "windows" !== Qe) return;
        const Me = le();
        return null !== Me && (ve.has(Me) || Se.has(Me) && "capped" === je) ? ce : void 0
      }(ee.backend, (0, fe.pageOperatingSystem)(), we.e.khr_warm_links_v1, (() => (0, pe.c)(ee)))
    }

    function Fe(ee) {
      return function(ee, Qe, je) {
        if ("webgl" !== ee || "windows" !== Qe) return;
        const le = je();
        return (null === le || !he.has(le)) && void 0
      }(ee.backend, (0, fe.pageOperatingSystem)(), (() => (0, pe.c)(ee)))
    }
    var ge = je(39658),
      te = (je(39704), je(39820)),
      Be = je(39687),
      ze = je(39614);
    const Le = "wasmJoinBuild";
    let Te = null,
      Ue = null,
      qe = null;

    function Je(ee) {
      qe = ee
    }
    let We = !1;

    function Ce() {
      We = !0
    }

    function ye() {
      return We
    }
    let Ie = !1;

    function He() {
      Ie = !0
    }

    function se() {
      return Ie
    }

    function be() {
      return qe
    }
    let de = null;

    function ke(ee) {
      de = ee, (0, ne.d)(ee), re.d.noteOpened()
    }
    const Oe = "wasmClientRenderLost";

    function Xe() {
      Ye.k.setItem(Oe, !0)
    }

    function xe() {
      return !0 === Ye.k.getItem(Oe)
    }

    function Ee() {
      return de
    }

    function Ve() {
      if (null === Te) {
        Ye.i.removeItem("wasmLastPick"), Ye.i.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, ne.h)(), Te = (0, oe.o)().then((() => (0, Ke.H)(ge.f))).then((ee => (re.d.notePick(ee), null === ee || (0, Ke.m)(ee) || (Ue = te.c[ee.backend], Me.d.followGameGpu("webgpu" === ee.backend ? ee.adapter : null), "webgpu" === ee.backend && (0, Be.f)()), ee)))
      }
      return Te
    }

    function ue() {
      return Ue
    }

    function Ze(ee) {
      return ee ? ee.load() : Promise.resolve().then((function() {
        var ee = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ee.code = "MODULE_NOT_FOUND", ee
      })).then((ee => ee.bloxdWasmClient))
    }

    function De(ee) {
      Ye.i.setItem(Le, ee)
    }

    function eQ(ee, Qe) {
      const je = Ye.i.getItem(Le);
      return null === je ? function(ee) {
        if (void 0 !== (0, le.c)(ee, "webgpu") && (0, Ke.E)()) return "webgpu";
        return !1 === (0, Re.j)() ? "webgl1" : "webgl"
      }(ee) : "none" === je ? null : "string" === typeof je && void 0 !== (0, le.c)(ee, je) ? je : (Qe && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(je)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function QQ() {
      if (null === ge.f) return Ze(null);
      const ee = eQ(ge.f, !0);
      return null === ee ? null : ge.f[ee]()
    }

    function jQ() {
      null === Te && null !== ge.f && "webgl" === eQ(ge.f, !1) && (0, ze.e)()
    }
    let lQ = null,
      MQ = null,
      aQ = null;

    function RQ() {
      return lQ ??= Ve().then((async ee => {
        const Qe = null !== ee && !(0, Ke.m)(ee),
          je = Qe ? Ge(ee) : void 0,
          le = {
            indirectHangs: Qe && await (0, Ke.T)(ee, window.location.search),
            storagePullBreaks: Qe && (0, Ke.fb)(ee, window.location.search),
            splitPassBreaks: Qe && (0, Ke.bb)(ee, window.location.search),
            earlySky: Qe && (0, Ke.P)(ee, window.location.search),
            instancedTerrain: Qe ? (0, Ke.V)(ee, window.location.search) : null,
            cellLight: Qe && await (0, ae.i)("cellLight"),
            framesAhead: (0, Ke.h)(window.location.search, Qe ? ee : null),
            webGpuRestores: !Qe || (0, Ke.jb)(ee, (0, Ae.b)()),
            bufferCopiesCrash: Qe && (0, Ke.L)(ee, window.location.search),
            firstVertex: Qe ? (0, ie.e)(ee.backend, window.location.search) : void 0,
            khrWarmLinks: je,
            khrWarmGate: (Me = je, function(ee, Qe) {
              return (void 0 === ee || "gate_off" !== Qe) && void 0
            }(Me, we.e.khr_warm_gate_v1)),
            underwaterTwins: Qe ? Fe(ee) : void 0,
            heldFrames: Qe ? me(ee.backend) : void 0,
            lifeformFold: Qe ? (0, Ke.X)(ee, window.location.search) : null
          };
        var Me;
        return MQ = le.indirectHangs, aQ = !le.webGpuRestores, le
      })), lQ
    }

    function nQ() {
      return MQ
    }

    function YQ() {
      return aQ
    }
    async function rQ() {
      const ee = null === Te ? null : await Te;
      return null !== ee && (0, Ke.m)(ee) && (Te = null, lQ = null, MQ = null, aQ = null), Ve()
    }
  },
  39608: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      e: () => ae
    });
    var le = je(909);
    const Me = "provokingVertex";

    function ae(ee, Qe) {
      if ("webgl" !== ee) return;
      const je = new URLSearchParams(Qe).get(Me);
      return "first" === je || "last" !== je && null
    }
    const Re = new WeakSet;

    function ne(ee, Qe) {
      var je, Me;
      let ae = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (je = null === (Me = globalThis.navigator) || void 0 === Me ? void 0 : Me.userAgent) && void 0 !== je ? je : "";
      try {
        !1 === Qe || Re.has(ee) || (Re.add(ee), ee.addEventListener("webglcontextrestored", (() => {
          ne(ee, Qe, ae)
        })));
        const je = ee.getContext("webgl2");
        if (null === je || je.isContextLost()) return !1;
        if (!(null !== Qe && void 0 !== Qe ? Qe : function(ee, Qe) {
            var je, Me;
            const ae = ee.getExtension("WEBGL_debug_renderer_info");
            if (null === ae) return !1;
            return function(ee, Qe, je) {
              return je.includes("Windows") && "adreno_6" === (0, le.i)(ee, Qe)
            }(String(null !== (je = ee.getParameter(ae.UNMASKED_VENDOR_WEBGL)) && void 0 !== je ? je : ""), String(null !== (Me = ee.getParameter(ae.UNMASKED_RENDERER_WEBGL)) && void 0 !== Me ? Me : ""), Qe)
          }(je, ae))) return !1;
        const Me = je.getExtension("WEBGL_provoking_vertex");
        return null !== Me && (Me.provokingVertexWEBGL(Me.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Ye) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Ye), !1
      }
    }
  },
  39622: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      f: () => ne,
      j: () => oe,
      l: () => Re
    });
    var le = je(999),
      Me = je(1006);
    let ae;

    function Re(ee) {
      var Qe;
      const je = ae;
      return ae = void 0, null !== (Qe = Ye(ee)) && void 0 !== Qe ? Qe : je
    }

    function ne(ee) {
      try {
        const Qe = Ye(ee);
        void 0 !== Qe && (ae = Qe, (0, Me.g)((0, le.q)(Qe.reason, Qe.message)))
      } catch (Qe) {
        console.warn("Couldn't keep the WebGPU loss's cause", Qe)
      }
    }

    function Ye(ee) {
      var Qe;
      const je = null === ee || void 0 === ee || null === (Qe = ee.Mne) || void 0 === Qe ? void 0 : Qe.call(ee),
        le = null === ee || void 0 === ee ? void 0 : ee.lne();
      if (void 0 === le) return;
      const Me = new Error(le);
      return void 0 !== je && (Me.reason = je), Me
    }

    function re(ee) {
      return ee instanceof Error ? ee : void 0
    }

    function oe(ee, Qe) {
      return "lost" !== ee && "frames_refused" !== ee ? {} : (0, le.q)("frames_refused" === ee ? ee : null === Qe || void 0 === Qe ? void 0 : Qe.reason, null === Qe || void 0 === Qe ? void 0 : Qe.message)
    }
  },
  39678: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Ce,
      B: () => Ie,
      e: () => qe,
      h: () => ze,
      j: () => Be,
      n: () => te,
      r: () => Fe,
      s: () => pe,
      v: () => me,
      y: () => Ue,
      z: () => ye
    });
    var le = je(6839),
      Me = je(39687),
      ae = je(36913);
    const Re = 1,
      ne = 18,
      Ye = 19,
      re = 20,
      oe = 21,
      Ke = 22,
      ie = 23,
      Ae = {
        [Re]: "link",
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
        [ne]: "retry linked",
        [Ye]: "fallback linked",
        [re]: "fallback failed",
        [oe]: "link stalled",
        [Ke]: "link left pending",
        [ie]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function we(ee, Qe, je) {
      return ee === ne ? "program retry" : ee === Re ? "program link" : ee === oe ? "program link stall" : ee === Ke ? "program link pending" : ee === Ye || ee === re || ee === ie ? `program ${Qe} ${je}` : "program"
    }
    const fe = 6,
      Ne = 7,
      Pe = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [fe]: "meshes pack retry recovered",
        [Ne]: "meshes pack retry failed"
      };

    function me(ee, Qe) {
      return ee !== le.m.RenderInternal ? null : Qe === fe ? "recovered" : Qe === Ne ? "failed" : null
    }

    function pe(ee) {
      return "recovered" === ee ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const ce = {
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
      ve = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      Se = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      he = {
        11: "none read after view",
        12: "some read after view"
      },
      Ge = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...he,
        ...Se,
        14: "underwater twins tripped"
      };

    function Fe(ee, Qe) {
      return ee === le.m.RenderSerialLinks && void 0 !== Se[Qe]
    }
    const ge = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function te(ee, Qe) {
      return ee === le.m.RenderSerialLinks && void 0 !== he[Qe]
    }

    function Be(ee, Qe) {
      return ee === le.m.RenderInternal && (Qe >>> 8 & 255) === Ke
    }

    function ze(ee, Qe) {
      return ee === le.m.RenderSerialLinks && void 0 !== ge[15 & Qe]
    }
    const Le = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function Te(ee, Qe) {
      var je;
      return null !== (je = ee[Qe]) && void 0 !== je ? je : (0, ae.e)(Qe)
    }

    function Ue() {
      return (0, ae.e)((0, Me.c)())
    }

    function qe(ee, Qe) {
      switch (ee) {
        case le.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${Te(ce,Qe)}`, instance: String(Qe), group: String(ee)
          };
        case le.m.RenderChunkMeshNotDrawn: {
          const je = 0 === (128 & Qe) ? "" : " shortage",
            le = Qe >>> 8;
          return {
            words: ` ${Te(ve,127&Qe)}${je}${0===le?"":` kind ${(0,ae.e)(le)}`}`,
            instance: String(Qe),
            group: String(ee)
          }
        }
        case le.m.RenderInternal: {
          const je = Te(Pe, 255 & Qe),
            le = Qe >>> 8 & 255;
          if (0 === le) {
            const le = me(ee, Qe);
            return null !== le ? {
              words: ` ${je}`,
              instance: String(Qe),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: le
              }
            } : {
              words: ` ${je}`,
              instance: String(Qe),
              group: String(ee)
            }
          }
          const Me = Te(Ae, le),
            Re = Qe >>> 16;
          return {
            words: ` ${je} ${Me} program ${(0,ae.e)(Re)}`,
            instance: `${je} ${Me} ${Re}`,
            group: we(le, Me, je),
            gpuDetails: {
              programFailure: Me,
              program: String(Re)
            }
          }
        }
        case le.m.RenderSerialLinks: {
          if (ze(ee, Qe)) {
            const ee = function(ee) {
              const Qe = (Qe, je) => (0, ae.e)(ee >>> Qe & (1 << je) - 1),
                je = ee >>> 30 & 1 ? " restored" : "";
              return `link census ${ge[15&ee]} linked ${Qe(22,8)} failed ${Qe(4,6)} retried ${Qe(10,6)} fallback ${Qe(16,6)}${je}`
            }(Qe);
            return {
              words: ` ${ee}`,
              instance: String(15 & Qe),
              group: "link census",
              gpuDetails: {
                linkCensus: ee
              }
            }
          }
          const je = Te(Ge, Qe);
          return {
            words: ` ${je}`,
            instance: String(Qe),
            group: String(ee),
            gpuDetails: {
              serialLinks: je
            }
          }
        }
        case le.m.RenderGlErrorAfterRestore: {
          const je = Te(Le, 65535 & Qe),
            le = Qe >>> 16,
            Me = 65535 !== le;
          return {
            words: ` ${je}${Me?` program ${(0,ae.e)(le)}`:""}`,
            instance: String(Qe),
            group: String(ee),
            gpuDetails: Me ? {
              glError: je,
              program: String(le)
            } : {
              glError: je
            }
          }
        }
        default:
          return null
      }
    }
    const Je = 2,
      We = new Map;

    function Ce(ee) {
      let {
        group: Qe,
        instance: je
      } = ee, le = We.get(Qe);
      return void 0 === le && (le = [], We.set(Qe, le)), !le.includes(je) && (le.length >= Je || (le.push(je), !1))
    }

    function ye() {
      return We.size > 0
    }

    function Ie() {
      We.clear()
    }
  },
  39658: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      f: () => ae
    });
    var le = je(39667);
    const Me = new WeakSet;
    const ae = {
        webgpu: async () => (function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ee || Me.has(ee.prototype)) return;
          Me.add(ee.prototype);
          const Qe = ee.prototype.requestDevice;
          ee.prototype.requestDevice = function(ee) {
            var je;
            const Me = null !== (je = null === ee || void 0 === ee ? void 0 : ee.requiredLimits) && void 0 !== je ? je : {},
              ae = Object.keys(Me).filter((ee => !(ee in this.limits)));
            if (0 === ae.length) return Qe.call(this, ee);
            const Re = Object.fromEntries(Object.entries(Me).filter((ee => {
              let [Qe] = ee;
              return Qe in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${ae.join(", ")}`), (0, le.reportDroppedRequiredLimits)(ae), Qe.call(this, {
              ...ee,
              requiredLimits: Re
            })
          }
        }(), (await je.e(8).then((() => je(46248)))).bloxdWasmWebgpu),
        webgl: async () => (await je.e(6).then((() => je(46264)))).bloxdWasmWebgl,
        webgl1: async () => (await je.e(7).then((() => je(46273)))).bloxdWasmWebgl1
      },
      Re = async () => (await je.e(5).then((() => je(46287)))).compileAnimationPackInWasm
  },
  39651: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(909),
      Me = je(117),
      ae = je(795);
    const Re = new Set(["android", "ios"]);
    let ne = null;

    function Ye() {
      return ne ??= function() {
        let ee = null;
        try {
          var Qe, je, Me;
          const Re = document.createElement("canvas"),
            ne = {
              powerPreference: ae.b
            };
          if (ee = null !== (Qe = Re.getContext("webgl2", ne)) && void 0 !== Qe ? Qe : Re.getContext("webgl", ne), !ee) return null;
          const Ye = ee.getExtension("WEBGL_debug_renderer_info");
          if (!Ye) return "unknown";
          const re = String(null !== (je = ee.getParameter(Ye.UNMASKED_RENDERER_WEBGL)) && void 0 !== je ? je : "");
          return "" === re ? "unknown" : (0, le.i)(String(null !== (Me = ee.getParameter(Ye.UNMASKED_VENDOR_WEBGL)) && void 0 !== Me ? Me : ""), re)
        } catch {
          return null
        } finally {
          try {
            var Re, ne;
            null === (Re = ee) || void 0 === Re || null === (ne = Re.getExtension("WEBGL_lose_context")) || void 0 === ne || ne.loseContext()
          } catch {}
        }
      }(), ne
    }

    function re(ee) {
      const Qe = (0, Me.pageOperatingSystem)();
      return null === Qe ? null : function(ee, Qe, je) {
        const Me = "software_adapter" === ee.reason ? null : ee.adapter,
          ae = null === Me || "" === Me.vendor ? null : (0, le.h)(Me.vendor, Me.architecture);
        return null !== ae && "other_intel" !== ae ? ae : Re.has(Qe) ? null : je()
      }(ee, Qe, Ye)
    }
  },
  39759: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      g: () => ve
    });
    var le = je(8677),
      Me = je(28),
      ae = je(5808),
      Re = je(6839),
      ne = je(39762),
      Ye = je(8669),
      re = je(39769);

    function oe(ee, Qe) {
      const je = (0, Ye.b)(Qe.variants);
      return ee.setShaderPack(je.variantFlags, je.hooks, je.moduleCodes, (0, re.F)(Qe.layers), re.n[Qe.policy], Qe.keepCircleShadows)
    }
    const Ke = 0,
      ie = 1,
      Ae = 2,
      we = 4,
      fe = "shaderPack:failedToCompile";
    class Ne extends Error {
      constructor(ee) {
        super(`the shader pack can't run in this game: ${ee}`), this.messageKey = ee, this.name = "ShaderPackJoinError"
      }
    }
    const Pe = "strict";

    function me(ee) {
      var Qe;
      return null !== (Qe = ee.harnessPolicy) && void 0 !== Qe ? Qe : Pe
    }
    class pe {
      constructor(ee) {
        this.deps = ee, this.pagePack = void 0, this.loaded = null, this.policy = Pe, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ee.load().catch((Qe => (ee.warn("the shader pack could not load: the game draws without it", Qe), {
          status: "none"
        }))).then((async ee => (this.loaded = ee, "active" === ee.status && (this.handOverToPreviews(ee.pack, me(ee)), this.policy = await this.homePolicy(ee), this.handOver()), ee)))
      }
      async join(ee) {
        this.leave();
        const Qe = this.game,
          [je, Me] = await Promise.all([this.pagePack, this.policyOf(ee)]);
        if (Qe !== this.game || "none" === je.status) return null;
        const ae = "active" === je.status ? je.pack.variants : je.variants,
          Re = (0, le.r)(ae, Me);
        if (Re && "active" === je.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Re) {
          const ee = this.cantRun(je, Me);
          if (null !== ee) return ee
        } else if ("blocked" === je.status || null === this.deps.core) return null;
        return this.policy = Me, this.handOver(), Re && this.refused ? fe : (this.joined = !0, this.offInThisGame = !Re, null)
      }
      async joinWithoutGame() {
        this.leave();
        const ee = await this.pagePack;
        if ("active" !== ee.status) return;
        const Qe = me(ee);
        Qe !== this.policy && (this.policy = Qe, this.handOver())
      }
      async replay(ee) {
        const Qe = this.join(ee);
        this.replayGame = this.game;
        const je = await Qe;
        null === je ? this.playable() : this.deps.failInGame(je, !1)
      }
      cantRun(ee, Qe) {
        const {
          core: je,
          noWebGpu: le
        } = this.deps;
        if ("blocked" === ee.status) {
          return "shaderPack:failedUnchecked" === ee.messageKey && null === je && le.noAdapter ? le.messageKey : ee.messageKey
        }
        return this.refused || this.failedPolicies.has(Qe) ? fe : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var ee;
        return this.runsInJoinedGame() && "active" === (null === (ee = this.loaded) || void 0 === ee ? void 0 : ee.status) ? function(ee, Qe) {
          const je = ee.filter((ee => (0, le.r)([ee], Qe))),
            Me = ee => je.some((Qe => Qe[ee]));
          return {
            sceneDepth: Me("sceneDepth"),
            sunShadow: Me("sunShadow"),
            airShadow: Me("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(fe);
          else {
            null !== this.couldntRun ? this.notify(ae.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ee, Qe] of this.fallbackPolicies) Qe.has(this.policy) && this.notifyFallback(ee)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ee) {
        for (const {
            code: Qe,
            detail: je
          }
          of ee) {
          if (Qe !== Re.m.RenderShaderPackNotRun) continue;
          const ee = 255 & je;
          switch (ee) {
            case Ke:
              this.refused = !0, this.failed();
              break;
            case ie:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Ae:
            case we: {
              const Qe = ee === we ? "sky" : "model";
              let je = this.fallbackPolicies.get(Qe);
              je || (je = new Set, this.fallbackPolicies.set(Qe, je)), je.add(this.policy), this.playing && this.notifyFallback(Qe);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(fe) : this.failedWhileJoining = !0)
      }
      fail(ee) {
        const Qe = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(ee, Qe)
      }
      notifyFallback(ee) {
        this.notified.has(ee) || (this.notified.add(ee), this.notify(ae.h[ee].notice))
      }
      notify(ee, Qe) {
        const je = this.game;
        this.deps.notify(ee, (() => je === this.game && this.joined), Qe)
      }
      handOver() {
        var ee;
        const {
          core: Qe
        } = this.deps;
        null !== Qe && "active" === (null === (ee = this.loaded) || void 0 === ee ? void 0 : ee.status) && (oe(Qe, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ee, Qe) {
        const {
          previews: je
        } = this.deps;
        null !== je && oe(je, {
          ...ee,
          policy: Qe
        })
      }
      homePolicy(ee) {
        const Qe = this.deps.likelyGame();
        return null !== ee.harnessPolicy || null === Qe ? Promise.resolve(me(ee)) : this.policyOf(Qe)
      }
      policyOf(ee) {
        return this.deps.policyOf(ee).catch((ee => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ee), Pe)))
      }
    }
    const ce = "wasmShaderPackNotice";

    function ve(ee, Qe, le, Re) {
      return Promise.resolve().then((() => je(5008))).then((Qe => {
        let {
          noteShaderPackPresetRenderer: je
        } = Qe;
        je((() => Promise.resolve(null !== ee)))
      })).catch((ee => {
        Re("the shader pack preset test could not load", ee)
      })), Me.i.subscribe(ce, (ee => {
        let {
          translationKey: Qe,
          stillCurrent: je,
          reasonKey: le
        } = ee;
        je() && Me.i.iK("chat", (0, ae.i)(Qe, le))
      })), new pe({
        load: Se,
        policyOf: he,
        likelyGame: ne.k,
        core: ee,
        previews: Qe,
        noWebGpu: le,
        notify: (ee, Qe, je) => {
          const le = {
            translationKey: ee,
            stillCurrent: Qe,
            reasonKey: je
          };
          Me.i.iK(ce, le, !0)
        },
        failInGame: (ee, Qe) => {
          Qe && je.e(288).then((() => je(43241))).then((ee => {
            let {
              reportShaderPackFailedInGame: Qe
            } = ee;
            Qe()
          })).catch((ee => {
            Re("the shader pack's failure could not be reported", ee)
          })), Me.i.iK(ae.d, ee)
        },
        warn: Re
      })
    }
    async function Se() {
      const [{
        shaderPackPage: ee,
        harnessShaderPackMode: Qe
      }, {
        shaderPackTextures: le
      }] = await Promise.all([Promise.resolve().then((() => je(4973))), Promise.resolve().then((() => je(5014)))]), Me = await ee.load();
      return "active" !== Me.status ? Me : {
        status: "active",
        pack: {
          variants: Me.pack.variants,
          layers: le().layers,
          keepCircleShadows: Me.pack.keepCircleShadows
        },
        harnessPolicy: Qe()
      }
    }
    async function he(ee) {
      var Qe;
      const [{
        shaderPackPage: le,
        harnessShaderPackMode: Me
      }, {
        getShaderPackPolicy: ae
      }] = await Promise.all([Promise.resolve().then((() => je(4973))), je.e(122).then((() => je(54902)))]);
      return await le.load(), null !== (Qe = Me()) && void 0 !== Qe ? Qe : ae(ee)
    }
  },
  39800: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      e: () => Ne,
      h: () => Ye,
      k: () => re,
      n: () => oe,
      r: () => ie
    });
    var le = je(39464),
      Me = je(39803);
    const ae = "atlas:",
      Re = 3e4;
    class ne extends Error {
      constructor(ee, Qe) {
        super(`fetching ${ee} answered HTTP ${Qe}`), this.url = ee, this.status = Qe, this.name = "TerrainTextureFetchError"
      }
    }

    function Ye(ee) {
      if (!ee.startsWith(ae)) return null;
      const Qe = Number(ee.slice(ae.length));
      return Number.isInteger(Qe) && Qe >= 0 ? Qe : null
    }
    async function re() {
      const ee = await je.e(263).then((() => je(37348)));
      return {
        atlasSheets: ee.blockAtlasUrls,
        texture: Qe => {
          var je, le, ae;
          return null !== (je = null !== (le = null !== (ae = ee.animatedBlockTextures[Qe]) && void 0 !== ae ? ae : ee.rotatedBlockTextures[Qe]) && void 0 !== le ? le : Me.d[Qe]) && void 0 !== je ? je : null
        }
      }
    }
    async function oe(ee) {
      const Qe = new AbortController,
        je = setTimeout((() => {
          Qe.abort(new DOMException(`${ee} took over ${Re} ms`, "TimeoutError"))
        }), Re);
      let le;
      try {
        const je = await fetch(ee, {
          signal: Qe.signal
        });
        if (!je.ok) throw new ne(ee, je.status);
        le = await je.blob()
      } finally {
        clearTimeout(je)
      }
      const Me = await createImageBitmap(le, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return ie(Me)
      } finally {
        Me.close()
      }
    }
    const Ke = 8192;

    function ie(ee) {
      const {
        width: Qe,
        height: je
      } = ee, Me = Math.max(1, Math.min(je, Ke)), ae = (0, le.f)(Qe, Me, {
        willReadFrequently: !0
      });
      if (!ae) throw new Error("no 2D context to read the texture back");
      ae.globalCompositeOperation = "copy";
      const Re = new Uint8Array(Qe * je * 4);
      for (let le = 0; le < je; le += Me) {
        const ne = Math.min(Me, je - le);
        ae.drawImage(ee, 0, le, Qe, ne, 0, 0, Qe, ne), Re.set(ae.getImageData(0, 0, Qe, ne).data, le * Qe * 4)
      }
      return {
        width: Qe,
        height: je,
        pixels: Re
      }
    }
    async function Ae(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oe;
      const le = [],
        Me = await Promise.all(ee.map((async ee => {
          var Me, Re;
          const ne = null !== (Me = null === (Re = Qe.decoded) || void 0 === Re ? void 0 : Re.call(Qe, ee)) && void 0 !== Me ? Me : null,
            re = null === ne ? function(ee, Qe) {
              if (ee.startsWith(ae)) {
                var je;
                const le = Ye(ee);
                return null === le ? null : null !== (je = Qe.atlasSheets[le]) && void 0 !== je ? je : null
              }
              return Qe.texture(ee)
            }(ee, Qe) : null,
            oe = null !== ne && void 0 !== ne ? ne : null === re ? null : je(re);
          if (null === oe) return le.push({
            name: ee,
            url: re,
            error: new Error(`no URL for terrain texture ${ee}`)
          }), null;
          try {
            const Qe = await oe;
            if (Qe.pixels.byteLength !== Qe.width * Qe.height * 4) throw new Error(`decoded ${Qe.pixels.byteLength} bytes for ${Qe.width}x${Qe.height} texels`);
            return {
              name: ee,
              texture: Qe
            }
          } catch (Ke) {
            return le.push({
              name: ee,
              url: re,
              error: Ke
            }), null
          }
        }))),
        Re = Me.filter((ee => null !== ee)),
        ne = new Uint32Array(2 * Re.length);
      Re.forEach(((ee, Qe) => {
        let {
          texture: je
        } = ee;
        ne[2 * Qe] = je.width, ne[2 * Qe + 1] = je.height
      }));
      return {
        handOver: {
          names: Re.map((ee => {
            let {
              name: Qe
            } = ee;
            return Qe
          })),
          textures: Re.map((ee => {
            let {
              texture: Qe
            } = ee;
            return Qe.pixels
          })),
          sizes: ne
        },
        failures: le
      }
    }
    const we = [2e3, 1e4, 3e4, 6e4, 12e4];

    function fe() {}
    class Ne {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : we,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ee, this.retryMs = Qe, this.keepBelow = je, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : re,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const le = ++this.started,
          Me = {
            decode: je.decode,
            wholeAtlas: je.wholeAtlas
          };
        return this.loadAndHandOver(Qe, Me, ee, (() => {
          var ee;
          return le < this.landed || !1 === (null === (ee = je.wanted) || void 0 === ee ? void 0 : ee.call(je))
        }), {
          onTaken: (ee, je) => {
            this.landed = le, this.current = {
              mine: le,
              sources: Qe,
              load: Me,
              fK: ee,
              failed: je
            }
          }
        })
      }
      restore(ee) {
        var Qe;
        const je = this.current;
        if (null === je) return Promise.resolve(null);
        if ((null === (Qe = this.restoring) || void 0 === Qe ? void 0 : Qe.mine) === je.mine) return this.restoring.done;
        const le = {
          mine: je.mine,
          done: this.restoreLanded(je, ee).finally((() => {
            this.restoring === le && (this.restoring = null)
          }))
        };
        return this.restoring = le, le.done
      }
      async restoreLanded(ee, Qe) {
        const je = () => this.landed !== ee.mine,
          {
            fK: le
          } = ee;
        if (null !== le) return this.stopped() ? null : this.core.setTerrainTextures(le.names, le.textures, le.sizes);
        let Me = Qe;
        for (let ae = 0;; ae++) {
          const Qe = this.retryMs.at(ae),
            le = {
              allOrNothingExcept: void 0 === Qe ? void 0 : ee.failed
            },
            Re = await this.loadAndHandOver(ee.sources, ee.load, Me, je, le);
          if (!1 !== Re || void 0 === Qe || this.stopped()) return Re;
          if (Me = fe, await new Promise((ee => {
              setTimeout(ee, Qe)
            })), je()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const ae = this.core.terrainTextureNames();
        var Re;
        if (0 === ae.length) return null === (Re = Me.onTaken) || void 0 === Re || Re.call(Me, null, new Set), !0;
        let ne, re;
        try {
          ne = await ee(), re = await Ae(ae, ne, Qe.decode)
        } catch (Ne) {
          return le() ? null : (je({
            name: null,
            url: null,
            error: Ne
          }), !1)
        }
        if (le() || this.stopped()) return null;
        for (const Ye of re.failures) je(Ye);
        const oe = Me.allOrNothingExcept;
        if (void 0 !== oe && re.failures.some((ee => {
            let {
              name: Qe
            } = ee;
            return null === Qe || !oe.has(Qe)
          })) || !0 === Qe.wholeAtlas && re.failures.some((ee => {
            let {
              name: Qe
            } = ee;
            return null === Qe || null !== Ye(Qe)
          }))) return !1;
        const {
          handOver: Ke
        } = re, ie = function(ee) {
          return ee.textures.reduce(((ee, Qe) => ee + Qe.byteLength), 0)
        }(Ke) < this.keepBelow, we = this.core.setTerrainTextures(Ke.names, Ke.textures, Ke.sizes, ie ? void 0 : () => {
          !async function(ee, Qe) {
            await Qe;
            for (const {
                buffer: le
              }
              of ee) {
              const ee = le;
              var je;
              if (!ee.detached) null === (je = ee.transfer) || void 0 === je || je.call(ee, 0)
            }
          }(Ke.textures, ne.heldUntil)
        });
        if (we) {
          var fe;
          const ee = new Set(re.failures.flatMap((ee => {
            let {
              name: Qe
            } = ee;
            return null === Qe ? [] : [Qe]
          })));
          null === (fe = Me.onTaken) || void 0 === fe || fe.call(Me, ie ? Ke : null, ee)
        }
        return we
      }
    }
  },
  37031: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      f: () => ie,
      j: () => oe
    });
    var le = je(909),
      Me = je(117),
      ae = je(791),
      Re = je(1009);
    const ne = new Set(["mali_bifrost"]);

    function Ye() {
      return !1
    }

    function re() {
      if (Re.f) return;
      const ee = (0, Me.pageOperatingSystem)();
      if ("android" !== ee && "windows" !== ee) return;
      if ("windows" === ee) {
        if ((0, Re.d)("webgl_default")) return;
        return ee => "qualcomm" === (0, Me.normaliseGpuVendor)((0, ae.c)(ee).vendor)
      }
      const Qe = (0, le.q)();
      return null !== Qe && ne.has(Qe) ? (0, Re.d)("bifrost_webgl2") ? void 0 : ee => (0, le.m)((0, ae.c)(ee).vendor, Qe) : (0, Re.d)("webgl_default") ? void 0 : Ye
    }

    function oe(ee, Qe) {
      return "override" === ee ? () => !0 : "setting" === ee ? Ke : Qe()
    }

    function Ke(ee) {
      const {
        vendor: Qe,
        architecture: je
      } = (0, ae.c)(ee);
      return "powervr_rogue" !== (0, le.h)(Qe, je) || "powervr_b_d" === (0, le.q)()
    }
    async function ie(ee) {
      try {
        const Qe = oe(ee ? "setting" : "default", re),
          je = navigator.gpu;
        if (void 0 === Qe || Qe === Ye || void 0 === je) return !1;
        const le = await (0, ae.r)(je, {
          seed: !1,
          compatibility: Qe
        });
        return "string" !== typeof le && le.compatibility && !(0, ae.j)(le.adapter)
      } catch (Qe) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Qe), !1
      }
    }
  },
  39687: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      f: () => re
    });
    var le = je(117),
      Me = je(5969);
    const ae = "webgpuPipeline";

    function Re(ee) {
      return ee.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let ne = null;

    function Ye() {
      if (null === ne) try {
        ee = (0, le.getBrowserName)(), Qe = (0, le.getBrowserVersion)(), je = (0, le.getOperatingSystem)(), Me = (0, le.getOperatingSystemVersion)(), ne = `${ee.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Qe?"unknown":Re(Qe)}-${je}${void 0===Me?"":`_${Re(Me)}`}`
      } catch (ae) {
        console.warn("The user agent couldn't be read for its browser code", ae), ne = "unknown"
      }
      var ee, Qe, je, Me;
      return ne
    }

    function re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Qe = `WGPU-${Ye()}`,
        le = (ee, le) => {
          const {
            reason: Re,
            message: ne
          } = le, Ye = String(ne);
          if ((0, Me.s)(Re, Ye)) return;
          const re = {
            pipeline: null !== ee && void 0 !== ee ? ee : "",
            reason: String(Re),
            browserMessage: Ye
          };
          Promise.resolve().then((() => je(39667))).then((ee => {
            let {
              reportCrash: je
            } = ee;
            je({
              kind: "coreError",
              code: Qe,
              site: ae,
              fatal: !1,
              message: `${re.pipeline} ${re.reason}: ${re.browserMessage}`,
              details: re,
              error: le
            })
          })).catch((ee => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ee)
          }))
        },
        Re = ee.createRenderPipelineAsync;
      ee.createRenderPipelineAsync = function(ee) {
        return Re.call(this, ee).catch((Qe => {
          throw le(ee.label, Qe), Qe
        }))
      };
      const ne = ee.createComputePipelineAsync;
      ee.createComputePipelineAsync = function(ee) {
        return ne.call(this, ee).catch((Qe => {
          throw le(ee.label, Qe), Qe
        }))
      }
    }
  },
  39614: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      f: () => Ye
    });
    var le = je(795);
    let Me = !1;

    function ae() {
      let ee = null;
      try {
        return ee = document.createElement("canvas").getContext("webgl2"), null !== ee
      } catch {
        return !1
      } finally {
        try {
          var Qe, je;
          null === (Qe = ee) || void 0 === Qe || null === (je = Qe.getExtension("WEBGL_lose_context")) || void 0 === je || je.loseContext()
        } catch {}
      }
    }

    function Re() {
      "hidden" === document.visibilityState && (Me = !1, document.removeEventListener("visibilitychange", Re))
    }

    function ne() {
      Me || "visible" !== document.visibilityState || !(0, le.i)() && !ae() || (Me = !0, document.addEventListener("visibilitychange", Re))
    }

    function Ye() {
      return Me || ae()
    }
  },
  8669: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => te,
      c: () => Be,
      e: () => Ge,
      i: () => he
    });
    var le = je(8677);
    const Me = 8,
      ae = 3,
      Re = 1,
      ne = 2,
      Ye = 4,
      re = 8,
      oe = 16,
      Ke = 32,
      ie = 64,
      Ae = 128,
      we = 256,
      fe = 512,
      Ne = 1024,
      Pe = 2048,
      me = 16384,
      pe = 32768,
      ce = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", le.m, le.k];

    function ve(ee) {
      if (!ee) return 0;
      const Qe = ce.indexOf(ee);
      if (Qe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Qe
    }

    function Se(ee) {
      if (0 === ee) return null;
      const Qe = ce[ee];
      if (void 0 === Qe) throw new Error(`${ee} is not a shader pack hook function id`);
      return Qe
    }

    function he(ee) {
      const Qe = le.e.length;
      return {
        strict: ee >= Qe,
        program: le.e[ee % Qe]
      }
    }

    function Ge(ee) {
      return Number(ee.strict) * le.e.length + le.e.indexOf(ee.program)
    }

    function Fe(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ge(ee) {
      if (null === ee) return 0;
      if (ee === le.m) return we;
      if (ee === le.k) return fe;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function te(ee) {
      const Qe = {
        variantFlags: new Uint16Array(Me),
        hooks: new Uint8Array(Me * ae),
        moduleCodes: Array(Me).fill(""),
        reads: Array(2 * Me).fill("")
      };
      for (const je of ee) {
        const ee = Ge(je.key),
          le = (ee, Qe) => null === je.hooks.surface || je.reads.fragment.includes(ee) ? 0 : Qe;
        Qe.variantFlags[ee] = (je.sceneDepth ? Re : 0) | (je.movesVertices ? ne : 0) | (je.sunShadow ? Ye : 0) | (je.airShadow ? re : 0) | (je.discards ? oe : 0) | le("localPosition", Ke) | le("enchantSpeed", ie) | le("enchantTier", Ae) | ge(je.sky) | (je.noise ? Ne : 0) | (je.stars ? Pe : 0) | (je.texel ? me : 0) | (je.skyCells ? pe : 0), Qe.hooks[ee * ae] = ve(je.hooks.vertex), Qe.hooks[ee * ae + 1] = ve(je.hooks.surface), Qe.hooks[ee * ae + 2] = ve(je.hooks.light), Qe.moduleCodes[ee] = je.moduleCode, Qe.reads[2 * ee] = je.reads.vertex.join(" "), Qe.reads[2 * ee + 1] = je.reads.fragment.join(" ")
      }
      if (ee.some((ee => void 0 !== ee.retryModuleCode))) {
        const je = Array(Me).fill("");
        for (const Qe of ee) je[Ge(Qe.key)] = Qe.retryModuleCode ?? "";
        Qe.moduleCodes.push(...je)
      }
      return Qe
    }

    function Be(ee) {
      const {
        hooks: Qe,
        moduleCodes: je,
        reads: Ke
      } = ee;
      return Array.from(ee.variantFlags, ((ee, ie) => {
        const Ae = ie * ae,
          ce = je[Me + ie];
        return {
          key: he(ie),
          hooks: {
            vertex: Se(Qe[Ae]),
            surface: Se(Qe[Ae + 1]),
            light: Se(Qe[Ae + 2])
          },
          moduleCode: je[ie],
          sceneDepth: 0 !== (ee & Re),
          sunShadow: 0 !== (ee & Ye),
          airShadow: 0 !== (ee & re),
          movesVertices: 0 !== (ee & ne),
          discards: 0 !== (ee & oe),
          sky: 0 !== (ee & we) ? le.m : 0 !== (ee & fe) ? le.k : null,
          noise: 0 !== (ee & Ne),
          stars: 0 !== (ee & Pe),
          texel: 0 !== (ee & me),
          skyCells: 0 !== (ee & pe),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(je[ie]),
          reads: {
            vertex: Fe(Ke[2 * ie]),
            fragment: Fe(Ke[2 * ie + 1])
          },
          ...ce ? {
            retryModuleCode: ce
          } : {}
        }
      }))
    }
  },
  39769: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => ne,
      C: () => Ye,
      E: () => Re,
      F: () => pe,
      J: () => Ne,
      M: () => Pe,
      N: () => me,
      c: () => Me,
      f: () => le,
      i: () => fe,
      l: () => Ae,
      n: () => ce,
      r: () => oe,
      v: () => Ke,
      x: () => ae,
      y: () => re
    });
    const le = 3,
      Me = 0,
      ae = 1,
      Re = 2,
      ne = {
        uniform: 3,
        wA: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Ye = 10,
      re = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      oe = {
        texture: 14,
        sampler: 15
      },
      Ke = 256,
      ie = "BloxdPackInputs",
      Ae = "bloxdPackInputs",
      we = [{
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
      fe = 80;

    function Ne() {
      const ee = we.map((ee => {
          let {
            name: Qe,
            type: je
          } = ee;
          return `    ${Qe}: ${je},\n`
        })).join(""),
        Qe = `@group(${le})`,
        je = oe;
      return `struct ${ie} {\n${ee}}\n${Qe} @binding(${Me}) var<uniform> ${Ae}: ${ie};\n${Qe} @binding(${je.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Qe} @binding(${je.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Pe() {
      const ee = new Uint8Array(Ke * Ke * 4);
      for (let Qe = 0; Qe < ee.length; Qe++) {
        let je = Qe ^ Qe >>> 16;
        je = Math.imul(je, 2146121005), je ^= je >>> 15, je = Math.imul(je, 2221713035), ee[Qe] = (je ^ je >>> 16) >>> 24
      }
      return ee
    }

    function me(ee, Qe) {
      const je = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, fe),
        [le, Me, ae, Re, ne, Ye] = we;
      je.setFloat32(le.offset, Qe.seconds, !0), je.setUint32(Me.offset, Qe.lit ? 1 : 0, !0);
      for (let re = 0; re < 3; re++) je.setInt32(ae.offset + 4 * re, Qe.renderOffset[re], !0), je.setFloat32(Re.offset + 4 * re, Qe.sunDirection[re], !0), je.setFloat32(ne.offset + 4 * re, Qe.eyePosition[re], !0), je.setFloat32(Ye.offset + 4 * re, Qe.shadowDirection[re], !0)
    }

    function pe(ee) {
      const Qe = new Uint32Array(Math.max(1, ee.length));
      return ee.forEach(((ee, je) => {
        let {
          id: le,
          rotation: Me
        } = ee;
        Qe[je] = 65535 & le | (3 & Me) << 16
      })), Qe
    }
    const ce = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8677: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      h: () => ae,
      k: () => Re,
      m: () => Me,
      q: () => re,
      r: () => oe,
      t: () => ne,
      x: () => Ye
    });
    const le = ["terrain", "liquid", "model", "sky"],
      Me = "bloxdSkyLight",
      ae = "bloxdSky",
      Re = "bloxdDefaultSkyLight";

    function ne() {
      const ee = [];
      for (const Qe of [!1, !0])
        for (const je of le) ee.push({
          strict: Qe,
          program: je
        });
      return ee
    }

    function Ye(ee) {
      return `${ee.strict?"strict":"allow"}.${ee.program}`
    }

    function re(ee) {
      return !ee.hooks.vertex && !ee.hooks.surface && !ee.hooks.light
    }

    function oe(ee, Qe) {
      return "off" !== Qe && (null === ee || ee.some((ee => ee.key.strict === ("strict" === Qe) && !re(ee))))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);