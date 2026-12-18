export const id = 322;
export const ids = [322];
export const modules = {
  41374: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => De,
      f: () => Ie,
      h: () => fe,
      i: () => Ce,
      k: () => Ee,
      n: () => Be,
      r: () => Ge
    });
    var Me = Ne(923),
      qe = Ne(99),
      ye = Ne(846),
      Ye = Ne(973),
      te = Ne(5993),
      le = Ne(6874),
      se = Ne(1227),
      Qe = Ne(1680),
      xe = Ne(6877),
      Re = Ne(3152),
      Le = Ne(6891),
      me = Ne(41382),
      he = Ne(41390),
      ue = Ne(41396);
    const He = 1048576,
      Xe = 1024 * He,
      de = 400 * He,
      Ve = 147456,
      Fe = .5,
      Se = 2048,
      Ze = 1.5 * Xe,
      je = 768 * He,
      Ke = 560 * He;

    function ze(ee, Pe) {
      const {
        os: Ne,
        deviceMemory: Me
      } = ee;
      if (ee.oldIosLowMem) return {
        footprintBytes: Ke,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === Ne) switch ((0, Ye.d)(ee)) {
        case "ipad_m":
          return {
            footprintBytes: ke(me.e, Pe), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: je, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: Ze, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: je, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof Me && Number.isFinite(Me) && Me > 0 ? {
        footprintBytes: Me * Xe * Fe,
        basis: `memory-${Me}`,
        namesLimit: !0
      } : "android" === Ne ? {
        footprintBytes: je,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: ke(me.m, Pe),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function We(ee) {
      var Pe;
      return de + (0, he.l)(null !== (Pe = ee.jsFloor) && void 0 !== Pe ? Pe : null) - he.h
    }

    function ke(ee) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de) + ee * Ve
    }

    function De() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ue(),
        Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ye.siteUsed;
      if ("android" !== ee.os || "mobileAndroid" === Pe) return !0;
      const {
        footprintBytes: Ne,
        basis: Me
      } = ze(ee, We(ee));
      return "android" === Me || Ne > 2 * Xe
    }

    function Je(ee, Pe) {
      const Ne = Math.min(ee, ke(me.e, Pe));
      return Pe + Math.max(0, Ne - Pe) / 2
    }

    function ve(ee, Pe, Ne) {
      var qe, ye, Ye, le, se;
      let Qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Re = We(ee);
      let {
        footprintBytes: he,
        basis: ue,
        namesLimit: He
      } = ze(ee, Re);
      Ne && (he = Je(he, Re), ue += "+killed", He = !0), null !== Pe && ke(Pe, Re) < he && (he = ke(Pe, Re), ue += "+learned", He = !0), ue += (0, Le.p)(null !== (qe = ee.x32) && void 0 !== qe ? qe : null) + (0, xe.e)(null !== (ye = ee.lowRam) && void 0 !== ye ? ye : null) + (0, te.f)(null !== (Ye = ee.jsFloor) && void 0 !== Ye ? Ye : null), "fix" === ee.x32 && ke(Se, Re) < he && (he = ke(Se, Re), He = !0), Qe && (he = Je(he, Re), ue += "+refused", He = !0);
      const Xe = function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de;
          const Ne = Math.floor((ee - Pe) / Ve);
          return Math.min(me.e, Math.max(me.l, Ne))
        }(he, Re),
        Fe = He && Xe < me.e ? Math.min(Xe, me.h) : Xe,
        Ze = (0, me.t)(Fe);
      return {
        footprintBytes: he,
        shedFootprintBytes: He ? Math.max(he, ke(Fe, Re)) : null,
        chunkCap: Fe,
        maxHorizDistance: null !== (le = null === Ze || void 0 === Ze ? void 0 : Ze.horizontal) && void 0 !== le ? le : Me.d.maxChunkHorizAddDistance,
        maxVertDistance: null !== (se = null === Ze || void 0 === Ze ? void 0 : Ze.vertical) && void 0 !== se ? se : Me.d.maxChunkVertAddDistance,
        basis: ue
      }
    }
    let pe = null,
      Ae = null,
      ne = null;

    function Ue() {
      var ee, Pe, Ne;
      return pe ??= {
        os: (0, qe.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, Ye.g)(),
        oldIosLowMem: (0, Re.i)()
      }, {
        ...pe,
        x32: null !== (ee = (0, Le.o)()) && void 0 !== ee ? ee : void 0,
        lowRam: null !== (Pe = (0, xe.d)()) && void 0 !== Pe ? Pe : void 0,
        jsFloor: null !== (Ne = (0, te.e)()) && void 0 !== Ne ? Ne : void 0
      }
    }

    function we() {
      return ve(Ue(), (0, le.f)(), (0, se.S)("wasm").length > 0, Ge())
    }

    function Ee() {
      return ne ??= (0, ue.m)(ve(Ue(), null, !1, Ge()).chunkCap), ne
    }
    const Te = "wasmMemoryRecord",
      oe = {
        halvedAt: null,
        reloadSpent: !1
      };

    function ge() {
      let ee = null;
      try {
        var Pe;
        ee = JSON.parse(null !== (Pe = (0, Qe.o)((0, Qe.A)(), Te)) && void 0 !== Pe ? Pe : "null")
      } catch {
        return oe
      }
      if ("object" !== typeof ee || null === ee) return oe;
      const {
        halvedAt: Ne,
        reloadSpent: Me
      } = ee;
      return {
        halvedAt: "number" === typeof Ne && Number.isFinite(Ne) ? Ne : null,
        reloadSpent: !0 === Me
      }
    }

    function Ge() {
      return null !== ge().halvedAt
    }

    function re(ee) {
      const Pe = (0, Qe.A)(),
        Ne = JSON.stringify(ee);
      try {
        null === Pe || void 0 === Pe || Pe.setItem(Te, Ne)
      } catch {
        return !1
      }
      return (0, Qe.o)(Pe, Te) === Ne
    }

    function Be() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ne = ge();
      return null === Ne.halvedAt ? re({
        halvedAt: ee,
        reloadSpent: Pe
      }) ? (ne = null, Ae = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Ne.reloadSpent ? "spent" : re({
        ...Ne,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function Ce() {
      return Ae ??= we(), Ae
    }

    function fe() {
      var ee;
      return (null !== (ee = Ae) && void 0 !== ee ? ee : we()).basis
    }

    function Ie(ee, Pe) {
      return ee.setChunkCap(Pe.chunkCap)
    }
  },
  41390: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      h: () => Ye,
      l: () => Qe,
      p: () => se
    });
    var Me = Ne(41098);
    const qe = 216 * Me.d,
      ye = 92 * Me.b,
      Ye = 64 * Me.d,
      te = 136 * Me.d,
      le = 16 * Me.d;

    function se() {
      var ee, Pe;
      return null !== (ee = null === (Pe = performance.memory) || void 0 === Pe ? void 0 : Pe.yV) && void 0 !== ee ? ee : null
    }

    function Qe(ee) {
      return "floor" === ee ? te : Ye
    }
    class xe {
      constructor(ee, Pe) {
        this.budgetBytes = ee, this.reads = Pe, this.estimate = null, this.shedAt = null, this.peak = null
      }
      read(ee) {
        var Pe, Ne;
        const Me = this.reads.storedChunks(),
          Ye = this.reads.gpuBytes(),
          te = Math.max(null !== (Pe = this.reads.jsHeapBytes()) && void 0 !== Pe ? Pe : 0, this.reads.jsHeapFloorBytes),
          le = qe + ee + te + Ye + Me * ye;
        this.estimate = {
          wasmBytes: ee,
          jsHeapBytes: te,
          gpuBytes: Ye,
          storedChunks: Me,
          totalBytes: le
        }, this.peak = Math.max(null !== (Ne = this.peak) && void 0 !== Ne ? Ne : 0, le)
      }
      peakBytes() {
        return this.peak
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ee,
          budgetBytes: Pe,
          shedAt: Ne
        } = this;
        return !(null === ee || null === Pe || ee.totalBytes < Pe || null !== Ne && ee.totalBytes < Ne + le) && (this.shedAt = ee.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ee,
          budgetBytes: Pe
        } = this;
        return null === ee ? null : `estimate ${(0,Me.f)(ee.totalBytes)} MiB of budget ${null===Pe?"none":(0,Me.f)(Pe)}: wasm ${(0,Me.f)(ee.wasmBytes)} js ${(0,Me.f)(ee.jsHeapBytes)} gpu ${(0,Me.f)(ee.gpuBytes)} chunks ${ee.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ee,
          budgetBytes: Pe
        } = this;
        return {
          ...null === ee ? {} : {
            footprintMiB: Number((0, Me.f)(ee.totalBytes)),
            footprintJsMiB: Number((0, Me.f)(ee.jsHeapBytes)),
            gpuMiB: Number((0, Me.f)(ee.gpuBytes)),
            storedChunks: ee.storedChunks
          },
          footprintBudgetMiB: null === Pe ? -1 : Number((0, Me.f)(Pe))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);