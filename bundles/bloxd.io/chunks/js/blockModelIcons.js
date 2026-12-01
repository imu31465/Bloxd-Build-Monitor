export const id = 4;
export const ids = [4];
export const modules = {
  35794: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br,
      d: () => qr,
      e: () => Rr,
      f: () => Nr,
      h: () => kr,
      i: () => Sr,
      m: () => br
    });
    var pr = tr(4217),
      sr = tr(33);
    const Kr = {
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

    function Cr() {
      return (0, pr.t)("frame")
    }

    function br(rr, Lr) {
      if (!Cr()) return Lr();
      const tr = performance.now();
      try {
        return Lr()
      } finally {
        const Lr = performance.now() - tr;
        Kr[rr] += Lr, Kr.maxMs = Math.max(Kr.maxMs, Lr)
      }
    }

    function kr(rr) {
      Cr() && (rr ? Kr.modelPageDraws++ : Kr.pageDraws++)
    }

    function Sr() {
      Cr() && Kr.workerDraws++
    }

    function Rr() {
      Cr() && Kr.workerAskedMs < 0 && (Kr.workerAskedMs = performance.now())
    }

    function Nr() {
      Cr() && Kr.workerStartedMs < 0 && (Kr.workerStartedMs = performance.now())
    }
    let yr = null;

    function qr() {
      return yr
    }

    function Br() {
      return {
        ...Kr
      }
    }
    sr.l.subscribe("gameJoined", (() => {
      Cr() && (Kr.maxMs = 0, yr = {
        atJoin: Br(),
        joinedMs: performance.now()
      })
    }))
  },
  38659: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Er,
      f: () => Yr,
      i: () => gr,
      l: () => xr,
      n: () => cr
    });
    var pr = tr(289),
      sr = tr(107);
    const Kr = new(tr(38263).e)(new URL(tr.p + tr.u(3), tr.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Cr = tr(1894),
      br = tr(2523),
      kr = tr(35794);
    const Sr = 1e4,
      Rr = 3e4;
    let Nr = null,
      yr = null,
      qr = null,
      Br = !1,
      ar = 0;
    const er = new Map;
    let Zr = null;
    const vr = new Map,
      wr = new Map;

    function xr(rr) {
      const Lr = new Promise(((Lr, tr) => {
        const pr = new Image;
        pr.crossOrigin = "anonymous", pr.fetchPriority = "high", pr.onload = () => {
          Lr(pr)
        }, pr.onerror = () => {
          tr(new Error(`A block icon's texture did not load: ${rr.slice(0,100)}`))
        }, pr.src = rr
      }));
      return (0, br.d)(Lr)
    }

    function jr(rr) {
      var Lr, tr;
      Br || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${rr}`), Br = !0, null === (Lr = Nr) || void 0 === Lr || Lr.terminate(), Nr = null, yr = null, vr.clear(), wr.clear();
      for (const pr of er.values()) pr(null);
      er.clear(), null === (tr = Zr) || void 0 === tr || tr()
    }

    function gr() {
      return null !== yr
    }

    function cr() {
      return (0, kr.e)(), qr ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === pr.e.ios_icon_worker_v1 && (0, sr.isWebKit)()) return;
        try {
          Nr = await async function() {
            return await Kr.ready(), Kr.start()
          }()
        } catch (br) {
          return void jr(`did not start (${String(br)})`)
        }
        let rr = () => {};
        const Lr = new Promise((Lr => {
          rr = Lr
        }));
        Nr.onmessage = Lr => {
          let {
            data: tr
          } = Lr;
          if ("started" === tr.type) yr = Nr, (0, kr.f)(), rr();
          else if ("failed" === tr.type) jr(`failed a draw (${tr.message})`);
          else {
            var pr;
            const rr = er.get(tr.id);
            rr && ((0, kr.i)(), rr(tr.url), er.delete(tr.id)), null === (pr = Zr) || void 0 === pr || pr()
          }
        }, Nr.onerror = Lr => {
          Lr.preventDefault(), jr(`stopped (${Lr.message||"its script did not load or run"})`), rr()
        };
        const tr = `did not start in ${Rr/1e3} s`;
        await (0, Cr.h)(Lr, Rr, tr).catch((() => {
          jr(tr)
        }))
      }(), qr
    }

    function lr() {
      if (null !== Zr || 0 === er.size) return;
      const rr = new Promise((rr => {
          Zr = rr
        })),
        Lr = `did not answer in ${Sr/1e3} s`;
      (0, Cr.h)(rr, Sr, Lr).then((() => {
        Zr = null, lr()
      }), (() => {
        Zr = null, jr(Lr)
      }))
    }

    function fr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      rr.postMessage(Lr, tr)
    }

    function ur(rr, Lr, tr, pr) {
      let sr = Lr.get(tr);
      return void 0 === sr && (sr = pr().then((async Lr => {
        let {
          image: tr,
          request: pr
        } = Lr;
        try {
          const Lr = await createImageBitmap(tr);
          fr(rr, pr(Lr), [Lr])
        } catch (sr) {
          jr(`could not take an image (${String(sr)})`)
        }
      })), sr.catch((() => {
        Lr.get(tr) === sr && Lr.delete(tr)
      })), Lr.set(tr, sr)), sr
    }
    async function Hr(rr, Lr) {
      cr();
      const tr = yr;
      if (null === tr) return null;
      if (await rr(tr), yr !== tr) return null;
      const pr = ++ar;
      return new Promise((rr => {
        er.set(pr, rr), fr(tr, Lr(pr)), lr()
      }))
    }

    function Er(rr, Lr, tr) {
      return Hr((Lr => Promise.all([rr.top, rr.left, rr.right].map((rr => function(rr, Lr) {
        return ur(rr, vr, Lr, (async () => ({
          image: await xr(Lr),
          request: rr => ({
            type: "texture",
            url: Lr,
            bitmap: rr
          })
        })))
      }(Lr, rr))))), (pr => ({
        type: "draw",
        id: pr,
        ...rr,
        size: Lr,
        outlineWidth: tr
      })))
    }

    function Yr(rr, Lr, tr, pr) {
      return Hr((tr => function(rr, Lr, tr) {
        return ur(rr, wr, Lr, (async () => {
          const {
            texture: rr,
            ...pr
          } = await tr();
          return {
            image: await xr(rr),
            request: rr => ({
              type: "model",
              name: Lr,
              bitmap: rr,
              geometry: pr
            })
          }
        }))
      }(tr, rr, Lr)), (Lr => ({
        type: "drawModel",
        id: Lr,
        name: rr,
        size: tr,
        outlineWidth: pr
      })))
    }
  },
  38663: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      blockModelIconModels: () => qr,
      drawnBlockModelIconUrl: () => Zr,
      getBlockModelIconUrl: () => er,
      hasBlockModelIcon: () => yr
    });
    var pr = tr(38659),
      sr = tr(35794),
      Kr = tr(38653);
    const Cr = JSON.parse('{"67 Statue":["67"],"A Doe Through The Green":["_Deer Painting Bottom Left","_Deer Painting Bottom Right","_Deer Painting Top Left","_Deer Painting Top Right"],"Aspen Door":["Aspen Door","_Aspen Door Top"],"Auto Miner":["auto_miner_body","auto_miner_drill_back","auto_miner_drill_front","auto_miner_foot_back","auto_miner_foot_front"],"Bebek Bebek Bebek Statue":["bebek_bebek_bebek"],"Bin":["bin"],"Black Banner":["Black Banner","_Black Banner Flag"],"Black Bed":["Black Bed","_Black Bed Head"],"Black Carpet":["carpet_black_model"],"Black Strongbed":["Black Strongbed","_Black Strongbed Head"],"Black Torch":["torch_black"],"Black Wave":["wave_black"],"Blue Banner":["Blue Banner","_Blue Banner Flag"],"Blue Bed":["Blue Bed","_Blue Bed Head"],"Blue Carpet":["carpet_blue_model"],"Blue Strongbed":["Blue Strongbed","_Blue Strongbed Head"],"Blue Torch":["torch_blue"],"Blue Wave":["wave_blue"],"Bobino Musculino Statue":["bobino_musculino"],"Bobzilla Statue":["bobzilla"],"Boiling Pot":["boiling_pot"],"Bone Antlers":["bone_antlers_model"],"Brown Banner":["Brown Banner","_Brown Banner Flag"],"Brown Bed":["Brown Bed","_Brown Bed Head"],"Brown Carpet":["carpet_brown_model"],"Brown Strongbed":["Brown Strongbed","_Brown Strongbed Head"],"Brown Torch":["torch_brown"],"Brown Wave":["wave_brown"],"Brra Brra Pachim Statue":["brra_brra_pachim"],"Cannon":["cannon_barrel_back","cannon_barrel_front","cannon_bottom_back","cannon_bottom_front","cannon_top_back","cannon_top_front"],"Capitano Explovissimo Statue":["capitano_explovissimo"],"Cappuccino Ninjino Statue":["cappuccino_ninjino"],"Cedar Door":["Cedar Door","_Cedar Door Top"],"Cherry Door":["Cherry Door","_Cherry Door Top"],"Chili Pepper Plant":["chili_pepper_stage5_model"],"Chili Pepper Plant_stage1":["chili_pepper_stage1_model"],"Chili Pepper Plant_stage2":["chili_pepper_stage2_model"],"Chili Pepper Plant_stage3":["chili_pepper_stage3_model"],"Chili Pepper Plant_stage4":["chili_pepper_stage4_model"],"Chili Pepper Plant_stage5":["chili_pepper_stage5_model"],"Chimpanzano Bananano Statue":["chimpanzano_bananano"],"Chopping Board":["chopping_board"],"Coloured Wheel":["wheel"],"Coolant Pipe":["baf2_fluid_pipe_nz_pz"],"Crystal":["crystal"],"Cyan Banner":["Cyan Banner","_Cyan Banner Flag"],"Cyan Bed":["Cyan Bed","_Cyan Bed Head"],"Cyan Carpet":["carpet_cyan_model"],"Cyan Strongbed":["Cyan Strongbed","_Cyan Strongbed Head"],"Cyan Torch":["torch_cyan"],"Cyan Wave":["wave_cyan"],"Diamond Spikes":["Spikes_Diamond"],"Draugr Banner":["Draugr Banner","_Draugr Banner Flag"],"Dreaming Canine":["_Wolf Painting Bottom Left","_Wolf Painting Bottom Right","_Wolf Painting Top Left","_Wolf Painting Top Right"],"Duo Blocchino Statue":["2_block"],"Extractor Pipe":["extractor_pipe_straight_z"],"Filter Pipe":["filter_pipe_input_pz"],"Fluid Pipe":["baf2_fluid_pipe_nz_pz"],"Football":["football"],"Frying Pan":["frying_pan"],"Glowing Mushroom":["glowing_mushroom"],"Gold Antlers":["gold_antlers_model"],"Gold Spikes":["Spikes_Gold"],"Grant Wool":["_Sheep Painting Bottom Left","_Sheep Painting Bottom Right","_Sheep Painting Top Left","_Sheep Painting Top Right"],"Gray Banner":["Gray Banner","_Gray Banner Flag"],"Gray Bed":["Gray Bed","_Gray Bed Head"],"Gray Carpet":["carpet_gray_model"],"Gray Strongbed":["Gray Strongbed","_Gray Strongbed Head"],"Gray Torch":["torch_gray"],"Green Banner":["Green Banner","_Green Banner Flag"],"Green Bed":["Green Bed","_Green Bed Head"],"Green Carpet":["carpet_green_model"],"Green Strongbed":["Green Strongbed","_Green Strongbed Head"],"Green Torch":["torch_green"],"Green Wave":["wave_green"],"Grey Wave":["wave_grey"],"Hob Boiling":["hob_boiling"],"Hob Frying":["hob_frying"],"Hump Day":["_Camel Painting Bottom Left","_Camel Painting Bottom Right","_Camel Painting Top Left","_Camel Painting Top Right"],"Il Wizardini Del Porko Statue":["il_wizardini_del_porko"],"Iron Spikes":["Spikes_Iron"],"Job Application Statue":["job_application"],"John Beef Statue":["john_beef"],"Jump Pad":["jump_pad"],"Jungle Door":["Jungle Door","_Jungle Door Top"],"Kill Spikes":["Spikes_Kill"],"Kitchen Worktop":["kitchen_worktop"],"Landing Pad":["landing_pad"],"Lantern":["lantern"],"Light Blue Banner":["Light Blue Banner","_Light Blue Banner Flag"],"Light Blue Bed":["Light Blue Bed","_Light Blue Bed Head"],"Light Blue Carpet":["carpet_light_blue_model"],"Light Blue Strongbed":["Light Blue Strongbed","_Light Blue Strongbed Head"],"Light Blue Torch":["torch_light_blue"],"Light Blue Wave":["wave_light_blue"],"Light Gray Banner":["Light Gray Banner","_Light Gray Banner Flag"],"Light Gray Bed":["Light Gray Bed","_Light Gray Bed Head"],"Light Gray Carpet":["carpet_light_gray_model"],"Light Gray Strongbed":["Light Gray Strongbed","_Light Gray Strongbed Head"],"Light Gray Torch":["torch_light_gray"],"Light Grey Wave":["wave_light_grey"],"Lily Pad":["lily_pad_model"],"Lime Banner":["Lime Banner","_Lime Banner Flag"],"Lime Bed":["Lime Bed","_Lime Bed Head"],"Lime Carpet":["carpet_lime_model"],"Lime Strongbed":["Lime Strongbed","_Lime Strongbed Head"],"Lime Torch":["torch_lime"],"Lime Wave":["wave_lime"],"Lucchia Blocchi Statue":["lucchia_blocchi"],"Lunite Auto Miner":["auto_miner_lunite_body","auto_miner_lunite_drill_back","auto_miner_lunite_drill_front","auto_miner_lunite_foot_back","auto_miner_lunite_foot_front"],"Magenta Banner":["Magenta Banner","_Magenta Banner Flag"],"Magenta Bed":["Magenta Bed","_Magenta Bed Head"],"Magenta Carpet":["carpet_magenta_model"],"Magenta Strongbed":["Magenta Strongbed","_Magenta Strongbed Head"],"Magenta Torch":["torch_magenta"],"Magenta Wave":["wave_magenta"],"Mango Door":["Mango Door","_Mango Door Top"],"Maple Door":["Maple Door","_Maple Door Top"],"Merger Pipe":["merger_pipe_output_pz"],"Monsieur Bedwar Statue":["monsieur_bedwar"],"Noticeboard":["noticeboard_wall_single"],"Noticeboard Standing":["noticeboard_standing"],"Noticeboard Standing Bottom":["noticeboard_standing_bottom"],"Noticeboard Standing Bottom Left":["noticeboard_standing_bottom_left"],"Noticeboard Standing Bottom Right":["noticeboard_standing_bottom_right"],"Noticeboard Standing Left":["noticeboard_standing_left"],"Noticeboard Standing Leg":["noticeboard_standing_leg"],"Noticeboard Standing Right":["noticeboard_standing_right"],"Noticeboard Standing Top":["noticeboard_standing_top"],"Noticeboard Standing Top Left":["noticeboard_standing_top_left"],"Noticeboard Standing Top Right":["noticeboard_standing_top_right"],"Noticeboard Wall":["noticeboard_wall"],"Noticeboard Wall Bottom":["noticeboard_wall_bottom"],"Noticeboard Wall Bottom Left":["noticeboard_wall_bottom_left"],"Noticeboard Wall Bottom Right":["noticeboard_wall_bottom_right"],"Noticeboard Wall Left":["noticeboard_wall_left"],"Noticeboard Wall Right":["noticeboard_wall_right"],"Noticeboard Wall Top":["noticeboard_wall_top"],"Noticeboard Wall Top Left":["noticeboard_wall_top_left"],"Noticeboard Wall Top Right":["noticeboard_wall_top_right"],"Orange Banner":["Orange Banner","_Orange Banner Flag"],"Orange Bed":["Orange Bed","_Orange Bed Head"],"Orange Carpet":["carpet_orange_model"],"Orange Strongbed":["Orange Strongbed","_Orange Strongbed Head"],"Orange Torch":["torch_orange"],"Orange Wave":["wave_orange"],"Palm Door":["Palm Door","_Palm Door Top"],"Pear Door":["Pear Door","_Pear Door Top"],"Pine Door":["Pine Door","_Pine Door Top"],"Pink Banner":["Pink Banner","_Pink Banner Flag"],"Pink Bed":["Pink Bed","_Pink Bed Head"],"Pink Carpet":["carpet_pink_model"],"Pink Strongbed":["Pink Strongbed","_Pink Strongbed Head"],"Pink Torch":["torch_pink"],"Pink Wave":["wave_pink"],"Pipe":["pipe_straight_z"],"Plum Door":["Plum Door","_Plum Door Top"],"Purple Banner":["Purple Banner","_Purple Banner Flag"],"Purple Bed":["Purple Bed","_Purple Bed Head"],"Purple Carpet":["carpet_purple_model"],"Purple Strongbed":["Purple Strongbed","_Purple Strongbed Head"],"Purple Torch":["torch_purple"],"Purple Wave":["wave_purple"],"Rainbow Banner":["Rainbow Banner","_Rainbow Banner Flag"],"Red Banner":["Red Banner","_Red Banner Flag"],"Red Bed":["Red Bed","_Red Bed Head"],"Red Carpet":["carpet_red_model"],"Red Strongbed":["Red Strongbed","_Red Strongbed Head"],"Red Torch":["torch_red"],"Red Wave":["wave_red"],"Rocket Ship":["rocket_northeast_1","rocket_northwest_1","rocket_southeast_1","rocket_southwest_1"],"Rocket Ship S2":["rocket_northeast_1","rocket_northeast_2","rocket_northwest_1","rocket_northwest_2","rocket_southeast_1","rocket_southeast_2","rocket_southwest_1","rocket_southwest_2"],"Rocket Ship S3":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3"],"Rocket Ship S4":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4"],"Rocket Ship S5":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northeast_5","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_northwest_5","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southeast_5","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4","rocket_southwest_5"],"Skull Banner":["Skull Banner","_Skull Banner Flag"],"Slicing Board":["slicing_board"],"Slime Trail":["slime_trail"],"Small Black Pod":["Small Black Pod","_Small Black Pod Mid","_Small Black Pod Top"],"Small Blue Pod":["Small Blue Pod","_Small Blue Pod Mid","_Small Blue Pod Top"],"Small Brown Pod":["Small Brown Pod","_Small Brown Pod Mid","_Small Brown Pod Top"],"Small Cyan Pod":["Small Cyan Pod","_Small Cyan Pod Mid","_Small Cyan Pod Top"],"Small Gray Pod":["Small Gray Pod","_Small Gray Pod Mid","_Small Gray Pod Top"],"Small Green Pod":["Small Green Pod","_Small Green Pod Mid","_Small Green Pod Top"],"Small Light Blue Pod":["Small Light Blue Pod","_Small Light Blue Pod Mid","_Small Light Blue Pod Top"],"Small Light Gray Pod":["Small Light Gray Pod","_Small Light Gray Pod Mid","_Small Light Gray Pod Top"],"Small Lime Pod":["Small Lime Pod","_Small Lime Pod Mid","_Small Lime Pod Top"],"Small Magenta Pod":["Small Magenta Pod","_Small Magenta Pod Mid","_Small Magenta Pod Top"],"Small Orange Pod":["Small Orange Pod","_Small Orange Pod Mid","_Small Orange Pod Top"],"Small Pink Pod":["Small Pink Pod","_Small Pink Pod Mid","_Small Pink Pod Top"],"Small Purple Pod":["Small Purple Pod","_Small Purple Pod Mid","_Small Purple Pod Top"],"Small Red Pod":["Small Red Pod","_Small Red Pod Mid","_Small Red Pod Top"],"Small White Pod":["Small White Pod","_Small White Pod Mid","_Small White Pod Top"],"Small Yellow Pod":["Small Yellow Pod","_Small Yellow Pod Mid","_Small Yellow Pod Top"],"Spectral Door":["Spectral Door","_Spectral Door Top"],"Splitter Pipe":["splitter_pipe"],"Stampede":["_Cow Painting Bottom Left","_Cow Painting Bottom Right","_Cow Painting Top Left","_Cow Painting Top Right"],"Standing Noticeboard":["noticeboard_standing_single"],"Stone Spikes":["Spikes_Stone"],"Strong Jump Pad":["jump_pad_strong"],"Sunbathed Gallope":["_Horse Painting Bottom Left","_Horse Painting Bottom Right","_Horse Painting Top Left","_Horse Painting Top Right"],"Super Jump Pad":["jump_pad_super"],"Torch":["torch"],"Twirlina Cappucina Statue":["twirlina_cappucina"],"UFO":["ufo"],"Unforgotten Pig":["_Pig Painting Bottom Left","_Pig Painting Bottom Right","_Pig Painting Top Left","_Pig Painting Top Right"],"Vending Machine":["vending_machine_bottom","vending_machine_top"],"Weak Jump Pad":["jump_pad_weak"],"Whiskers":["_Wildcat Painting Bottom Left","_Wildcat Painting Bottom Right","_Wildcat Painting Top Left","_Wildcat Painting Top Right"],"White Banner":["White Banner","_White Banner Flag"],"White Bed":["White Bed","_White Bed Head"],"White Carpet":["carpet_white_model"],"White Strongbed":["White Strongbed","_White Strongbed Head"],"White Torch":["torch_white"],"White Wave":["wave_white"],"Wire":["wire_straight_z"],"Wood Spikes":["Spikes_Wood"],"Yellow Banner":["Yellow Banner","_Yellow Banner Flag"],"Yellow Bed":["Yellow Bed","_Yellow Bed Head"],"Yellow Carpet":["carpet_yellow_model"],"Yellow Strongbed":["Yellow Strongbed","_Yellow Strongbed Head"],"Yellow Torch":["torch_yellow"],"Yellow Wave":["wave_yellow"]}'),
      br = tr(38665),
      kr = new Map(br.keys().filter((rr => rr.startsWith("./"))).map((rr => [rr.slice(2, -5), rr]))),
      Sr = new Map,
      Rr = new Map,
      Nr = new Map;

    function yr(rr) {
      return kr.has(rr)
    }

    function qr(rr) {
      var Lr;
      return null !== (Lr = Cr[rr]) && void 0 !== Lr ? Lr : [rr]
    }

    function Br(rr) {
      return br(kr.get(rr))
    }
    async function ar(rr, Lr, tr) {
      const {
        data: pr,
        texture: Cr
      } = await
      function(rr) {
        let Lr = Sr.get(rr);
        return Lr || (Lr = Br(rr).then((async rr => {
          const Lr = new Image;
          return Lr.src = rr.texture, await Lr.decode(), (0, sr.m)("modelMs", (() => {
            const tr = document.createElement("canvas");
            tr.width = Lr.width, tr.height = Lr.height;
            const pr = tr.getContext("2d", {
              willReadFrequently: !0
            });
            return pr.drawImage(Lr, 0, 0), {
              data: rr,
              texture: {
                width: Lr.width,
                height: Lr.height,
                pixels: pr.getImageData(0, 0, Lr.width, Lr.height).data
              }
            }
          }))
        })), Lr.catch((() => {
          Sr.delete(rr)
        })), Sr.set(rr, Lr)), Lr
      }(rr);
      return (0, sr.h)(!0), (0, sr.m)("modelMs", (() => {
        const rr = document.createElement("canvas");
        return rr.width = Lr, rr.height = Lr, rr.getContext("2d", {
          willReadFrequently: !0
        }).putImageData(new ImageData((0, Kr.i)(pr, Cr, Lr, tr), Lr, Lr), 0, 0), rr.toDataURL()
      }))
    }

    function er(rr, Lr, tr) {
      const sr = `${Lr}|${tr}|${rr}`;
      let Kr = Rr.get(sr);
      return Kr || (Kr = (0, pr.f)(rr, (() => Br(rr)), Lr, tr).then((pr => null !== pr && void 0 !== pr ? pr : ar(rr, Lr, tr))), Kr.then((tr => {
        const pr = Nr.get(rr);
        tr && (void 0 === pr || pr.size < Lr) && Nr.set(rr, {
          size: Lr,
          url: tr
        })
      }), (() => {
        Rr.delete(sr)
      })), Rr.set(sr, Kr)), Kr
    }

    function Zr(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = Nr.get(rr)) || void 0 === tr ? void 0 : tr.url) && void 0 !== Lr ? Lr : null
    }
  },
  38653: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      f: () => kr,
      g: () => Cr,
      h: () => yr,
      i: () => Sr
    });
    const pr = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      sr = .6,
      Kr = {
        width: 2 * pr.across,
        height: 2 * pr.down + pr.up
      };

    function Cr(rr, Lr) {
      const tr = Lr > 0 ? Lr + 1 : 0,
        Cr = rr * sr - Lr / pr.across;
      return Math.max(0, Math.min(Cr, (rr - 2 * tr) / Kr.height))
    }
    const br = [15, 15, 15],
      kr = {
        top: 1,
        left: .85,
        right: .7
      };

    function Sr(rr, Lr, tr, pr) {
      const {
        vertices: sr,
        uvs: br,
        indices: kr,
        shades: Sr
      } = rr, Rr = function(rr, Lr) {
        const tr = Cr(rr, Lr),
          pr = Kr.width * tr,
          sr = Kr.height * tr;
        return {
          left: (rr - pr) / 2,
          top: (rr - sr) / 2,
          width: pr,
          height: sr
        }
      }(tr, pr), Nr = new Float32Array(sr.length);
      for (let Kr = 0; Kr < sr.length; Kr += 3) Nr[Kr] = Rr.left + sr[Kr] * Rr.width, Nr[Kr + 1] = Rr.top + sr[Kr + 1] * Rr.height, Nr[Kr + 2] = sr[Kr + 2];
      const qr = new Float32Array(tr * tr).fill(-1 / 0),
        Br = new Uint8ClampedArray(tr * tr * 4),
        ar = 255 * rr.alphaCutoff;
      for (let Kr = 0; Kr < kr.length; Kr += 3) {
        const [rr, pr, sr] = [kr[Kr], kr[Kr + 1], kr[Kr + 2]], [Cr, Rr, yr] = [3 * rr, 3 * pr, 3 * sr], [er, Zr, vr, wr, xr, jr] = [Nr[Cr], Nr[Cr + 1], Nr[Rr], Nr[Rr + 1], Nr[yr], Nr[yr + 1]], gr = (vr - er) * (jr - Zr) - (xr - er) * (wr - Zr);
        if (Math.abs(gr) < 1e-9) continue;
        const cr = Sr[Kr / 3],
          [lr, fr, ur, Hr, Er, Yr] = [br[2 * rr], br[2 * rr + 1], br[2 * pr], br[2 * pr + 1], br[2 * sr], br[2 * sr + 1]],
          Fr = Math.max(0, Math.floor(Math.min(er, vr, xr))),
          ir = Math.min(tr - 1, Math.ceil(Math.max(er, vr, xr))),
          nr = Math.max(0, Math.floor(Math.min(Zr, wr, jr))),
          Dr = Math.min(tr - 1, Math.ceil(Math.max(Zr, wr, jr)));
        for (let Kr = nr; Kr <= Dr; Kr++)
          for (let rr = Fr; rr <= ir; rr++) {
            const [pr, sr] = [rr + .5, Kr + .5], br = ((pr - er) * (jr - Zr) - (xr - er) * (sr - Zr)) / gr, kr = ((vr - er) * (sr - Zr) - (pr - er) * (wr - Zr)) / gr, Sr = 1 - br - kr;
            if (Sr < 0 || br < 0 || kr < 0) continue;
            const Fr = Sr * Nr[Cr + 2] + br * Nr[Rr + 2] + kr * Nr[yr + 2],
              ir = Kr * tr + rr;
            if (Fr <= qr[ir]) continue;
            const nr = Math.max(0, Math.min(Lr.width - 1, Math.floor((Sr * lr + br * ur + kr * Er) * Lr.width))),
              Dr = 4 * (Math.max(0, Math.min(Lr.height - 1, Math.floor((Sr * fr + br * Hr + kr * Yr) * Lr.height))) * Lr.width + nr);
            Lr.pixels[Dr + 3] < ar || (qr[ir] = Fr, Br[4 * ir] = Lr.pixels[Dr] * cr, Br[4 * ir + 1] = Lr.pixels[Dr + 1] * cr, Br[4 * ir + 2] = Lr.pixels[Dr + 2] * cr, Br[4 * ir + 3] = 255)
          }
      }
      return yr(Br, tr, pr), Br
    }
    let Rr = NaN,
      Nr = new Int32Array(0);

    function yr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lr => 0 !== rr[4 * Lr + 3];
      const sr = new Uint8Array(Lr * Lr);
      for (let br = 0; br < Lr * Lr; br++) sr[br] = pr(br) ? 1 : 0;
      const Kr = (rr, tr) => rr >= 0 && tr >= 0 && rr < Lr && tr < Lr && 0 === sr[tr * Lr + rr],
        Cr = new Float32Array(Lr * Lr).fill(1 / 0),
        kr = function(rr) {
          if (rr !== Rr) {
            const Lr = Math.ceil(rr + 1),
              tr = [];
            for (let pr = -Lr; pr <= Lr; pr++)
              for (let sr = -Lr; sr <= Lr; sr++) {
                const Lr = sr * sr + pr * pr;
                Lr > 0 && Lr < (rr + 1) ** 2 && tr.push(sr, pr, Lr)
              }
            Rr = rr, Nr = Int32Array.from(tr)
          }
          return Nr
        }(tr);
      for (let br = 0; br < Lr; br++)
        for (let rr = 0; rr < Lr; rr++) {
          if (1 === sr[br * Lr + rr] && (Kr(rr - 1, br) || Kr(rr + 1, br) || Kr(rr, br - 1) || Kr(rr, br + 1)))
            for (let tr = 0; tr < kr.length; tr += 3) {
              const pr = rr + kr[tr],
                sr = br + kr[tr + 1];
              if (pr >= 0 && sr >= 0 && pr < Lr && sr < Lr) {
                const rr = sr * Lr + pr;
                Cr[rr] = Math.min(Cr[rr], kr[tr + 2])
              }
            }
        }
      for (let Sr = 0; Sr < Lr * Lr; Sr++) 1 !== sr[Sr] && Cr[Sr] !== 1 / 0 && (rr.set(br, 4 * Sr), rr[4 * Sr + 3] = Math.round(255 * Math.min(1, tr + 1 - Math.sqrt(Cr[Sr]))))
    }
  },
  38263: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    const pr = {
      wait: function(rr) {
        return new Promise((Lr => {
          setTimeout(Lr, rr)
        }))
      },
      stallMs: 2e4
    };
    class sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pr;
        this.url = rr, this.options = Lr, this.timing = tr, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
      }
      ready() {
        if (null === this.fetched) {
          const rr = new AbortController;
          this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Lr => (this.fetchAbort === rr && (this.fetchAbort = null), Lr)))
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
      async fetchWithRetries(rr) {
        for (let Lr = 0;; Lr++) {
          const tr = new URL(this.url);
          if (Lr > 0 && tr.searchParams.set("cache-bust", `${Date.now()}-${Lr}`), await this.fetchWhole(tr, rr)) return this.scriptUrl = tr, !0;
          if (Lr >= 3 || rr.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Lr), rr.aborted) return !1
        }
      }
      async fetchWhole(rr, Lr) {
        const tr = new AbortController;
        let pr;
        const sr = () => {
            clearTimeout(pr), pr = setTimeout((() => {
              tr.abort()
            }), this.timing.stallMs)
          },
          Kr = () => {
            tr.abort()
          };
        Lr.addEventListener("abort", Kr, {
          once: !0
        }), sr();
        try {
          var Cr;
          const Lr = await fetch(rr, {
            signal: tr.signal
          });
          if (!Lr.ok) return !1;
          const pr = null === (Cr = Lr.body) || void 0 === Cr ? void 0 : Cr.getReader();
          if (!pr) return !1;
          for (;;) {
            const {
              done: rr
            } = await pr.read();
            if (rr) return !0;
            sr()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(pr), Lr.removeEventListener("abort", Kr)
        }
      }
    }
  },
  38665: (rr, Lr, tr) => {
    var pr = {
      "./67 Statue.json": [52916, 324],
      "./A Doe Through The Green.json": [52922, 325],
      "./Artisan Bench.json": [52927, 326],
      "./Aspen Door.json": [52929, 327],
      "./Aspen Item Pedestal.json": [52933, 328],
      "./Aspen Ladder.json": [52940, 329],
      "./Aspen Trapdoor.json": [52943, 330],
      "./Auto Miner.json": [52952, 331],
      "./Bebek Bebek Bebek Statue.json": [52955, 332],
      "./Bin.json": [52962, 333],
      "./Black Banner.json": [52965, 334],
      "./Black Bed.json": [52967, 335],
      "./Black Carpet.json": [52974, 336],
      "./Black Directional Arrow.json": [52977, 337],
      "./Black Strongbed.json": [52986, 338],
      "./Black Torch.json": [52991, 339],
      "./Black Wave.json": [52994, 340],
      "./Blue Banner.json": [52997, 341],
      "./Blue Bed.json": [53006, 342],
      "./Blue Carpet.json": [53014, 343],
      "./Blue Directional Arrow.json": [53016, 344],
      "./Blue Present.json": [53020, 345],
      "./Blue Strongbed.json": [53026, 346],
      "./Blue Torch.json": [53035, 347],
      "./Blue Wave.json": [53044, 348],
      "./Board.json": [53049, 349],
      "./Bobino Musculino Statue.json": [53054, 350],
      "./Bobzilla Statue.json": [53059, 351],
      "./Boiling Pot.json": [53064, 352],
      "./Bone Antlers.json": [53069, 353],
      "./Brown Banner.json": [53072, 354],
      "./Brown Bed.json": [53077, 355],
      "./Brown Carpet.json": [53082, 356],
      "./Brown Directional Arrow.json": [53085, 357],
      "./Brown Strongbed.json": [53094, 358],
      "./Brown Torch.json": [53101, 359],
      "./Brown Wave.json": [53105, 360],
      "./Brra Brra Pachim Statue.json": [53110, 361],
      "./Cannon.json": [53117, 362],
      "./Capitano Explovissimo Statue.json": [53123, 363],
      "./Cappuccino Ninjino Statue.json": [53129, 364],
      "./Cedar Door.json": [53133, 365],
      "./Cedar Item Pedestal.json": [53140, 366],
      "./Cedar Ladder.json": [53147, 367],
      "./Cedar Trapdoor.json": [53153, 368],
      "./Cherry Door.json": [53161, 369],
      "./Cherry Item Pedestal.json": [53166, 370],
      "./Cherry Ladder.json": [53172, 371],
      "./Cherry Trapdoor.json": [53180, 372],
      "./Chili Pepper Plant.json": [53185, 373],
      "./Chili Pepper Plant_stage1.json": [53189, 374],
      "./Chili Pepper Plant_stage2.json": [53198, 375],
      "./Chili Pepper Plant_stage3.json": [53204, 376],
      "./Chili Pepper Plant_stage4.json": [53210, 377],
      "./Chili Pepper Plant_stage5.json": [53216, 378],
      "./Chimpanzano Bananano Statue.json": [53223, 379],
      "./Chopping Board.json": [53232, 380],
      "./Coloured Wheel.json": [53239, 381],
      "./Coolant Pipe.json": [53248, 382],
      "./Crystal.json": [53251, 383],
      "./Cyan Banner.json": [53257, 384],
      "./Cyan Bed.json": [53261, 385],
      "./Cyan Carpet.json": [53265, 386],
      "./Cyan Directional Arrow.json": [53268, 387],
      "./Cyan Strongbed.json": [53275, 388],
      "./Cyan Torch.json": [53284, 389],
      "./Cyan Wave.json": [53289, 390],
      "./Dangling Rope.json": [53297, 391],
      "./Dangling Vine.json": [53301, 392],
      "./Diamond Enchanting Table.json": [53308, 393],
      "./Diamond Spikes.json": [53316, 394],
      "./Diamond Trophy.json": [53321, 395],
      "./Draugr Banner.json": [53327, 396],
      "./Dreaming Canine.json": [53332, 397],
      "./Duo Blocchino Statue.json": [53337, 398],
      "./Extractor Pipe.json": [53343, 399],
      "./Fat Brown Mushroom.json": [53351, 400],
      "./Fat Red Mushroom.json": [53353, 401],
      "./Filter Pipe.json": [53355, 402],
      "./Fluid Pipe.json": [53357, 403],
      "./Football.json": [53366, 404],
      "./Frying Pan.json": [53369, 405],
      "./Furnace.json": [53373, 406],
      "./Glowing Mushroom.json": [53377, 407],
      "./Gold Antlers.json": [53386, 408],
      "./Gold Enchanting Table.json": [53393, 409],
      "./Gold Spikes.json": [53401, 410],
      "./Gold Trophy.json": [53410, 411],
      "./Grant Wool.json": [53412, 412],
      "./Gray Banner.json": [53414, 413],
      "./Gray Bed.json": [53416, 414],
      "./Gray Carpet.json": [53419, 415],
      "./Gray Strongbed.json": [53428, 416],
      "./Gray Torch.json": [53434, 417],
      "./Green Banner.json": [53436, 418],
      "./Green Bed.json": [53445, 419],
      "./Green Carpet.json": [53450, 420],
      "./Green Directional Arrow.json": [53459, 421],
      "./Green Present.json": [53468, 422],
      "./Green Strongbed.json": [53471, 423],
      "./Green Torch.json": [53478, 424],
      "./Green Wave.json": [53482, 425],
      "./Grey Directional Arrow.json": [53488, 426],
      "./Grey Wave.json": [53495, 427],
      "./Hob Boiling.json": [53497, 428],
      "./Hob Frying.json": [53505, 429],
      "./Hump Day.json": [53510, 430],
      "./Il Wizardini Del Porko Statue.json": [53512, 431],
      "./Iron Enchanting Table.json": [53520, 432],
      "./Iron Ladder.json": [53528, 433],
      "./Iron Spikes.json": [53533, 434],
      "./Iron Trophy.json": [53536, 435],
      "./Job Application Statue.json": [53541, 436],
      "./John Beef Statue.json": [53545, 437],
      "./Jump Pad.json": [53549, 438],
      "./Jungle Door.json": [53555, 439],
      "./Jungle Item Pedestal.json": [53564, 440],
      "./Jungle Ladder.json": [53573, 441],
      "./Jungle Trapdoor.json": [53576, 442],
      "./Kill Spikes.json": [53580, 443],
      "./Kitchen Worktop.json": [53582, 444],
      "./Landing Pad.json": [53586, 445],
      "./Lantern.json": [53589, 446],
      "./Leaf Bed.json": [53598, 447],
      "./Light Blue Banner.json": [53602, 448],
      "./Light Blue Bed.json": [53605, 449],
      "./Light Blue Carpet.json": [53614, 450],
      "./Light Blue Directional Arrow.json": [53616, 451],
      "./Light Blue Strongbed.json": [53618, 452],
      "./Light Blue Torch.json": [53622, 453],
      "./Light Blue Wave.json": [53624, 454],
      "./Light Gray Banner.json": [53631, 455],
      "./Light Gray Bed.json": [53640, 456],
      "./Light Gray Carpet.json": [53648, 457],
      "./Light Gray Strongbed.json": [53657, 458],
      "./Light Gray Torch.json": [53661, 459],
      "./Light Grey Directional Arrow.json": [53668, 460],
      "./Light Grey Wave.json": [53674, 461],
      "./Lily Pad.json": [53678, 462],
      "./Lime Banner.json": [53687, 463],
      "./Lime Bed.json": [53694, 464],
      "./Lime Carpet.json": [53696, 465],
      "./Lime Directional Arrow.json": [53705, 466],
      "./Lime Strongbed.json": [53714, 467],
      "./Lime Torch.json": [53718, 468],
      "./Lime Wave.json": [53721, 469],
      "./Lucchia Blocchi Statue.json": [53729, 470],
      "./Lunite Auto Miner.json": [53731, 471],
      "./Magenta Banner.json": [53734, 472],
      "./Magenta Bed.json": [53739, 473],
      "./Magenta Carpet.json": [53746, 474],
      "./Magenta Directional Arrow.json": [53748, 475],
      "./Magenta Strongbed.json": [53751, 476],
      "./Magenta Torch.json": [53758, 477],
      "./Magenta Wave.json": [53767, 478],
      "./Mango Door.json": [53769, 479],
      "./Mango Item Pedestal.json": [53773, 480],
      "./Mango Ladder.json": [53778, 481],
      "./Mango Trapdoor.json": [53787, 482],
      "./Maple Door.json": [53792, 483],
      "./Maple Ladder.json": [53797, 484],
      "./Maple Trapdoor.json": [53800, 485],
      "./Merger Pipe.json": [53808, 486],
      "./Monsieur Bedwar Statue.json": [53816, 487],
      "./Moonstone Trophy.json": [53819, 488],
      "./Noticeboard Standing Bottom Left.json": [53823, 489],
      "./Noticeboard Standing Bottom Right.json": [53830, 490],
      "./Noticeboard Standing Bottom.json": [53839, 491],
      "./Noticeboard Standing Left.json": [53844, 492],
      "./Noticeboard Standing Leg.json": [53850, 493],
      "./Noticeboard Standing Right.json": [53857, 494],
      "./Noticeboard Standing Top Left.json": [53860, 495],
      "./Noticeboard Standing Top Right.json": [53869, 496],
      "./Noticeboard Standing Top.json": [53877, 497],
      "./Noticeboard Standing.json": [53882, 498],
      "./Noticeboard Wall Bottom Left.json": [53884, 499],
      "./Noticeboard Wall Bottom Right.json": [53891, 500],
      "./Noticeboard Wall Bottom.json": [53899, 501],
      "./Noticeboard Wall Left.json": [53902, 502],
      "./Noticeboard Wall Right.json": [53911, 503],
      "./Noticeboard Wall Top Left.json": [53913, 504],
      "./Noticeboard Wall Top Right.json": [53916, 505],
      "./Noticeboard Wall Top.json": [53919, 506],
      "./Noticeboard Wall.json": [53928, 507],
      "./Noticeboard.json": [53937, 508],
      "./Nova Trophy.json": [53945, 509],
      "./Orange Banner.json": [53947, 510],
      "./Orange Bed.json": [53949, 511],
      "./Orange Carpet.json": [53957, 512],
      "./Orange Directional Arrow.json": [53959, 513],
      "./Orange Strongbed.json": [53962, 514],
      "./Orange Torch.json": [53964, 515],
      "./Orange Wave.json": [53970, 516],
      "./Palm Door.json": [53978, 517],
      "./Palm Item Pedestal.json": [53984, 518],
      "./Palm Ladder.json": [53992, 519],
      "./Palm Trapdoor.json": [53998, 520],
      "./Pear Door.json": [54005, 521],
      "./Pear Item Pedestal.json": [54008, 522],
      "./Pear Ladder.json": [54015, 523],
      "./Pear Trapdoor.json": [54018, 524],
      "./Pine Door.json": [54023, 525],
      "./Pine Item Pedestal.json": [54031, 526],
      "./Pine Ladder.json": [54036, 527],
      "./Pine Trapdoor.json": [54044, 528],
      "./Pink Banner.json": [54048, 529],
      "./Pink Bed.json": [54056, 530],
      "./Pink Carpet.json": [54063, 531],
      "./Pink Directional Arrow.json": [54070, 532],
      "./Pink Strongbed.json": [54073, 533],
      "./Pink Torch.json": [54077, 534],
      "./Pink Wave.json": [54079, 535],
      "./Pipe.json": [54083, 536],
      "./Plum Door.json": [54090, 537],
      "./Plum Item Pedestal.json": [54099, 538],
      "./Plum Ladder.json": [54103, 539],
      "./Plum Trapdoor.json": [54112, 540],
      "./Potion Table.json": [54116, 541],
      "./Purple Banner.json": [54123, 542],
      "./Purple Bed.json": [54132, 543],
      "./Purple Carpet.json": [54138, 544],
      "./Purple Directional Arrow.json": [54140, 545],
      "./Purple Strongbed.json": [54149, 546],
      "./Purple Torch.json": [54153, 547],
      "./Purple Wave.json": [54160, 548],
      "./Rainbow Banner.json": [54163, 549],
      "./Red Banner.json": [54170, 550],
      "./Red Bed.json": [54173, 551],
      "./Red Carpet.json": [54181, 552],
      "./Red Directional Arrow.json": [54189, 553],
      "./Red Present.json": [54191, 554],
      "./Red Strongbed.json": [54199, 555],
      "./Red Torch.json": [54208, 556],
      "./Red Wave.json": [54213, 557],
      "./Rocket Ship S2.json": [54217, 558],
      "./Rocket Ship S3.json": [54220, 559],
      "./Rocket Ship S4.json": [54226, 560],
      "./Rocket Ship S5.json": [54231, 561],
      "./Rocket Ship.json": [54235, 562],
      "./Salvaging Table.json": [54242, 563],
      "./Showcase.json": [54244, 564],
      "./Skull Banner.json": [54250, 565],
      "./Slicing Board.json": [54252, 566],
      "./Slime Trail.json": [54261, 567],
      "./Small Black Pod.json": [54264, 568],
      "./Small Blue Pod.json": [54268, 569],
      "./Small Brown Pod.json": [54271, 570],
      "./Small Cyan Pod.json": [54273, 571],
      "./Small Gray Pod.json": [54280, 572],
      "./Small Green Pod.json": [54282, 573],
      "./Small Light Blue Pod.json": [54286, 574],
      "./Small Light Gray Pod.json": [54289, 575],
      "./Small Lime Pod.json": [54292, 576],
      "./Small Magenta Pod.json": [54299, 577],
      "./Small Orange Pod.json": [54301, 578],
      "./Small Pink Pod.json": [54308, 579],
      "./Small Purple Pod.json": [54312, 580],
      "./Small Red Pod.json": [54320, 581],
      "./Small White Pod.json": [54326, 582],
      "./Small Yellow Pod.json": [54330, 583],
      "./Spectral Door.json": [54337, 584],
      "./Spectral Item Pedestal.json": [54343, 585],
      "./Spectral Ladder.json": [54347, 586],
      "./Spectral Trapdoor.json": [54349, 587],
      "./Splitter Pipe.json": [54352, 588],
      "./Stampede.json": [54359, 589],
      "./Standing Noticeboard.json": [54365, 590],
      "./Stone Enchanting Table.json": [54372, 591],
      "./Stone Spikes.json": [54378, 592],
      "./Stone Trophy.json": [54383, 593],
      "./Strong Jump Pad.json": [54392, 594],
      "./Sunbathed Gallope.json": [54396, 595],
      "./Super Jump Pad.json": [54405, 596],
      "./Timed Spike Bomb Block.json": [54408, 597],
      "./Torch.json": [54412, 598],
      "./Twirlina Cappucina Statue.json": [54418, 599],
      "./UFO.json": [54421, 600],
      "./Unforgotten Pig.json": [54430, 601],
      "./Vending Machine.json": [54433, 602],
      "./Vines.json": [54440, 603],
      "./Weak Jump Pad.json": [54444, 604],
      "./Whiskers.json": [54451, 605],
      "./White Banner.json": [54459, 606],
      "./White Bed.json": [54463, 607],
      "./White Carpet.json": [54470, 608],
      "./White Directional Arrow.json": [54477, 609],
      "./White Strongbed.json": [54486, 610],
      "./White Torch.json": [54492, 611],
      "./White Wave.json": [54496, 612],
      "./Wire.json": [54503, 613],
      "./Wood Enchanting Table.json": [54511, 614],
      "./Wood Spikes.json": [54515, 615],
      "./Wood Trophy.json": [54523, 616],
      "./Workbench.json": [54526, 617],
      "./Yellow Banner.json": [54532, 618],
      "./Yellow Bed.json": [54535, 619],
      "./Yellow Carpet.json": [54541, 620],
      "./Yellow Directional Arrow.json": [54550, 621],
      "./Yellow Present.json": [54554, 622],
      "./Yellow Strongbed.json": [54559, 623],
      "./Yellow Torch.json": [54561, 624],
      "./Yellow Wave.json": [54568, 625]
    };

    function sr(rr) {
      if (!tr.o(pr, rr)) return Promise.resolve().then((() => {
        var Lr = new Error("Cannot find module '" + rr + "'");
        throw Lr.code = "MODULE_NOT_FOUND", Lr
      }));
      var Lr = pr[rr],
        sr = Lr[0];
      return tr.e(Lr[1]).then((() => tr(sr)))
    }
    sr.keys = () => Object.keys(pr), sr.id = 38665, rr.exports = sr
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);