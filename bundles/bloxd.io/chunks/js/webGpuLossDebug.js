export const id = 98;
export const ids = [98];
export const modules = {
  41672: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      noteJsEngine: () => ge,
      noteJsJoin: () => Be,
      noteWasmJoin: () => Ce,
      noteWasmPick: () => Ge,
      noteWebGpuLoss: () => fe,
      startWebGpuLossDebug: () => oe
    });
    var Me = Ne(449),
      qe = Ne(23),
      ye = Ne(5755),
      Ye = Ne(5818),
      te = Ne(99),
      le = Ne(114),
      se = Ne(41318),
      Qe = Ne(37),
      xe = Ne(806),
      Re = Ne(827),
      Le = Ne(822),
      me = Ne(1014),
      he = Ne(1024),
      ue = Ne(1048),
      He = Ne(1723),
      Xe = Ne(459),
      de = Ne(1035),
      Ve = Ne(38815);
    const Fe = 40,
      Se = 160;

    function Ze(ee, Pe) {
      return `"${(ee.length>Pe?`${ee.slice(0,Pe)}...`:ee).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function je(ee) {
      return ee ? "yes" : "no"
    }

    function Ke(ee) {
      var Pe, Ne;
      const Me = ee.storedRenderer;
      return [`loss holds ${je(ee.lossHolds)}`, `stops packs ${je(ee.lossStopsPack)}`, `any loss ${je(ee.anyLoss)}`, `old intel ${je(ee.oldIntelDriver)}`, `few wasm memories ${je(ee.fewWasmMemories)}`, `default off for packs ${je(ee.defaultOffForPacks)}`, `default off reason ${null!==(Pe=ee.defaultOffReason)&&void 0!==Pe?Pe:"none"}`, `setting ${ee.setting?"on":"off"} (stored ${null===ee.settingStored?"unset":ee.settingStored?"on":"off"})`, `renderer url ${null===ee.urlRenderer?"none":Ze(ee.urlRenderer,12)}, stored ${null===Me||void 0===Me?"none":Ze(String(Me),12)}`, `old intel arm ${ee.oldIntelArm.arm} (seen ${je(ee.oldIntelArm.seen)}, check ${null!==(Ne=ee.oldIntelArm.check)&&void 0!==Ne?Ne:"none"})`].join(", ")
    }

    function ze(ee) {
      if (null === ee) return "no renderer settled";
      const {
        requested: Pe,
        choice: Ne,
        source: Me,
        fallbackReason: qe
      } = ee;
      return `renderer requested ${Pe}, runs ${Ne}, from ${Me}${null===qe?"":`, fell back: ${Ze(qe,80)}`}`
    }

    function We(ee, Pe) {
      return ee ? `stopping packs: iOS, ${null!==Pe&&void 0!==Pe?Pe:1} losses in a row within a day` : "stopping packs"
    }

    function ke(ee) {
      var Pe, Ne, Me;
      return `pick (wasm): backend ${null!==(Pe=ee.backend)&&void 0!==Pe?Pe:"none"}, webgpu fallback ${null!==(Ne=ee.reason)&&void 0!==Ne?Ne:"none"}, from ${null!==(Me=ee.source)&&void 0!==Me?Me:"none"}, storage pull breaks ${je(ee.storagePullBreaks)}; packs run ${je("webgpu"===ee.backend)}, else ${ee.noWebGpu}`
    }

    function De(ee, Pe, Ne) {
      return `pack ${null===ee?"(name not read)":Ze(ee,Fe)} ${Pe}${null===Ne?"":`, ${Ne} variants`}`
    }
    const Je = "shaderPack:failedWebGpuOff",
      ve = new class {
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
    let pe = null,
      Ae = null,
      ne = 0;

    function Ue(ee) {
      (0, He.l)("webgpuloss", ee)
    }

    function we() {
      return {
        lossHolds: (0, he.x)(),
        lossStopsPack: (0, he.D)(),
        anyLoss: (0, he.g)(),
        oldIntelDriver: !0 === Qe.k.getItem(xe.N),
        oldIntelArm: {
          seen: (0, Le.q)(),
          arm: Re.e.old_intel_webgpu_v1,
          check: (0, Le.o)()
        },
        fewWasmMemories: (0, me.b)(),
        defaultOffForPacks: qe.d.isWebGpuDefaultOff(),
        defaultOffReason: qe.d.webGpuDefaultOffReason(),
        settingStored: Qe.k.getItem(Me.jc),
        setting: qe.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: le.currentUrl.getSearchParam(se.c),
        storedRenderer: Qe.k.getItem(se.d)
      }
    }

    function Ee(ee) {
      return function(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ee || void 0 === ee) return "none";
        if ("object" !== typeof ee) return `unreadable (${typeof ee})`;
        const qe = ee,
          ye = "number" === typeof qe.at ? qe.at : null,
          Ye = ["browser " + (Pe ? "this one" : "another"), null === ye ? "no time" : `set ${((Ne-ye)/Xe.j).toFixed(1)} h ago`, `losses ${"number"===typeof qe.losses?qe.losses:"unset (1)"}${null!==ye&&Ne-ye<Xe.i?", the last within a day":""}`, `first page ${"hidden"===qe.firstPage||"visible"===qe.firstPage?qe.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof qe.holdStep?qe.holdStep:"unset (1)"}${Me?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== qe.reason || void 0 !== qe.message) {
          const ee = "string" === typeof qe.reason ? Ze(qe.reason, de.e) : "no reason";
          Ye.push(`cause ${ee} ${!0===qe.causeSent?"reported":"unreported"}`)
        }
        return Ye.join(", ")
      }(ee, function(ee) {
        try {
          return "object" === typeof ee && null !== ee && ee.browser === (0, he.e)()
        } catch {
          return !1
        }
      }(ee), Date.now(), "ios" === (0, te.getOperatingSystem)())
    }

    function Te() {
      const ee = (0, he.n)().now;
      return "number" === typeof(null === ee || void 0 === ee ? void 0 : ee.losses) ? ee.losses : null
    }

    function oe() {
      const {
        atLoad: ee,
        now: Pe,
        unreported: Ne
      } = (0, he.n)(), Me = JSON.stringify(ee) === JSON.stringify(Pe) ? "Ax" : `now ${Ee(Pe)}`;
      Ue(`load (wasm, os ${(0,te.getOperatingSystem)()}): stored loss ${Ee(ee)}; ${Me}; cause kept apart ${function(ee,Pe){if(null===ee||void 0===ee)return"none";const{reason:Ne,at:Me}="object"===typeof ee?ee:{},qe="number"===typeof Me?`
        set $ {
          ((Pe - Me) / Xe.j).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Ne ? Ze(Ne, de.e) : "no reason"
        }, $ {
          qe
        }
        `}((0,ue.k)(),Date.now())}; unreported ${function(ee,Pe){if(null===ee||void 0===ee||"object"!==typeof ee)return"none";const Ne=ee;return Pe.map((ee=>`${ee} ${"number"===typeof Ne[ee]?Ne[ee]:0}`)).join(", ")}(Ne,he.d)}; webgpu_loss_page ${he.A}`), Ue(`load: ${Ke(we())}; pack expected ${(0,Ye.h)(te.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function ge(ee) {
      pe = ee, Ue(function(ee, Pe, Ne) {
        const Me = ee.setting ? "the setting is on" : (0, Ve.d)(ee.packActive, ee.defaultOffForPacks) ? "the pack forces it" : ee.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${je(ee.useWebGpu)} (${Me}); ${ze(Pe)}; webgpu fallback ${null!==Ne&&void 0!==Ne?Ne:"unset"}`
      }(ee, (0, ye.d)(), (0, te.getWebGpuFallbackReason)()))
    }

    function Ge(ee) {
      Ae = ee, Ue(ke(ee))
    }
    async function re(ee, Pe, Me, qe) {
      const ye = ++ne,
        Ye = await async function(ee) {
          var Pe, Me, qe, ye, Ye;
          const [{
            shaderPackPage: te,
            harnessShaderPackMode: le
          }, {
            getShaderPackPolicy: se
          }, {
            packRunsIn: Qe,
            pagePackRunsIn: xe
          }] = await Promise.all([Promise.resolve().then((() => Ne(5762))), Ne.e(331).then((() => Ne(54993))), Ne.e(201).then((() => Ne(55004)))]), Re = await te.load();
          if ("none" === Re.status) return null;
          const Le = null !== (Pe = le()) && void 0 !== Pe ? Pe : se(ee),
            me = "active" === Re.status ? xe(Re.pack, Le) : Qe(Re.variants, Le);
          return {
            text: `${"active"===Re.status?De(Re.pack.name,void 0===Re.pack.builtIn?"active":`active (built in: ${Re.pack.builtIn})`,null!==(Me=null===(qe=Re.pack.variants)||void 0===qe?void 0:qe.length)&&void 0!==Me?Me:null):De(null,`blocked (${Re.messageKey})`,null!==(ye=null===(Ye=Re.variants)||void 0===Ye?void 0:Ye.length)&&void 0!==ye?ye:null)}; game policy ${Le}, runs in it ${me?"yes":"no"}`,
            runs: me
          }
        }(ee);
      if (null === Ye) return void(ve.noPack() && Ue(`join ${ye}: no shader pack on this page (further joins without one not logged)`));
      const te = ve.join();
      if ("none" === te) return;
      if ("cap" === te) return void Ue(`join ${ye}: further joins not logged`);
      const le = function(ee) {
          switch (ee.status) {
            case "ok":
              return void 0 === ee.couldntRun ? "joined" : `joined without the pack: ${ee.couldntRun}`;
            case "fN":
              return "fN";
            case "failed":
              return `failed: ${ee.messageKey}`
          }
        }(Pe),
        se = ("ok" === Pe.status ? Pe.couldntRun : "failed" === Pe.status ? Pe.messageKey : void 0) === Je ? `; cause: ${qe()}` : "";
      "outcome" !== te ? (Ue(`join ${ye}: ${Ye.text}`), Ye.runs && (Ue(`join ${ye}: needs WebGPU; ${Me()}`), Ue(`join ${ye}: ${Ke(we())}`)), Ue(`join ${ye}: ${le}${se}`)) : Ue(`join ${ye}: ${le}${se}`)
    }

    function Be(ee, Pe, Ne) {
      var Me;
      const qe = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.isRunning()) && void 0 !== Me && Me;
      return re(ee, Ne, (() => `Lite runtime ${null===Pe?"no":"yes, running "+(qe?"yes":"no")}; ${ze((0,ye.d)())}`), (() => function(ee, Pe, Ne, Me) {
        if (null === ee) return "engine choice not seen";
        if (!ee.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Pe.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Ve.d)(ee.packActive, ee.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Pe.lossStopsPack) return (Pe.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${We(Ne,Me)}`
      }(pe, we(), "ios" === (0, te.getOperatingSystem)(), Te())))
    }

    function Ce(ee, Pe, Ne) {
      return re(ee, null !== Pe ? {
        status: "failed",
        messageKey: Pe
      } : {
        status: "ok",
        couldntRun: null !== Ne && void 0 !== Ne ? Ne : void 0
      }, (() => null === Ae ? "pick not seen" : ke(Ae)), (() => function(ee, Pe, Ne, Me) {
        var qe, ye, Ye, te;
        return null === ee ? "pick not seen" : "off_after_loss" === ee.reason ? `off after a loss, ${"pack"===ee.source?We(Ne,Me):`from ${null!==(te=ee.source)&&void 0!==te?te:"none"}`}` : "not_requested" === ee.reason ? `not requested, from ${null!==(Ye=ee.source)&&void 0!==Ye?Ye:"none"} (setting ${Pe.setting?"on":"off"})` : `${null!==(qe=ee.reason)&&void 0!==qe?qe:"none"}, from ${null!==(ye=ee.source)&&void 0!==ye?ye:"none"}`
      }(Ae, we(), "ios" === (0, te.getOperatingSystem)(), Te())))
    }

    function fe(ee, Pe, Ne) {
      const Me = ve.loss();
      if ("none" === Me) return;
      if ("cap" === Me) return void Ue("further losses not logged");
      const qe = we();
      Ue(function(ee, Pe, Ne, Me) {
        return `loss (${ee}): ${Pe}${null===Ne?"":` ${Ze(Ne,Se)}`}; ${Me}`
      }(ee, Pe, Ne, `stored ${Ee((0,he.n)().now)}; holds ${qe.lossHolds?"yes":"no"}, stops packs ${qe.lossStopsPack?"yes":"no"}`))
    }
  },
  38815: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return ee && !Pe
    }
    Ne.d(Pe, {
      d: () => Me
    })
  },
  41318: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me,
      d: () => qe
    });
    const Me = "renderer",
      qe = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);