export const id = 82;
export const ids = [82];
export const modules = {
  38520: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      noteJsEngine: () => Es,
      noteJsJoin: () => gs,
      noteWasmJoin: () => bs,
      noteWasmPick: () => zs,
      noteWebGpuLoss: () => Ws,
      startWebGpuLossDebug: () => Vs
    });
    var Ts = fs(340),
      ws = fs(20),
      Ds = fs(4043),
      Ks = fs(4952),
      ls = fs(676),
      Fs = fs(101),
      vs = fs(106),
      Us = fs(4046),
      Hs = fs(34),
      as = fs(115),
      Bs = fs(322),
      Os = fs(329),
      As = fs(664),
      Ms = fs(4071),
      ys = fs(351),
      es = fs(349),
      ns = fs(35637);
    const Ns = 40,
      cs = 160;

    function Gs(ss, Qs) {
      return `"${(ss.length>Qs?`${ss.slice(0,Qs)}...`:ss).replace(/[^ -~]|["\\]/g,"?")}"`
    }

    function Cs(ss) {
      return ss ? "yes" : "no"
    }

    function ks(ss) {
      var Qs;
      const fs = ss.storedRenderer;
      return [`loss holds ${Cs(ss.lossHolds)}`, `stops packs ${Cs(ss.lossStopsPack)}`, `any loss ${Cs(ss.anyLoss)}`, `old intel ${Cs(ss.oldIntelDriver)}`, `few wasm memories ${Cs(ss.fewWasmMemories)}`, `default off for packs ${Cs(ss.defaultOffForPacks)}`, `default off reason ${null!==(Qs=ss.defaultOffReason)&&void 0!==Qs?Qs:"none"}`, `setting ${ss.setting?"on":"off"} (stored ${null===ss.settingStored?"unset":ss.settingStored?"on":"off"})`, `renderer url ${null===ss.urlRenderer?"none":Gs(ss.urlRenderer,12)}, stored ${null===fs||void 0===fs?"none":Gs(String(fs),12)}`].join(", ")
    }

    function hs(ss) {
      if (null === ss) return "no renderer settled";
      const {
        requested: Qs,
        choice: fs,
        source: Ts,
        fallbackReason: ws
      } = ss;
      return `renderer requested ${Qs}, runs ${fs}, from ${Ts}${null===ws?"":`, fell back: ${Gs(ws,80)}`}`
    }

    function Zs(ss, Qs) {
      return ss ? `stopping packs: iOS, ${null!==Qs&&void 0!==Qs?Qs:1} losses in a row within a day` : "stopping packs"
    }

    function Ls(ss) {
      var Qs, fs, Ts;
      return `pick (wasm): backend ${null!==(Qs=ss.backend)&&void 0!==Qs?Qs:"none"}, webgpu fallback ${null!==(fs=ss.reason)&&void 0!==fs?fs:"none"}, from ${null!==(Ts=ss.source)&&void 0!==Ts?Ts:"none"}, storage pull breaks ${Cs(ss.storagePullBreaks)}; packs run ${Cs("webgpu"===ss.backend)}, else ${ss.noWebGpu}`
    }

    function ds(ss, Qs, fs) {
      return `pack ${null===ss?"(name not read)":Gs(ss,Ns)} ${Qs}${null===fs?"":`, ${fs} variants`}`
    }
    const ts = "shaderPack:failedWebGpuOff",
      rs = new class {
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
    let us = null,
      Is = null,
      ps = 0;

    function xs(ss) {
      (0, Ms.j)("webgpuloss", ss)
    }

    function qs() {
      return {
        lossHolds: (0, Os.H)(),
        lossStopsPack: (0, Os.R)(),
        anyLoss: (0, Os.m)(),
        oldIntelDriver: !0 === Hs.k.getItem(as.G),
        fewWasmMemories: (0, Bs.f)(),
        defaultOffForPacks: ws.d.isWebGpuDefaultOff(),
        defaultOffReason: ws.d.webGpuDefaultOffReason(),
        settingStored: Hs.k.getItem(Ts.wc),
        setting: ws.d.get("clientEscMenuOptions").useWebGpu,
        urlRenderer: vs.currentUrl.getSearchParam(Us.c),
        storedRenderer: Hs.k.getItem(Us.d)
      }
    }

    function ms(ss) {
      return function(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null === ss || void 0 === ss) return "none";
        if ("object" !== typeof ss) return `unreadable (${typeof ss})`;
        const ws = ss,
          Ds = "number" === typeof ws.at ? ws.at : null,
          Ks = ["browser " + (Qs ? "this one" : "another"), null === Ds ? "no time" : `set ${((fs-Ds)/ys.n).toFixed(1)} h ago`, `losses ${"number"===typeof ws.losses?ws.losses:"unset (1)"}${null!==Ds&&fs-Ds<ys.j?", the last within a day":""}`, `first page ${"hidden"===ws.firstPage||"visible"===ws.firstPage?ws.firstPage:"unset (visible)"}`, `hold step ${"number"===typeof ws.holdStep?ws.holdStep:"unset (1)"}${Ts?" (not read on iOS: a kept loss holds its whole life)":""}`];
        if (void 0 !== ws.reason || void 0 !== ws.message) {
          const ss = "string" === typeof ws.reason ? Gs(ws.reason, es.e) : "no reason";
          Ks.push(`cause ${ss} ${!0===ws.causeSent?"reported":"unreported"}`)
        }
        return Ks.join(", ")
      }(ss, function(ss) {
        try {
          return "object" === typeof ss && null !== ss && ss.browser === (0, Os.j)()
        } catch {
          return !1
        }
      }(ss), Date.now(), "ios" === (0, Fs.getOperatingSystem)())
    }

    function is() {
      const ss = (0, Os.y)().now;
      return "number" === typeof(null === ss || void 0 === ss ? void 0 : ss.losses) ? ss.losses : null
    }

    function Vs() {
      const {
        atLoad: ss,
        now: Qs,
        unreported: fs
      } = (0, Os.y)(), Ts = JSON.stringify(ss) === JSON.stringify(Qs) ? "QH" : `now ${ms(Qs)}`;
      xs(`load (${ls.G?"wasm":"js"}, os ${(0,Fs.getOperatingSystem)()}): stored loss ${ms(ss)}; ${Ts}; cause kept apart ${function(ss,Qs){if(null===ss||void 0===ss)return"none";const{reason:fs,at:Ts}="object"===typeof ss?ss:{},ws="number"===typeof Ts?`
        set $ {
          ((Qs - Ts) / ys.n).toFixed(1)
        }
        h ago`:"no time";return`
        $ {
          "string" === typeof fs ? Gs(fs, es.e) : "no reason"
        }, $ {
          ws
        }
        `}((0,As.k)(),Date.now())}; unreported ${function(ss,Qs){if(null===ss||void 0===ss||"object"!==typeof ss)return"none";const fs=ss;return Qs.map((ss=>`${ss} ${"number"===typeof fs[ss]?fs[ss]:0}`)).join(", ")}(fs,Os.f)}; webgpu_loss_page ${Os.J}`), xs(`load: ${ks(qs())}; pack expected ${(0,Ks.g)(Fs.featureFlags.settings.canUseShaderPacks)?"yes":"no"}; WebGPU API ${"gpu"in navigator?"yes":"no"}`)
    }

    function Es(ss) {
      us = ss, xs(function(ss, Qs, fs) {
        const Ts = ss.setting ? "the setting is on" : (0, ns.b)(ss.packActive, ss.defaultOffForPacks) ? "the pack forces it" : ss.packActive ? "the pack can't force it: default off for packs" : "no active pack, setting off";
        return `engine (js): useWebGpu ${Cs(ss.useWebGpu)} (${Ts}); ${hs(Qs)}; webgpu fallback ${null!==fs&&void 0!==fs?fs:"unset"}`
      }(ss, (0, Ds.g)(), (0, Fs.getWebGpuFallbackReason)()))
    }

    function zs(ss) {
      Is = ss, xs(Ls(ss))
    }
    async function Ys(ss, Qs, Ts, ws) {
      const Ds = ++ps,
        Ks = await async function(ss) {
          var Qs, Ts;
          const [{
            shaderPackPage: ws,
            harnessShaderPackMode: Ds
          }, {
            getShaderPackPolicy: Ks
          }, {
            packRunsIn: ls
          }] = await Promise.all([fs.e(133).then((() => fs(41284))), fs.e(109).then((() => fs(52451))), fs.e(158).then((() => fs(54077)))]), Fs = await ws.load();
          if ("none" === Fs.status) return null;
          const vs = null !== (Qs = Ds()) && void 0 !== Qs ? Qs : Ks(ss),
            Us = "active" === Fs.status ? Fs.pack.variants : Fs.variants,
            Hs = ls(Us, vs);
          return {
            text: `${"active"===Fs.status?ds(Fs.pack.name,"active",Us.length):ds(null,`blocked (${Fs.messageKey})`,null!==(Ts=null===Us||void 0===Us?void 0:Us.length)&&void 0!==Ts?Ts:null)}; game policy ${vs}, runs in it ${Hs?"yes":"no"}`,
            runs: Hs
          }
        }(ss);
      if (null === Ks) return void(rs.noPack() && xs(`join ${Ds}: no shader pack on this page (further joins without one not logged)`));
      const ls = rs.join();
      if ("none" === ls) return;
      if ("cap" === ls) return void xs(`join ${Ds}: further joins not logged`);
      const Fs = function(ss) {
          switch (ss.status) {
            case "ok":
              return void 0 === ss.couldntRun ? "joined" : `joined without the pack: ${ss.couldntRun}`;
            case "wQ":
              return "wQ";
            case "failed":
              return `failed: ${ss.messageKey}`
          }
        }(Qs),
        vs = ("ok" === Qs.status ? Qs.couldntRun : "failed" === Qs.status ? Qs.messageKey : void 0) === ts ? `; cause: ${ws()}` : "";
      "outcome" !== ls ? (xs(`join ${Ds}: ${Ks.text}`), Ks.runs && (xs(`join ${Ds}: needs WebGPU; ${Ts()}`), xs(`join ${Ds}: ${ks(qs())}`)), xs(`join ${Ds}: ${Fs}${vs}`)) : xs(`join ${Ds}: ${Fs}${vs}`)
    }

    function gs(ss, Qs, fs) {
      var Ts;
      const ws = null !== (Ts = null === Qs || void 0 === Qs ? void 0 : Qs.isRunning()) && void 0 !== Ts && Ts;
      return Ys(ss, fs, (() => `Lite runtime ${null===Qs?"no":"yes, running "+(ws?"yes":"no")}; ${hs((0,Ds.g)())}`), (() => function(ss, Qs, fs, Ts) {
        if (null === ss) return "engine choice not seen";
        if (!ss.packActive) return "no active pack when the engine was built, so nothing forced WebGPU; worded off as a loss is stored" + (Qs.lossStopsPack ? "" : " (one that doesn't stop packs)");
        if ((0, ns.b)(ss.packActive, ss.defaultOffForPacks)) return "the pack forced WebGPU, yet nothing asked for a renderer: unexpected";
        if (!Qs.lossStopsPack) return (Qs.oldIntelDriver ? "old Intel driver verdict" : "few wasm memories or old Intel driver verdict, since cleared") + ", worded off as a loss is stored";
        return `a loss ${Zs(fs,Ts)}`
      }(us, qs(), "ios" === (0, Fs.getOperatingSystem)(), is())))
    }

    function bs(ss, Qs, fs) {
      return Ys(ss, null !== Qs ? {
        status: "failed",
        messageKey: Qs
      } : {
        status: "ok",
        couldntRun: null !== fs && void 0 !== fs ? fs : void 0
      }, (() => null === Is ? "pick not seen" : Ls(Is)), (() => function(ss, Qs, fs, Ts) {
        var ws, Ds, Ks, ls;
        return null === ss ? "pick not seen" : "off_after_loss" === ss.reason ? `off after a loss, ${"pack"===ss.source?Zs(fs,Ts):`from ${null!==(ls=ss.source)&&void 0!==ls?ls:"none"}`}` : "not_requested" === ss.reason ? `not requested, from ${null!==(Ks=ss.source)&&void 0!==Ks?Ks:"none"} (setting ${Qs.setting?"on":"off"})` : `${null!==(ws=ss.reason)&&void 0!==ws?ws:"none"}, from ${null!==(Ds=ss.source)&&void 0!==Ds?Ds:"none"}`
      }(Is, qs(), "ios" === (0, Fs.getOperatingSystem)(), is())))
    }

    function Ws(ss, Qs, fs) {
      const Ts = rs.loss();
      if ("none" === Ts) return;
      if ("cap" === Ts) return void xs("further losses not logged");
      const ws = qs();
      xs(function(ss, Qs, fs, Ts) {
        return `loss (${ss}): ${Qs}${null===fs?"":` ${Gs(fs,cs)}`}; ${Ts}`
      }(ss, Qs, fs, `stored ${ms((0,Os.y)().now)}; holds ${ws.lossHolds?"yes":"no"}, stops packs ${ws.lossStopsPack?"yes":"no"}`))
    }
  },
  35637: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return ss && !Qs
    }
    fs.d(Qs, {
      b: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);