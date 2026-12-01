export const id = 4;
export const ids = [4];
export const modules = {
  35819: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Ix,
      h: () => Xx,
      k: () => Dx,
      n: () => ox,
      r: () => tx,
      s: () => Sx,
      t: () => Jx
    });
    var rx = Ox(4160),
      Kx = Ox(21);
    const hx = {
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

    function cx() {
      return (0, rx.o)("frame")
    }

    function Jx(xx, Hx) {
      if (!cx()) return Hx();
      const Ox = performance.now();
      try {
        return Hx()
      } finally {
        const Hx = performance.now() - Ox;
        hx[xx] += Hx, hx.maxMs = Math.max(hx.maxMs, Hx)
      }
    }

    function tx(xx) {
      cx() && (xx ? hx.modelPageDraws++ : hx.pageDraws++)
    }

    function Sx() {
      cx() && hx.workerDraws++
    }

    function Dx() {
      cx() && hx.workerAskedMs < 0 && (hx.workerAskedMs = performance.now())
    }

    function ox() {
      cx() && hx.workerStartedMs < 0 && (hx.workerStartedMs = performance.now())
    }
    let ix = null;

    function Xx() {
      return ix
    }

    function Ix() {
      return {
        ...hx
      }
    }
    Kx.j.subscribe("gameJoined", (() => {
      cx() && (hx.maxMs = 0, ix = {
        atJoin: Ix(),
        joinedMs: performance.now()
      })
    }))
  },
  38862: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Gx,
      f: () => bx,
      g: () => zx,
      k: () => ax,
      n: () => Wx
    });
    var rx = Ox(308),
      Kx = Ox(99);
    const hx = new(Ox(38441).c)(new URL(Ox.p + Ox.u(3), Ox.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var cx = Ox(1999),
      Jx = Ox(2567),
      tx = Ox(35819);
    const Sx = 1e4,
      Dx = 3e4;
    let ox = null,
      ix = null,
      Xx = null,
      Ix = !1,
      jx = 0;
    const Nx = new Map;
    let Ax = null;
    const fx = new Map,
      Tx = new Map;

    function ax(xx) {
      const Hx = new Promise(((Hx, Ox) => {
        const rx = new Image;
        rx.crossOrigin = "anonymous", rx.fetchPriority = "high", rx.onload = () => {
          Hx(rx)
        }, rx.onerror = () => {
          Ox(new Error(`A block icon's texture did not load: ${xx.slice(0,100)}`))
        }, rx.src = xx
      }));
      return (0, Jx.f)(Hx)
    }

    function Px(xx) {
      var Hx, Ox;
      Ix || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${xx}`), Ix = !0, null === (Hx = ox) || void 0 === Hx || Hx.terminate(), ox = null, ix = null, fx.clear(), Tx.clear();
      for (const rx of Nx.values()) rx(null);
      Nx.clear(), null === (Ox = Ax) || void 0 === Ox || Ox()
    }

    function zx() {
      return null !== ix
    }

    function Wx() {
      return (0, tx.k)(), Xx ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === rx.e.ios_icon_worker_v1 && (0, Kx.isWebKit)()) return;
        try {
          ox = await async function() {
            return await hx.ready(), hx.start()
          }()
        } catch (Jx) {
          return void Px(`did not start (${String(Jx)})`)
        }
        let xx = () => {};
        const Hx = new Promise((Hx => {
          xx = Hx
        }));
        ox.onmessage = Hx => {
          let {
            data: Ox
          } = Hx;
          if ("started" === Ox.type) ix = ox, (0, tx.n)(), xx();
          else if ("failed" === Ox.type) Px(`failed a draw (${Ox.message})`);
          else {
            var rx;
            const xx = Nx.get(Ox.id);
            xx && ((0, tx.s)(), xx(Ox.url), Nx.delete(Ox.id)), null === (rx = Ax) || void 0 === rx || rx()
          }
        }, ox.onerror = Hx => {
          Hx.preventDefault(), Px(`stopped (${Hx.message||"its script did not load or run"})`), xx()
        };
        const Ox = `did not start in ${Dx/1e3} s`;
        await (0, cx.j)(Hx, Dx, Ox).catch((() => {
          Px(Ox)
        }))
      }(), Xx
    }

    function Yx() {
      if (null !== Ax || 0 === Nx.size) return;
      const xx = new Promise((xx => {
          Ax = xx
        })),
        Hx = `did not answer in ${Sx/1e3} s`;
      (0, cx.j)(xx, Sx, Hx).then((() => {
        Ax = null, Yx()
      }), (() => {
        Ax = null, Px(Hx)
      }))
    }

    function Fx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      xx.postMessage(Hx, Ox)
    }

    function ux(xx, Hx, Ox, rx) {
      let Kx = Hx.get(Ox);
      return void 0 === Kx && (Kx = rx().then((async Hx => {
        let {
          image: Ox,
          request: rx
        } = Hx;
        try {
          const Hx = await createImageBitmap(Ox);
          Fx(xx, rx(Hx), [Hx])
        } catch (Kx) {
          Px(`could not take an image (${String(Kx)})`)
        }
      })), Kx.catch((() => {
        Hx.get(Ox) === Kx && Hx.delete(Ox)
      })), Hx.set(Ox, Kx)), Kx
    }
    async function dx(xx, Hx) {
      Wx();
      const Ox = ix;
      if (null === Ox) return null;
      if (await xx(Ox), ix !== Ox) return null;
      const rx = ++jx;
      return new Promise((xx => {
        Nx.set(rx, xx), Fx(Ox, Hx(rx)), Yx()
      }))
    }

    function Gx(xx, Hx, Ox) {
      return dx((Hx => Promise.all([xx.top, xx.left, xx.right].map((xx => function(xx, Hx) {
        return ux(xx, fx, Hx, (async () => ({
          image: await ax(Hx),
          request: xx => ({
            type: "texture",
            url: Hx,
            bitmap: xx
          })
        })))
      }(Hx, xx))))), (rx => ({
        type: "draw",
        id: rx,
        ...xx,
        size: Hx,
        outlineWidth: Ox
      })))
    }

    function bx(xx, Hx, Ox, rx) {
      return dx((Ox => function(xx, Hx, Ox) {
        return ux(xx, Tx, Hx, (async () => {
          const {
            texture: xx,
            ...rx
          } = await Ox();
          return {
            image: await ax(xx),
            request: xx => ({
              type: "model",
              name: Hx,
              bitmap: xx,
              geometry: rx
            })
          }
        }))
      }(Ox, xx, Hx)), (Hx => ({
        type: "drawModel",
        id: Hx,
        name: xx,
        size: Ox,
        outlineWidth: rx
      })))
    }
  },
  38871: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      blockModelIconModels: () => Xx,
      drawnBlockModelIconUrl: () => Ax,
      getBlockModelIconUrl: () => Nx,
      hasBlockModelIcon: () => ix
    });
    var rx = Ox(38862),
      Kx = Ox(35819),
      hx = Ox(38855);
    const cx = JSON.parse('{"67 Statue":["67"],"A Doe Through The Green":["_Deer Painting Bottom Left","_Deer Painting Bottom Right","_Deer Painting Top Left","_Deer Painting Top Right"],"Aspen Door":["Aspen Door","_Aspen Door Top"],"Auto Miner":["auto_miner_body","auto_miner_drill_back","auto_miner_drill_front","auto_miner_foot_back","auto_miner_foot_front"],"Bebek Bebek Bebek Statue":["bebek_bebek_bebek"],"Bin":["bin"],"Black Banner":["Black Banner","_Black Banner Flag"],"Black Bed":["Black Bed","_Black Bed Head"],"Black Carpet":["carpet_black_model"],"Black Strongbed":["Black Strongbed","_Black Strongbed Head"],"Black Torch":["torch_black"],"Black Wave":["wave_black"],"Blue Banner":["Blue Banner","_Blue Banner Flag"],"Blue Bed":["Blue Bed","_Blue Bed Head"],"Blue Carpet":["carpet_blue_model"],"Blue Strongbed":["Blue Strongbed","_Blue Strongbed Head"],"Blue Torch":["torch_blue"],"Blue Wave":["wave_blue"],"Bobino Musculino Statue":["bobino_musculino"],"Bobzilla Statue":["bobzilla"],"Boiling Pot":["boiling_pot"],"Bone Antlers":["bone_antlers_model"],"Brown Banner":["Brown Banner","_Brown Banner Flag"],"Brown Bed":["Brown Bed","_Brown Bed Head"],"Brown Carpet":["carpet_brown_model"],"Brown Strongbed":["Brown Strongbed","_Brown Strongbed Head"],"Brown Torch":["torch_brown"],"Brown Wave":["wave_brown"],"Brra Brra Pachim Statue":["brra_brra_pachim"],"Cannon":["cannon_barrel_back","cannon_barrel_front","cannon_bottom_back","cannon_bottom_front","cannon_top_back","cannon_top_front"],"Capitano Explovissimo Statue":["capitano_explovissimo"],"Cappuccino Ninjino Statue":["cappuccino_ninjino"],"Cedar Door":["Cedar Door","_Cedar Door Top"],"Cherry Door":["Cherry Door","_Cherry Door Top"],"Chili Pepper Plant":["chili_pepper_stage5_model"],"Chili Pepper Plant_stage1":["chili_pepper_stage1_model"],"Chili Pepper Plant_stage2":["chili_pepper_stage2_model"],"Chili Pepper Plant_stage3":["chili_pepper_stage3_model"],"Chili Pepper Plant_stage4":["chili_pepper_stage4_model"],"Chili Pepper Plant_stage5":["chili_pepper_stage5_model"],"Chimpanzano Bananano Statue":["chimpanzano_bananano"],"Chopping Board":["chopping_board"],"Coloured Wheel":["wheel"],"Coolant Pipe":["baf2_fluid_pipe_nz_pz"],"Crystal":["crystal"],"Cyan Banner":["Cyan Banner","_Cyan Banner Flag"],"Cyan Bed":["Cyan Bed","_Cyan Bed Head"],"Cyan Carpet":["carpet_cyan_model"],"Cyan Strongbed":["Cyan Strongbed","_Cyan Strongbed Head"],"Cyan Torch":["torch_cyan"],"Cyan Wave":["wave_cyan"],"Diamond Spikes":["Spikes_Diamond"],"Draugr Banner":["Draugr Banner","_Draugr Banner Flag"],"Dreaming Canine":["_Wolf Painting Bottom Left","_Wolf Painting Bottom Right","_Wolf Painting Top Left","_Wolf Painting Top Right"],"Duo Blocchino Statue":["2_block"],"Extractor Pipe":["extractor_pipe_straight_z"],"Filter Pipe":["filter_pipe_input_pz"],"Fluid Pipe":["baf2_fluid_pipe_nz_pz"],"Football":["football"],"Frying Pan":["frying_pan"],"Glowing Mushroom":["glowing_mushroom"],"Gold Antlers":["gold_antlers_model"],"Gold Spikes":["Spikes_Gold"],"Grant Wool":["_Sheep Painting Bottom Left","_Sheep Painting Bottom Right","_Sheep Painting Top Left","_Sheep Painting Top Right"],"Gray Banner":["Gray Banner","_Gray Banner Flag"],"Gray Bed":["Gray Bed","_Gray Bed Head"],"Gray Carpet":["carpet_gray_model"],"Gray Strongbed":["Gray Strongbed","_Gray Strongbed Head"],"Gray Torch":["torch_gray"],"Green Banner":["Green Banner","_Green Banner Flag"],"Green Bed":["Green Bed","_Green Bed Head"],"Green Carpet":["carpet_green_model"],"Green Strongbed":["Green Strongbed","_Green Strongbed Head"],"Green Torch":["torch_green"],"Green Wave":["wave_green"],"Grey Wave":["wave_grey"],"Hob Boiling":["hob_boiling"],"Hob Frying":["hob_frying"],"Hump Day":["_Camel Painting Bottom Left","_Camel Painting Bottom Right","_Camel Painting Top Left","_Camel Painting Top Right"],"Il Wizardini Del Porko Statue":["il_wizardini_del_porko"],"Iron Spikes":["Spikes_Iron"],"Job Application Statue":["job_application"],"John Beef Statue":["john_beef"],"Jump Pad":["jump_pad"],"Jungle Door":["Jungle Door","_Jungle Door Top"],"Kill Spikes":["Spikes_Kill"],"Kitchen Worktop":["kitchen_worktop"],"Landing Pad":["landing_pad"],"Lantern":["lantern"],"Light Blue Banner":["Light Blue Banner","_Light Blue Banner Flag"],"Light Blue Bed":["Light Blue Bed","_Light Blue Bed Head"],"Light Blue Carpet":["carpet_light_blue_model"],"Light Blue Strongbed":["Light Blue Strongbed","_Light Blue Strongbed Head"],"Light Blue Torch":["torch_light_blue"],"Light Blue Wave":["wave_light_blue"],"Light Gray Banner":["Light Gray Banner","_Light Gray Banner Flag"],"Light Gray Bed":["Light Gray Bed","_Light Gray Bed Head"],"Light Gray Carpet":["carpet_light_gray_model"],"Light Gray Strongbed":["Light Gray Strongbed","_Light Gray Strongbed Head"],"Light Gray Torch":["torch_light_gray"],"Light Grey Wave":["wave_light_grey"],"Lily Pad":["lily_pad_model"],"Lime Banner":["Lime Banner","_Lime Banner Flag"],"Lime Bed":["Lime Bed","_Lime Bed Head"],"Lime Carpet":["carpet_lime_model"],"Lime Strongbed":["Lime Strongbed","_Lime Strongbed Head"],"Lime Torch":["torch_lime"],"Lime Wave":["wave_lime"],"Lucchia Blocchi Statue":["lucchia_blocchi"],"Lunite Auto Miner":["auto_miner_lunite_body","auto_miner_lunite_drill_back","auto_miner_lunite_drill_front","auto_miner_lunite_foot_back","auto_miner_lunite_foot_front"],"Magenta Banner":["Magenta Banner","_Magenta Banner Flag"],"Magenta Bed":["Magenta Bed","_Magenta Bed Head"],"Magenta Carpet":["carpet_magenta_model"],"Magenta Strongbed":["Magenta Strongbed","_Magenta Strongbed Head"],"Magenta Torch":["torch_magenta"],"Magenta Wave":["wave_magenta"],"Mango Door":["Mango Door","_Mango Door Top"],"Maple Door":["Maple Door","_Maple Door Top"],"Merger Pipe":["merger_pipe_output_pz"],"Monsieur Bedwar Statue":["monsieur_bedwar"],"Noticeboard":["noticeboard_wall_single"],"Noticeboard Standing":["noticeboard_standing"],"Noticeboard Standing Bottom":["noticeboard_standing_bottom"],"Noticeboard Standing Bottom Left":["noticeboard_standing_bottom_left"],"Noticeboard Standing Bottom Right":["noticeboard_standing_bottom_right"],"Noticeboard Standing Left":["noticeboard_standing_left"],"Noticeboard Standing Leg":["noticeboard_standing_leg"],"Noticeboard Standing Right":["noticeboard_standing_right"],"Noticeboard Standing Top":["noticeboard_standing_top"],"Noticeboard Standing Top Left":["noticeboard_standing_top_left"],"Noticeboard Standing Top Right":["noticeboard_standing_top_right"],"Noticeboard Wall":["noticeboard_wall"],"Noticeboard Wall Bottom":["noticeboard_wall_bottom"],"Noticeboard Wall Bottom Left":["noticeboard_wall_bottom_left"],"Noticeboard Wall Bottom Right":["noticeboard_wall_bottom_right"],"Noticeboard Wall Left":["noticeboard_wall_left"],"Noticeboard Wall Right":["noticeboard_wall_right"],"Noticeboard Wall Top":["noticeboard_wall_top"],"Noticeboard Wall Top Left":["noticeboard_wall_top_left"],"Noticeboard Wall Top Right":["noticeboard_wall_top_right"],"Orange Banner":["Orange Banner","_Orange Banner Flag"],"Orange Bed":["Orange Bed","_Orange Bed Head"],"Orange Carpet":["carpet_orange_model"],"Orange Strongbed":["Orange Strongbed","_Orange Strongbed Head"],"Orange Torch":["torch_orange"],"Orange Wave":["wave_orange"],"Palm Door":["Palm Door","_Palm Door Top"],"Pear Door":["Pear Door","_Pear Door Top"],"Pine Door":["Pine Door","_Pine Door Top"],"Pink Banner":["Pink Banner","_Pink Banner Flag"],"Pink Bed":["Pink Bed","_Pink Bed Head"],"Pink Carpet":["carpet_pink_model"],"Pink Strongbed":["Pink Strongbed","_Pink Strongbed Head"],"Pink Torch":["torch_pink"],"Pink Wave":["wave_pink"],"Pipe":["pipe_straight_z"],"Plum Door":["Plum Door","_Plum Door Top"],"Purple Banner":["Purple Banner","_Purple Banner Flag"],"Purple Bed":["Purple Bed","_Purple Bed Head"],"Purple Carpet":["carpet_purple_model"],"Purple Strongbed":["Purple Strongbed","_Purple Strongbed Head"],"Purple Torch":["torch_purple"],"Purple Wave":["wave_purple"],"Rainbow Banner":["Rainbow Banner","_Rainbow Banner Flag"],"Red Banner":["Red Banner","_Red Banner Flag"],"Red Bed":["Red Bed","_Red Bed Head"],"Red Carpet":["carpet_red_model"],"Red Strongbed":["Red Strongbed","_Red Strongbed Head"],"Red Torch":["torch_red"],"Red Wave":["wave_red"],"Rocket Ship":["rocket_northeast_1","rocket_northwest_1","rocket_southeast_1","rocket_southwest_1"],"Rocket Ship S2":["rocket_northeast_1","rocket_northeast_2","rocket_northwest_1","rocket_northwest_2","rocket_southeast_1","rocket_southeast_2","rocket_southwest_1","rocket_southwest_2"],"Rocket Ship S3":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3"],"Rocket Ship S4":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4"],"Rocket Ship S5":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northeast_5","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_northwest_5","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southeast_5","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4","rocket_southwest_5"],"Skull Banner":["Skull Banner","_Skull Banner Flag"],"Slicing Board":["slicing_board"],"Slime Trail":["slime_trail"],"Small Black Pod":["Small Black Pod","_Small Black Pod Mid","_Small Black Pod Top"],"Small Blue Pod":["Small Blue Pod","_Small Blue Pod Mid","_Small Blue Pod Top"],"Small Brown Pod":["Small Brown Pod","_Small Brown Pod Mid","_Small Brown Pod Top"],"Small Cyan Pod":["Small Cyan Pod","_Small Cyan Pod Mid","_Small Cyan Pod Top"],"Small Gray Pod":["Small Gray Pod","_Small Gray Pod Mid","_Small Gray Pod Top"],"Small Green Pod":["Small Green Pod","_Small Green Pod Mid","_Small Green Pod Top"],"Small Light Blue Pod":["Small Light Blue Pod","_Small Light Blue Pod Mid","_Small Light Blue Pod Top"],"Small Light Gray Pod":["Small Light Gray Pod","_Small Light Gray Pod Mid","_Small Light Gray Pod Top"],"Small Lime Pod":["Small Lime Pod","_Small Lime Pod Mid","_Small Lime Pod Top"],"Small Magenta Pod":["Small Magenta Pod","_Small Magenta Pod Mid","_Small Magenta Pod Top"],"Small Orange Pod":["Small Orange Pod","_Small Orange Pod Mid","_Small Orange Pod Top"],"Small Pink Pod":["Small Pink Pod","_Small Pink Pod Mid","_Small Pink Pod Top"],"Small Purple Pod":["Small Purple Pod","_Small Purple Pod Mid","_Small Purple Pod Top"],"Small Red Pod":["Small Red Pod","_Small Red Pod Mid","_Small Red Pod Top"],"Small White Pod":["Small White Pod","_Small White Pod Mid","_Small White Pod Top"],"Small Yellow Pod":["Small Yellow Pod","_Small Yellow Pod Mid","_Small Yellow Pod Top"],"Spectral Door":["Spectral Door","_Spectral Door Top"],"Splitter Pipe":["splitter_pipe"],"Stampede":["_Cow Painting Bottom Left","_Cow Painting Bottom Right","_Cow Painting Top Left","_Cow Painting Top Right"],"Standing Noticeboard":["noticeboard_standing_single"],"Stone Spikes":["Spikes_Stone"],"Strong Jump Pad":["jump_pad_strong"],"Sunbathed Gallope":["_Horse Painting Bottom Left","_Horse Painting Bottom Right","_Horse Painting Top Left","_Horse Painting Top Right"],"Super Jump Pad":["jump_pad_super"],"Torch":["torch"],"Twirlina Cappucina Statue":["twirlina_cappucina"],"UFO":["ufo"],"Unforgotten Pig":["_Pig Painting Bottom Left","_Pig Painting Bottom Right","_Pig Painting Top Left","_Pig Painting Top Right"],"Vending Machine":["vending_machine_bottom","vending_machine_top"],"Weak Jump Pad":["jump_pad_weak"],"Whiskers":["_Wildcat Painting Bottom Left","_Wildcat Painting Bottom Right","_Wildcat Painting Top Left","_Wildcat Painting Top Right"],"White Banner":["White Banner","_White Banner Flag"],"White Bed":["White Bed","_White Bed Head"],"White Carpet":["carpet_white_model"],"White Strongbed":["White Strongbed","_White Strongbed Head"],"White Torch":["torch_white"],"White Wave":["wave_white"],"Wire":["wire_straight_z"],"Wood Spikes":["Spikes_Wood"],"Yellow Banner":["Yellow Banner","_Yellow Banner Flag"],"Yellow Bed":["Yellow Bed","_Yellow Bed Head"],"Yellow Carpet":["carpet_yellow_model"],"Yellow Strongbed":["Yellow Strongbed","_Yellow Strongbed Head"],"Yellow Torch":["torch_yellow"],"Yellow Wave":["wave_yellow"]}'),
      Jx = Ox(38875),
      tx = new Map(Jx.keys().filter((xx => xx.startsWith("./"))).map((xx => [xx.slice(2, -5), xx]))),
      Sx = new Map,
      Dx = new Map,
      ox = new Map;

    function ix(xx) {
      return tx.has(xx)
    }

    function Xx(xx) {
      var Hx;
      return null !== (Hx = cx[xx]) && void 0 !== Hx ? Hx : [xx]
    }

    function Ix(xx) {
      return Jx(tx.get(xx))
    }
    async function jx(xx, Hx, Ox) {
      const {
        data: rx,
        texture: cx
      } = await
      function(xx) {
        let Hx = Sx.get(xx);
        return Hx || (Hx = Ix(xx).then((async xx => {
          const Hx = new Image;
          return Hx.src = xx.texture, await Hx.decode(), (0, Kx.t)("modelMs", (() => {
            const Ox = document.createElement("canvas");
            Ox.width = Hx.width, Ox.height = Hx.height;
            const rx = Ox.getContext("2d", {
              willReadFrequently: !0
            });
            return rx.drawImage(Hx, 0, 0), {
              data: xx,
              texture: {
                width: Hx.width,
                height: Hx.height,
                pixels: rx.getImageData(0, 0, Hx.width, Hx.height).data
              }
            }
          }))
        })), Hx.catch((() => {
          Sx.delete(xx)
        })), Sx.set(xx, Hx)), Hx
      }(xx);
      return (0, Kx.r)(!0), (0, Kx.t)("modelMs", (() => {
        const xx = document.createElement("canvas");
        return xx.width = Hx, xx.height = Hx, xx.getContext("2d", {
          willReadFrequently: !0
        }).putImageData(new ImageData((0, hx.m)(rx, cx, Hx, Ox), Hx, Hx), 0, 0), xx.toDataURL()
      }))
    }

    function Nx(xx, Hx, Ox) {
      const Kx = `${Hx}|${Ox}|${xx}`;
      let hx = Dx.get(Kx);
      return hx || (hx = (0, rx.f)(xx, (() => Ix(xx)), Hx, Ox).then((rx => null !== rx && void 0 !== rx ? rx : jx(xx, Hx, Ox))), hx.then((Ox => {
        const rx = ox.get(xx);
        Ox && (void 0 === rx || rx.size < Hx) && ox.set(xx, {
          size: Hx,
          url: Ox
        })
      }), (() => {
        Dx.delete(Kx)
      })), Dx.set(Kx, hx)), hx
    }

    function Ax(xx) {
      var Hx, Ox;
      return null !== (Hx = null === (Ox = ox.get(xx)) || void 0 === Ox ? void 0 : Ox.url) && void 0 !== Hx ? Hx : null
    }
  },
  38855: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      f: () => tx,
      i: () => cx,
      k: () => ix,
      m: () => Sx
    });
    const rx = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Kx = .6,
      hx = {
        width: 2 * rx.across,
        height: 2 * rx.down + rx.up
      };

    function cx(xx, Hx) {
      const Ox = Hx > 0 ? Hx + 1 : 0,
        cx = xx * Kx - Hx / rx.across;
      return Math.max(0, Math.min(cx, (xx - 2 * Ox) / hx.height))
    }
    const Jx = [15, 15, 15],
      tx = {
        top: 1,
        left: .85,
        right: .7
      };

    function Sx(xx, Hx, Ox, rx) {
      const {
        vertices: Kx,
        uvs: Jx,
        indices: tx,
        shades: Sx
      } = xx, Dx = function(xx, Hx) {
        const Ox = cx(xx, Hx),
          rx = hx.width * Ox,
          Kx = hx.height * Ox;
        return {
          left: (xx - rx) / 2,
          top: (xx - Kx) / 2,
          width: rx,
          height: Kx
        }
      }(Ox, rx), ox = new Float32Array(Kx.length);
      for (let hx = 0; hx < Kx.length; hx += 3) ox[hx] = Dx.left + Kx[hx] * Dx.width, ox[hx + 1] = Dx.top + Kx[hx + 1] * Dx.height, ox[hx + 2] = Kx[hx + 2];
      const Xx = new Float32Array(Ox * Ox).fill(-1 / 0),
        Ix = new Uint8ClampedArray(Ox * Ox * 4),
        jx = 255 * xx.alphaCutoff;
      for (let hx = 0; hx < tx.length; hx += 3) {
        const [xx, rx, Kx] = [tx[hx], tx[hx + 1], tx[hx + 2]], [cx, Dx, ix] = [3 * xx, 3 * rx, 3 * Kx], [Nx, Ax, fx, Tx, ax, Px] = [ox[cx], ox[cx + 1], ox[Dx], ox[Dx + 1], ox[ix], ox[ix + 1]], zx = (fx - Nx) * (Px - Ax) - (ax - Nx) * (Tx - Ax);
        if (Math.abs(zx) < 1e-9) continue;
        const Wx = Sx[hx / 3],
          [Yx, Fx, ux, dx, Gx, bx] = [Jx[2 * xx], Jx[2 * xx + 1], Jx[2 * rx], Jx[2 * rx + 1], Jx[2 * Kx], Jx[2 * Kx + 1]],
          Mx = Math.max(0, Math.floor(Math.min(Nx, fx, ax))),
          Qx = Math.min(Ox - 1, Math.ceil(Math.max(Nx, fx, ax))),
          mx = Math.max(0, Math.floor(Math.min(Ax, Tx, Px))),
          sx = Math.min(Ox - 1, Math.ceil(Math.max(Ax, Tx, Px)));
        for (let hx = mx; hx <= sx; hx++)
          for (let xx = Mx; xx <= Qx; xx++) {
            const [rx, Kx] = [xx + .5, hx + .5], Jx = ((rx - Nx) * (Px - Ax) - (ax - Nx) * (Kx - Ax)) / zx, tx = ((fx - Nx) * (Kx - Ax) - (rx - Nx) * (Tx - Ax)) / zx, Sx = 1 - Jx - tx;
            if (Sx < 0 || Jx < 0 || tx < 0) continue;
            const Mx = Sx * ox[cx + 2] + Jx * ox[Dx + 2] + tx * ox[ix + 2],
              Qx = hx * Ox + xx;
            if (Mx <= Xx[Qx]) continue;
            const mx = Math.max(0, Math.min(Hx.width - 1, Math.floor((Sx * Yx + Jx * ux + tx * Gx) * Hx.width))),
              sx = 4 * (Math.max(0, Math.min(Hx.height - 1, Math.floor((Sx * Fx + Jx * dx + tx * bx) * Hx.height))) * Hx.width + mx);
            Hx.pixels[sx + 3] < jx || (Xx[Qx] = Mx, Ix[4 * Qx] = Hx.pixels[sx] * Wx, Ix[4 * Qx + 1] = Hx.pixels[sx + 1] * Wx, Ix[4 * Qx + 2] = Hx.pixels[sx + 2] * Wx, Ix[4 * Qx + 3] = 255)
          }
      }
      return ix(Ix, Ox, rx), Ix
    }
    let Dx = NaN,
      ox = new Int32Array(0);

    function ix(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hx => 0 !== xx[4 * Hx + 3];
      const Kx = new Uint8Array(Hx * Hx);
      for (let Jx = 0; Jx < Hx * Hx; Jx++) Kx[Jx] = rx(Jx) ? 1 : 0;
      const hx = (xx, Ox) => xx >= 0 && Ox >= 0 && xx < Hx && Ox < Hx && 0 === Kx[Ox * Hx + xx],
        cx = new Float32Array(Hx * Hx).fill(1 / 0),
        tx = function(xx) {
          if (xx !== Dx) {
            const Hx = Math.ceil(xx + 1),
              Ox = [];
            for (let rx = -Hx; rx <= Hx; rx++)
              for (let Kx = -Hx; Kx <= Hx; Kx++) {
                const Hx = Kx * Kx + rx * rx;
                Hx > 0 && Hx < (xx + 1) ** 2 && Ox.push(Kx, rx, Hx)
              }
            Dx = xx, ox = Int32Array.from(Ox)
          }
          return ox
        }(Ox);
      for (let Jx = 0; Jx < Hx; Jx++)
        for (let xx = 0; xx < Hx; xx++) {
          if (1 === Kx[Jx * Hx + xx] && (hx(xx - 1, Jx) || hx(xx + 1, Jx) || hx(xx, Jx - 1) || hx(xx, Jx + 1)))
            for (let Ox = 0; Ox < tx.length; Ox += 3) {
              const rx = xx + tx[Ox],
                Kx = Jx + tx[Ox + 1];
              if (rx >= 0 && Kx >= 0 && rx < Hx && Kx < Hx) {
                const xx = Kx * Hx + rx;
                cx[xx] = Math.min(cx[xx], tx[Ox + 2])
              }
            }
        }
      for (let Sx = 0; Sx < Hx * Hx; Sx++) 1 !== Kx[Sx] && cx[Sx] !== 1 / 0 && (xx.set(Jx, 4 * Sx), xx[4 * Sx + 3] = Math.round(255 * Math.min(1, Ox + 1 - Math.sqrt(cx[Sx]))))
    }
  },
  38441: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    const rx = {
      wait: function(xx) {
        return new Promise((Hx => {
          setTimeout(Hx, xx)
        }))
      },
      stallMs: 2e4
    };
    class Kx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx;
        this.url = xx, this.options = Hx, this.timing = Ox, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
      }
      ready() {
        if (null === this.fetched) {
          const xx = new AbortController;
          this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Hx => (this.fetchAbort === xx && (this.fetchAbort = null), Hx)))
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
        for (let Hx = 0;; Hx++) {
          const Ox = new URL(this.url);
          if (Hx > 0 && Ox.searchParams.set("cache-bust", `${Date.now()}-${Hx}`), await this.fetchWhole(Ox, xx)) return this.scriptUrl = Ox, !0;
          if (Hx >= 3 || xx.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Hx), xx.aborted) return !1
        }
      }
      async fetchWhole(xx, Hx) {
        const Ox = new AbortController;
        let rx;
        const Kx = () => {
            clearTimeout(rx), rx = setTimeout((() => {
              Ox.abort()
            }), this.timing.stallMs)
          },
          hx = () => {
            Ox.abort()
          };
        Hx.addEventListener("abort", hx, {
          once: !0
        }), Kx();
        try {
          var cx;
          const Hx = await fetch(xx, {
            signal: Ox.signal
          });
          if (!Hx.ok) return !1;
          const rx = null === (cx = Hx.body) || void 0 === cx ? void 0 : cx.getReader();
          if (!rx) return !1;
          for (;;) {
            const {
              done: xx
            } = await rx.read();
            if (xx) return !0;
            Kx()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(rx), Hx.removeEventListener("abort", hx)
        }
      }
    }
  },
  38875: (xx, Hx, Ox) => {
    var rx = {
      "./67 Statue.json": [52981, 317],
      "./A Doe Through The Green.json": [52987, 318],
      "./Artisan Bench.json": [52991, 319],
      "./Aspen Door.json": [52999, 320],
      "./Aspen Item Pedestal.json": [53005, 321],
      "./Aspen Ladder.json": [53011, 322],
      "./Aspen Trapdoor.json": [53014, 323],
      "./Auto Miner.json": [53021, 324],
      "./Bebek Bebek Bebek Statue.json": [53027, 325],
      "./Bin.json": [53031, 326],
      "./Black Banner.json": [53040, 327],
      "./Black Bed.json": [53047, 328],
      "./Black Carpet.json": [53053, 329],
      "./Black Directional Arrow.json": [53057, 330],
      "./Black Strongbed.json": [53063, 331],
      "./Black Torch.json": [53071, 332],
      "./Black Wave.json": [53077, 333],
      "./Blue Banner.json": [53080, 334],
      "./Blue Bed.json": [53088, 335],
      "./Blue Carpet.json": [53092, 336],
      "./Blue Directional Arrow.json": [53094, 337],
      "./Blue Strongbed.json": [53102, 338],
      "./Blue Torch.json": [53107, 339],
      "./Blue Wave.json": [53114, 340],
      "./Board.json": [53121, 341],
      "./Bobino Musculino Statue.json": [53130, 342],
      "./Bobzilla Statue.json": [53136, 343],
      "./Boiling Pot.json": [53144, 344],
      "./Bone Antlers.json": [53150, 345],
      "./Brown Banner.json": [53154, 346],
      "./Brown Bed.json": [53163, 347],
      "./Brown Carpet.json": [53165, 348],
      "./Brown Directional Arrow.json": [53169, 349],
      "./Brown Strongbed.json": [53174, 350],
      "./Brown Torch.json": [53182, 351],
      "./Brown Wave.json": [53188, 352],
      "./Brra Brra Pachim Statue.json": [53191, 353],
      "./Cannon.json": [53193, 354],
      "./Capitano Explovissimo Statue.json": [53200, 355],
      "./Cappuccino Ninjino Statue.json": [53204, 356],
      "./Cedar Door.json": [53212, 357],
      "./Cedar Item Pedestal.json": [53219, 358],
      "./Cedar Ladder.json": [53224, 359],
      "./Cedar Trapdoor.json": [53232, 360],
      "./Cherry Door.json": [53234, 361],
      "./Cherry Item Pedestal.json": [53242, 362],
      "./Cherry Ladder.json": [53245, 363],
      "./Cherry Trapdoor.json": [53247, 364],
      "./Chili Pepper Plant.json": [53255, 365],
      "./Chili Pepper Plant_stage1.json": [53264, 366],
      "./Chili Pepper Plant_stage2.json": [53266, 367],
      "./Chili Pepper Plant_stage3.json": [53270, 368],
      "./Chili Pepper Plant_stage4.json": [53273, 369],
      "./Chili Pepper Plant_stage5.json": [53279, 370],
      "./Chimpanzano Bananano Statue.json": [53285, 371],
      "./Chopping Board.json": [53289, 372],
      "./Coloured Wheel.json": [53294, 373],
      "./Coolant Pipe.json": [53301, 374],
      "./Crystal.json": [53304, 375],
      "./Cyan Banner.json": [53313, 376],
      "./Cyan Bed.json": [53321, 377],
      "./Cyan Carpet.json": [53327, 378],
      "./Cyan Directional Arrow.json": [53332, 379],
      "./Cyan Strongbed.json": [53338, 380],
      "./Cyan Torch.json": [53347, 381],
      "./Cyan Wave.json": [53356, 382],
      "./Dangling Rope.json": [53363, 383],
      "./Dangling Vine.json": [53366, 384],
      "./Diamond Enchanting Table.json": [53372, 385],
      "./Diamond Spikes.json": [53376, 386],
      "./Diamond Trophy.json": [53379, 387],
      "./Draugr Banner.json": [53388, 388],
      "./Dreaming Canine.json": [53397, 389],
      "./Duo Blocchino Statue.json": [53406, 390],
      "./Extractor Pipe.json": [53410, 391],
      "./Fat Brown Mushroom.json": [53413, 392],
      "./Fat Red Mushroom.json": [53417, 393],
      "./Filter Pipe.json": [53419, 394],
      "./Fluid Pipe.json": [53427, 395],
      "./Football.json": [53434, 396],
      "./Frying Pan.json": [53443, 397],
      "./Furnace.json": [53449, 398],
      "./Glowing Mushroom.json": [53457, 399],
      "./Gold Antlers.json": [53464, 400],
      "./Gold Enchanting Table.json": [53467, 401],
      "./Gold Spikes.json": [53474, 402],
      "./Gold Trophy.json": [53477, 403],
      "./Grant Wool.json": [53483, 404],
      "./Gray Banner.json": [53491, 405],
      "./Gray Bed.json": [53499, 406],
      "./Gray Carpet.json": [53506, 407],
      "./Gray Strongbed.json": [53510, 408],
      "./Gray Torch.json": [53516, 409],
      "./Green Banner.json": [53524, 410],
      "./Green Bed.json": [53526, 411],
      "./Green Carpet.json": [53529, 412],
      "./Green Directional Arrow.json": [53534, 413],
      "./Green Strongbed.json": [53539, 414],
      "./Green Torch.json": [53543, 415],
      "./Green Wave.json": [53547, 416],
      "./Grey Directional Arrow.json": [53551, 417],
      "./Grey Wave.json": [53556, 418],
      "./Hob Boiling.json": [53561, 419],
      "./Hob Frying.json": [53568, 420],
      "./Hump Day.json": [53572, 421],
      "./Il Wizardini Del Porko Statue.json": [53580, 422],
      "./Iron Enchanting Table.json": [53583, 423],
      "./Iron Ladder.json": [53590, 424],
      "./Iron Spikes.json": [53597, 425],
      "./Iron Trophy.json": [53604, 426],
      "./Job Application Statue.json": [53607, 427],
      "./John Beef Statue.json": [53611, 428],
      "./Jump Pad.json": [53619, 429],
      "./Jungle Door.json": [53624, 430],
      "./Jungle Item Pedestal.json": [53627, 431],
      "./Jungle Ladder.json": [53635, 432],
      "./Jungle Trapdoor.json": [53641, 433],
      "./Kill Spikes.json": [53645, 434],
      "./Kitchen Worktop.json": [53651, 435],
      "./Landing Pad.json": [53654, 436],
      "./Lantern.json": [53659, 437],
      "./Leaf Bed.json": [53667, 438],
      "./Light Blue Banner.json": [53672, 439],
      "./Light Blue Bed.json": [53674, 440],
      "./Light Blue Carpet.json": [53680, 441],
      "./Light Blue Directional Arrow.json": [53689, 442],
      "./Light Blue Strongbed.json": [53695, 443],
      "./Light Blue Torch.json": [53701, 444],
      "./Light Blue Wave.json": [53707, 445],
      "./Light Gray Banner.json": [53712, 446],
      "./Light Gray Bed.json": [53714, 447],
      "./Light Gray Carpet.json": [53722, 448],
      "./Light Gray Strongbed.json": [53730, 449],
      "./Light Gray Torch.json": [53736, 450],
      "./Light Grey Directional Arrow.json": [53738, 451],
      "./Light Grey Wave.json": [53743, 452],
      "./Lily Pad.json": [53748, 453],
      "./Lime Banner.json": [53750, 454],
      "./Lime Bed.json": [53755, 455],
      "./Lime Carpet.json": [53758, 456],
      "./Lime Directional Arrow.json": [53766, 457],
      "./Lime Strongbed.json": [53772, 458],
      "./Lime Torch.json": [53775, 459],
      "./Lime Wave.json": [53782, 460],
      "./Lucchia Blocchi Statue.json": [53786, 461],
      "./Lunite Auto Miner.json": [53790, 462],
      "./Magenta Banner.json": [53794, 463],
      "./Magenta Bed.json": [53800, 464],
      "./Magenta Carpet.json": [53802, 465],
      "./Magenta Directional Arrow.json": [53806, 466],
      "./Magenta Strongbed.json": [53815, 467],
      "./Magenta Torch.json": [53817, 468],
      "./Magenta Wave.json": [53823, 469],
      "./Mango Door.json": [53825, 470],
      "./Mango Item Pedestal.json": [53833, 471],
      "./Mango Ladder.json": [53836, 472],
      "./Mango Trapdoor.json": [53840, 473],
      "./Maple Door.json": [53845, 474],
      "./Maple Ladder.json": [53849, 475],
      "./Maple Trapdoor.json": [53858, 476],
      "./Merger Pipe.json": [53862, 477],
      "./Monsieur Bedwar Statue.json": [53864, 478],
      "./Moonstone Trophy.json": [53873, 479],
      "./Noticeboard Standing Bottom Left.json": [53879, 480],
      "./Noticeboard Standing Bottom Right.json": [53884, 481],
      "./Noticeboard Standing Bottom.json": [53891, 482],
      "./Noticeboard Standing Left.json": [53893, 483],
      "./Noticeboard Standing Leg.json": [53902, 484],
      "./Noticeboard Standing Right.json": [53910, 485],
      "./Noticeboard Standing Top Left.json": [53915, 486],
      "./Noticeboard Standing Top Right.json": [53918, 487],
      "./Noticeboard Standing Top.json": [53927, 488],
      "./Noticeboard Standing.json": [53929, 489],
      "./Noticeboard Wall Bottom Left.json": [53935, 490],
      "./Noticeboard Wall Bottom Right.json": [53937, 491],
      "./Noticeboard Wall Bottom.json": [53945, 492],
      "./Noticeboard Wall Left.json": [53951, 493],
      "./Noticeboard Wall Right.json": [53955, 494],
      "./Noticeboard Wall Top Left.json": [53962, 495],
      "./Noticeboard Wall Top Right.json": [53964, 496],
      "./Noticeboard Wall Top.json": [53967, 497],
      "./Noticeboard Wall.json": [53974, 498],
      "./Noticeboard.json": [53976, 499],
      "./Nova Trophy.json": [53983, 500],
      "./Orange Banner.json": [53990, 501],
      "./Orange Bed.json": [53992, 502],
      "./Orange Carpet.json": [53998, 503],
      "./Orange Directional Arrow.json": [54001, 504],
      "./Orange Strongbed.json": [54008, 505],
      "./Orange Torch.json": [54013, 506],
      "./Orange Wave.json": [54015, 507],
      "./Palm Door.json": [54017, 508],
      "./Palm Item Pedestal.json": [54019, 509],
      "./Palm Ladder.json": [54027, 510],
      "./Palm Trapdoor.json": [54030, 511],
      "./Pear Door.json": [54036, 512],
      "./Pear Item Pedestal.json": [54041, 513],
      "./Pear Ladder.json": [54048, 514],
      "./Pear Trapdoor.json": [54057, 515],
      "./Pine Door.json": [54061, 516],
      "./Pine Item Pedestal.json": [54069, 517],
      "./Pine Ladder.json": [54077, 518],
      "./Pine Trapdoor.json": [54081, 519],
      "./Pink Banner.json": [54090, 520],
      "./Pink Bed.json": [54096, 521],
      "./Pink Carpet.json": [54104, 522],
      "./Pink Directional Arrow.json": [54107, 523],
      "./Pink Strongbed.json": [54110, 524],
      "./Pink Torch.json": [54115, 525],
      "./Pink Wave.json": [54118, 526],
      "./Pipe.json": [54125, 527],
      "./Plum Door.json": [54130, 528],
      "./Plum Item Pedestal.json": [54133, 529],
      "./Plum Ladder.json": [54135, 530],
      "./Plum Trapdoor.json": [54140, 531],
      "./Potion Table.json": [54144, 532],
      "./Purple Banner.json": [54147, 533],
      "./Purple Bed.json": [54156, 534],
      "./Purple Carpet.json": [54163, 535],
      "./Purple Directional Arrow.json": [54170, 536],
      "./Purple Strongbed.json": [54177, 537],
      "./Purple Torch.json": [54185, 538],
      "./Purple Wave.json": [54189, 539],
      "./Rainbow Banner.json": [54197, 540],
      "./Red Banner.json": [54205, 541],
      "./Red Bed.json": [54212, 542],
      "./Red Carpet.json": [54220, 543],
      "./Red Directional Arrow.json": [54222, 544],
      "./Red Strongbed.json": [54225, 545],
      "./Red Torch.json": [54234, 546],
      "./Red Wave.json": [54241, 547],
      "./Rocket Ship S2.json": [54243, 548],
      "./Rocket Ship S3.json": [54247, 549],
      "./Rocket Ship S4.json": [54250, 550],
      "./Rocket Ship S5.json": [54259, 551],
      "./Rocket Ship.json": [54262, 552],
      "./Salvaging Table.json": [54270, 553],
      "./Showcase.json": [54278, 554],
      "./Skull Banner.json": [54282, 555],
      "./Slicing Board.json": [54288, 556],
      "./Slime Trail.json": [54290, 557],
      "./Small Black Pod.json": [54298, 558],
      "./Small Blue Pod.json": [54305, 559],
      "./Small Brown Pod.json": [54309, 560],
      "./Small Cyan Pod.json": [54313, 561],
      "./Small Gray Pod.json": [54317, 562],
      "./Small Green Pod.json": [54325, 563],
      "./Small Light Blue Pod.json": [54334, 564],
      "./Small Light Gray Pod.json": [54340, 565],
      "./Small Lime Pod.json": [54346, 566],
      "./Small Magenta Pod.json": [54351, 567],
      "./Small Orange Pod.json": [54360, 568],
      "./Small Pink Pod.json": [54368, 569],
      "./Small Purple Pod.json": [54374, 570],
      "./Small Red Pod.json": [54382, 571],
      "./Small White Pod.json": [54390, 572],
      "./Small Yellow Pod.json": [54392, 573],
      "./Spectral Door.json": [54396, 574],
      "./Spectral Item Pedestal.json": [54403, 575],
      "./Spectral Ladder.json": [54405, 576],
      "./Spectral Trapdoor.json": [54407, 577],
      "./Splitter Pipe.json": [54415, 578],
      "./Stampede.json": [54418, 579],
      "./Standing Noticeboard.json": [54425, 580],
      "./Stone Enchanting Table.json": [54431, 581],
      "./Stone Spikes.json": [54438, 582],
      "./Stone Trophy.json": [54444, 583],
      "./Strong Jump Pad.json": [54450, 584],
      "./Sunbathed Gallope.json": [54459, 585],
      "./Super Jump Pad.json": [54462, 586],
      "./Timed Spike Bomb Block.json": [54470, 587],
      "./Torch.json": [54473, 588],
      "./Twirlina Cappucina Statue.json": [54476, 589],
      "./UFO.json": [54479, 590],
      "./Unforgotten Pig.json": [54485, 591],
      "./Vending Machine.json": [54491, 592],
      "./Vines.json": [54497, 593],
      "./Weak Jump Pad.json": [54503, 594],
      "./Whiskers.json": [54511, 595],
      "./White Banner.json": [54513, 596],
      "./White Bed.json": [54522, 597],
      "./White Carpet.json": [54525, 598],
      "./White Directional Arrow.json": [54532, 599],
      "./White Strongbed.json": [54541, 600],
      "./White Torch.json": [54547, 601],
      "./White Wave.json": [54552, 602],
      "./Wire.json": [54559, 603],
      "./Wood Enchanting Table.json": [54565, 604],
      "./Wood Spikes.json": [54567, 605],
      "./Wood Trophy.json": [54570, 606],
      "./Workbench.json": [54579, 607],
      "./Yellow Banner.json": [54587, 608],
      "./Yellow Bed.json": [54593, 609],
      "./Yellow Carpet.json": [54598, 610],
      "./Yellow Directional Arrow.json": [54606, 611],
      "./Yellow Strongbed.json": [54615, 612],
      "./Yellow Torch.json": [54620, 613],
      "./Yellow Wave.json": [54624, 614]
    };

    function Kx(xx) {
      if (!Ox.o(rx, xx)) return Promise.resolve().then((() => {
        var Hx = new Error("Cannot find module '" + xx + "'");
        throw Hx.code = "MODULE_NOT_FOUND", Hx
      }));
      var Hx = rx[xx],
        Kx = Hx[0];
      return Ox.e(Hx[1]).then((() => Ox(Kx)))
    }
    Kx.keys = () => Object.keys(rx), Kx.id = 38875, xx.exports = Kx
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);