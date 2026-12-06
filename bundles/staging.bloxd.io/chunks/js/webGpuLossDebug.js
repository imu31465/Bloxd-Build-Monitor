export const id = 88;
export const ids = [88];
export const modules = {
  39502: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      noteJsEngine: () => Ws,
      noteJsJoin: () => Zs,
      noteWasmJoin: () => Qs,
      noteWasmPick: () => is,
      noteWebGpuLoss: () => Is,
      startWebGpuLossDebug: () => ys
    });
    var ks = ts(392),
      os = ts(12),
      Es = ts(4528),
      Ps = ts(4562),
      Os = ts(994),
      zs = ts(91),
      hs = ts(100),
      ps = ts(4533),
      xs = ts(21),
      Ds = ts(746),
      qs = ts(943),
      fs = ts(955),
      Hs = ts(972),
      Ts = ts(4391),
      Ms = ts(404),
      ws = ts(966),
      Xs = ts(36406);
    const As = 40,
      Ss = 160;

    function us(ss, Cs) {
      return `"${(ss.length>Cs?`${ss.slice(0,Cs)}...`:ss).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function ns(ss) {
      return ss ? "yes" : "no"
    }

    function vs(ss) {
      var Cs;
      const ts = ss.storedRenderer;
      return [`loss holds ${ns(ss.lossHolds)}`, `stops packs ${ns(ss.lossStopsPack)}`, `any loss ${ns(ss.anyLoss)}`, `old intel ${ns(ss.oldIntelDriver)}`, `few wasm memories ${ns(ss.fewWasmMemories)}`, `default off for packs ${ns(ss.defaultOffForPacks)}`, `default off reason ${null!==(Cs=ss.defaultOffReason)&&void 0!==Cs?Cs:"none"}`, `setting ${ss.setting?"on":"off"} (stored ${null===ss.settingStored?"unset":ss.settingStored?"on":"off"})`, `renderer url ${null===ss.urlRenderer?"none":us(ss.urlRenderer,12)}, stored ${null===ts||void 0===ts?"none":us(String(ts),12)}`].join(", ")
    }

    function ls(ss) {
      if (null === ss) return "no renderer settled";
      const {
        requested: Cs,
        choice: ts,
        source: ks,
        fallbackReason: os
      } = ss;
      return `renderer requested ${Cs}, runs ${ts}, from ${ks}${null===os?"":`, fell back: ${us(os,80)}`}`
    }

    function Vs(ss, Cs) {
      return ss ? `stopping packs: iOS, ${null!==Cs&&void 0!==Cs?Cs:1} losses in a row within a day` : "stopping packs"
    }

    function Gs(ss) {
      var Cs, ts, ks;
      return `pick (wasm): backend ${null!==(Cs=ss.backend)&&void 0!==Cs?Cs:"none"}, webgpu fallback ${null!==(ts=ss.reason)&&void 0!==ts?ts:"none"}, from ${null!==(ks=ss.source)&&void 0!==ks?ks:"none"}, storage pull breaks ${ns(ss.storagePullBreaks)}; packs run ${ns("webgpu"===ss.backend)}, else ${ss.noWebGpu}`
    }

    function as(ss, Cs, ts) {
      return `pack ${null===ss?"(name not read)":us(ss,As)} ${Cs}${null===ts?"":`, ${ts} variants`}`
    }
    const Fs = "shaderPack:failedWebGpuOff",
      Bs = new class {
        constructor() {
          this.joins = 0, this.losses = 0, this.noPackSaid = !1
        }
        join() {
          return this.joins++, this.joins <= 5 ? "detail" : this.joins <= 30 ? "outcome" : 31 === this.joins ? "cap" : "none"
        }
        noPack() {
          const ss = !this.noPackSaid;
          return this.noPackSaid = !0, ss
        }
        loss() {
          return this.losses++, this.losses <= 10 ? "line" : 11 === this.losses ? "cap" : "none"
        }
      };
    let bs = null,
      cs = null,
      Ks = 0;

    function Rs(ss) {
      (0, Ts.k)("webgpuloss", ss)
    }

    function Ls() {
      return {
        lossHolds: (0, fs.I)(),
        lossStopsPack: (0, fs.N)(),
        anyLoss: (0, fs.n)(),
        oldIntelDriver: !0 === xs.i.getItem(Ds.V),
        fewWasmMemories: (0, qs.e)(),
        defaultOffForPacks: os.c.isWebGpuDefaultOff(),
        defaultOffReason: os.c.webGpuDefaultOffReason(),
        settingStored: xs.i.getItem(ks.xc),
        setting: os.c.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: hs.currentUrl.getSearchParam(ps.d),
        storedRenderer: xs.i.getItem(ps.e)
      }
    }

    function gs(ss) {
      return function(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ss || void 0 === ss) return "none";
        if ("object" !== typeof ss) return `unreadable (${typeof ss})`;
        const os = ss,
          Es = "number" === typeof os.at ? os.at : null,
          Ps = ["browser " + (Cs ? "this one" : "another"), null === Es ? "no time" : `set ${((ts-Es)/Ms.i).toFixed(1)} h ago`, `losses ${"number"===typeof os.losses?os.losses:"unset (1)"}${null!==Es&&ts-Es<Ms.h?", the last within a day":""}`, `first page ${"hidden"===os.firstPage||"visible"===os.firstPage?os.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof os.holdStep?os.holdStep:"unset (1)"}${ks?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== os.reason || void 0 !== os.message) {
          const ss = "string" === typeof os.reason ? us(os.reason, ws.c) : "no reason";
          Ps.push(`cause ${ss} ${!0===os.causeSent?"reported":"unreported"}`)
        }
        return Ps.join(", ")
      }(ss, function(ss) {
        try {
          return "object" === typeof ss && null !== ss && ss.browser === (0, fs.j)()
        } catch {
          return !1
        }
      }(ss), Date.now(), "ios" === (0, zs.getOperatingSystem)())
    }

    function Us() {
      const ss = (0, fs.w)().now;
      return "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.losses) ? ss.losses : null
    }

    function ys() {
      const {
        atLoad: ss,
        now: Cs,
        unreported: ts
      } = (0, fs.w)(), ks = JSON.stringify(ss) === JSON.stringify(Cs) ? "Gx" : `now ${gs(Cs)}`;
      Rs(`load (${Os.G?"wasm":"js"}, os ${(0,zs.getOperatingSystem)()}): stored loss ${gs(ss)}; ${ks}; cause kept apart ${function(ss,Cs){if(null===ss||void 0===ss)return"none";const{reason:ts,at:ks}="object"===typeof ss?ss:{},os="number"===typeof ks?`
        set $ {
          ((Cs - ks) / Ms.i).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof ts ? us(ts, ws.c) : "no reason"
        }, $ {
          os
        }
        `}((0,Hs.f)(),Date.now())}; unreported ${function(ss,Cs){if(null===ss||void 0===ss||"object"!==typeof ss)return"none";const ts=ss;return Cs.map((ss=>`${ss} ${"number"===typeof ts[ss]?ts[ss]:0}`)).join(", ")}(ts,fs.h)}; webgpu_loss_page ${fs.J}`), Rs(`load: ${vs(Ls())}; pack expected ${(0,Ps.f)(zs.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Ws(ss) {
      bs = ss, Rs(function(ss, Cs, ts) {
        const ks = ss.setting ? "the setting is on" : (0, Xs.b)(ss.packActive, ss.defaultOffForPacks) ? "the pack forces it" : ss.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${ns(ss.useWebGpu)} (${ks}); ${ls(Cs)}; webgpu fallback ${null!==ts&&void 0!==ts?ts:"unset"}`
      }(ss, (0, Es.e)(), (0, zs.getWebGpuFallbackReason)()))
    }

    function is(ss) {
      cs = ss, Rs(Gs(ss))
    }
    async function rs(ss, Cs, ks, os) {
      const Es = ++Ks,
        Ps = await async function(ss) {
          var Cs, ks;
          const [{
            shaderPackPage: os,
            harnessShaderPackMode: Es
          }, {
            getShaderPackPolicy: Ps
          }, {
            packRunsIn: Os
          }] = await Promise.all([Promise.resolve().then((() => ts(4537))), ts.e(118).then((() => ts(53950))), ts.e(161).then((() => ts(55955)))]), zs = await os.load();
          if ("none" === zs.status) return null;
          const hs = null !== (Cs = Es()) && void 0 !== Cs ? Cs : Ps(ss),
            ps = "active" === zs.status ? zs.pack.variants : zs.variants,
            xs = Os(ps, hs);
          return {
            text: `${"active"===zs.status?as(zs.pack.name,"active",ps.length):as(null,`blocked (${zs.messageKey})`,null!==(ks=null===ps||void 0===ps?void 0:ps.length)&&void 0!==ks?ks:null)}; game policy ${hs}, runs in it ${xs?"yes":"no"}`,
            runs: xs
          }
        }(ss);
      if (null === Ps) return void(Bs.noPack() && Rs(`join ${Es}: no shader pack on this page (further joins without one not logged)`));
      const Os = Bs.join();
      if ("none" === Os) return;
      if ("cap" === Os) return void Rs(`join ${Es}: further joins not logged`);
      const zs = function(ss) {
          switch (ss.status) {
            case "ok":
              return void 0 === ss.couldntRun ? "joined" : `joined without the pack: ${ss.couldntRun}`;
            case "kC":
              return "kC";
            case "failed":
              return `failed: ${ss.messageKey}`
          }
        }(Cs),
        hs = ("ok" === Cs.status ? Cs.couldntRun : "failed" === Cs.status ? Cs.messageKey : void 0) === Fs ? `; cause: ${os()}` : "";
      "outcome" !== Os ? (Rs(`join ${Es}: ${Ps.text}`), Ps.runs && (Rs(`join ${Es}: needs WebGPU; ${ks()}`), Rs(`join ${Es}: ${vs(Ls())}`)), Rs(`join ${Es}: ${zs}${hs}`)) : Rs(`join ${Es}: ${zs}${hs}`)
    }

    function Zs(ss, Cs, ts) {
      var ks;
      const os = null !== (ks = null === Cs || void 0 === Cs ? void 0 : Cs.isRunning()) && void 0 !== ks && ks;
      return rs(ss, ts, (() => `Lite runtime ${null===Cs?"no":"yes, running "+(os?"yes":"no")}; ${ls((0,Es.e)())}`), (() => function(ss, Cs, ts, ks) {
        if (null === ss) return "engine choice not seen";
        if (!ss.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Cs.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, Xs.b)(ss.packActive, ss.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Cs.lossStopsPack) return (Cs.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Vs(ts,ks)}`
      }(bs, Ls(), "ios" === (0, zs.getOperatingSystem)(), Us())))
    }

    function Qs(ss, Cs, ts) {
      return rs(ss, null !== Cs ? {
        status: "failed",
        messageKey: Cs
      } : {
        status: "ok",
        couldntRun: null !== ts && void 0 !== ts ? ts : void 0
      }, (() => null === cs ? "pick not seen" : Gs(cs)), (() => function(ss, Cs, ts, ks) {
        var os, Es, Ps, Os;
        return null === ss ? "pick not seen" : "off_after_loss" === ss.reason ? `off after a loss, ${"pack"===ss.source?Vs(ts,ks):`from ${null!==(Os=ss.source)&&void 0!==Os?Os:"none"}`}` : "not_requested" === ss.reason ? `not requested, from ${null!==(Ps=ss.source)&&void 0!==Ps?Ps:"none"} (setting ${Cs.setting?"on":"off"})` : `${null!==(os=ss.reason)&&void 0!==os?os:"none"}, from ${null!==(Es=ss.source)&&void 0!==Es?Es:"none"}`
      }(cs, Ls(), "ios" === (0, zs.getOperatingSystem)(), Us())))
    }

    function Is(ss, Cs, ts) {
      const ks = Bs.loss();
      if ("none" === ks) return;
      if ("cap" === ks) return void Rs("further losses not logged");
      const os = Ls();
      Rs(function(ss, Cs, ts, ks) {
        return `loss (${ss}): ${Cs}${null===ts?"":` ${us(ts,Ss)}`}; ${ks}`
      }(ss, Cs, ts, `stored ${gs((0,fs.w)().now)}; holds ${os.lossHolds?"yes":"no"}, stops packs ${os.lossStopsPack?"yes":"no"}`))
    }
  },
  36406: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return ss && !Cs
    }
    ts.d(Cs, {
      b: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);