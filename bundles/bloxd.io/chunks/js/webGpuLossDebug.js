export const id = 93;
export const ids = [93];
export const modules = {
  40163: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      noteJsEngine: () => Ir,
      noteJsJoin: () => Jr,
      noteWasmJoin: () => qr,
      noteWasmPick: () => vr,
      noteWebGpuLoss: () => Hr,
      startWebGpuLossDebug: () => er
    });
    var mr = or(412),
      xr = or(20),
      Vr = or(5187),
      Zr = or(5215),
      dr = or(103),
      Rr = or(113),
      gr = or(39735),
      Xr = or(37),
      nr = or(751),
      Sr = or(949),
      Er = or(958),
      Br = or(982),
      Nr = or(2763),
      Ur = or(423),
      zr = or(971),
      Dr = or(37282);
    const pr = 40,
      Kr = 160;

    function Lr(rr, Wr) {
      return `"${(rr.length>Wr?`${rr.slice(0,Wr)}...`:rr).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function lr(rr) {
      return rr ? "yes" : "no"
    }

    function Qr(rr) {
      var Wr;
      const or = rr.storedRenderer;
      return [`loss holds ${lr(rr.lossHolds)}`, `stops packs ${lr(rr.lossStopsPack)}`, `any loss ${lr(rr.anyLoss)}`, `old intel ${lr(rr.oldIntelDriver)}`, `few wasm memories ${lr(rr.fewWasmMemories)}`, `default off for packs ${lr(rr.defaultOffForPacks)}`, `default off reason ${null!==(Wr=rr.defaultOffReason)&&void 0!==Wr?Wr:"none"}`, `setting ${rr.setting?"on":"off"} (stored ${null===rr.settingStored?"unset":rr.settingStored?"on":"off"})`, `renderer url ${null===rr.urlRenderer?"none":Lr(rr.urlRenderer,12)}, stored ${null===or||void 0===or?"none":Lr(String(or),12)}`].join(", ")
    }

    function Fr(rr) {
      if (null === rr) return "no renderer settled";
      const {
        requested: Wr,
        choice: or,
        source: mr,
        fallbackReason: xr
      } = rr;
      return `renderer requested ${Wr}, runs ${or}, from ${mr}${null===xr?"":`, fell back: ${Lr(xr,80)}`}`
    }

    function ar(rr, Wr) {
      return rr ? `stopping packs: iOS, ${null!==Wr&&void 0!==Wr?Wr:1} losses in a row within a day` : "stopping packs"
    }

    function Cr(rr) {
      var Wr, or, mr;
      return `pick (wasm): backend ${null!==(Wr=rr.backend)&&void 0!==Wr?Wr:"none"}, webgpu fallback ${null!==(or=rr.reason)&&void 0!==or?or:"none"}, from ${null!==(mr=rr.source)&&void 0!==mr?mr:"none"}, storage pull breaks ${lr(rr.storagePullBreaks)}; packs run ${lr("webgpu"===rr.backend)}, else ${rr.noWebGpu}`
    }

    function Ar(rr, Wr, or) {
      return `pack ${null===rr?"(name not read)":Lr(rr,pr)} ${Wr}${null===or?"":`, ${or} variants`}`
    }
    const fr = "shaderPack:failedWebGpuOff",
      wr = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const rr = !this.noPackSaid;
          return this.noPackSaid = !0, rr
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let Or = null,
      kr = null,
      hr = 0;

    function cr(rr) {
      (0, Nr.k)("webgpuloss", rr)
    }

    function br() {
      return {
        lossHolds: (0, Er.D)(),
        lossStopsPack: (0, Er.J)(),
        anyLoss: (0, Er.k)(),
        oldIntelDriver: !0 === Xr.g.getItem(nr.N),
        fewWasmMemories: (0, Sr.c)(),
        defaultOffForPacks: xr.d.isWebGpuDefaultOff(),
        defaultOffReason: xr.d.webGpuDefaultOffReason(),
        settingStored: Xr.g.getItem(mr.fc),
        setting: xr.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: Rr.currentUrl.getSearchParam(gr.c),
        storedRenderer: Xr.g.getItem(gr.e)
      }
    }

    function Gr(rr) {
      return function(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === rr || void 0 === rr) return "none";
        if ("object" !== typeof rr) return `unreadable (${typeof rr})`;
        const xr = rr,
          Vr = "number" === typeof xr.at ? xr.at : null,
          Zr = ["browser " + (Wr ? "this one" : "another"), null === Vr ? "no time" : `set ${((or-Vr)/Ur.m).toFixed(1)} h ago`, `losses ${"number"===typeof xr.losses?xr.losses:"unset (1)"}${null!==Vr&&or-Vr<Ur.i?", the last within a day":""}`, `first page ${"hidden"===xr.firstPage||"visible"===xr.firstPage?xr.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof xr.holdStep?xr.holdStep:"unset (1)"}${mr?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== xr.reason || void 0 !== xr.message) {
          const rr = "string" === typeof xr.reason ? Lr(xr.reason, zr.e) : "no reason";
          Zr.push(`cause ${rr} ${!0===xr.causeSent?"reported":"unreported"}`)
        }
        return Zr.join(", ")
      }(rr, function(rr) {
        try {
          return "object" === typeof rr && null !== rr && rr.browser === (0, Er.g)()
        } catch {
          return !1
        }
      }(rr), Date.now(), "ios" === (0, dr.getOperatingSystem)())
    }

    function tr() {
      const rr = (0, Er.u)().now;
      return "number" === typeof(null === rr || void 0 === rr ? void 0 : rr.losses) ? rr.losses : null
    }

    function er() {
      const {
        atLoad: rr,
        now: Wr,
        unreported: or
      } = (0, Er.u)(), mr = JSON.stringify(rr) === JSON.stringify(Wr) ? "pn" : `now ${Gr(Wr)}`;
      cr(`load (wasm, os ${(0,dr.getOperatingSystem)()}): stored loss ${Gr(rr)}; ${mr}; cause kept apart ${function(rr,Wr){if(null===rr||void 0===rr)return"none";const{reason:or,at:mr}="object"===typeof rr?rr:{},xr="number"===typeof mr?`
        set $ {
          ((Wr - mr) / Ur.m).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof or ? Lr(or, zr.e) : "no reason"
        }, $ {
          xr
        }
        `}((0,Br.i)(),Date.now())}; unreported ${function(rr,Wr){if(null===rr||void 0===rr||"object"!==typeof rr)return"none";const or=rr;return Wr.map((rr=>`${rr} ${"number"===typeof or[rr]?or[rr]:0}`)).join(", ")}(or,Er.f)}; webgpu_loss_page ${Er.E}`), cr(`load: ${Qr(br())}; pack expected ${(0,Zr.g)(dr.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Ir(rr) {
      Or = rr, cr(function(rr, Wr, or) {
        const mr = rr.setting ? "the setting is on" : (0, Dr.d)(rr.packActive, rr.defaultOffForPacks) ? "the pack forces it" : rr.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${lr(rr.useWebGpu)} (${mr}); ${Fr(Wr)}; webgpu fallback ${null!==or&&void 0!==or?or:"unset"}`
      }(rr, (0, Vr.e)(), (0, dr.getWebGpuFallbackReason)()))
    }

    function vr(rr) {
      kr = rr, cr(Cr(rr))
    }
    async function Mr(rr, Wr, mr, xr) {
      const Vr = ++hr,
        Zr = await async function(rr) {
          var Wr, mr;
          const [{
            shaderPackPage: xr,
            harnessShaderPackMode: Vr
          }, {
            getShaderPackPolicy: Zr
          }, {
            packRunsIn: dr
          }] = await Promise.all([Promise.resolve().then((() => or(5189))), or.e(124).then((() => or(52845))), or.e(175).then((() => or(53184)))]), Rr = await xr.load();
          if ("none" === Rr.status) return null;
          const gr = null !== (Wr = Vr()) && void 0 !== Wr ? Wr : Zr(rr),
            Xr = "active" === Rr.status ? Rr.pack.variants : Rr.variants,
            nr = dr(Xr, gr);
          return {
            text: `${"active"===Rr.status?Ar(Rr.pack.name,"active",Xr.length):Ar(null,`blocked (${Rr.messageKey})`,null!==(mr=null===Xr||void 0===Xr?void 0:Xr.length)&&void 0!==mr?mr:null)}; game policy ${gr}, runs in it ${nr?"yes":"no"}`,
            runs: nr
          }
        }(rr);
      if (null === Zr) return void(wr.noPack() && cr(`join ${Vr}: no shader pack on this page (further joins without one not logged)`));
      const dr = wr.join();
      if ("none" === dr) return;
      if ("cap" === dr) return void cr(`join ${Vr}: further joins not logged`);
      const Rr = function(rr) {
          switch (rr.status) {
            case "ok":
              return void 0 === rr.couldntRun ? "joined" : `joined without the pack: ${rr.couldntRun}`;
            case "uW":
              return "uW";
            case "failed":
              return `failed: ${rr.messageKey}`
          }
        }(Wr),
        gr = ("ok" === Wr.status ? Wr.couldntRun : "failed" === Wr.status ? Wr.messageKey : void 0) === fr ? `; cause: ${xr()}` : "";
      "outcome" !== dr ? (cr(`join ${Vr}: ${Zr.text}`), Zr.runs && (cr(`join ${Vr}: needs WebGPU; ${mr()}`), cr(`join ${Vr}: ${Qr(br())}`)), cr(`join ${Vr}: ${Rr}${gr}`)) : cr(`join ${Vr}: ${Rr}${gr}`)
    }

    function Jr(rr, Wr, or) {
      var mr;
      const xr = null !== (mr = null === Wr || void 0 === Wr ? void 0 : Wr.isRunning()) && void 0 !== mr && mr;
      return Mr(rr, or, (() => `Lite runtime ${null===Wr?"no":"yes, running "+(xr?"yes":"no")}; ${Fr((0,Vr.e)())}`), (() => function(rr, Wr, or, mr) {
        if (null === rr) return "engine choice not seen";
        if (!rr.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Wr.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Dr.d)(rr.packActive, rr.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Wr.lossStopsPack) return (Wr.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${ar(or,mr)}`
      }(Or, br(), "ios" === (0, dr.getOperatingSystem)(), tr())))
    }

    function qr(rr, Wr, or) {
      return Mr(rr, null !== Wr ? {
        status: "failed",
        messageKey: Wr
      } : {
        status: "ok",
        couldntRun: null !== or && void 0 !== or ? or : void 0
      }, (() => null === kr ? "pick not seen" : Cr(kr)), (() => function(rr, Wr, or, mr) {
        var xr, Vr, Zr, dr;
        return null === rr ? "pick not seen" : "off_after_loss" === rr.reason ? `off after a loss, ${"pack"===rr.source?ar(or,mr):`from ${null!==(dr=rr.source)&&void 0!==dr?dr:"none"}`}` : "not_requested" === rr.reason ? `not requested, from ${null!==(Zr=rr.source)&&void 0!==Zr?Zr:"none"} (setting ${Wr.setting?"on":"off"})` : `${null!==(xr=rr.reason)&&void 0!==xr?xr:"none"}, from ${null!==(Vr=rr.source)&&void 0!==Vr?Vr:"none"}`
      }(kr, br(), "ios" === (0, dr.getOperatingSystem)(), tr())))
    }

    function Hr(rr, Wr, or) {
      const mr = wr.loss();
      if ("none" === mr) return;
      if ("cap" === mr) return void cr("further losses not logged");
      const xr = br();
      cr(function(rr, Wr, or, mr) {
        return `loss (${rr}): ${Wr}${null===or?"":` ${Lr(or,Kr)}`}; ${mr}`
      }(rr, Wr, or, `stored ${Gr((0,Er.u)().now)}; holds ${xr.lossHolds?"yes":"no"}, stops packs ${xr.lossStopsPack?"yes":"no"}`))
    }
  },
  37282: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return rr && !Wr
    }
    or.d(Wr, {
      d: () => mr
    })
  },
  39735: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr,
      e: () => xr
    });
    const mr = "renderer",
      xr = "bloxdRenderer"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);