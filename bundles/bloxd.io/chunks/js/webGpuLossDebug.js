export const id = 90;
export const ids = [90];
export const modules = {
  40094: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      noteJsEngine: () => He,
      noteJsJoin: () => de,
      noteWasmJoin: () => ke,
      noteWasmPick: () => se,
      noteWebGpuLoss: () => Oe,
      startWebGpuLossDebug: () => Ie
    });
    var le = je(439),
      Me = je(20),
      ae = je(4968),
      Re = je(4993),
      ne = je(1019),
      Ye = je(117),
      re = je(127),
      oe = je(4970),
      Ke = je(42),
      ie = je(788),
      Ae = je(976),
      we = je(988),
      fe = je(1006),
      Ne = je(4462),
      Pe = je(450),
      me = je(999),
      pe = je(37006);
    const ce = 40,
      ve = 160;

    function Se(ee, Qe) {
      return `"${(ee.length>Qe?`${ee.slice(0,Qe)}...`:ee).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function he(ee) {
      return ee ? "yes" : "no"
    }

    function Ge(ee) {
      var Qe;
      const je = ee.storedRenderer;
      return [`loss holds ${he(ee.lossHolds)}`, `stops packs ${he(ee.lossStopsPack)}`, `any loss ${he(ee.anyLoss)}`, `old intel ${he(ee.oldIntelDriver)}`, `few wasm memories ${he(ee.fewWasmMemories)}`, `default off for packs ${he(ee.defaultOffForPacks)}`, `default off reason ${null!==(Qe=ee.defaultOffReason)&&void 0!==Qe?Qe:"none"}`, `setting ${ee.setting?"on":"off"} (stored ${null===ee.settingStored?"unset":ee.settingStored?"on":"off"})`, `renderer url ${null===ee.urlRenderer?"none":Se(ee.urlRenderer,12)}, stored ${null===je||void 0===je?"none":Se(String(je),12)}`].join(", ")
    }

    function Fe(ee) {
      if (null === ee) return "no renderer settled";
      const {
        requested: Qe,
        choice: je,
        source: le,
        fallbackReason: Me
      } = ee;
      return `renderer requested ${Qe}, runs ${je}, from ${le}${null===Me?"":`, fell back: ${Se(Me,80)}`}`
    }

    function ge(ee, Qe) {
      return ee ? `stopping packs: iOS, ${null!==Qe&&void 0!==Qe?Qe:1} losses in a row within a day` : "stopping packs"
    }

    function te(ee) {
      var Qe, je, le;
      return `pick (wasm): backend ${null!==(Qe=ee.backend)&&void 0!==Qe?Qe:"none"}, webgpu fallback ${null!==(je=ee.reason)&&void 0!==je?je:"none"}, from ${null!==(le=ee.source)&&void 0!==le?le:"none"}, storage pull breaks ${he(ee.storagePullBreaks)}; packs run ${he("webgpu"===ee.backend)}, else ${ee.noWebGpu}`
    }

    function Be(ee, Qe, je) {
      return `pack ${null===ee?"(name not read)":Se(ee,ce)} ${Qe}${null===je?"":`, ${je} variants`}`
    }
    const ze = "shaderPack:failedWebGpuOff",
      Le = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const ee = !this.noPackSaid;
          return this.noPackSaid = !0, ee
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let Te = null,
      Ue = null,
      qe = 0;

    function Je(ee) {
      (0, Ne.p)("webgpuloss", ee)
    }

    function We() {
      return {
        lossHolds: (0, we.y)(),
        lossStopsPack: (0, we.G)(),
        anyLoss: (0, we.i)(),
        oldIntelDriver: !0 === Ke.i.getItem(ie.cb),
        fewWasmMemories: (0, Ae.h)(),
        defaultOffForPacks: Me.d.isWebGpuDefaultOff(),
        defaultOffReason: Me.d.webGpuDefaultOffReason(),
        settingStored: Ke.i.getItem(le.lc),
        setting: Me.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: re.currentUrl.getSearchParam(oe.b),
        storedRenderer: Ke.i.getItem(oe.e)
      }
    }

    function Ce(ee) {
      return function(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ee || void 0 === ee) return "none";
        if ("object" !== typeof ee) return `unreadable (${typeof ee})`;
        const Me = ee,
          ae = "number" === typeof Me.at ? Me.at : null,
          Re = ["browser " + (Qe ? "this one" : "another"), null === ae ? "no time" : `set ${((je-ae)/Pe.j).toFixed(1)} h ago`, `losses ${"number"===typeof Me.losses?Me.losses:"unset (1)"}${null!==ae&&je-ae<Pe.g?", the last within a day":""}`, `first page ${"hidden"===Me.firstPage||"visible"===Me.firstPage?Me.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof Me.holdStep?Me.holdStep:"unset (1)"}${le?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== Me.reason || void 0 !== Me.message) {
          const ee = "string" === typeof Me.reason ? Se(Me.reason, me.e) : "no reason";
          Re.push(`cause ${ee} ${!0===Me.causeSent?"reported":"unreported"}`)
        }
        return Re.join(", ")
      }(ee, function(ee) {
        try {
          return "object" === typeof ee && null !== ee && ee.browser === (0, we.g)()
        } catch {
          return !1
        }
      }(ee), Date.now(), "ios" === (0, Ye.getOperatingSystem)())
    }

    function ye() {
      const ee = (0, we.o)().now;
      return "number" === typeof(null === ee || void 0 === ee ? void 0 : ee.losses) ? ee.losses : null
    }

    function Ie() {
      const {
        atLoad: ee,
        now: Qe,
        unreported: je
      } = (0, we.o)(), le = JSON.stringify(ee) === JSON.stringify(Qe) ? "fK" : `now ${Ce(Qe)}`;
      Je(`load (${ne.t?"wasm":"js"}, os ${(0,Ye.getOperatingSystem)()}): stored loss ${Ce(ee)}; ${le}; cause kept apart ${function(ee,Qe){if(null===ee||void 0===ee)return"none";const{reason:je,at:le}="object"===typeof ee?ee:{},Me="number"===typeof le?`
        set $ {
          ((Qe - le) / Pe.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof je ? Se(je, me.e) : "no reason"
        }, $ {
          Me
        }
        `}((0,fe.j)(),Date.now())}; unreported ${function(ee,Qe){if(null===ee||void 0===ee||"object"!==typeof ee)return"none";const je=ee;return Qe.map((ee=>`${ee} ${"number"===typeof je[ee]?je[ee]:0}`)).join(", ")}(je,we.e)}; webgpu_loss_page ${we.z}`), Je(`load: ${Ge(We())}; pack expected ${(0,Re.e)(Ye.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function He(ee) {
      Te = ee, Je(function(ee, Qe, je) {
        const le = ee.setting ? "the setting is on" : (0, pe.b)(ee.packActive, ee.defaultOffForPacks) ? "the pack forces it" : ee.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${he(ee.useWebGpu)} (${le}); ${Fe(Qe)}; webgpu fallback ${null!==je&&void 0!==je?je:"unset"}`
      }(ee, (0, ae.i)(), (0, Ye.getWebGpuFallbackReason)()))
    }

    function se(ee) {
      Ue = ee, Je(te(ee))
    }
    async function be(ee, Qe, le, Me) {
      const ae = ++qe,
        Re = await async function(ee) {
          var Qe, le;
          const [{
            shaderPackPage: Me,
            harnessShaderPackMode: ae
          }, {
            getShaderPackPolicy: Re
          }, {
            packRunsIn: ne
          }] = await Promise.all([Promise.resolve().then((() => je(4973))), je.e(122).then((() => je(54902))), je.e(167).then((() => je(56886)))]), Ye = await Me.load();
          if ("none" === Ye.status) return null;
          const re = null !== (Qe = ae()) && void 0 !== Qe ? Qe : Re(ee),
            oe = "active" === Ye.status ? Ye.pack.variants : Ye.variants,
            Ke = ne(oe, re);
          return {
            text: `${"active"===Ye.status?Be(Ye.pack.name,"active",oe.length):Be(null,`blocked (${Ye.messageKey})`,null!==(le=null===oe||void 0===oe?void 0:oe.length)&&void 0!==le?le:null)}; game policy ${re}, runs in it ${Ke?"yes":"no"}`,
            runs: Ke
          }
        }(ee);
      if (null === Re) return void(Le.noPack() && Je(`join ${ae}: no shader pack on this page (further joins without one not logged)`));
      const ne = Le.join();
      if ("none" === ne) return;
      if ("cap" === ne) return void Je(`join ${ae}: further joins not logged`);
      const Ye = function(ee) {
          switch (ee.status) {
            case "ok":
              return void 0 === ee.couldntRun ? "joined" : `joined without the pack: ${ee.couldntRun}`;
            case "sj":
              return "sj";
            case "failed":
              return `failed: ${ee.messageKey}`
          }
        }(Qe),
        re = ("ok" === Qe.status ? Qe.couldntRun : "failed" === Qe.status ? Qe.messageKey : void 0) === ze ? `; cause: ${Me()}` : "";
      "outcome" !== ne ? (Je(`join ${ae}: ${Re.text}`), Re.runs && (Je(`join ${ae}: needs WebGPU; ${le()}`), Je(`join ${ae}: ${Ge(We())}`)), Je(`join ${ae}: ${Ye}${re}`)) : Je(`join ${ae}: ${Ye}${re}`)
    }

    function de(ee, Qe, je) {
      var le;
      const Me = null !== (le = null === Qe || void 0 === Qe ? void 0 : Qe.isRunning()) && void 0 !== le && le;
      return be(ee, je, (() => `Lite runtime ${null===Qe?"no":"yes, running "+(Me?"yes":"no")}; ${Fe((0,ae.i)())}`), (() => function(ee, Qe, je, le) {
        if (null === ee) return "engine choice not seen";
        if (!ee.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Qe.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, pe.b)(ee.packActive, ee.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Qe.lossStopsPack) return (Qe.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${ge(je,le)}`
      }(Te, We(), "ios" === (0, Ye.getOperatingSystem)(), ye())))
    }

    function ke(ee, Qe, je) {
      return be(ee, null !== Qe ? {
        status: "failed",
        messageKey: Qe
      } : {
        status: "ok",
        couldntRun: null !== je && void 0 !== je ? je : void 0
      }, (() => null === Ue ? "pick not seen" : te(Ue)), (() => function(ee, Qe, je, le) {
        var Me, ae, Re, ne;
        return null === ee ? "pick not seen" : "off_after_loss" === ee.reason ? `off after a loss, ${"pack"===ee.source?ge(je,le):`from ${null!==(ne=ee.source)&&void 0!==ne?ne:"none"}`}` : "not_requested" === ee.reason ? `not requested, from ${null!==(Re=ee.source)&&void 0!==Re?Re:"none"} (setting ${Qe.setting?"on":"off"})` : `${null!==(Me=ee.reason)&&void 0!==Me?Me:"none"}, from ${null!==(ae=ee.source)&&void 0!==ae?ae:"none"}`
      }(Ue, We(), "ios" === (0, Ye.getOperatingSystem)(), ye())))
    }

    function Oe(ee, Qe, je) {
      const le = Le.loss();
      if ("none" === le) return;
      if ("cap" === le) return void Je("further losses not logged");
      const Me = We();
      Je(function(ee, Qe, je, le) {
        return `loss (${ee}): ${Qe}${null===je?"":` ${Se(je,ve)}`}; ${le}`
      }(ee, Qe, je, `stored ${Ce((0,we.o)().now)}; holds ${Me.lossHolds?"yes":"no"}, stops packs ${Me.lossStopsPack?"yes":"no"}`))
    }
  },
  37006: (ee, Qe, je) => {
    function le(ee, Qe) {
      return ee && !Qe
    }
    je.d(Qe, {
      b: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);