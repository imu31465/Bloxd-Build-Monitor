export const id = 4;
export const ids = [4];
export const modules = {
  36768: (xx, px, gx) => {
    gx.d(px, {
      d: () => Nx,
      e: () => wx,
      i: () => kx,
      m: () => sx,
      p: () => fx,
      s: () => zx,
      w: () => Fx
    });
    var Zx = gx(4468),
      Px = gx(32);
    const Ux = {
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

    function bx() {
      return (0, Zx.k)("frame")
    }

    function Fx(xx, px) {
      if (!bx()) return px();
      const gx = performance.now();
      try {
        return px()
      } finally {
        const px = performance.now() - gx;
        Ux[xx] += px, Ux.maxMs = Math.max(Ux.maxMs, px)
      }
    }

    function fx(xx) {
      bx() && (xx ? Ux.modelPageDraws++ : Ux.pageDraws++)
    }

    function zx() {
      bx() && Ux.workerDraws++
    }

    function kx() {
      bx() && Ux.workerAskedMs < 0 && (Ux.workerAskedMs = performance.now())
    }

    function sx() {
      bx() && Ux.workerStartedMs < 0 && (Ux.workerStartedMs = performance.now())
    }
    let ax = null;

    function wx() {
      return ax
    }

    function Nx() {
      return {
        ...Ux
      }
    }
    Px.m.subscribe("gameJoined", (() => {
      bx() && (Ux.maxMs = 0, ax = {
        atJoin: Nx(),
        joinedMs: performance.now()
      })
    }))
  },
  39862: (xx, px, gx) => {
    gx.d(px, {
      b: () => Hx,
      e: () => Bx,
      f: () => hx,
      i: () => Yx,
      k: () => nx
    });
    var Zx = gx(967),
      Px = gx(110);
    const Ux = new(gx(39271).d)(new URL(gx.p + gx.u(3), gx.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var bx = gx(1233),
      Fx = gx(2740),
      fx = gx(36768);
    const zx = 1e4,
      kx = 3e4;
    let sx = null,
      ax = null,
      wx = null,
      Nx = !1,
      lx = 0;
    const Ix = new Map;
    let cx = null;
    const vx = new Map,
      dx = new Map;

    function Yx(xx) {
      const px = new Promise(((px, gx) => {
        const Zx = new Image;
        Zx.crossOrigin = "anonymous", Zx.fetchPriority = "high", Zx.onload = () => {
          px(Zx)
        }, Zx.onerror = () => {
          gx(new Error(`A block icon's texture did not load: ${xx.slice(0,100)}`))
        }, Zx.src = xx
      }));
      return (0, Fx.e)(px)
    }

    function qx(xx) {
      var px, gx;
      Nx || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${xx}`), Nx = !0, null === (px = sx) || void 0 === px || px.terminate(), sx = null, ax = null, vx.clear(), dx.clear();
      for (const Zx of Ix.values()) Zx(null);
      Ix.clear(), null === (gx = cx) || void 0 === gx || gx()
    }

    function hx() {
      return null !== ax
    }

    function nx() {
      return (0, fx.i)(), wx ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === Zx.e.ios_icon_worker_v1 && (0, Px.isWebKit)()) return;
        try {
          sx = await async function() {
            return await Ux.ready(), Ux.start()
          }()
        } catch (Fx) {
          return void qx(`did not start (${String(Fx)})`)
        }
        let xx = () => {};
        const px = new Promise((px => {
          xx = px
        }));
        sx.onmessage = px => {
          let {
            data: gx
          } = px;
          if ("started" === gx.type) ax = sx, (0, fx.m)(), xx();
          else if ("failed" === gx.type) qx(`failed a draw (${gx.message})`);
          else {
            var Zx;
            const xx = Ix.get(gx.id);
            xx && ((0, fx.s)(), xx(gx.url), Ix.delete(gx.id)), null === (Zx = cx) || void 0 === Zx || Zx()
          }
        }, sx.onerror = px => {
          px.preventDefault(), qx(`stopped (${px.message||"its script did not load or run"})`), xx()
        };
        const gx = `did not start in ${kx/1e3} s`;
        await (0, bx.k)(px, kx, gx).catch((() => {
          qx(gx)
        }))
      }(), wx
    }

    function ox() {
      if (null !== cx || 0 === Ix.size) return;
      const xx = new Promise((xx => {
          cx = xx
        })),
        px = `did not answer in ${zx/1e3} s`;
      (0, bx.k)(xx, zx, px).then((() => {
        cx = null, ox()
      }), (() => {
        cx = null, qx(px)
      }))
    }

    function Lx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      xx.postMessage(px, gx)
    }

    function Tx(xx, px, gx, Zx) {
      let Px = px.get(gx);
      return void 0 === Px && (Px = Zx().then((async px => {
        let {
          image: gx,
          request: Zx
        } = px;
        try {
          const px = await createImageBitmap(gx);
          Lx(xx, Zx(px), [px])
        } catch (Px) {
          qx(`could not take an image (${String(Px)})`)
        }
      })), Px.catch((() => {
        px.get(gx) === Px && px.delete(gx)
      })), px.set(gx, Px)), Px
    }
    async function Cx(xx, px) {
      nx();
      const gx = ax;
      if (null === gx) return null;
      if (await xx(gx), ax !== gx) return null;
      const Zx = ++lx;
      return new Promise((xx => {
        Ix.set(Zx, xx), Lx(gx, px(Zx)), ox()
      }))
    }

    function Hx(xx, px, gx) {
      return Cx((px => Promise.all([xx.top, xx.left, xx.right].map((xx => function(xx, px) {
        return Tx(xx, vx, px, (async () => ({
          image: await Yx(px),
          request: xx => ({
            type: "texture",
            url: px,
            bitmap: xx
          })
        })))
      }(px, xx))))), (Zx => ({
        type: "draw",
        id: Zx,
        ...xx,
        size: px,
        outlineWidth: gx
      })))
    }

    function Bx(xx, px, gx, Zx) {
      return Cx((gx => function(xx, px, gx) {
        return Tx(xx, dx, px, (async () => {
          const {
            texture: xx,
            ...Zx
          } = await gx();
          return {
            image: await Yx(xx),
            request: xx => ({
              type: "model",
              name: px,
              bitmap: xx,
              geometry: Zx
            })
          }
        }))
      }(gx, xx, px)), (px => ({
        type: "drawModel",
        id: px,
        name: xx,
        size: gx,
        outlineWidth: Zx
      })))
    }
  },
  39864: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      blockModelIconModels: () => wx,
      drawnBlockModelIconUrl: () => cx,
      getBlockModelIconUrl: () => Ix,
      hasBlockModelIcon: () => ax
    });
    var Zx = gx(39862),
      Px = gx(36768),
      Ux = gx(39857);
    const bx = JSON.parse('{"67 Statue":["67"],"A Doe Through The Green":["_Deer Painting Bottom Left","_Deer Painting Bottom Right","_Deer Painting Top Left","_Deer Painting Top Right"],"Aspen Door":["Aspen Door","_Aspen Door Top"],"Auto Miner":["auto_miner_body","auto_miner_drill_back","auto_miner_drill_front","auto_miner_foot_back","auto_miner_foot_front"],"Bebek Bebek Bebek Statue":["bebek_bebek_bebek"],"Bin":["bin"],"Black Banner":["Black Banner","_Black Banner Flag"],"Black Bed":["Black Bed","_Black Bed Head"],"Black Carpet":["carpet_black_model"],"Black Strongbed":["Black Strongbed","_Black Strongbed Head"],"Black Torch":["torch_black"],"Black Wave":["wave_black"],"Blue Banner":["Blue Banner","_Blue Banner Flag"],"Blue Bed":["Blue Bed","_Blue Bed Head"],"Blue Carpet":["carpet_blue_model"],"Blue Strongbed":["Blue Strongbed","_Blue Strongbed Head"],"Blue Torch":["torch_blue"],"Blue Wave":["wave_blue"],"Bobino Musculino Statue":["bobino_musculino"],"Bobzilla Statue":["bobzilla"],"Boiling Pot":["boiling_pot"],"Bone Antlers":["bone_antlers_model"],"Brown Banner":["Brown Banner","_Brown Banner Flag"],"Brown Bed":["Brown Bed","_Brown Bed Head"],"Brown Carpet":["carpet_brown_model"],"Brown Strongbed":["Brown Strongbed","_Brown Strongbed Head"],"Brown Torch":["torch_brown"],"Brown Wave":["wave_brown"],"Brra Brra Pachim Statue":["brra_brra_pachim"],"Cannon":["cannon_barrel_back","cannon_barrel_front","cannon_bottom_back","cannon_bottom_front","cannon_top_back","cannon_top_front"],"Capitano Explovissimo Statue":["capitano_explovissimo"],"Cappuccino Ninjino Statue":["cappuccino_ninjino"],"Cedar Door":["Cedar Door","_Cedar Door Top"],"Cherry Door":["Cherry Door","_Cherry Door Top"],"Chili Pepper Plant":["chili_pepper_stage5_model"],"Chili Pepper Plant_stage1":["chili_pepper_stage1_model"],"Chili Pepper Plant_stage2":["chili_pepper_stage2_model"],"Chili Pepper Plant_stage3":["chili_pepper_stage3_model"],"Chili Pepper Plant_stage4":["chili_pepper_stage4_model"],"Chili Pepper Plant_stage5":["chili_pepper_stage5_model"],"Chimpanzano Bananano Statue":["chimpanzano_bananano"],"Chopping Board":["chopping_board"],"Coloured Wheel":["wheel"],"Coolant Pipe":["baf2_fluid_pipe_nz_pz"],"Crystal":["crystal"],"Cyan Banner":["Cyan Banner","_Cyan Banner Flag"],"Cyan Bed":["Cyan Bed","_Cyan Bed Head"],"Cyan Carpet":["carpet_cyan_model"],"Cyan Strongbed":["Cyan Strongbed","_Cyan Strongbed Head"],"Cyan Torch":["torch_cyan"],"Cyan Wave":["wave_cyan"],"Diamond Spikes":["Spikes_Diamond"],"Draugr Banner":["Draugr Banner","_Draugr Banner Flag"],"Dreaming Canine":["_Wolf Painting Bottom Left","_Wolf Painting Bottom Right","_Wolf Painting Top Left","_Wolf Painting Top Right"],"Duo Blocchino Statue":["2_block"],"Extractor Pipe":["extractor_pipe_straight_z"],"Filter Pipe":["filter_pipe_input_pz"],"Fluid Pipe":["baf2_fluid_pipe_nz_pz"],"Football":["football"],"Frying Pan":["frying_pan"],"Glowing Mushroom":["glowing_mushroom"],"Gold Antlers":["gold_antlers_model"],"Gold Spikes":["Spikes_Gold"],"Grant Wool":["_Sheep Painting Bottom Left","_Sheep Painting Bottom Right","_Sheep Painting Top Left","_Sheep Painting Top Right"],"Gray Banner":["Gray Banner","_Gray Banner Flag"],"Gray Bed":["Gray Bed","_Gray Bed Head"],"Gray Carpet":["carpet_gray_model"],"Gray Strongbed":["Gray Strongbed","_Gray Strongbed Head"],"Gray Torch":["torch_gray"],"Green Banner":["Green Banner","_Green Banner Flag"],"Green Bed":["Green Bed","_Green Bed Head"],"Green Carpet":["carpet_green_model"],"Green Strongbed":["Green Strongbed","_Green Strongbed Head"],"Green Torch":["torch_green"],"Green Wave":["wave_green"],"Grey Wave":["wave_grey"],"Hob Boiling":["hob_boiling"],"Hob Frying":["hob_frying"],"Hump Day":["_Camel Painting Bottom Left","_Camel Painting Bottom Right","_Camel Painting Top Left","_Camel Painting Top Right"],"Il Wizardini Del Porko Statue":["il_wizardini_del_porko"],"Iron Spikes":["Spikes_Iron"],"Job Application Statue":["job_application"],"John Beef Statue":["john_beef"],"Jump Pad":["jump_pad"],"Jungle Door":["Jungle Door","_Jungle Door Top"],"Kill Spikes":["Spikes_Kill"],"Kitchen Worktop":["kitchen_worktop"],"Landing Pad":["landing_pad"],"Lantern":["lantern"],"Light Blue Banner":["Light Blue Banner","_Light Blue Banner Flag"],"Light Blue Bed":["Light Blue Bed","_Light Blue Bed Head"],"Light Blue Carpet":["carpet_light_blue_model"],"Light Blue Strongbed":["Light Blue Strongbed","_Light Blue Strongbed Head"],"Light Blue Torch":["torch_light_blue"],"Light Blue Wave":["wave_light_blue"],"Light Gray Banner":["Light Gray Banner","_Light Gray Banner Flag"],"Light Gray Bed":["Light Gray Bed","_Light Gray Bed Head"],"Light Gray Carpet":["carpet_light_gray_model"],"Light Gray Strongbed":["Light Gray Strongbed","_Light Gray Strongbed Head"],"Light Gray Torch":["torch_light_gray"],"Light Grey Wave":["wave_light_grey"],"Lily Pad":["lily_pad_model"],"Lime Banner":["Lime Banner","_Lime Banner Flag"],"Lime Bed":["Lime Bed","_Lime Bed Head"],"Lime Carpet":["carpet_lime_model"],"Lime Strongbed":["Lime Strongbed","_Lime Strongbed Head"],"Lime Torch":["torch_lime"],"Lime Wave":["wave_lime"],"Lucchia Blocchi Statue":["lucchia_blocchi"],"Lunite Auto Miner":["auto_miner_lunite_body","auto_miner_lunite_drill_back","auto_miner_lunite_drill_front","auto_miner_lunite_foot_back","auto_miner_lunite_foot_front"],"Magenta Banner":["Magenta Banner","_Magenta Banner Flag"],"Magenta Bed":["Magenta Bed","_Magenta Bed Head"],"Magenta Carpet":["carpet_magenta_model"],"Magenta Strongbed":["Magenta Strongbed","_Magenta Strongbed Head"],"Magenta Torch":["torch_magenta"],"Magenta Wave":["wave_magenta"],"Mango Door":["Mango Door","_Mango Door Top"],"Maple Door":["Maple Door","_Maple Door Top"],"Merger Pipe":["merger_pipe_output_pz"],"Monsieur Bedwar Statue":["monsieur_bedwar"],"Noticeboard":["noticeboard_wall_single"],"Noticeboard Standing":["noticeboard_standing"],"Noticeboard Standing Bottom":["noticeboard_standing_bottom"],"Noticeboard Standing Bottom Left":["noticeboard_standing_bottom_left"],"Noticeboard Standing Bottom Right":["noticeboard_standing_bottom_right"],"Noticeboard Standing Left":["noticeboard_standing_left"],"Noticeboard Standing Leg":["noticeboard_standing_leg"],"Noticeboard Standing Right":["noticeboard_standing_right"],"Noticeboard Standing Top":["noticeboard_standing_top"],"Noticeboard Standing Top Left":["noticeboard_standing_top_left"],"Noticeboard Standing Top Right":["noticeboard_standing_top_right"],"Noticeboard Wall":["noticeboard_wall"],"Noticeboard Wall Bottom":["noticeboard_wall_bottom"],"Noticeboard Wall Bottom Left":["noticeboard_wall_bottom_left"],"Noticeboard Wall Bottom Right":["noticeboard_wall_bottom_right"],"Noticeboard Wall Left":["noticeboard_wall_left"],"Noticeboard Wall Right":["noticeboard_wall_right"],"Noticeboard Wall Top":["noticeboard_wall_top"],"Noticeboard Wall Top Left":["noticeboard_wall_top_left"],"Noticeboard Wall Top Right":["noticeboard_wall_top_right"],"Orange Banner":["Orange Banner","_Orange Banner Flag"],"Orange Bed":["Orange Bed","_Orange Bed Head"],"Orange Carpet":["carpet_orange_model"],"Orange Strongbed":["Orange Strongbed","_Orange Strongbed Head"],"Orange Torch":["torch_orange"],"Orange Wave":["wave_orange"],"Palm Door":["Palm Door","_Palm Door Top"],"Pear Door":["Pear Door","_Pear Door Top"],"Pine Door":["Pine Door","_Pine Door Top"],"Pink Banner":["Pink Banner","_Pink Banner Flag"],"Pink Bed":["Pink Bed","_Pink Bed Head"],"Pink Carpet":["carpet_pink_model"],"Pink Strongbed":["Pink Strongbed","_Pink Strongbed Head"],"Pink Torch":["torch_pink"],"Pink Wave":["wave_pink"],"Pipe":["pipe_straight_z"],"Plum Door":["Plum Door","_Plum Door Top"],"Purple Banner":["Purple Banner","_Purple Banner Flag"],"Purple Bed":["Purple Bed","_Purple Bed Head"],"Purple Carpet":["carpet_purple_model"],"Purple Strongbed":["Purple Strongbed","_Purple Strongbed Head"],"Purple Torch":["torch_purple"],"Purple Wave":["wave_purple"],"Rainbow Banner":["Rainbow Banner","_Rainbow Banner Flag"],"Red Banner":["Red Banner","_Red Banner Flag"],"Red Bed":["Red Bed","_Red Bed Head"],"Red Carpet":["carpet_red_model"],"Red Strongbed":["Red Strongbed","_Red Strongbed Head"],"Red Torch":["torch_red"],"Red Wave":["wave_red"],"Rocket Ship":["rocket_northeast_1","rocket_northwest_1","rocket_southeast_1","rocket_southwest_1"],"Rocket Ship S2":["rocket_northeast_1","rocket_northeast_2","rocket_northwest_1","rocket_northwest_2","rocket_southeast_1","rocket_southeast_2","rocket_southwest_1","rocket_southwest_2"],"Rocket Ship S3":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3"],"Rocket Ship S4":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4"],"Rocket Ship S5":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northeast_5","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_northwest_5","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southeast_5","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4","rocket_southwest_5"],"Skull Banner":["Skull Banner","_Skull Banner Flag"],"Slicing Board":["slicing_board"],"Slime Trail":["slime_trail"],"Small Black Pod":["Small Black Pod","_Small Black Pod Mid","_Small Black Pod Top"],"Small Blue Pod":["Small Blue Pod","_Small Blue Pod Mid","_Small Blue Pod Top"],"Small Brown Pod":["Small Brown Pod","_Small Brown Pod Mid","_Small Brown Pod Top"],"Small Cyan Pod":["Small Cyan Pod","_Small Cyan Pod Mid","_Small Cyan Pod Top"],"Small Gray Pod":["Small Gray Pod","_Small Gray Pod Mid","_Small Gray Pod Top"],"Small Green Pod":["Small Green Pod","_Small Green Pod Mid","_Small Green Pod Top"],"Small Light Blue Pod":["Small Light Blue Pod","_Small Light Blue Pod Mid","_Small Light Blue Pod Top"],"Small Light Gray Pod":["Small Light Gray Pod","_Small Light Gray Pod Mid","_Small Light Gray Pod Top"],"Small Lime Pod":["Small Lime Pod","_Small Lime Pod Mid","_Small Lime Pod Top"],"Small Magenta Pod":["Small Magenta Pod","_Small Magenta Pod Mid","_Small Magenta Pod Top"],"Small Orange Pod":["Small Orange Pod","_Small Orange Pod Mid","_Small Orange Pod Top"],"Small Pink Pod":["Small Pink Pod","_Small Pink Pod Mid","_Small Pink Pod Top"],"Small Purple Pod":["Small Purple Pod","_Small Purple Pod Mid","_Small Purple Pod Top"],"Small Red Pod":["Small Red Pod","_Small Red Pod Mid","_Small Red Pod Top"],"Small White Pod":["Small White Pod","_Small White Pod Mid","_Small White Pod Top"],"Small Yellow Pod":["Small Yellow Pod","_Small Yellow Pod Mid","_Small Yellow Pod Top"],"Spectral Door":["Spectral Door","_Spectral Door Top"],"Splitter Pipe":["splitter_pipe"],"Stampede":["_Cow Painting Bottom Left","_Cow Painting Bottom Right","_Cow Painting Top Left","_Cow Painting Top Right"],"Standing Noticeboard":["noticeboard_standing_single"],"Stone Spikes":["Spikes_Stone"],"Strong Jump Pad":["jump_pad_strong"],"Sunbathed Gallope":["_Horse Painting Bottom Left","_Horse Painting Bottom Right","_Horse Painting Top Left","_Horse Painting Top Right"],"Super Jump Pad":["jump_pad_super"],"Torch":["torch"],"Twirlina Cappucina Statue":["twirlina_cappucina"],"UFO":["ufo"],"Unforgotten Pig":["_Pig Painting Bottom Left","_Pig Painting Bottom Right","_Pig Painting Top Left","_Pig Painting Top Right"],"Vending Machine":["vending_machine_bottom","vending_machine_top"],"Weak Jump Pad":["jump_pad_weak"],"Whiskers":["_Wildcat Painting Bottom Left","_Wildcat Painting Bottom Right","_Wildcat Painting Top Left","_Wildcat Painting Top Right"],"White Banner":["White Banner","_White Banner Flag"],"White Bed":["White Bed","_White Bed Head"],"White Carpet":["carpet_white_model"],"White Strongbed":["White Strongbed","_White Strongbed Head"],"White Torch":["torch_white"],"White Wave":["wave_white"],"Wire":["wire_straight_z"],"Wood Spikes":["Spikes_Wood"],"Yellow Banner":["Yellow Banner","_Yellow Banner Flag"],"Yellow Bed":["Yellow Bed","_Yellow Bed Head"],"Yellow Carpet":["carpet_yellow_model"],"Yellow Strongbed":["Yellow Strongbed","_Yellow Strongbed Head"],"Yellow Torch":["torch_yellow"],"Yellow Wave":["wave_yellow"]}'),
      Fx = gx(39866),
      fx = new Map(Fx.keys().filter((xx => xx.startsWith("./"))).map((xx => [xx.slice(2, -5), xx]))),
      zx = new Map,
      kx = new Map,
      sx = new Map;

    function ax(xx) {
      return fx.has(xx)
    }

    function wx(xx) {
      var px;
      return null !== (px = bx[xx]) && void 0 !== px ? px : [xx]
    }

    function Nx(xx) {
      return Fx(fx.get(xx))
    }
    async function lx(xx, px, gx) {
      const {
        data: Zx,
        texture: bx
      } = await
      function(xx) {
        let px = zx.get(xx);
        return px || (px = Nx(xx).then((async xx => {
          const px = new Image;
          return px.src = xx.texture, await px.decode(), (0, Px.w)("modelMs", (() => {
            const gx = document.createElement("canvas");
            gx.width = px.width, gx.height = px.height;
            const Zx = gx.getContext("2d", {
              willReadFrequently: !0
            });
            return Zx.drawImage(px, 0, 0), {
              data: xx,
              texture: {
                width: px.width,
                height: px.height,
                pixels: Zx.getImageData(0, 0, px.width, px.height).data
              }
            }
          }))
        })), px.catch((() => {
          zx.delete(xx)
        })), zx.set(xx, px)), px
      }(xx);
      return (0, Px.p)(!0), (0, Px.w)("modelMs", (() => {
        const xx = document.createElement("canvas");
        return xx.width = px, xx.height = px, xx.getContext("2d", {
          willReadFrequently: !0
        }).putImageData(new ImageData((0, Ux.l)(Zx, bx, px, gx), px, px), 0, 0), xx.toDataURL()
      }))
    }

    function Ix(xx, px, gx) {
      const Px = `${px}|${gx}|${xx}`;
      let Ux = kx.get(Px);
      return Ux || (Ux = (0, Zx.e)(xx, (() => Nx(xx)), px, gx).then((Zx => null !== Zx && void 0 !== Zx ? Zx : lx(xx, px, gx))), Ux.then((gx => {
        const Zx = sx.get(xx);
        gx && (void 0 === Zx || Zx.size < px) && sx.set(xx, {
          size: px,
          url: gx
        })
      }), (() => {
        kx.delete(Px)
      })), kx.set(Px, Ux)), Ux
    }

    function cx(xx) {
      var px, gx;
      return null !== (px = null === (gx = sx.get(xx)) || void 0 === gx ? void 0 : gx.url) && void 0 !== px ? px : null
    }
  },
  39857: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      f: () => fx,
      g: () => bx,
      k: () => ax,
      l: () => zx
    });
    const Zx = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Px = .6,
      Ux = {
        width: 2 * Zx.across,
        height: 2 * Zx.down + Zx.up
      };

    function bx(xx, px) {
      const gx = px > 0 ? px + 1 : 0,
        bx = xx * Px - px / Zx.across;
      return Math.max(0, Math.min(bx, (xx - 2 * gx) / Ux.height))
    }
    const Fx = [15, 15, 15],
      fx = {
        top: 1,
        left: .85,
        right: .7
      };

    function zx(xx, px, gx, Zx) {
      const {
        vertices: Px,
        uvs: Fx,
        indices: fx,
        shades: zx
      } = xx, kx = function(xx, px) {
        const gx = bx(xx, px),
          Zx = Ux.width * gx,
          Px = Ux.height * gx;
        return {
          left: (xx - Zx) / 2,
          top: (xx - Px) / 2,
          width: Zx,
          height: Px
        }
      }(gx, Zx), sx = new Float32Array(Px.length);
      for (let Ux = 0; Ux < Px.length; Ux += 3) sx[Ux] = kx.left + Px[Ux] * kx.width, sx[Ux + 1] = kx.top + Px[Ux + 1] * kx.height, sx[Ux + 2] = Px[Ux + 2];
      const wx = new Float32Array(gx * gx).fill(-1 / 0),
        Nx = new Uint8ClampedArray(gx * gx * 4),
        lx = 255 * xx.alphaCutoff;
      for (let Ux = 0; Ux < fx.length; Ux += 3) {
        const [xx, Zx, Px] = [fx[Ux], fx[Ux + 1], fx[Ux + 2]], [bx, kx, ax] = [3 * xx, 3 * Zx, 3 * Px], [Ix, cx, vx, dx, Yx, qx] = [sx[bx], sx[bx + 1], sx[kx], sx[kx + 1], sx[ax], sx[ax + 1]], hx = (vx - Ix) * (qx - cx) - (Yx - Ix) * (dx - cx);
        if (Math.abs(hx) < 1e-9) continue;
        const nx = zx[Ux / 3],
          [ox, Lx, Tx, Cx, Hx, Bx] = [Fx[2 * xx], Fx[2 * xx + 1], Fx[2 * Zx], Fx[2 * Zx + 1], Fx[2 * Px], Fx[2 * Px + 1]],
          ex = Math.max(0, Math.floor(Math.min(Ix, vx, Yx))),
          Xx = Math.min(gx - 1, Math.ceil(Math.max(Ix, vx, Yx))),
          yx = Math.max(0, Math.floor(Math.min(cx, dx, qx))),
          Dx = Math.min(gx - 1, Math.ceil(Math.max(cx, dx, qx)));
        for (let Ux = yx; Ux <= Dx; Ux++)
          for (let xx = ex; xx <= Xx; xx++) {
            const [Zx, Px] = [xx + .5, Ux + .5], Fx = ((Zx - Ix) * (qx - cx) - (Yx - Ix) * (Px - cx)) / hx, fx = ((vx - Ix) * (Px - cx) - (Zx - Ix) * (dx - cx)) / hx, zx = 1 - Fx - fx;
            if (zx < 0 || Fx < 0 || fx < 0) continue;
            const ex = zx * sx[bx + 2] + Fx * sx[kx + 2] + fx * sx[ax + 2],
              Xx = Ux * gx + xx;
            if (ex <= wx[Xx]) continue;
            const yx = Math.max(0, Math.min(px.width - 1, Math.floor((zx * ox + Fx * Tx + fx * Hx) * px.width))),
              Dx = 4 * (Math.max(0, Math.min(px.height - 1, Math.floor((zx * Lx + Fx * Cx + fx * Bx) * px.height))) * px.width + yx);
            px.pixels[Dx + 3] < lx || (wx[Xx] = ex, Nx[4 * Xx] = px.pixels[Dx] * nx, Nx[4 * Xx + 1] = px.pixels[Dx + 1] * nx, Nx[4 * Xx + 2] = px.pixels[Dx + 2] * nx, Nx[4 * Xx + 3] = 255)
          }
      }
      return ax(Nx, gx, Zx), Nx
    }
    let kx = NaN,
      sx = new Int32Array(0);

    function ax(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : px => 0 !== xx[4 * px + 3];
      const Px = new Uint8Array(px * px);
      for (let Fx = 0; Fx < px * px; Fx++) Px[Fx] = Zx(Fx) ? 1 : 0;
      const Ux = (xx, gx) => xx >= 0 && gx >= 0 && xx < px && gx < px && 0 === Px[gx * px + xx],
        bx = new Float32Array(px * px).fill(1 / 0),
        fx = function(xx) {
          if (xx !== kx) {
            const px = Math.ceil(xx + 1),
              gx = [];
            for (let Zx = -px; Zx <= px; Zx++)
              for (let Px = -px; Px <= px; Px++) {
                const px = Px * Px + Zx * Zx;
                px > 0 && px < (xx + 1) ** 2 && gx.push(Px, Zx, px)
              }
            kx = xx, sx = Int32Array.from(gx)
          }
          return sx
        }(gx);
      for (let Fx = 0; Fx < px; Fx++)
        for (let xx = 0; xx < px; xx++) {
          if (1 === Px[Fx * px + xx] && (Ux(xx - 1, Fx) || Ux(xx + 1, Fx) || Ux(xx, Fx - 1) || Ux(xx, Fx + 1)))
            for (let gx = 0; gx < fx.length; gx += 3) {
              const Zx = xx + fx[gx],
                Px = Fx + fx[gx + 1];
              if (Zx >= 0 && Px >= 0 && Zx < px && Px < px) {
                const xx = Px * px + Zx;
                bx[xx] = Math.min(bx[xx], fx[gx + 2])
              }
            }
        }
      for (let zx = 0; zx < px * px; zx++) 1 !== Px[zx] && bx[zx] !== 1 / 0 && (xx.set(Fx, 4 * zx), xx[4 * zx + 3] = Math.round(255 * Math.min(1, gx + 1 - Math.sqrt(bx[zx]))))
    }
  },
  39271: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    const Zx = {
      wait: function(xx) {
        return new Promise((px => {
          setTimeout(px, xx)
        }))
      },
      stallMs: 2e4
    };
    class Px {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zx;
        this.url = xx, this.options = px, this.timing = gx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((px => (this.fetchAbort === xx && (this.fetchAbort = null), px)))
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
      async fetchWithRetries(xx) {
        for (let px = 0;; px++) {
          const gx = new URL(this.url);
          if (px > 0 && gx.searchParams.set("cache-bust", `${Date.now()}-${px}`), await this.fetchWhole(gx, xx)) return this.scriptUrl = gx, !0;
          if (px >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** px), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, px) {
        const gx = new AbortController;
        let Zx;
        const Px = () => {
            clearTimeout(Zx), Zx = setTimeout((() => {
              gx.abort()
            }), this.timing.stallMs)
          },
          Ux = () => {
            gx.abort()
          };
        px.addEventListener("abort", Ux, {
          once: !0
        }), Px();
        try {
          var bx;
          const px = await fetch(xx, {
            signal: gx.signal
          });
          if (!px.ok) return !1;
          const Zx = null === (bx = px.body) || void 0 === bx ? void 0 : bx.getReader();
          if (!Zx) return !1;
          for (;;) {
            const {
              done: xx
            } = await Zx.read();
            if (xx) return !0;
            Px()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(Zx), px.removeEventListener("abort", Ux)
        }
      }
    }
  },
  39866: (xx, px, gx) => {
    var Zx = {
      "./67 Statue.json": [54850, 350],
      "./A Doe Through The Green.json": [54856, 351],
      "./Artisan Bench.json": [54860, 352],
      "./Aspen Door.json": [54864, 353],
      "./Aspen Item Pedestal.json": [54869, 354],
      "./Aspen Ladder.json": [54872, 355],
      "./Aspen Trapdoor.json": [54881, 356],
      "./Auto Miner.json": [54889, 357],
      "./Bebek Bebek Bebek Statue.json": [54896, 358],
      "./Bin.json": [54901, 359],
      "./Black Banner.json": [54908, 360],
      "./Black Bed.json": [54915, 361],
      "./Black Carpet.json": [54917, 362],
      "./Black Directional Arrow.json": [54921, 363],
      "./Black Strongbed.json": [54923, 364],
      "./Black Torch.json": [54926, 365],
      "./Black Wave.json": [54930, 366],
      "./Blue Banner.json": [54937, 367],
      "./Blue Bed.json": [54941, 368],
      "./Blue Carpet.json": [54949, 369],
      "./Blue Directional Arrow.json": [54958, 370],
      "./Blue Present.json": [54965, 371],
      "./Blue Strongbed.json": [54971, 372],
      "./Blue Torch.json": [54979, 373],
      "./Blue Wave.json": [54983, 374],
      "./Board.json": [54990, 375],
      "./Bobino Musculino Statue.json": [54994, 376],
      "./Bobzilla Statue.json": [55003, 377],
      "./Boiling Pot.json": [55011, 378],
      "./Bone Antlers.json": [55015, 379],
      "./Brown Banner.json": [55020, 380],
      "./Brown Bed.json": [55029, 381],
      "./Brown Carpet.json": [55037, 382],
      "./Brown Directional Arrow.json": [55042, 383],
      "./Brown Strongbed.json": [55051, 384],
      "./Brown Torch.json": [55059, 385],
      "./Brown Wave.json": [55063, 386],
      "./Brra Brra Pachim Statue.json": [55071, 387],
      "./Cannon.json": [55074, 388],
      "./Capitano Explovissimo Statue.json": [55076, 389],
      "./Cappuccino Ninjino Statue.json": [55083, 390],
      "./Cedar Door.json": [55085, 391],
      "./Cedar Item Pedestal.json": [55090, 392],
      "./Cedar Ladder.json": [55099, 393],
      "./Cedar Trapdoor.json": [55102, 394],
      "./Cherry Door.json": [55105, 395],
      "./Cherry Item Pedestal.json": [55114, 396],
      "./Cherry Ladder.json": [55118, 397],
      "./Cherry Trapdoor.json": [55122, 398],
      "./Chili Pepper Plant.json": [55130, 399],
      "./Chili Pepper Plant_stage1.json": [55138, 400],
      "./Chili Pepper Plant_stage2.json": [55140, 401],
      "./Chili Pepper Plant_stage3.json": [55149, 402],
      "./Chili Pepper Plant_stage4.json": [55156, 403],
      "./Chili Pepper Plant_stage5.json": [55158, 404],
      "./Chimpanzano Bananano Statue.json": [55166, 405],
      "./Chopping Board.json": [55172, 406],
      "./Coloured Wheel.json": [55174, 407],
      "./Coolant Pipe.json": [55182, 408],
      "./Crystal.json": [55190, 409],
      "./Cyan Banner.json": [55194, 410],
      "./Cyan Bed.json": [55202, 411],
      "./Cyan Carpet.json": [55205, 412],
      "./Cyan Directional Arrow.json": [55210, 413],
      "./Cyan Strongbed.json": [55219, 414],
      "./Cyan Torch.json": [55222, 415],
      "./Cyan Wave.json": [55231, 416],
      "./Dangling Rope.json": [55235, 417],
      "./Dangling Vine.json": [55238, 418],
      "./Diamond Enchanting Table.json": [55245, 419],
      "./Diamond Spikes.json": [55248, 420],
      "./Diamond Trophy.json": [55252, 421],
      "./Draugr Banner.json": [55256, 422],
      "./Dreaming Canine.json": [55262, 423],
      "./Duo Blocchino Statue.json": [55265, 424],
      "./Extractor Pipe.json": [55274, 425],
      "./Fat Brown Mushroom.json": [55280, 426],
      "./Fat Red Mushroom.json": [55284, 427],
      "./Filter Pipe.json": [55288, 428],
      "./Fluid Pipe.json": [55295, 429],
      "./Football.json": [55300, 430],
      "./Frying Pan.json": [55303, 431],
      "./Furnace.json": [55309, 432],
      "./Glowing Mushroom.json": [55316, 433],
      "./Gold Antlers.json": [55323, 434],
      "./Gold Enchanting Table.json": [55329, 435],
      "./Gold Spikes.json": [55335, 436],
      "./Gold Trophy.json": [55337, 437],
      "./Grant Wool.json": [55345, 438],
      "./Gray Banner.json": [55352, 439],
      "./Gray Bed.json": [55354, 440],
      "./Gray Carpet.json": [55357, 441],
      "./Gray Strongbed.json": [55365, 442],
      "./Gray Torch.json": [55374, 443],
      "./Green Banner.json": [55379, 444],
      "./Green Bed.json": [55388, 445],
      "./Green Carpet.json": [55392, 446],
      "./Green Directional Arrow.json": [55397, 447],
      "./Green Present.json": [55406, 448],
      "./Green Strongbed.json": [55409, 449],
      "./Green Torch.json": [55418, 450],
      "./Green Wave.json": [55420, 451],
      "./Grey Directional Arrow.json": [55423, 452],
      "./Grey Wave.json": [55430, 453],
      "./Hob Boiling.json": [55437, 454],
      "./Hob Frying.json": [55440, 455],
      "./Hump Day.json": [55442, 456],
      "./Il Wizardini Del Porko Statue.json": [55445, 457],
      "./Iron Enchanting Table.json": [55452, 458],
      "./Iron Ladder.json": [55457, 459],
      "./Iron Spikes.json": [55464, 460],
      "./Iron Trophy.json": [55466, 461],
      "./Job Application Statue.json": [55470, 462],
      "./John Beef Statue.json": [55479, 463],
      "./Jump Pad.json": [55482, 464],
      "./Jungle Door.json": [55490, 465],
      "./Jungle Item Pedestal.json": [55495, 466],
      "./Jungle Ladder.json": [55501, 467],
      "./Jungle Trapdoor.json": [55510, 468],
      "./Kill Spikes.json": [55517, 469],
      "./Kitchen Worktop.json": [55519, 470],
      "./Landing Pad.json": [55523, 471],
      "./Lantern.json": [55531, 472],
      "./Leaf Bed.json": [55540, 473],
      "./Light Blue Banner.json": [55545, 474],
      "./Light Blue Bed.json": [55548, 475],
      "./Light Blue Carpet.json": [55552, 476],
      "./Light Blue Directional Arrow.json": [55556, 477],
      "./Light Blue Strongbed.json": [55562, 478],
      "./Light Blue Torch.json": [55571, 479],
      "./Light Blue Wave.json": [55575, 480],
      "./Light Gray Banner.json": [55578, 481],
      "./Light Gray Bed.json": [55586, 482],
      "./Light Gray Carpet.json": [55588, 483],
      "./Light Gray Strongbed.json": [55592, 484],
      "./Light Gray Torch.json": [55598, 485],
      "./Light Grey Directional Arrow.json": [55604, 486],
      "./Light Grey Wave.json": [55613, 487],
      "./Lily Pad.json": [55620, 488],
      "./Lime Banner.json": [55623, 489],
      "./Lime Bed.json": [55632, 490],
      "./Lime Carpet.json": [55637, 491],
      "./Lime Directional Arrow.json": [55643, 492],
      "./Lime Strongbed.json": [55652, 493],
      "./Lime Torch.json": [55654, 494],
      "./Lime Wave.json": [55660, 495],
      "./Lucchia Blocchi Statue.json": [55665, 496],
      "./Lunite Auto Miner.json": [55669, 497],
      "./Magenta Banner.json": [55672, 498],
      "./Magenta Bed.json": [55676, 499],
      "./Magenta Carpet.json": [55682, 500],
      "./Magenta Directional Arrow.json": [55687, 501],
      "./Magenta Strongbed.json": [55690, 502],
      "./Magenta Torch.json": [55698, 503],
      "./Magenta Wave.json": [55701, 504],
      "./Mango Door.json": [55706, 505],
      "./Mango Item Pedestal.json": [55710, 506],
      "./Mango Ladder.json": [55713, 507],
      "./Mango Trapdoor.json": [55719, 508],
      "./Maple Door.json": [55726, 509],
      "./Maple Ladder.json": [55735, 510],
      "./Maple Trapdoor.json": [55743, 511],
      "./Merger Pipe.json": [55748, 512],
      "./Monsieur Bedwar Statue.json": [55752, 513],
      "./Moonstone Trophy.json": [55758, 514],
      "./Noticeboard Standing Bottom Left.json": [55762, 515],
      "./Noticeboard Standing Bottom Right.json": [55771, 516],
      "./Noticeboard Standing Bottom.json": [55780, 517],
      "./Noticeboard Standing Left.json": [55788, 518],
      "./Noticeboard Standing Leg.json": [55790, 519],
      "./Noticeboard Standing Right.json": [55794, 520],
      "./Noticeboard Standing Top Left.json": [55797, 521],
      "./Noticeboard Standing Top Right.json": [55803, 522],
      "./Noticeboard Standing Top.json": [55808, 523],
      "./Noticeboard Standing.json": [55815, 524],
      "./Noticeboard Wall Bottom Left.json": [55817, 525],
      "./Noticeboard Wall Bottom Right.json": [55819, 526],
      "./Noticeboard Wall Bottom.json": [55828, 527],
      "./Noticeboard Wall Left.json": [55834, 528],
      "./Noticeboard Wall Right.json": [55837, 529],
      "./Noticeboard Wall Top Left.json": [55839, 530],
      "./Noticeboard Wall Top Right.json": [55844, 531],
      "./Noticeboard Wall Top.json": [55852, 532],
      "./Noticeboard Wall.json": [55860, 533],
      "./Noticeboard.json": [55868, 534],
      "./Nova Trophy.json": [55871, 535],
      "./Orange Banner.json": [55874, 536],
      "./Orange Bed.json": [55877, 537],
      "./Orange Carpet.json": [55880, 538],
      "./Orange Directional Arrow.json": [55883, 539],
      "./Orange Strongbed.json": [55886, 540],
      "./Orange Torch.json": [55892, 541],
      "./Orange Wave.json": [55894, 542],
      "./Palm Door.json": [55896, 543],
      "./Palm Item Pedestal.json": [55900, 544],
      "./Palm Ladder.json": [55909, 545],
      "./Palm Trapdoor.json": [55917, 546],
      "./Pear Door.json": [55920, 547],
      "./Pear Item Pedestal.json": [55924, 548],
      "./Pear Ladder.json": [55928, 549],
      "./Pear Trapdoor.json": [55936, 550],
      "./Pine Door.json": [55945, 551],
      "./Pine Item Pedestal.json": [55950, 552],
      "./Pine Ladder.json": [55952, 553],
      "./Pine Trapdoor.json": [55956, 554],
      "./Pink Banner.json": [55961, 555],
      "./Pink Bed.json": [55965, 556],
      "./Pink Carpet.json": [55968, 557],
      "./Pink Directional Arrow.json": [55971, 558],
      "./Pink Strongbed.json": [55973, 559],
      "./Pink Torch.json": [55982, 560],
      "./Pink Wave.json": [55989, 561],
      "./Pipe.json": [55995, 562],
      "./Plum Door.json": [56001, 563],
      "./Plum Item Pedestal.json": [56009, 564],
      "./Plum Ladder.json": [56015, 565],
      "./Plum Trapdoor.json": [56021, 566],
      "./Potion Table.json": [56026, 567],
      "./Purple Banner.json": [56029, 568],
      "./Purple Bed.json": [56038, 569],
      "./Purple Carpet.json": [56043, 570],
      "./Purple Directional Arrow.json": [56047, 571],
      "./Purple Strongbed.json": [56050, 572],
      "./Purple Torch.json": [56053, 573],
      "./Purple Wave.json": [56058, 574],
      "./Rainbow Banner.json": [56067, 575],
      "./Red Banner.json": [56073, 576],
      "./Red Bed.json": [56078, 577],
      "./Red Carpet.json": [56087, 578],
      "./Red Directional Arrow.json": [56094, 579],
      "./Red Present.json": [56101, 580],
      "./Red Strongbed.json": [56109, 581],
      "./Red Torch.json": [56117, 582],
      "./Red Wave.json": [56123, 583],
      "./Rocket Ship S2.json": [56129, 584],
      "./Rocket Ship S3.json": [56131, 585],
      "./Rocket Ship S4.json": [56139, 586],
      "./Rocket Ship S5.json": [56143, 587],
      "./Rocket Ship.json": [56150, 588],
      "./Salvaging Table.json": [56158, 589],
      "./Showcase.json": [56160, 590],
      "./Skull Banner.json": [56166, 591],
      "./Slicing Board.json": [56172, 592],
      "./Slime Trail.json": [56177, 593],
      "./Small Black Pod.json": [56186, 594],
      "./Small Blue Pod.json": [56195, 595],
      "./Small Brown Pod.json": [56204, 596],
      "./Small Cyan Pod.json": [56210, 597],
      "./Small Gray Pod.json": [56219, 598],
      "./Small Green Pod.json": [56224, 599],
      "./Small Light Blue Pod.json": [56230, 600],
      "./Small Light Gray Pod.json": [56236, 601],
      "./Small Lime Pod.json": [56242, 602],
      "./Small Magenta Pod.json": [56244, 603],
      "./Small Orange Pod.json": [56253, 604],
      "./Small Pink Pod.json": [56260, 605],
      "./Small Purple Pod.json": [56269, 606],
      "./Small Red Pod.json": [56272, 607],
      "./Small White Pod.json": [56281, 608],
      "./Small Yellow Pod.json": [56290, 609],
      "./Spectral Door.json": [56299, 610],
      "./Spectral Item Pedestal.json": [56304, 611],
      "./Spectral Ladder.json": [56312, 612],
      "./Spectral Trapdoor.json": [56314, 613],
      "./Splitter Pipe.json": [56323, 614],
      "./Stampede.json": [56332, 615],
      "./Standing Noticeboard.json": [56339, 616],
      "./Stone Enchanting Table.json": [56348, 617],
      "./Stone Spikes.json": [56351, 618],
      "./Stone Trophy.json": [56355, 619],
      "./Strong Jump Pad.json": [56361, 620],
      "./Sunbathed Gallope.json": [56367, 621],
      "./Super Jump Pad.json": [56374, 622],
      "./Timed Spike Bomb Block.json": [56380, 623],
      "./Torch.json": [56384, 624],
      "./Twirlina Cappucina Statue.json": [56393, 625],
      "./UFO.json": [56397, 626],
      "./Unforgotten Pig.json": [56400, 627],
      "./Vending Machine.json": [56403, 628],
      "./Vines.json": [56405, 629],
      "./Weak Jump Pad.json": [56413, 630],
      "./Whiskers.json": [56417, 631],
      "./White Banner.json": [56420, 632],
      "./White Bed.json": [56425, 633],
      "./White Carpet.json": [56432, 634],
      "./White Directional Arrow.json": [56435, 635],
      "./White Strongbed.json": [56443, 636],
      "./White Torch.json": [56448, 637],
      "./White Wave.json": [56457, 638],
      "./Wire.json": [56464, 639],
      "./Wood Enchanting Table.json": [56473, 640],
      "./Wood Spikes.json": [56476, 641],
      "./Wood Trophy.json": [56482, 642],
      "./Workbench.json": [56484, 643],
      "./Yellow Banner.json": [56486, 644],
      "./Yellow Bed.json": [56489, 645],
      "./Yellow Carpet.json": [56492, 646],
      "./Yellow Directional Arrow.json": [56497, 647],
      "./Yellow Present.json": [56505, 648],
      "./Yellow Strongbed.json": [56508, 649],
      "./Yellow Torch.json": [56512, 650],
      "./Yellow Wave.json": [56519, 651]
    };

    function Px(xx) {
      if (!gx.o(Zx, xx)) return Promise.resolve().then((() => {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }));
      var px = Zx[xx],
        Px = px[0];
      return gx.e(px[1]).then((() => gx(Px)))
    }
    Px.keys = () => Object.keys(Zx), Px.id = 39866, xx.exports = Px
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);