export const id = 4;
export const ids = [4];
export const modules = {
  36343: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => fs,
      d: () => qs,
      h: () => ps,
      j: () => xs,
      l: () => zs,
      m: () => hs,
      n: () => Os
    });
    var ks = ts(4391),
      os = ts(14);
    const Es = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function Ps() {
      return (0, ks.p)("frame")
    }

    function Os(ss, Cs) {
      if (!Ps()) return Cs();
      const ts = performance.now();
      try {
        return Cs()
      } finally {
        const Cs = performance.now() - ts;
        Es[ss] += Cs, Es.maxMs = Math.max(Es.maxMs, Cs)
      }
    }

    function zs(ss) {
      Ps() && (ss ? Es.modelPageDraws++ : Es.pageDraws++)
    }

    function hs() {
      Ps() && Es.workerDraws++
    }

    function ps() {
      Ps() && Es.workerAskedMs < 0 && (Es.workerAskedMs = performance.now())
    }

    function xs() {
      Ps() && Es.workerStartedMs < 0 && (Es.workerStartedMs = performance.now())
    }
    let Ds = null;

    function qs() {
      return Ds
    }

    function fs() {
      return {
        ...Es
      }
    }
    os.j.subscribe("gameJoined", (() => {
      Ps() && (Es.maxMs = 0, Ds = {
        atJoin: fs(),
        joinedMs: performance.now()
      })
    }))
  },
  39482: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => as,
      g: () => Fs,
      h: () => us,
      k: () => As,
      l: () => ns
    });
    var ks = ts(881),
      os = ts(91);
    const Es = new(ts(39039).d)(new URL(ts.p + ts.u(3), ts.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Ps = ts(1170),
      Os = ts(2717),
      zs = ts(36343);
    const hs = 1e4,
      ps = 3e4;
    let xs = null,
      Ds = null,
      qs = null,
      fs = !1,
      Hs = 0;
    const Ts = new Map;
    let Ms = null;
    const ws = new Map,
      Xs = new Map;

    function As(ss) {
      const Cs = new Promise(((Cs, ts) => {
        const ks = new Image;
        ks.crossOrigin = "anonymous", ks.fetchPriority = "high", ks.onload = () => {
          Cs(ks)
        }, ks.onerror = () => {
          ts(new Error(`A block icon's texture did not load: ${ss.slice(0,100)}`))
        }, ks.src = ss
      }));
      return (0, Os.h)(Cs)
    }

    function Ss(ss) {
      var Cs, ts;
      fs || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ss}`), fs = !0, null === (Cs = xs) || void 0 === Cs || Cs.terminate(), xs = null, Ds = null, ws.clear(), Xs.clear();
      for (const ks of Ts.values()) ks(null);
      Ts.clear(), null === (ts = Ms) || void 0 === ts || ts()
    }

    function us() {
      return null !== Ds
    }

    function ns() {
      return (0, zs.h)(), qs ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === ks.b.ios_icon_worker_v1 && (0, os.isWebKit)()) return;
        try {
          xs = await async function() {
            return await Es.ready(), Es.start()
          }()
        } catch (Os) {
          return void Ss(`did not start (${String(Os)})`)
        }
        let ss = () => {};
        const Cs = new Promise((Cs => {
          ss = Cs
        }));
        xs.onmessage = Cs => {
          let {
            data: ts
          } = Cs;
          if ("started" === ts.type) Ds = xs, (0, zs.j)(), ss();
          else if ("failed" === ts.type) Ss(`failed a draw (${ts.message})`);
          else {
            var ks;
            const ss = Ts.get(ts.id);
            ss && ((0, zs.m)(), ss(ts.url), Ts.delete(ts.id)), null === (ks = Ms) || void 0 === ks || ks()
          }
        }, xs.onerror = Cs => {
          Cs.preventDefault(), Ss(`stopped (${Cs.message||"its script did not load or run"})`), ss()
        };
        const ts = `did not start in ${ps/1e3} s`;
        await (0, Ps.k)(Cs, ps, ts).catch((() => {
          Ss(ts)
        }))
      }(), qs
    }

    function vs() {
      if (null !== Ms || 0 === Ts.size) return;
      const ss = new Promise((ss => {
          Ms = ss
        })),
        Cs = `did not answer in ${hs/1e3} s`;
      (0, Ps.k)(ss, hs, Cs).then((() => {
        Ms = null, vs()
      }), (() => {
        Ms = null, Ss(Cs)
      }))
    }

    function ls(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ss.postMessage(Cs, ts)
    }

    function Vs(ss, Cs, ts, ks) {
      let os = Cs.get(ts);
      return void 0 === os && (os = ks().then((async Cs => {
        let {
          image: ts,
          request: ks
        } = Cs;
        try {
          const Cs = await createImageBitmap(ts);
          ls(ss, ks(Cs), [Cs])
        } catch (os) {
          Ss(`could not take an image (${String(os)})`)
        }
      })), os.catch((() => {
        Cs.get(ts) === os && Cs.delete(ts)
      })), Cs.set(ts, os)), os
    }
    async function Gs(ss, Cs) {
      ns();
      const ts = Ds;
      if (null === ts) return null;
      if (await ss(ts), Ds !== ts) return null;
      const ks = ++Hs;
      return new Promise((ss => {
        Ts.set(ks, ss), ls(ts, Cs(ks)), vs()
      }))
    }

    function as(ss, Cs, ts) {
      return Gs((Cs => Promise.all([ss.top, ss.left, ss.right].map((ss => function(ss, Cs) {
        return Vs(ss, ws, Cs, (async () => ({
          image: await As(Cs),
          request: ss => ({
            type: "texture",
            url: Cs,
            bitmap: ss
          })
        })))
      }(Cs, ss))))), (ks => ({
        type: "draw",
        id: ks,
        ...ss,
        size: Cs,
        outlineWidth: ts
      })))
    }

    function Fs(ss, Cs, ts, ks) {
      return Gs((ts => function(ss, Cs, ts) {
        return Vs(ss, Xs, Cs, (async () => {
          const {
            texture: ss,
            ...ks
          } = await ts();
          return {
            image: await As(ss),
            request: ss => ({
              type: "model",
              name: Cs,
              bitmap: ss,
              geometry: ks
            })
          }
        }))
      }(ts, ss, Cs)), (Cs => ({
        type: "drawModel",
        id: Cs,
        name: ss,
        size: ts,
        outlineWidth: ks
      })))
    }
  },
  39488: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      blockModelIconModels: () => qs,
      drawnBlockModelIconUrl: () => Ms,
      getBlockModelIconUrl: () => Ts,
      hasBlockModelIcon: () => Ds
    });
    var ks = ts(39482),
      os = ts(36343),
      Es = ts(39478);
    const Ps = JSON.parse('{"67 Statue":["67"],"A Doe Through The Green":["_Deer Painting Bottom Left","_Deer Painting Bottom Right","_Deer Painting Top Left","_Deer Painting Top Right"],"Aspen Door":["Aspen Door","_Aspen Door Top"],"Auto Miner":["auto_miner_body","auto_miner_drill_back","auto_miner_drill_front","auto_miner_foot_back","auto_miner_foot_front"],"Bebek Bebek Bebek Statue":["bebek_bebek_bebek"],"Bin":["bin"],"Black Banner":["Black Banner","_Black Banner Flag"],"Black Bed":["Black Bed","_Black Bed Head"],"Black Carpet":["carpet_black_model"],"Black Strongbed":["Black Strongbed","_Black Strongbed Head"],"Black Torch":["torch_black"],"Black Wave":["wave_black"],"Blue Banner":["Blue Banner","_Blue Banner Flag"],"Blue Bed":["Blue Bed","_Blue Bed Head"],"Blue Carpet":["carpet_blue_model"],"Blue Strongbed":["Blue Strongbed","_Blue Strongbed Head"],"Blue Torch":["torch_blue"],"Blue Wave":["wave_blue"],"Bobino Musculino Statue":["bobino_musculino"],"Bobzilla Statue":["bobzilla"],"Boiling Pot":["boiling_pot"],"Bone Antlers":["bone_antlers_model"],"Brown Banner":["Brown Banner","_Brown Banner Flag"],"Brown Bed":["Brown Bed","_Brown Bed Head"],"Brown Carpet":["carpet_brown_model"],"Brown Strongbed":["Brown Strongbed","_Brown Strongbed Head"],"Brown Torch":["torch_brown"],"Brown Wave":["wave_brown"],"Brra Brra Pachim Statue":["brra_brra_pachim"],"Cannon":["cannon_barrel_back","cannon_barrel_front","cannon_bottom_back","cannon_bottom_front","cannon_top_back","cannon_top_front"],"Capitano Explovissimo Statue":["capitano_explovissimo"],"Cappuccino Ninjino Statue":["cappuccino_ninjino"],"Cedar Door":["Cedar Door","_Cedar Door Top"],"Cherry Door":["Cherry Door","_Cherry Door Top"],"Chili Pepper Plant":["chili_pepper_stage5_model"],"Chili Pepper Plant_stage1":["chili_pepper_stage1_model"],"Chili Pepper Plant_stage2":["chili_pepper_stage2_model"],"Chili Pepper Plant_stage3":["chili_pepper_stage3_model"],"Chili Pepper Plant_stage4":["chili_pepper_stage4_model"],"Chili Pepper Plant_stage5":["chili_pepper_stage5_model"],"Chimpanzano Bananano Statue":["chimpanzano_bananano"],"Chopping Board":["chopping_board"],"Coloured Wheel":["wheel"],"Coolant Pipe":["baf2_fluid_pipe_nz_pz"],"Crystal":["crystal"],"Cyan Banner":["Cyan Banner","_Cyan Banner Flag"],"Cyan Bed":["Cyan Bed","_Cyan Bed Head"],"Cyan Carpet":["carpet_cyan_model"],"Cyan Strongbed":["Cyan Strongbed","_Cyan Strongbed Head"],"Cyan Torch":["torch_cyan"],"Cyan Wave":["wave_cyan"],"Diamond Spikes":["Spikes_Diamond"],"Draugr Banner":["Draugr Banner","_Draugr Banner Flag"],"Dreaming Canine":["_Wolf Painting Bottom Left","_Wolf Painting Bottom Right","_Wolf Painting Top Left","_Wolf Painting Top Right"],"Duo Blocchino Statue":["2_block"],"Extractor Pipe":["extractor_pipe_straight_z"],"Filter Pipe":["filter_pipe_input_pz"],"Fluid Pipe":["baf2_fluid_pipe_nz_pz"],"Football":["football"],"Frying Pan":["frying_pan"],"Glowing Mushroom":["glowing_mushroom"],"Gold Antlers":["gold_antlers_model"],"Gold Spikes":["Spikes_Gold"],"Grant Wool":["_Sheep Painting Bottom Left","_Sheep Painting Bottom Right","_Sheep Painting Top Left","_Sheep Painting Top Right"],"Gray Banner":["Gray Banner","_Gray Banner Flag"],"Gray Bed":["Gray Bed","_Gray Bed Head"],"Gray Carpet":["carpet_gray_model"],"Gray Strongbed":["Gray Strongbed","_Gray Strongbed Head"],"Gray Torch":["torch_gray"],"Green Banner":["Green Banner","_Green Banner Flag"],"Green Bed":["Green Bed","_Green Bed Head"],"Green Carpet":["carpet_green_model"],"Green Strongbed":["Green Strongbed","_Green Strongbed Head"],"Green Torch":["torch_green"],"Green Wave":["wave_green"],"Grey Wave":["wave_grey"],"Hob Boiling":["hob_boiling"],"Hob Frying":["hob_frying"],"Hump Day":["_Camel Painting Bottom Left","_Camel Painting Bottom Right","_Camel Painting Top Left","_Camel Painting Top Right"],"Il Wizardini Del Porko Statue":["il_wizardini_del_porko"],"Iron Spikes":["Spikes_Iron"],"Job Application Statue":["job_application"],"John Beef Statue":["john_beef"],"Jump Pad":["jump_pad"],"Jungle Door":["Jungle Door","_Jungle Door Top"],"Kill Spikes":["Spikes_Kill"],"Kitchen Worktop":["kitchen_worktop"],"Landing Pad":["landing_pad"],"Lantern":["lantern"],"Light Blue Banner":["Light Blue Banner","_Light Blue Banner Flag"],"Light Blue Bed":["Light Blue Bed","_Light Blue Bed Head"],"Light Blue Carpet":["carpet_light_blue_model"],"Light Blue Strongbed":["Light Blue Strongbed","_Light Blue Strongbed Head"],"Light Blue Torch":["torch_light_blue"],"Light Blue Wave":["wave_light_blue"],"Light Gray Banner":["Light Gray Banner","_Light Gray Banner Flag"],"Light Gray Bed":["Light Gray Bed","_Light Gray Bed Head"],"Light Gray Carpet":["carpet_light_gray_model"],"Light Gray Strongbed":["Light Gray Strongbed","_Light Gray Strongbed Head"],"Light Gray Torch":["torch_light_gray"],"Light Grey Wave":["wave_light_grey"],"Lily Pad":["lily_pad_model"],"Lime Banner":["Lime Banner","_Lime Banner Flag"],"Lime Bed":["Lime Bed","_Lime Bed Head"],"Lime Carpet":["carpet_lime_model"],"Lime Strongbed":["Lime Strongbed","_Lime Strongbed Head"],"Lime Torch":["torch_lime"],"Lime Wave":["wave_lime"],"Lucchia Blocchi Statue":["lucchia_blocchi"],"Lunite Auto Miner":["auto_miner_lunite_body","auto_miner_lunite_drill_back","auto_miner_lunite_drill_front","auto_miner_lunite_foot_back","auto_miner_lunite_foot_front"],"Magenta Banner":["Magenta Banner","_Magenta Banner Flag"],"Magenta Bed":["Magenta Bed","_Magenta Bed Head"],"Magenta Carpet":["carpet_magenta_model"],"Magenta Strongbed":["Magenta Strongbed","_Magenta Strongbed Head"],"Magenta Torch":["torch_magenta"],"Magenta Wave":["wave_magenta"],"Mango Door":["Mango Door","_Mango Door Top"],"Maple Door":["Maple Door","_Maple Door Top"],"Merger Pipe":["merger_pipe_output_pz"],"Monsieur Bedwar Statue":["monsieur_bedwar"],"Noticeboard":["noticeboard_wall_single"],"Noticeboard Standing":["noticeboard_standing"],"Noticeboard Standing Bottom":["noticeboard_standing_bottom"],"Noticeboard Standing Bottom Left":["noticeboard_standing_bottom_left"],"Noticeboard Standing Bottom Right":["noticeboard_standing_bottom_right"],"Noticeboard Standing Left":["noticeboard_standing_left"],"Noticeboard Standing Leg":["noticeboard_standing_leg"],"Noticeboard Standing Right":["noticeboard_standing_right"],"Noticeboard Standing Top":["noticeboard_standing_top"],"Noticeboard Standing Top Left":["noticeboard_standing_top_left"],"Noticeboard Standing Top Right":["noticeboard_standing_top_right"],"Noticeboard Wall":["noticeboard_wall"],"Noticeboard Wall Bottom":["noticeboard_wall_bottom"],"Noticeboard Wall Bottom Left":["noticeboard_wall_bottom_left"],"Noticeboard Wall Bottom Right":["noticeboard_wall_bottom_right"],"Noticeboard Wall Left":["noticeboard_wall_left"],"Noticeboard Wall Right":["noticeboard_wall_right"],"Noticeboard Wall Top":["noticeboard_wall_top"],"Noticeboard Wall Top Left":["noticeboard_wall_top_left"],"Noticeboard Wall Top Right":["noticeboard_wall_top_right"],"Orange Banner":["Orange Banner","_Orange Banner Flag"],"Orange Bed":["Orange Bed","_Orange Bed Head"],"Orange Carpet":["carpet_orange_model"],"Orange Strongbed":["Orange Strongbed","_Orange Strongbed Head"],"Orange Torch":["torch_orange"],"Orange Wave":["wave_orange"],"Palm Door":["Palm Door","_Palm Door Top"],"Pear Door":["Pear Door","_Pear Door Top"],"Pine Door":["Pine Door","_Pine Door Top"],"Pink Banner":["Pink Banner","_Pink Banner Flag"],"Pink Bed":["Pink Bed","_Pink Bed Head"],"Pink Carpet":["carpet_pink_model"],"Pink Strongbed":["Pink Strongbed","_Pink Strongbed Head"],"Pink Torch":["torch_pink"],"Pink Wave":["wave_pink"],"Pipe":["pipe_straight_z"],"Plum Door":["Plum Door","_Plum Door Top"],"Purple Banner":["Purple Banner","_Purple Banner Flag"],"Purple Bed":["Purple Bed","_Purple Bed Head"],"Purple Carpet":["carpet_purple_model"],"Purple Strongbed":["Purple Strongbed","_Purple Strongbed Head"],"Purple Torch":["torch_purple"],"Purple Wave":["wave_purple"],"Rainbow Banner":["Rainbow Banner","_Rainbow Banner Flag"],"Red Banner":["Red Banner","_Red Banner Flag"],"Red Bed":["Red Bed","_Red Bed Head"],"Red Carpet":["carpet_red_model"],"Red Strongbed":["Red Strongbed","_Red Strongbed Head"],"Red Torch":["torch_red"],"Red Wave":["wave_red"],"Rocket Ship":["rocket_northeast_1","rocket_northwest_1","rocket_southeast_1","rocket_southwest_1"],"Rocket Ship S2":["rocket_northeast_1","rocket_northeast_2","rocket_northwest_1","rocket_northwest_2","rocket_southeast_1","rocket_southeast_2","rocket_southwest_1","rocket_southwest_2"],"Rocket Ship S3":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3"],"Rocket Ship S4":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4"],"Rocket Ship S5":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northeast_5","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_northwest_5","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southeast_5","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4","rocket_southwest_5"],"Skull Banner":["Skull Banner","_Skull Banner Flag"],"Slicing Board":["slicing_board"],"Slime Trail":["slime_trail"],"Small Black Pod":["Small Black Pod","_Small Black Pod Mid","_Small Black Pod Top"],"Small Blue Pod":["Small Blue Pod","_Small Blue Pod Mid","_Small Blue Pod Top"],"Small Brown Pod":["Small Brown Pod","_Small Brown Pod Mid","_Small Brown Pod Top"],"Small Cyan Pod":["Small Cyan Pod","_Small Cyan Pod Mid","_Small Cyan Pod Top"],"Small Gray Pod":["Small Gray Pod","_Small Gray Pod Mid","_Small Gray Pod Top"],"Small Green Pod":["Small Green Pod","_Small Green Pod Mid","_Small Green Pod Top"],"Small Light Blue Pod":["Small Light Blue Pod","_Small Light Blue Pod Mid","_Small Light Blue Pod Top"],"Small Light Gray Pod":["Small Light Gray Pod","_Small Light Gray Pod Mid","_Small Light Gray Pod Top"],"Small Lime Pod":["Small Lime Pod","_Small Lime Pod Mid","_Small Lime Pod Top"],"Small Magenta Pod":["Small Magenta Pod","_Small Magenta Pod Mid","_Small Magenta Pod Top"],"Small Orange Pod":["Small Orange Pod","_Small Orange Pod Mid","_Small Orange Pod Top"],"Small Pink Pod":["Small Pink Pod","_Small Pink Pod Mid","_Small Pink Pod Top"],"Small Purple Pod":["Small Purple Pod","_Small Purple Pod Mid","_Small Purple Pod Top"],"Small Red Pod":["Small Red Pod","_Small Red Pod Mid","_Small Red Pod Top"],"Small White Pod":["Small White Pod","_Small White Pod Mid","_Small White Pod Top"],"Small Yellow Pod":["Small Yellow Pod","_Small Yellow Pod Mid","_Small Yellow Pod Top"],"Spectral Door":["Spectral Door","_Spectral Door Top"],"Splitter Pipe":["splitter_pipe"],"Stampede":["_Cow Painting Bottom Left","_Cow Painting Bottom Right","_Cow Painting Top Left","_Cow Painting Top Right"],"Standing Noticeboard":["noticeboard_standing_single"],"Stone Spikes":["Spikes_Stone"],"Strong Jump Pad":["jump_pad_strong"],"Sunbathed Gallope":["_Horse Painting Bottom Left","_Horse Painting Bottom Right","_Horse Painting Top Left","_Horse Painting Top Right"],"Super Jump Pad":["jump_pad_super"],"Torch":["torch"],"Twirlina Cappucina Statue":["twirlina_cappucina"],"UFO":["ufo"],"Unforgotten Pig":["_Pig Painting Bottom Left","_Pig Painting Bottom Right","_Pig Painting Top Left","_Pig Painting Top Right"],"Vending Machine":["vending_machine_bottom","vending_machine_top"],"Weak Jump Pad":["jump_pad_weak"],"Whiskers":["_Wildcat Painting Bottom Left","_Wildcat Painting Bottom Right","_Wildcat Painting Top Left","_Wildcat Painting Top Right"],"White Banner":["White Banner","_White Banner Flag"],"White Bed":["White Bed","_White Bed Head"],"White Carpet":["carpet_white_model"],"White Strongbed":["White Strongbed","_White Strongbed Head"],"White Torch":["torch_white"],"White Wave":["wave_white"],"Wire":["wire_straight_z"],"Wood Spikes":["Spikes_Wood"],"Yellow Banner":["Yellow Banner","_Yellow Banner Flag"],"Yellow Bed":["Yellow Bed","_Yellow Bed Head"],"Yellow Carpet":["carpet_yellow_model"],"Yellow Strongbed":["Yellow Strongbed","_Yellow Strongbed Head"],"Yellow Torch":["torch_yellow"],"Yellow Wave":["wave_yellow"]}'),
      Os = ts(39496),
      zs = new Map(Os.keys().filter((ss => ss.startsWith("./"))).map((ss => [ss.slice(2, -5), ss]))),
      hs = new Map,
      ps = new Map,
      xs = new Map;

    function Ds(ss) {
      return zs.has(ss)
    }

    function qs(ss) {
      var Cs;
      return null !== (Cs = Ps[ss]) && void 0 !== Cs ? Cs : [ss]
    }

    function fs(ss) {
      return Os(zs.get(ss))
    }
    async function Hs(ss, Cs, ts) {
      const {
        data: ks,
        texture: Ps
      } = await
      function(ss) {
        let Cs = hs.get(ss);
        return Cs || (Cs = fs(ss).then((async ss => {
          const Cs = new Image;
          return Cs.src = ss.texture, await Cs.decode(), (0, os.n)("modelMs", (() => {
            const ts = document.createElement("canvas");
            ts.width = Cs.width, ts.height = Cs.height;
            const ks = ts.getContext("2d", {
              willReadFrequently: !0
            });
            return ks.drawImage(Cs, 0, 0), {
              data: ss,
              texture: {
                width: Cs.width,
                height: Cs.height,
                pixels: ks.getImageData(0, 0, Cs.width, Cs.height).data
              }
            }
          }))
        })), Cs.catch((() => {
          hs.delete(ss)
        })), hs.set(ss, Cs)), Cs
      }(ss);
      return (0, os.l)(!0), (0, os.n)("modelMs", (() => {
        const ss = document.createElement("canvas");
        return ss.width = Cs, ss.height = Cs, ss.getContext("2d", {
          willReadFrequently: !0
        }).putImageData(new ImageData((0, Es.n)(ks, Ps, Cs, ts), Cs, Cs), 0, 0), ss.toDataURL()
      }))
    }

    function Ts(ss, Cs, ts) {
      const os = `${Cs}|${ts}|${ss}`;
      let Es = ps.get(os);
      return Es || (Es = (0, ks.g)(ss, (() => fs(ss)), Cs, ts).then((ks => null !== ks && void 0 !== ks ? ks : Hs(ss, Cs, ts))), Es.then((ts => {
        const ks = xs.get(ss);
        ts && (void 0 === ks || ks.size < Cs) && xs.set(ss, {
          size: Cs,
          url: ts
        })
      }), (() => {
        ps.delete(os)
      })), ps.set(os, Es)), Es
    }

    function Ms(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = xs.get(ss)) || void 0 === ts ? void 0 : ts.url) && void 0 !== Cs ? Cs : null
    }
  },
  39478: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      f: () => zs,
      i: () => Ps,
      l: () => Ds,
      n: () => hs
    });
    const ks = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      os = .6,
      Es = {
        width: 2 * ks.across,
        height: 2 * ks.down + ks.up
      };

    function Ps(ss, Cs) {
      const ts = Cs > 0 ? Cs + 1 : 0,
        Ps = ss * os - Cs / ks.across;
      return Math.max(0, Math.min(Ps, (ss - 2 * ts) / Es.height))
    }
    const Os = [15, 15, 15],
      zs = {
        top: 1,
        left: .85,
        right: .7
      };

    function hs(ss, Cs, ts, ks) {
      const {
        vertices: os,
        uvs: Os,
        indices: zs,
        shades: hs
      } = ss, ps = function(ss, Cs) {
        const ts = Ps(ss, Cs),
          ks = Es.width * ts,
          os = Es.height * ts;
        return {
          left: (ss - ks) / 2,
          top: (ss - os) / 2,
          width: ks,
          height: os
        }
      }(ts, ks), xs = new Float32Array(os.length);
      for (let Es = 0; Es < os.length; Es += 3) xs[Es] = ps.left + os[Es] * ps.width, xs[Es + 1] = ps.top + os[Es + 1] * ps.height, xs[Es + 2] = os[Es + 2];
      const qs = new Float32Array(ts * ts).fill(-1 / 0),
        fs = new Uint8ClampedArray(ts * ts * 4),
        Hs = 255 * ss.alphaCutoff;
      for (let Es = 0; Es < zs.length; Es += 3) {
        const [ss, ks, os] = [zs[Es], zs[Es + 1], zs[Es + 2]], [Ps, ps, Ds] = [3 * ss, 3 * ks, 3 * os], [Ts, Ms, ws, Xs, As, Ss] = [xs[Ps], xs[Ps + 1], xs[ps], xs[ps + 1], xs[Ds], xs[Ds + 1]], us = (ws - Ts) * (Ss - Ms) - (As - Ts) * (Xs - Ms);
        if (Math.abs(us) < 1e-9) continue;
        const ns = hs[Es / 3],
          [vs, ls, Vs, Gs, as, Fs] = [Os[2 * ss], Os[2 * ss + 1], Os[2 * ks], Os[2 * ks + 1], Os[2 * os], Os[2 * os + 1]],
          Bs = Math.max(0, Math.floor(Math.min(Ts, ws, As))),
          bs = Math.min(ts - 1, Math.ceil(Math.max(Ts, ws, As))),
          cs = Math.max(0, Math.floor(Math.min(Ms, Xs, Ss))),
          Ks = Math.min(ts - 1, Math.ceil(Math.max(Ms, Xs, Ss)));
        for (let Es = cs; Es <= Ks; Es++)
          for (let ss = Bs; ss <= bs; ss++) {
            const [ks, os] = [ss + .5, Es + .5], Os = ((ks - Ts) * (Ss - Ms) - (As - Ts) * (os - Ms)) / us, zs = ((ws - Ts) * (os - Ms) - (ks - Ts) * (Xs - Ms)) / us, hs = 1 - Os - zs;
            if (hs < 0 || Os < 0 || zs < 0) continue;
            const Bs = hs * xs[Ps + 2] + Os * xs[ps + 2] + zs * xs[Ds + 2],
              bs = Es * ts + ss;
            if (Bs <= qs[bs]) continue;
            const cs = Math.max(0, Math.min(Cs.width - 1, Math.floor((hs * vs + Os * Vs + zs * as) * Cs.width))),
              Ks = 4 * (Math.max(0, Math.min(Cs.height - 1, Math.floor((hs * ls + Os * Gs + zs * Fs) * Cs.height))) * Cs.width + cs);
            Cs.pixels[Ks + 3] < Hs || (qs[bs] = Bs, fs[4 * bs] = Cs.pixels[Ks] * ns, fs[4 * bs + 1] = Cs.pixels[Ks + 1] * ns, fs[4 * bs + 2] = Cs.pixels[Ks + 2] * ns, fs[4 * bs + 3] = 255)
          }
      }
      return Ds(fs, ts, ks), fs
    }
    let ps = NaN,
      xs = new Int32Array(0);

    function Ds(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cs => 0 !== ss[4 * Cs + 3];
      const os = new Uint8Array(Cs * Cs);
      for (let Os = 0; Os < Cs * Cs; Os++) os[Os] = ks(Os) ? 1 : 0;
      const Es = (ss, ts) => ss >= 0 && ts >= 0 && ss < Cs && ts < Cs && 0 === os[ts * Cs + ss],
        Ps = new Float32Array(Cs * Cs).fill(1 / 0),
        zs = function(ss) {
          if (ss !== ps) {
            const Cs = Math.ceil(ss + 1),
              ts = [];
            for (let ks = -Cs; ks <= Cs; ks++)
              for (let os = -Cs; os <= Cs; os++) {
                const Cs = os * os + ks * ks;
                Cs > 0 && Cs < (ss + 1) ** 2 && ts.push(os, ks, Cs)
              }
            ps = ss, xs = Int32Array.from(ts)
          }
          return xs
        }(ts);
      for (let Os = 0; Os < Cs; Os++)
        for (let ss = 0; ss < Cs; ss++) {
          if (1 === os[Os * Cs + ss] && (Es(ss - 1, Os) || Es(ss + 1, Os) || Es(ss, Os - 1) || Es(ss, Os + 1)))
            for (let ts = 0; ts < zs.length; ts += 3) {
              const ks = ss + zs[ts],
                os = Os + zs[ts + 1];
              if (ks >= 0 && os >= 0 && ks < Cs && os < Cs) {
                const ss = os * Cs + ks;
                Ps[ss] = Math.min(Ps[ss], zs[ts + 2])
              }
            }
        }
      for (let hs = 0; hs < Cs * Cs; hs++) 1 !== os[hs] && Ps[hs] !== 1 / 0 && (ss.set(Os, 4 * hs), ss[4 * hs + 3] = Math.round(255 * Math.min(1, ts + 1 - Math.sqrt(Ps[hs]))))
    }
  },
  39039: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    const ks = {
      wait: function(ss) {
        return new Promise((Cs => {
          setTimeout(Cs, ss)
        }))
      },
      stallMs: 2e4
    };
    class os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ks;
        this.url = ss, this.options = Cs, this.timing = ts, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ss
      }
      ready() {
        if (null === this.fetched) {
          const ss = new AbortController;
          this.fetchAbort = ss, this.fetched = this.fetchWithRetries(ss.signal).then((Cs => (this.fetchAbort === ss && (this.fetchAbort = null), Cs)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(ss) {
        for (let Cs = 0;; Cs++) {
          const ts = new URL(this.url);
          if (Cs > 0 && ts.searchParams.set("cache-bust", `${Date.now()}-${Cs}`), await this.fetchWhole(ts, ss)) return this.scriptUrl = ts, !0;
          if (Cs >= 3 || ss.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Cs), ss.aborted) return !1
        }
      }
      async fetchWhole(ss, Cs) {
        const ts = new AbortController;
        let ks;
        const os = () => {
            clearTimeout(ks), ks = setTimeout((() => {
              ts.abort()
            }), this.timing.stallMs)
          },
          Es = () => {
            ts.abort()
          };
        Cs.addEventListener("abort", Es, {
          once: !0
        }), os();
        try {
          var Ps;
          const Cs = await fetch(ss, {
            signal: ts.signal
          });
          if (!Cs.ok) return !1;
          const ks = null === (Ps = Cs.body) || void 0 === Ps ? void 0 : Ps.getReader();
          if (!ks) return !1;
          for (;;) {
            const {
              done: ss
            } = await ks.read();
            if (ss) return !0;
            os()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(ks), Cs.removeEventListener("abort", Es)
        }
      }
    }
  },
  39496: (ss, Cs, ts) => {
    var ks = {
      "./67 Statue.json": [54284, 342],
      "./A Doe Through The Green.json": [54286, 343],
      "./Artisan Bench.json": [54289, 344],
      "./Aspen Door.json": [54297, 345],
      "./Aspen Item Pedestal.json": [54304, 346],
      "./Aspen Ladder.json": [54312, 347],
      "./Aspen Trapdoor.json": [54320, 348],
      "./Auto Miner.json": [54327, 349],
      "./Bebek Bebek Bebek Statue.json": [54334, 350],
      "./Bin.json": [54341, 351],
      "./Black Banner.json": [54348, 352],
      "./Black Bed.json": [54350, 353],
      "./Black Carpet.json": [54356, 354],
      "./Black Directional Arrow.json": [54363, 355],
      "./Black Strongbed.json": [54372, 356],
      "./Black Torch.json": [54377, 357],
      "./Black Wave.json": [54384, 358],
      "./Blue Banner.json": [54393, 359],
      "./Blue Bed.json": [54397, 360],
      "./Blue Carpet.json": [54399, 361],
      "./Blue Directional Arrow.json": [54404, 362],
      "./Blue Present.json": [54410, 363],
      "./Blue Strongbed.json": [54416, 364],
      "./Blue Torch.json": [54423, 365],
      "./Blue Wave.json": [54428, 366],
      "./Board.json": [54433, 367],
      "./Bobino Musculino Statue.json": [54440, 368],
      "./Bobzilla Statue.json": [54443, 369],
      "./Boiling Pot.json": [54448, 370],
      "./Bone Antlers.json": [54456, 371],
      "./Brown Banner.json": [54458, 372],
      "./Brown Bed.json": [54464, 373],
      "./Brown Carpet.json": [54469, 374],
      "./Brown Directional Arrow.json": [54472, 375],
      "./Brown Strongbed.json": [54481, 376],
      "./Brown Torch.json": [54487, 377],
      "./Brown Wave.json": [54489, 378],
      "./Brra Brra Pachim Statue.json": [54496, 379],
      "./Cannon.json": [54501, 380],
      "./Capitano Explovissimo Statue.json": [54504, 381],
      "./Cappuccino Ninjino Statue.json": [54510, 382],
      "./Cedar Door.json": [54519, 383],
      "./Cedar Item Pedestal.json": [54527, 384],
      "./Cedar Ladder.json": [54536, 385],
      "./Cedar Trapdoor.json": [54544, 386],
      "./Cherry Door.json": [54546, 387],
      "./Cherry Item Pedestal.json": [54548, 388],
      "./Cherry Ladder.json": [54550, 389],
      "./Cherry Trapdoor.json": [54557, 390],
      "./Chili Pepper Plant.json": [54560, 391],
      "./Chili Pepper Plant_stage1.json": [54567, 392],
      "./Chili Pepper Plant_stage2.json": [54569, 393],
      "./Chili Pepper Plant_stage3.json": [54572, 394],
      "./Chili Pepper Plant_stage4.json": [54574, 395],
      "./Chili Pepper Plant_stage5.json": [54583, 396],
      "./Chimpanzano Bananano Statue.json": [54588, 397],
      "./Chopping Board.json": [54595, 398],
      "./Coloured Wheel.json": [54602, 399],
      "./Coolant Pipe.json": [54606, 400],
      "./Crystal.json": [54608, 401],
      "./Cyan Banner.json": [54617, 402],
      "./Cyan Bed.json": [54625, 403],
      "./Cyan Carpet.json": [54631, 404],
      "./Cyan Directional Arrow.json": [54640, 405],
      "./Cyan Strongbed.json": [54644, 406],
      "./Cyan Torch.json": [54647, 407],
      "./Cyan Wave.json": [54653, 408],
      "./Dangling Rope.json": [54659, 409],
      "./Dangling Vine.json": [54667, 410],
      "./Diamond Enchanting Table.json": [54673, 411],
      "./Diamond Spikes.json": [54675, 412],
      "./Diamond Trophy.json": [54681, 413],
      "./Draugr Banner.json": [54690, 414],
      "./Dreaming Canine.json": [54695, 415],
      "./Duo Blocchino Statue.json": [54701, 416],
      "./Extractor Pipe.json": [54708, 417],
      "./Fat Brown Mushroom.json": [54710, 418],
      "./Fat Red Mushroom.json": [54718, 419],
      "./Filter Pipe.json": [54724, 420],
      "./Fluid Pipe.json": [54733, 421],
      "./Football.json": [54739, 422],
      "./Frying Pan.json": [54746, 423],
      "./Furnace.json": [54751, 424],
      "./Glowing Mushroom.json": [54756, 425],
      "./Gold Antlers.json": [54764, 426],
      "./Gold Enchanting Table.json": [54770, 427],
      "./Gold Spikes.json": [54776, 428],
      "./Gold Trophy.json": [54779, 429],
      "./Grant Wool.json": [54784, 430],
      "./Gray Banner.json": [54788, 431],
      "./Gray Bed.json": [54795, 432],
      "./Gray Carpet.json": [54797, 433],
      "./Gray Strongbed.json": [54802, 434],
      "./Gray Torch.json": [54807, 435],
      "./Green Banner.json": [54810, 436],
      "./Green Bed.json": [54815, 437],
      "./Green Carpet.json": [54819, 438],
      "./Green Directional Arrow.json": [54825, 439],
      "./Green Present.json": [54829, 440],
      "./Green Strongbed.json": [54833, 441],
      "./Green Torch.json": [54841, 442],
      "./Green Wave.json": [54849, 443],
      "./Grey Directional Arrow.json": [54852, 444],
      "./Grey Wave.json": [54857, 445],
      "./Hob Boiling.json": [54861, 446],
      "./Hob Frying.json": [54863, 447],
      "./Hump Day.json": [54867, 448],
      "./Il Wizardini Del Porko Statue.json": [54869, 449],
      "./Iron Enchanting Table.json": [54878, 450],
      "./Iron Ladder.json": [54884, 451],
      "./Iron Spikes.json": [54890, 452],
      "./Iron Trophy.json": [54892, 453],
      "./Job Application Statue.json": [54896, 454],
      "./John Beef Statue.json": [54904, 455],
      "./Jump Pad.json": [54911, 456],
      "./Jungle Door.json": [54915, 457],
      "./Jungle Item Pedestal.json": [54924, 458],
      "./Jungle Ladder.json": [54926, 459],
      "./Jungle Trapdoor.json": [54930, 460],
      "./Kill Spikes.json": [54937, 461],
      "./Kitchen Worktop.json": [54944, 462],
      "./Landing Pad.json": [54950, 463],
      "./Lantern.json": [54958, 464],
      "./Leaf Bed.json": [54963, 465],
      "./Light Blue Banner.json": [54971, 466],
      "./Light Blue Bed.json": [54976, 467],
      "./Light Blue Carpet.json": [54984, 468],
      "./Light Blue Directional Arrow.json": [54986, 469],
      "./Light Blue Strongbed.json": [54993, 470],
      "./Light Blue Torch.json": [55002, 471],
      "./Light Blue Wave.json": [55006, 472],
      "./Light Gray Banner.json": [55010, 473],
      "./Light Gray Bed.json": [55019, 474],
      "./Light Gray Carpet.json": [55022, 475],
      "./Light Gray Strongbed.json": [55025, 476],
      "./Light Gray Torch.json": [55027, 477],
      "./Light Grey Directional Arrow.json": [55029, 478],
      "./Light Grey Wave.json": [55033, 479],
      "./Lily Pad.json": [55039, 480],
      "./Lime Banner.json": [55047, 481],
      "./Lime Bed.json": [55049, 482],
      "./Lime Carpet.json": [55053, 483],
      "./Lime Directional Arrow.json": [55059, 484],
      "./Lime Strongbed.json": [55066, 485],
      "./Lime Torch.json": [55073, 486],
      "./Lime Wave.json": [55079, 487],
      "./Lucchia Blocchi Statue.json": [55086, 488],
      "./Lunite Auto Miner.json": [55092, 489],
      "./Magenta Banner.json": [55095, 490],
      "./Magenta Bed.json": [55098, 491],
      "./Magenta Carpet.json": [55101, 492],
      "./Magenta Directional Arrow.json": [55105, 493],
      "./Magenta Strongbed.json": [55108, 494],
      "./Magenta Torch.json": [55113, 495],
      "./Magenta Wave.json": [55115, 496],
      "./Mango Door.json": [55121, 497],
      "./Mango Item Pedestal.json": [55129, 498],
      "./Mango Ladder.json": [55134, 499],
      "./Mango Trapdoor.json": [55139, 500],
      "./Maple Door.json": [55144, 501],
      "./Maple Ladder.json": [55148, 502],
      "./Maple Trapdoor.json": [55153, 503],
      "./Merger Pipe.json": [55156, 504],
      "./Monsieur Bedwar Statue.json": [55162, 505],
      "./Moonstone Trophy.json": [55168, 506],
      "./Noticeboard Standing Bottom Left.json": [55172, 507],
      "./Noticeboard Standing Bottom Right.json": [55178, 508],
      "./Noticeboard Standing Bottom.json": [55182, 509],
      "./Noticeboard Standing Left.json": [55184, 510],
      "./Noticeboard Standing Leg.json": [55193, 511],
      "./Noticeboard Standing Right.json": [55199, 512],
      "./Noticeboard Standing Top Left.json": [55206, 513],
      "./Noticeboard Standing Top Right.json": [55215, 514],
      "./Noticeboard Standing Top.json": [55224, 515],
      "./Noticeboard Standing.json": [55232, 516],
      "./Noticeboard Wall Bottom Left.json": [55237, 517],
      "./Noticeboard Wall Bottom Right.json": [55244, 518],
      "./Noticeboard Wall Bottom.json": [55251, 519],
      "./Noticeboard Wall Left.json": [55255, 520],
      "./Noticeboard Wall Right.json": [55264, 521],
      "./Noticeboard Wall Top Left.json": [55269, 522],
      "./Noticeboard Wall Top Right.json": [55277, 523],
      "./Noticeboard Wall Top.json": [55281, 524],
      "./Noticeboard Wall.json": [55289, 525],
      "./Noticeboard.json": [55297, 526],
      "./Nova Trophy.json": [55301, 527],
      "./Orange Banner.json": [55306, 528],
      "./Orange Bed.json": [55311, 529],
      "./Orange Carpet.json": [55319, 530],
      "./Orange Directional Arrow.json": [55324, 531],
      "./Orange Strongbed.json": [55333, 532],
      "./Orange Torch.json": [55335, 533],
      "./Orange Wave.json": [55338, 534],
      "./Palm Door.json": [55340, 535],
      "./Palm Item Pedestal.json": [55344, 536],
      "./Palm Ladder.json": [55346, 537],
      "./Palm Trapdoor.json": [55349, 538],
      "./Pear Door.json": [55354, 539],
      "./Pear Item Pedestal.json": [55359, 540],
      "./Pear Ladder.json": [55362, 541],
      "./Pear Trapdoor.json": [55365, 542],
      "./Pine Door.json": [55374, 543],
      "./Pine Item Pedestal.json": [55380, 544],
      "./Pine Ladder.json": [55386, 545],
      "./Pine Trapdoor.json": [55390, 546],
      "./Pink Banner.json": [55396, 547],
      "./Pink Bed.json": [55402, 548],
      "./Pink Carpet.json": [55410, 549],
      "./Pink Directional Arrow.json": [55417, 550],
      "./Pink Strongbed.json": [55419, 551],
      "./Pink Torch.json": [55426, 552],
      "./Pink Wave.json": [55434, 553],
      "./Pipe.json": [55439, 554],
      "./Plum Door.json": [55442, 555],
      "./Plum Item Pedestal.json": [55448, 556],
      "./Plum Ladder.json": [55454, 557],
      "./Plum Trapdoor.json": [55462, 558],
      "./Potion Table.json": [55470, 559],
      "./Purple Banner.json": [55477, 560],
      "./Purple Bed.json": [55484, 561],
      "./Purple Carpet.json": [55488, 562],
      "./Purple Directional Arrow.json": [55495, 563],
      "./Purple Strongbed.json": [55504, 564],
      "./Purple Torch.json": [55507, 565],
      "./Purple Wave.json": [55514, 566],
      "./Rainbow Banner.json": [55523, 567],
      "./Red Banner.json": [55526, 568],
      "./Red Bed.json": [55528, 569],
      "./Red Carpet.json": [55535, 570],
      "./Red Directional Arrow.json": [55537, 571],
      "./Red Present.json": [55546, 572],
      "./Red Strongbed.json": [55553, 573],
      "./Red Torch.json": [55561, 574],
      "./Red Wave.json": [55569, 575],
      "./Rocket Ship S2.json": [55572, 576],
      "./Rocket Ship S3.json": [55575, 577],
      "./Rocket Ship S4.json": [55579, 578],
      "./Rocket Ship S5.json": [55587, 579],
      "./Rocket Ship.json": [55596, 580],
      "./Salvaging Table.json": [55600, 581],
      "./Showcase.json": [55609, 582],
      "./Skull Banner.json": [55615, 583],
      "./Slicing Board.json": [55623, 584],
      "./Slime Trail.json": [55628, 585],
      "./Small Black Pod.json": [55636, 586],
      "./Small Blue Pod.json": [55641, 587],
      "./Small Brown Pod.json": [55650, 588],
      "./Small Cyan Pod.json": [55657, 589],
      "./Small Gray Pod.json": [55663, 590],
      "./Small Green Pod.json": [55670, 591],
      "./Small Light Blue Pod.json": [55674, 592],
      "./Small Light Gray Pod.json": [55678, 593],
      "./Small Lime Pod.json": [55681, 594],
      "./Small Magenta Pod.json": [55685, 595],
      "./Small Orange Pod.json": [55688, 596],
      "./Small Pink Pod.json": [55695, 597],
      "./Small Purple Pod.json": [55697, 598],
      "./Small Red Pod.json": [55701, 599],
      "./Small White Pod.json": [55707, 600],
      "./Small Yellow Pod.json": [55712, 601],
      "./Spectral Door.json": [55719, 602],
      "./Spectral Item Pedestal.json": [55724, 603],
      "./Spectral Ladder.json": [55731, 604],
      "./Spectral Trapdoor.json": [55737, 605],
      "./Splitter Pipe.json": [55742, 606],
      "./Stampede.json": [55746, 607],
      "./Standing Noticeboard.json": [55754, 608],
      "./Stone Enchanting Table.json": [55758, 609],
      "./Stone Spikes.json": [55766, 610],
      "./Stone Trophy.json": [55768, 611],
      "./Strong Jump Pad.json": [55774, 612],
      "./Sunbathed Gallope.json": [55777, 613],
      "./Super Jump Pad.json": [55781, 614],
      "./Timed Spike Bomb Block.json": [55790, 615],
      "./Torch.json": [55798, 616],
      "./Twirlina Cappucina Statue.json": [55803, 617],
      "./UFO.json": [55805, 618],
      "./Unforgotten Pig.json": [55808, 619],
      "./Vending Machine.json": [55812, 620],
      "./Vines.json": [55814, 621],
      "./Weak Jump Pad.json": [55821, 622],
      "./Whiskers.json": [55823, 623],
      "./White Banner.json": [55827, 624],
      "./White Bed.json": [55834, 625],
      "./White Carpet.json": [55839, 626],
      "./White Directional Arrow.json": [55847, 627],
      "./White Strongbed.json": [55854, 628],
      "./White Torch.json": [55859, 629],
      "./White Wave.json": [55867, 630],
      "./Wire.json": [55871, 631],
      "./Wood Enchanting Table.json": [55878, 632],
      "./Wood Spikes.json": [55883, 633],
      "./Wood Trophy.json": [55891, 634],
      "./Workbench.json": [55895, 635],
      "./Yellow Banner.json": [55902, 636],
      "./Yellow Bed.json": [55910, 637],
      "./Yellow Carpet.json": [55914, 638],
      "./Yellow Directional Arrow.json": [55922, 639],
      "./Yellow Present.json": [55926, 640],
      "./Yellow Strongbed.json": [55935, 641],
      "./Yellow Torch.json": [55943, 642],
      "./Yellow Wave.json": [55949, 643]
    };

    function os(ss) {
      if (!ts.o(ks, ss)) return Promise.resolve().then((() => {
        var Cs = new Error("Cannot find module '" + ss + "'");
        throw Cs.code = "MODULE_NOT_FOUND", Cs
      }));
      var Cs = ks[ss],
        os = Cs[0];
      return ts.e(Cs[1]).then((() => ts(os)))
    }
    os.keys = () => Object.keys(ks), os.id = 39496, ss.exports = os
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);