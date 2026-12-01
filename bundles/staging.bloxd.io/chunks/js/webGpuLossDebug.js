export const id = 85;
export const ids = [85];
export const modules = {
  38945: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      noteJsEngine: () => We,
      noteJsJoin: () => xe,
      noteWasmJoin: () => He,
      noteWasmPick: () => Ye,
      noteWebGpuLoss: () => qe,
      startWebGpuLossDebug: () => Ce
    });
    var Be = Pe(340),
      fe = Pe(24),
      Ee = Pe(4042),
      Ne = Pe(4067),
      Qe = Pe(696),
      Fe = Pe(105),
      ge = Pe(121),
      Ue = Pe(4047),
      Ke = Pe(36),
      ke = Pe(135),
      ie = Pe(322),
      de = Pe(333),
      me = Pe(678),
      Oe = Pe(4115),
      Re = Pe(349),
      ue = Pe(347),
      Ze = Pe(36023);
    const Se = 40,
      re = 160;

    function Ie(ee, Me) {
      return `"${(ee.length>Me?`${ee.slice(0,Me)}...`:ee).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function De(ee) {
      return ee ? "yes" : "no"
    }

    function be(ee) {
      var Me;
      const Pe = ee.storedRenderer;
      return [`loss holds ${De(ee.lossHolds)}`, `stops packs ${De(ee.lossStopsPack)}`, `any loss ${De(ee.anyLoss)}`, `old intel ${De(ee.oldIntelDriver)}`, `few wasm memories ${De(ee.fewWasmMemories)}`, `default off for packs ${De(ee.defaultOffForPacks)}`, `default off reason ${null!==(Me=ee.defaultOffReason)&&void 0!==Me?Me:"none"}`, `setting ${ee.setting?"on":"off"} (stored ${null===ee.settingStored?"unset":ee.settingStored?"on":"off"})`, `renderer url ${null===ee.urlRenderer?"none":Ie(ee.urlRenderer,12)}, stored ${null===Pe||void 0===Pe?"none":Ie(String(Pe),12)}`].join(", ")
    }

    function ve(ee) {
      if (null === ee) return "no renderer settled";
      const {
        requested: Me,
        choice: Pe,
        source: Be,
        fallbackReason: fe
      } = ee;
      return `renderer requested ${Me}, runs ${Pe}, from ${Be}${null===fe?"":`, fell back: ${Ie(fe,80)}`}`
    }

    function ne(ee, Me) {
      return ee ? `stopping packs: iOS, ${null!==Me&&void 0!==Me?Me:1} losses in a row within a day` : "stopping packs"
    }

    function Ae(ee) {
      var Me, Pe, Be;
      return `pick (wasm): backend ${null!==(Me=ee.backend)&&void 0!==Me?Me:"none"}, webgpu fallback ${null!==(Pe=ee.reason)&&void 0!==Pe?Pe:"none"}, from ${null!==(Be=ee.source)&&void 0!==Be?Be:"none"}, storage pull breaks ${De(ee.storagePullBreaks)}; packs run ${De("webgpu"===ee.backend)}, else ${ee.noWebGpu}`
    }

    function ae(ee, Me, Pe) {
      return `pack ${null===ee?"(name not read)":Ie(ee,Se)} ${Me}${null===Pe?"":`, ${Pe} variants`}`
    }
    const oe = "shaderPack:failedWebGpuOff",
      we = new class {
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
    let Je = null,
      Xe = null,
      le = 0;

    function Ge(ee) {
      (0, Oe.j)("webgpuloss", ee)
    }

    function Ve() {
      return {
        lossHolds: (0, de.C)(),
        lossStopsPack: (0, de.I)(),
        anyLoss: (0, de.k)(),
        oldIntelDriver: !0 === Ke.k.getItem(ke.M),
        fewWasmMemories: (0, ie.h)(),
        defaultOffForPacks: fe.d.isWebGpuDefaultOff(),
        defaultOffReason: fe.d.webGpuDefaultOffReason(),
        settingStored: Ke.k.getItem(Be.Bc),
        setting: fe.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: ge.currentUrl.getSearchParam(Ue.e),
        storedRenderer: Ke.k.getItem(Ue.h)
      }
    }

    function ye(ee) {
      return function(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ee || void 0 === ee) return "none";
        if ("object" !== typeof ee) return `unreadable (${typeof ee})`;
        const fe = ee,
          Ee = "number" === typeof fe.at ? fe.at : null,
          Ne = ["browser " + (Me ? "this one" : "another"), null === Ee ? "no time" : `set ${((Pe-Ee)/Re.h).toFixed(1)} h ago`, `losses ${"number"===typeof fe.losses?fe.losses:"unset (1)"}${null!==Ee&&Pe-Ee<Re.e?", the last within a day":""}`, `first page ${"hidden"===fe.firstPage||"visible"===fe.firstPage?fe.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof fe.holdStep?fe.holdStep:"unset (1)"}${Be?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== fe.reason || void 0 !== fe.message) {
          const ee = "string" === typeof fe.reason ? Ie(fe.reason, ue.e) : "no reason";
          Ne.push(`cause ${ee} ${!0===fe.causeSent?"reported":"unreported"}`)
        }
        return Ne.join(", ")
      }(ee, function(ee) {
        try {
          return "object" === typeof ee && null !== ee && ee.browser === (0, de.h)()
        } catch {
          return !1
        }
      }(ee), Date.now(), "ios" === (0, Fe.getOperatingSystem)())
    }

    function Le() {
      const ee = (0, de.q)().now;
      return "number" === typeof(null === ee || void 0 === ee ? void 0 : ee.losses) ? ee.losses : null
    }

    function Ce() {
      const {
        atLoad: ee,
        now: Me,
        unreported: Pe
      } = (0, de.q)(), Be = JSON.stringify(ee) === JSON.stringify(Me) ? "hU" : `now ${ye(Me)}`;
      Ge(`load (${Qe.E?"wasm":"js"}, os ${(0,Fe.getOperatingSystem)()}): stored loss ${ye(ee)}; ${Be}; cause kept apart ${function(ee,Me){if(null===ee||void 0===ee)return"none";const{reason:Pe,at:Be}="object"===typeof ee?ee:{},fe="number"===typeof Be?`
        set $ {
          ((Me - Be) / Re.h).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof Pe ? Ie(Pe, ue.e) : "no reason"
        }, $ {
          fe
        }
        `}((0,me.j)(),Date.now())}; unreported ${function(ee,Me){if(null===ee||void 0===ee||"object"!==typeof ee)return"none";const Pe=ee;return Me.map((ee=>`${ee} ${"number"===typeof Pe[ee]?Pe[ee]:0}`)).join(", ")}(Pe,de.e)}; webgpu_loss_page ${de.D}`), Ge(`load: ${be(Ve())}; pack expected ${(0,Ne.d)(Fe.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function We(ee) {
      Je = ee, Ge(function(ee, Me, Pe) {
        const Be = ee.setting ? "the setting is on" : (0, Ze.c)(ee.packActive, ee.defaultOffForPacks) ? "the pack forces it" : ee.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${De(ee.useWebGpu)} (${Be}); ${ve(Me)}; webgpu fallback ${null!==Pe&&void 0!==Pe?Pe:"unset"}`
      }(ee, (0, Ee.e)(), (0, Fe.getWebGpuFallbackReason)()))
    }

    function Ye(ee) {
      Xe = ee, Ge(Ae(ee))
    }
    async function Te(ee, Me, Be, fe) {
      const Ee = ++le,
        Ne = await async function(ee) {
          var Me, Be;
          const [{
            shaderPackPage: fe,
            harnessShaderPackMode: Ee
          }, {
            getShaderPackPolicy: Ne
          }, {
            packRunsIn: Qe
          }] = await Promise.all([Promise.resolve().then((() => Pe(4050))), Pe.e(114).then((() => Pe(53276))), Pe.e(161).then((() => Pe(54900)))]), Fe = await fe.load();
          if ("none" === Fe.status) return null;
          const ge = null !== (Me = Ee()) && void 0 !== Me ? Me : Ne(ee),
            Ue = "active" === Fe.status ? Fe.pack.variants : Fe.variants,
            Ke = Qe(Ue, ge);
          return {
            text: `${"active"===Fe.status?ae(Fe.pack.name,"active",Ue.length):ae(null,`blocked (${Fe.messageKey})`,null!==(Be=null===Ue||void 0===Ue?void 0:Ue.length)&&void 0!==Be?Be:null)}; game policy ${ge}, runs in it ${Ke?"yes":"no"}`,
            runs: Ke
          }
        }(ee);
      if (null === Ne) return void(we.noPack() && Ge(`join ${Ee}: no shader pack on this page (further joins without one not logged)`));
      const Qe = we.join();
      if ("none" === Qe) return;
      if ("cap" === Qe) return void Ge(`join ${Ee}: further joins not logged`);
      const Fe = function(ee) {
          switch (ee.status) {
            case "ok":
              return void 0 === ee.couldntRun ? "joined" : `joined without the pack: ${ee.couldntRun}`;
            case "Le":
              return "Le";
            case "failed":
              return `failed: ${ee.messageKey}`
          }
        }(Me),
        ge = ("ok" === Me.status ? Me.couldntRun : "failed" === Me.status ? Me.messageKey : void 0) === oe ? `; cause: ${fe()}` : "";
      "outcome" !== Qe ? (Ge(`join ${Ee}: ${Ne.text}`), Ne.runs && (Ge(`join ${Ee}: needs WebGPU; ${Be()}`), Ge(`join ${Ee}: ${be(Ve())}`)), Ge(`join ${Ee}: ${Fe}${ge}`)) : Ge(`join ${Ee}: ${Fe}${ge}`)
    }

    function xe(ee, Me, Pe) {
      var Be;
      const fe = null !== (Be = null === Me || void 0 === Me ? void 0 : Me.isRunning()) && void 0 !== Be && Be;
      return Te(ee, Pe, (() => `Lite runtime ${null===Me?"no":"yes, running "+(fe?"yes":"no")}; ${ve((0,Ee.e)())}`), (() => function(ee, Me, Pe, Be) {
        if (null === ee) return "engine choice not seen";
        if (!ee.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Me.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Ze.c)(ee.packActive, ee.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Me.lossStopsPack) return (Me.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${ne(Pe,Be)}`
      }(Je, Ve(), "ios" === (0, Fe.getOperatingSystem)(), Le())))
    }

    function He(ee, Me, Pe) {
      return Te(ee, null !== Me ? {
        status: "failed",
        messageKey: Me
      } : {
        status: "ok",
        couldntRun: null !== Pe && void 0 !== Pe ? Pe : void 0
      }, (() => null === Xe ? "pick not seen" : Ae(Xe)), (() => function(ee, Me, Pe, Be) {
        var fe, Ee, Ne, Qe;
        return null === ee ? "pick not seen" : "off_after_loss" === ee.reason ? `off after a loss, ${"pack"===ee.source?ne(Pe,Be):`from ${null!==(Qe=ee.source)&&void 0!==Qe?Qe:"none"}`}` : "not_requested" === ee.reason ? `not requested, from ${null!==(Ne=ee.source)&&void 0!==Ne?Ne:"none"} (setting ${Me.setting?"on":"off"})` : `${null!==(fe=ee.reason)&&void 0!==fe?fe:"none"}, from ${null!==(Ee=ee.source)&&void 0!==Ee?Ee:"none"}`
      }(Xe, Ve(), "ios" === (0, Fe.getOperatingSystem)(), Le())))
    }

    function qe(ee, Me, Pe) {
      const Be = we.loss();
      if ("none" === Be) return;
      if ("cap" === Be) return void Ge("further losses not logged");
      const fe = Ve();
      Ge(function(ee, Me, Pe, Be) {
        return `loss (${ee}): ${Me}${null===Pe?"":` ${Ie(Pe,re)}`}; ${Be}`
      }(ee, Me, Pe, `stored ${ye((0,de.q)().now)}; holds ${fe.lossHolds?"yes":"no"}, stops packs ${fe.lossStopsPack?"yes":"no"}`))
    }
  },
  36023: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return ee && !Me
    }
    Pe.d(Me, {
      c: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);