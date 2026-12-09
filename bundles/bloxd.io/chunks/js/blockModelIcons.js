export const id = 4;
export const ids = [4];
export const modules = {
  36941: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => we,
      f: () => Ae,
      j: () => oe,
      l: () => Ke,
      n: () => Ye,
      q: () => re,
      u: () => ne
    });
    var le = je(4462),
      Me = je(28);
    const ae = {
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

    function Re() {
      return (0, le.v)("frame")
    }

    function ne(ee, Qe) {
      if (!Re()) return Qe();
      const je = performance.now();
      try {
        return Qe()
      } finally {
        const Qe = performance.now() - je;
        ae[ee] += Qe, ae.maxMs = Math.max(ae.maxMs, Qe)
      }
    }

    function Ye(ee) {
      Re() && (ee ? ae.modelPageDraws++ : ae.pageDraws++)
    }

    function re() {
      Re() && ae.workerDraws++
    }

    function oe() {
      Re() && ae.workerAskedMs < 0 && (ae.workerAskedMs = performance.now())
    }

    function Ke() {
      Re() && ae.workerStartedMs < 0 && (ae.workerStartedMs = performance.now())
    }
    let ie = null;

    function Ae() {
      return ie
    }

    function we() {
      return {
        ...ae
      }
    }
    Me.i.subscribe("gameJoined", (() => {
      Re() && (ae.maxMs = 0, ie = {
        atJoin: we(),
        joinedMs: performance.now()
      })
    }))
  },
  40078: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Be,
      g: () => ze,
      h: () => Se,
      k: () => ce,
      m: () => he
    });
    var le = je(918),
      Me = je(117);
    const ae = new(je(39426).e)(new URL(je.p + je.u(3), je.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Re = je(1162),
      ne = je(2733),
      Ye = je(36941);
    const re = 1e4,
      oe = 3e4;
    let Ke = null,
      ie = null,
      Ae = null,
      we = !1,
      fe = 0;
    const Ne = new Map;
    let Pe = null;
    const me = new Map,
      pe = new Map;

    function ce(ee) {
      const Qe = new Promise(((Qe, je) => {
        const le = new Image;
        le.crossOrigin = "anonymous", le.fetchPriority = "high", le.onload = () => {
          Qe(le)
        }, le.onerror = () => {
          je(new Error(`A block icon's texture did not load: ${ee.slice(0,100)}`))
        }, le.src = ee
      }));
      return (0, ne.d)(Qe)
    }

    function ve(ee) {
      var Qe, je;
      we || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${ee}`), we = !0, null === (Qe = Ke) || void 0 === Qe || Qe.terminate(), Ke = null, ie = null, me.clear(), pe.clear();
      for (const le of Ne.values()) le(null);
      Ne.clear(), null === (je = Pe) || void 0 === je || je()
    }

    function Se() {
      return null !== ie
    }

    function he() {
      return (0, Ye.j)(), Ae ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === le.e.ios_icon_worker_v1 && (0, Me.isWebKit)()) return;
        try {
          Ke = await async function() {
            return await ae.ready(), ae.start()
          }()
        } catch (ne) {
          return void ve(`did not start (${String(ne)})`)
        }
        let ee = () => {};
        const Qe = new Promise((Qe => {
          ee = Qe
        }));
        Ke.onmessage = Qe => {
          let {
            data: je
          } = Qe;
          if ("started" === je.type) ie = Ke, (0, Ye.l)(), ee();
          else if ("failed" === je.type) ve(`failed a draw (${je.message})`);
          else {
            var le;
            const ee = Ne.get(je.id);
            ee && ((0, Ye.q)(), ee(je.url), Ne.delete(je.id)), null === (le = Pe) || void 0 === le || le()
          }
        }, Ke.onerror = Qe => {
          Qe.preventDefault(), ve(`stopped (${Qe.message||"its script did not load or run"})`), ee()
        };
        const je = `did not start in ${oe/1e3} s`;
        await (0, Re.i)(Qe, oe, je).catch((() => {
          ve(je)
        }))
      }(), Ae
    }

    function Ge() {
      if (null !== Pe || 0 === Ne.size) return;
      const ee = new Promise((ee => {
          Pe = ee
        })),
        Qe = `did not answer in ${re/1e3} s`;
      (0, Re.i)(ee, re, Qe).then((() => {
        Pe = null, Ge()
      }), (() => {
        Pe = null, ve(Qe)
      }))
    }

    function Fe(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      ee.postMessage(Qe, je)
    }

    function ge(ee, Qe, je, le) {
      let Me = Qe.get(je);
      return void 0 === Me && (Me = le().then((async Qe => {
        let {
          image: je,
          request: le
        } = Qe;
        try {
          const Qe = await createImageBitmap(je);
          Fe(ee, le(Qe), [Qe])
        } catch (Me) {
          ve(`could not take an image (${String(Me)})`)
        }
      })), Me.catch((() => {
        Qe.get(je) === Me && Qe.delete(je)
      })), Qe.set(je, Me)), Me
    }
    async function te(ee, Qe) {
      he();
      const je = ie;
      if (null === je) return null;
      if (await ee(je), ie !== je) return null;
      const le = ++fe;
      return new Promise((ee => {
        Ne.set(le, ee), Fe(je, Qe(le)), Ge()
      }))
    }

    function Be(ee, Qe, je) {
      return te((Qe => Promise.all([ee.top, ee.left, ee.right].map((ee => function(ee, Qe) {
        return ge(ee, me, Qe, (async () => ({
          image: await ce(Qe),
          request: ee => ({
            type: "texture",
            url: Qe,
            bitmap: ee
          })
        })))
      }(Qe, ee))))), (le => ({
        type: "draw",
        id: le,
        ...ee,
        size: Qe,
        outlineWidth: je
      })))
    }

    function ze(ee, Qe, je, le) {
      return te((je => function(ee, Qe, je) {
        return ge(ee, pe, Qe, (async () => {
          const {
            texture: ee,
            ...le
          } = await je();
          return {
            image: await ce(ee),
            request: ee => ({
              type: "model",
              name: Qe,
              bitmap: ee,
              geometry: le
            })
          }
        }))
      }(je, ee, Qe)), (Qe => ({
        type: "drawModel",
        id: Qe,
        name: ee,
        size: je,
        outlineWidth: le
      })))
    }
  },
  40083: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      blockModelIconModels: () => Ae,
      drawnBlockModelIconUrl: () => Pe,
      getBlockModelIconUrl: () => Ne,
      hasBlockModelIcon: () => ie
    });
    var le = je(40078),
      Me = je(36941),
      ae = je(40070);
    const Re = JSON.parse('{"67 Statue":["67"],"A Doe Through The Green":["_Deer Painting Bottom Left","_Deer Painting Bottom Right","_Deer Painting Top Left","_Deer Painting Top Right"],"Aspen Door":["Aspen Door","_Aspen Door Top"],"Auto Miner":["auto_miner_body","auto_miner_drill_back","auto_miner_drill_front","auto_miner_foot_back","auto_miner_foot_front"],"Bebek Bebek Bebek Statue":["bebek_bebek_bebek"],"Bin":["bin"],"Black Banner":["Black Banner","_Black Banner Flag"],"Black Bed":["Black Bed","_Black Bed Head"],"Black Carpet":["carpet_black_model"],"Black Strongbed":["Black Strongbed","_Black Strongbed Head"],"Black Torch":["torch_black"],"Black Wave":["wave_black"],"Blue Banner":["Blue Banner","_Blue Banner Flag"],"Blue Bed":["Blue Bed","_Blue Bed Head"],"Blue Carpet":["carpet_blue_model"],"Blue Strongbed":["Blue Strongbed","_Blue Strongbed Head"],"Blue Torch":["torch_blue"],"Blue Wave":["wave_blue"],"Bobino Musculino Statue":["bobino_musculino"],"Bobzilla Statue":["bobzilla"],"Boiling Pot":["boiling_pot"],"Bone Antlers":["bone_antlers_model"],"Brown Banner":["Brown Banner","_Brown Banner Flag"],"Brown Bed":["Brown Bed","_Brown Bed Head"],"Brown Carpet":["carpet_brown_model"],"Brown Strongbed":["Brown Strongbed","_Brown Strongbed Head"],"Brown Torch":["torch_brown"],"Brown Wave":["wave_brown"],"Brra Brra Pachim Statue":["brra_brra_pachim"],"Cannon":["cannon_barrel_back","cannon_barrel_front","cannon_bottom_back","cannon_bottom_front","cannon_top_back","cannon_top_front"],"Capitano Explovissimo Statue":["capitano_explovissimo"],"Cappuccino Ninjino Statue":["cappuccino_ninjino"],"Cedar Door":["Cedar Door","_Cedar Door Top"],"Cherry Door":["Cherry Door","_Cherry Door Top"],"Chili Pepper Plant":["chili_pepper_stage5_model"],"Chili Pepper Plant_stage1":["chili_pepper_stage1_model"],"Chili Pepper Plant_stage2":["chili_pepper_stage2_model"],"Chili Pepper Plant_stage3":["chili_pepper_stage3_model"],"Chili Pepper Plant_stage4":["chili_pepper_stage4_model"],"Chili Pepper Plant_stage5":["chili_pepper_stage5_model"],"Chimpanzano Bananano Statue":["chimpanzano_bananano"],"Chopping Board":["chopping_board"],"Coloured Wheel":["wheel"],"Coolant Pipe":["baf2_fluid_pipe_nz_pz"],"Crystal":["crystal"],"Cyan Banner":["Cyan Banner","_Cyan Banner Flag"],"Cyan Bed":["Cyan Bed","_Cyan Bed Head"],"Cyan Carpet":["carpet_cyan_model"],"Cyan Strongbed":["Cyan Strongbed","_Cyan Strongbed Head"],"Cyan Torch":["torch_cyan"],"Cyan Wave":["wave_cyan"],"Diamond Spikes":["Spikes_Diamond"],"Draugr Banner":["Draugr Banner","_Draugr Banner Flag"],"Dreaming Canine":["_Wolf Painting Bottom Left","_Wolf Painting Bottom Right","_Wolf Painting Top Left","_Wolf Painting Top Right"],"Duo Blocchino Statue":["2_block"],"Extractor Pipe":["extractor_pipe_straight_z"],"Filter Pipe":["filter_pipe_input_pz"],"Fluid Pipe":["baf2_fluid_pipe_nz_pz"],"Football":["football"],"Frying Pan":["frying_pan"],"Glowing Mushroom":["glowing_mushroom"],"Gold Antlers":["gold_antlers_model"],"Gold Spikes":["Spikes_Gold"],"Grant Wool":["_Sheep Painting Bottom Left","_Sheep Painting Bottom Right","_Sheep Painting Top Left","_Sheep Painting Top Right"],"Gray Banner":["Gray Banner","_Gray Banner Flag"],"Gray Bed":["Gray Bed","_Gray Bed Head"],"Gray Carpet":["carpet_gray_model"],"Gray Strongbed":["Gray Strongbed","_Gray Strongbed Head"],"Gray Torch":["torch_gray"],"Green Banner":["Green Banner","_Green Banner Flag"],"Green Bed":["Green Bed","_Green Bed Head"],"Green Carpet":["carpet_green_model"],"Green Strongbed":["Green Strongbed","_Green Strongbed Head"],"Green Torch":["torch_green"],"Green Wave":["wave_green"],"Grey Wave":["wave_grey"],"Hob Boiling":["hob_boiling"],"Hob Frying":["hob_frying"],"Hump Day":["_Camel Painting Bottom Left","_Camel Painting Bottom Right","_Camel Painting Top Left","_Camel Painting Top Right"],"Il Wizardini Del Porko Statue":["il_wizardini_del_porko"],"Iron Spikes":["Spikes_Iron"],"Job Application Statue":["job_application"],"John Beef Statue":["john_beef"],"Jump Pad":["jump_pad"],"Jungle Door":["Jungle Door","_Jungle Door Top"],"Kill Spikes":["Spikes_Kill"],"Kitchen Worktop":["kitchen_worktop"],"Landing Pad":["landing_pad"],"Lantern":["lantern"],"Light Blue Banner":["Light Blue Banner","_Light Blue Banner Flag"],"Light Blue Bed":["Light Blue Bed","_Light Blue Bed Head"],"Light Blue Carpet":["carpet_light_blue_model"],"Light Blue Strongbed":["Light Blue Strongbed","_Light Blue Strongbed Head"],"Light Blue Torch":["torch_light_blue"],"Light Blue Wave":["wave_light_blue"],"Light Gray Banner":["Light Gray Banner","_Light Gray Banner Flag"],"Light Gray Bed":["Light Gray Bed","_Light Gray Bed Head"],"Light Gray Carpet":["carpet_light_gray_model"],"Light Gray Strongbed":["Light Gray Strongbed","_Light Gray Strongbed Head"],"Light Gray Torch":["torch_light_gray"],"Light Grey Wave":["wave_light_grey"],"Lily Pad":["lily_pad_model"],"Lime Banner":["Lime Banner","_Lime Banner Flag"],"Lime Bed":["Lime Bed","_Lime Bed Head"],"Lime Carpet":["carpet_lime_model"],"Lime Strongbed":["Lime Strongbed","_Lime Strongbed Head"],"Lime Torch":["torch_lime"],"Lime Wave":["wave_lime"],"Lucchia Blocchi Statue":["lucchia_blocchi"],"Lunite Auto Miner":["auto_miner_lunite_body","auto_miner_lunite_drill_back","auto_miner_lunite_drill_front","auto_miner_lunite_foot_back","auto_miner_lunite_foot_front"],"Magenta Banner":["Magenta Banner","_Magenta Banner Flag"],"Magenta Bed":["Magenta Bed","_Magenta Bed Head"],"Magenta Carpet":["carpet_magenta_model"],"Magenta Strongbed":["Magenta Strongbed","_Magenta Strongbed Head"],"Magenta Torch":["torch_magenta"],"Magenta Wave":["wave_magenta"],"Mango Door":["Mango Door","_Mango Door Top"],"Maple Door":["Maple Door","_Maple Door Top"],"Merger Pipe":["merger_pipe_output_pz"],"Monsieur Bedwar Statue":["monsieur_bedwar"],"Noticeboard":["noticeboard_wall_single"],"Noticeboard Standing":["noticeboard_standing"],"Noticeboard Standing Bottom":["noticeboard_standing_bottom"],"Noticeboard Standing Bottom Left":["noticeboard_standing_bottom_left"],"Noticeboard Standing Bottom Right":["noticeboard_standing_bottom_right"],"Noticeboard Standing Left":["noticeboard_standing_left"],"Noticeboard Standing Leg":["noticeboard_standing_leg"],"Noticeboard Standing Right":["noticeboard_standing_right"],"Noticeboard Standing Top":["noticeboard_standing_top"],"Noticeboard Standing Top Left":["noticeboard_standing_top_left"],"Noticeboard Standing Top Right":["noticeboard_standing_top_right"],"Noticeboard Wall":["noticeboard_wall"],"Noticeboard Wall Bottom":["noticeboard_wall_bottom"],"Noticeboard Wall Bottom Left":["noticeboard_wall_bottom_left"],"Noticeboard Wall Bottom Right":["noticeboard_wall_bottom_right"],"Noticeboard Wall Left":["noticeboard_wall_left"],"Noticeboard Wall Right":["noticeboard_wall_right"],"Noticeboard Wall Top":["noticeboard_wall_top"],"Noticeboard Wall Top Left":["noticeboard_wall_top_left"],"Noticeboard Wall Top Right":["noticeboard_wall_top_right"],"Orange Banner":["Orange Banner","_Orange Banner Flag"],"Orange Bed":["Orange Bed","_Orange Bed Head"],"Orange Carpet":["carpet_orange_model"],"Orange Strongbed":["Orange Strongbed","_Orange Strongbed Head"],"Orange Torch":["torch_orange"],"Orange Wave":["wave_orange"],"Palm Door":["Palm Door","_Palm Door Top"],"Pear Door":["Pear Door","_Pear Door Top"],"Pine Door":["Pine Door","_Pine Door Top"],"Pink Banner":["Pink Banner","_Pink Banner Flag"],"Pink Bed":["Pink Bed","_Pink Bed Head"],"Pink Carpet":["carpet_pink_model"],"Pink Strongbed":["Pink Strongbed","_Pink Strongbed Head"],"Pink Torch":["torch_pink"],"Pink Wave":["wave_pink"],"Pipe":["pipe_straight_z"],"Plum Door":["Plum Door","_Plum Door Top"],"Purple Banner":["Purple Banner","_Purple Banner Flag"],"Purple Bed":["Purple Bed","_Purple Bed Head"],"Purple Carpet":["carpet_purple_model"],"Purple Strongbed":["Purple Strongbed","_Purple Strongbed Head"],"Purple Torch":["torch_purple"],"Purple Wave":["wave_purple"],"Rainbow Banner":["Rainbow Banner","_Rainbow Banner Flag"],"Red Banner":["Red Banner","_Red Banner Flag"],"Red Bed":["Red Bed","_Red Bed Head"],"Red Carpet":["carpet_red_model"],"Red Strongbed":["Red Strongbed","_Red Strongbed Head"],"Red Torch":["torch_red"],"Red Wave":["wave_red"],"Rocket Ship":["rocket_northeast_1","rocket_northwest_1","rocket_southeast_1","rocket_southwest_1"],"Rocket Ship S2":["rocket_northeast_1","rocket_northeast_2","rocket_northwest_1","rocket_northwest_2","rocket_southeast_1","rocket_southeast_2","rocket_southwest_1","rocket_southwest_2"],"Rocket Ship S3":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3"],"Rocket Ship S4":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4"],"Rocket Ship S5":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northeast_5","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_northwest_5","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southeast_5","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4","rocket_southwest_5"],"Skull Banner":["Skull Banner","_Skull Banner Flag"],"Slicing Board":["slicing_board"],"Slime Trail":["slime_trail"],"Small Black Pod":["Small Black Pod","_Small Black Pod Mid","_Small Black Pod Top"],"Small Blue Pod":["Small Blue Pod","_Small Blue Pod Mid","_Small Blue Pod Top"],"Small Brown Pod":["Small Brown Pod","_Small Brown Pod Mid","_Small Brown Pod Top"],"Small Cyan Pod":["Small Cyan Pod","_Small Cyan Pod Mid","_Small Cyan Pod Top"],"Small Gray Pod":["Small Gray Pod","_Small Gray Pod Mid","_Small Gray Pod Top"],"Small Green Pod":["Small Green Pod","_Small Green Pod Mid","_Small Green Pod Top"],"Small Light Blue Pod":["Small Light Blue Pod","_Small Light Blue Pod Mid","_Small Light Blue Pod Top"],"Small Light Gray Pod":["Small Light Gray Pod","_Small Light Gray Pod Mid","_Small Light Gray Pod Top"],"Small Lime Pod":["Small Lime Pod","_Small Lime Pod Mid","_Small Lime Pod Top"],"Small Magenta Pod":["Small Magenta Pod","_Small Magenta Pod Mid","_Small Magenta Pod Top"],"Small Orange Pod":["Small Orange Pod","_Small Orange Pod Mid","_Small Orange Pod Top"],"Small Pink Pod":["Small Pink Pod","_Small Pink Pod Mid","_Small Pink Pod Top"],"Small Purple Pod":["Small Purple Pod","_Small Purple Pod Mid","_Small Purple Pod Top"],"Small Red Pod":["Small Red Pod","_Small Red Pod Mid","_Small Red Pod Top"],"Small White Pod":["Small White Pod","_Small White Pod Mid","_Small White Pod Top"],"Small Yellow Pod":["Small Yellow Pod","_Small Yellow Pod Mid","_Small Yellow Pod Top"],"Spectral Door":["Spectral Door","_Spectral Door Top"],"Splitter Pipe":["splitter_pipe"],"Stampede":["_Cow Painting Bottom Left","_Cow Painting Bottom Right","_Cow Painting Top Left","_Cow Painting Top Right"],"Standing Noticeboard":["noticeboard_standing_single"],"Stone Spikes":["Spikes_Stone"],"Strong Jump Pad":["jump_pad_strong"],"Sunbathed Gallope":["_Horse Painting Bottom Left","_Horse Painting Bottom Right","_Horse Painting Top Left","_Horse Painting Top Right"],"Super Jump Pad":["jump_pad_super"],"Torch":["torch"],"Twirlina Cappucina Statue":["twirlina_cappucina"],"UFO":["ufo"],"Unforgotten Pig":["_Pig Painting Bottom Left","_Pig Painting Bottom Right","_Pig Painting Top Left","_Pig Painting Top Right"],"Vending Machine":["vending_machine_bottom","vending_machine_top"],"Weak Jump Pad":["jump_pad_weak"],"Whiskers":["_Wildcat Painting Bottom Left","_Wildcat Painting Bottom Right","_Wildcat Painting Top Left","_Wildcat Painting Top Right"],"White Banner":["White Banner","_White Banner Flag"],"White Bed":["White Bed","_White Bed Head"],"White Carpet":["carpet_white_model"],"White Strongbed":["White Strongbed","_White Strongbed Head"],"White Torch":["torch_white"],"White Wave":["wave_white"],"Wire":["wire_straight_z"],"Wood Spikes":["Spikes_Wood"],"Yellow Banner":["Yellow Banner","_Yellow Banner Flag"],"Yellow Bed":["Yellow Bed","_Yellow Bed Head"],"Yellow Carpet":["carpet_yellow_model"],"Yellow Strongbed":["Yellow Strongbed","_Yellow Strongbed Head"],"Yellow Torch":["torch_yellow"],"Yellow Wave":["wave_yellow"]}'),
      ne = je(40090),
      Ye = new Map(ne.keys().filter((ee => ee.startsWith("./"))).map((ee => [ee.slice(2, -5), ee]))),
      re = new Map,
      oe = new Map,
      Ke = new Map;

    function ie(ee) {
      return Ye.has(ee)
    }

    function Ae(ee) {
      var Qe;
      return null !== (Qe = Re[ee]) && void 0 !== Qe ? Qe : [ee]
    }

    function we(ee) {
      return ne(Ye.get(ee))
    }
    async function fe(ee, Qe, je) {
      const {
        data: le,
        texture: Re
      } = await
      function(ee) {
        let Qe = re.get(ee);
        return Qe || (Qe = we(ee).then((async ee => {
          const Qe = new Image;
          return Qe.src = ee.texture, await Qe.decode(), (0, Me.u)("modelMs", (() => {
            const je = document.createElement("canvas");
            je.width = Qe.width, je.height = Qe.height;
            const le = je.getContext("2d", {
              willReadFrequently: !0
            });
            return le.drawImage(Qe, 0, 0), {
              data: ee,
              texture: {
                width: Qe.width,
                height: Qe.height,
                pixels: le.getImageData(0, 0, Qe.width, Qe.height).data
              }
            }
          }))
        })), Qe.catch((() => {
          re.delete(ee)
        })), re.set(ee, Qe)), Qe
      }(ee);
      return (0, Me.n)(!0), (0, Me.u)("modelMs", (() => {
        const ee = document.createElement("canvas");
        return ee.width = Qe, ee.height = Qe, ee.getContext("2d", {
          willReadFrequently: !0
        }).putImageData(new ImageData((0, ae.m)(le, Re, Qe, je), Qe, Qe), 0, 0), ee.toDataURL()
      }))
    }

    function Ne(ee, Qe, je) {
      const Me = `${Qe}|${je}|${ee}`;
      let ae = oe.get(Me);
      return ae || (ae = (0, le.g)(ee, (() => we(ee)), Qe, je).then((le => null !== le && void 0 !== le ? le : fe(ee, Qe, je))), ae.then((je => {
        const le = Ke.get(ee);
        je && (void 0 === le || le.size < Qe) && Ke.set(ee, {
          size: Qe,
          url: je
        })
      }), (() => {
        oe.delete(Me)
      })), oe.set(Me, ae)), ae
    }

    function Pe(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = Ke.get(ee)) || void 0 === je ? void 0 : je.url) && void 0 !== Qe ? Qe : null
    }
  },
  40070: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      d: () => Ye,
      h: () => Re,
      j: () => ie,
      m: () => re
    });
    const le = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      Me = .6,
      ae = {
        width: 2 * le.across,
        height: 2 * le.down + le.up
      };

    function Re(ee, Qe) {
      const je = Qe > 0 ? Qe + 1 : 0,
        Re = ee * Me - Qe / le.across;
      return Math.max(0, Math.min(Re, (ee - 2 * je) / ae.height))
    }
    const ne = [15, 15, 15],
      Ye = {
        top: 1,
        left: .85,
        right: .7
      };

    function re(ee, Qe, je, le) {
      const {
        vertices: Me,
        uvs: ne,
        indices: Ye,
        shades: re
      } = ee, oe = function(ee, Qe) {
        const je = Re(ee, Qe),
          le = ae.width * je,
          Me = ae.height * je;
        return {
          left: (ee - le) / 2,
          top: (ee - Me) / 2,
          width: le,
          height: Me
        }
      }(je, le), Ke = new Float32Array(Me.length);
      for (let ae = 0; ae < Me.length; ae += 3) Ke[ae] = oe.left + Me[ae] * oe.width, Ke[ae + 1] = oe.top + Me[ae + 1] * oe.height, Ke[ae + 2] = Me[ae + 2];
      const Ae = new Float32Array(je * je).fill(-1 / 0),
        we = new Uint8ClampedArray(je * je * 4),
        fe = 255 * ee.alphaCutoff;
      for (let ae = 0; ae < Ye.length; ae += 3) {
        const [ee, le, Me] = [Ye[ae], Ye[ae + 1], Ye[ae + 2]], [Re, oe, ie] = [3 * ee, 3 * le, 3 * Me], [Ne, Pe, me, pe, ce, ve] = [Ke[Re], Ke[Re + 1], Ke[oe], Ke[oe + 1], Ke[ie], Ke[ie + 1]], Se = (me - Ne) * (ve - Pe) - (ce - Ne) * (pe - Pe);
        if (Math.abs(Se) < 1e-9) continue;
        const he = re[ae / 3],
          [Ge, Fe, ge, te, Be, ze] = [ne[2 * ee], ne[2 * ee + 1], ne[2 * le], ne[2 * le + 1], ne[2 * Me], ne[2 * Me + 1]],
          Le = Math.max(0, Math.floor(Math.min(Ne, me, ce))),
          Te = Math.min(je - 1, Math.ceil(Math.max(Ne, me, ce))),
          Ue = Math.max(0, Math.floor(Math.min(Pe, pe, ve))),
          qe = Math.min(je - 1, Math.ceil(Math.max(Pe, pe, ve)));
        for (let ae = Ue; ae <= qe; ae++)
          for (let ee = Le; ee <= Te; ee++) {
            const [le, Me] = [ee + .5, ae + .5], ne = ((le - Ne) * (ve - Pe) - (ce - Ne) * (Me - Pe)) / Se, Ye = ((me - Ne) * (Me - Pe) - (le - Ne) * (pe - Pe)) / Se, re = 1 - ne - Ye;
            if (re < 0 || ne < 0 || Ye < 0) continue;
            const Le = re * Ke[Re + 2] + ne * Ke[oe + 2] + Ye * Ke[ie + 2],
              Te = ae * je + ee;
            if (Le <= Ae[Te]) continue;
            const Ue = Math.max(0, Math.min(Qe.width - 1, Math.floor((re * Ge + ne * ge + Ye * Be) * Qe.width))),
              qe = 4 * (Math.max(0, Math.min(Qe.height - 1, Math.floor((re * Fe + ne * te + Ye * ze) * Qe.height))) * Qe.width + Ue);
            Qe.pixels[qe + 3] < fe || (Ae[Te] = Le, we[4 * Te] = Qe.pixels[qe] * he, we[4 * Te + 1] = Qe.pixels[qe + 1] * he, we[4 * Te + 2] = Qe.pixels[qe + 2] * he, we[4 * Te + 3] = 255)
          }
      }
      return ie(we, je, le), we
    }
    let oe = NaN,
      Ke = new Int32Array(0);

    function ie(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qe => 0 !== ee[4 * Qe + 3];
      const Me = new Uint8Array(Qe * Qe);
      for (let ne = 0; ne < Qe * Qe; ne++) Me[ne] = le(ne) ? 1 : 0;
      const ae = (ee, je) => ee >= 0 && je >= 0 && ee < Qe && je < Qe && 0 === Me[je * Qe + ee],
        Re = new Float32Array(Qe * Qe).fill(1 / 0),
        Ye = function(ee) {
          if (ee !== oe) {
            const Qe = Math.ceil(ee + 1),
              je = [];
            for (let le = -Qe; le <= Qe; le++)
              for (let Me = -Qe; Me <= Qe; Me++) {
                const Qe = Me * Me + le * le;
                Qe > 0 && Qe < (ee + 1) ** 2 && je.push(Me, le, Qe)
              }
            oe = ee, Ke = Int32Array.from(je)
          }
          return Ke
        }(je);
      for (let ne = 0; ne < Qe; ne++)
        for (let ee = 0; ee < Qe; ee++) {
          if (1 === Me[ne * Qe + ee] && (ae(ee - 1, ne) || ae(ee + 1, ne) || ae(ee, ne - 1) || ae(ee, ne + 1)))
            for (let je = 0; je < Ye.length; je += 3) {
              const le = ee + Ye[je],
                Me = ne + Ye[je + 1];
              if (le >= 0 && Me >= 0 && le < Qe && Me < Qe) {
                const ee = Me * Qe + le;
                Re[ee] = Math.min(Re[ee], Ye[je + 2])
              }
            }
        }
      for (let re = 0; re < Qe * Qe; re++) 1 !== Me[re] && Re[re] !== 1 / 0 && (ee.set(ne, 4 * re), ee[4 * re + 3] = Math.round(255 * Math.min(1, je + 1 - Math.sqrt(Re[re]))))
    }
  },
  39426: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    const le = {
      wait: function(ee) {
        return new Promise((Qe => {
          setTimeout(Qe, ee)
        }))
      },
      stallMs: 2e4
    };
    class Me {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : le;
        this.url = ee, this.options = Qe, this.timing = je, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
      }
      ready() {
        if (null === this.fetched) {
          const ee = new AbortController;
          this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Qe => (this.fetchAbort === ee && (this.fetchAbort = null), Qe)))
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
      async fetchWithRetries(ee) {
        for (let Qe = 0;; Qe++) {
          const je = new URL(this.url);
          if (Qe > 0 && je.searchParams.set("cache-bust", `${Date.now()}-${Qe}`), await this.fetchWhole(je, ee)) return this.scriptUrl = je, !0;
          if (Qe >= 3 || ee.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** Qe), ee.aborted) return !1
        }
      }
      async fetchWhole(ee, Qe) {
        const je = new AbortController;
        let le;
        const Me = () => {
            clearTimeout(le), le = setTimeout((() => {
              je.abort()
            }), this.timing.stallMs)
          },
          ae = () => {
            je.abort()
          };
        Qe.addEventListener("abort", ae, {
          once: !0
        }), Me();
        try {
          var Re;
          const Qe = await fetch(ee, {
            signal: je.signal
          });
          if (!Qe.ok) return !1;
          const le = null === (Re = Qe.body) || void 0 === Re ? void 0 : Re.getReader();
          if (!le) return !1;
          for (;;) {
            const {
              done: ee
            } = await le.read();
            if (ee) return !0;
            Me()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(le), Qe.removeEventListener("abort", ae)
        }
      }
    }
  },
  40090: (ee, Qe, je) => {
    var le = {
      "./67 Statue.json": [55245, 352],
      "./A Doe Through The Green.json": [55250, 353],
      "./Artisan Bench.json": [55254, 354],
      "./Aspen Door.json": [55257, 355],
      "./Aspen Item Pedestal.json": [55263, 356],
      "./Aspen Ladder.json": [55270, 357],
      "./Aspen Trapdoor.json": [55272, 358],
      "./Auto Miner.json": [55281, 359],
      "./Bebek Bebek Bebek Statue.json": [55285, 360],
      "./Bin.json": [55287, 361],
      "./Black Banner.json": [55295, 362],
      "./Black Bed.json": [55300, 363],
      "./Black Carpet.json": [55304, 364],
      "./Black Directional Arrow.json": [55306, 365],
      "./Black Strongbed.json": [55313, 366],
      "./Black Torch.json": [55318, 367],
      "./Black Wave.json": [55325, 368],
      "./Blue Banner.json": [55328, 369],
      "./Blue Bed.json": [55333, 370],
      "./Blue Carpet.json": [55339, 371],
      "./Blue Directional Arrow.json": [55342, 372],
      "./Blue Present.json": [55351, 373],
      "./Blue Strongbed.json": [55354, 374],
      "./Blue Torch.json": [55361, 375],
      "./Blue Wave.json": [55365, 376],
      "./Board.json": [55370, 377],
      "./Bobino Musculino Statue.json": [55377, 378],
      "./Bobzilla Statue.json": [55379, 379],
      "./Boiling Pot.json": [55382, 380],
      "./Bone Antlers.json": [55385, 381],
      "./Brown Banner.json": [55393, 382],
      "./Brown Bed.json": [55402, 383],
      "./Brown Carpet.json": [55410, 384],
      "./Brown Directional Arrow.json": [55419, 385],
      "./Brown Strongbed.json": [55427, 386],
      "./Brown Torch.json": [55432, 387],
      "./Brown Wave.json": [55439, 388],
      "./Brra Brra Pachim Statue.json": [55447, 389],
      "./Cannon.json": [55456, 390],
      "./Capitano Explovissimo Statue.json": [55465, 391],
      "./Cappuccino Ninjino Statue.json": [55469, 392],
      "./Cedar Door.json": [55471, 393],
      "./Cedar Item Pedestal.json": [55479, 394],
      "./Cedar Ladder.json": [55485, 395],
      "./Cedar Trapdoor.json": [55494, 396],
      "./Cherry Door.json": [55498, 397],
      "./Cherry Item Pedestal.json": [55500, 398],
      "./Cherry Ladder.json": [55506, 399],
      "./Cherry Trapdoor.json": [55508, 400],
      "./Chili Pepper Plant.json": [55511, 401],
      "./Chili Pepper Plant_stage1.json": [55518, 402],
      "./Chili Pepper Plant_stage2.json": [55527, 403],
      "./Chili Pepper Plant_stage3.json": [55534, 404],
      "./Chili Pepper Plant_stage4.json": [55538, 405],
      "./Chili Pepper Plant_stage5.json": [55541, 406],
      "./Chimpanzano Bananano Statue.json": [55543, 407],
      "./Chopping Board.json": [55550, 408],
      "./Coloured Wheel.json": [55559, 409],
      "./Coolant Pipe.json": [55566, 410],
      "./Crystal.json": [55568, 411],
      "./Cyan Banner.json": [55573, 412],
      "./Cyan Bed.json": [55582, 413],
      "./Cyan Carpet.json": [55584, 414],
      "./Cyan Directional Arrow.json": [55591, 415],
      "./Cyan Strongbed.json": [55595, 416],
      "./Cyan Torch.json": [55601, 417],
      "./Cyan Wave.json": [55603, 418],
      "./Dangling Rope.json": [55610, 419],
      "./Dangling Vine.json": [55619, 420],
      "./Diamond Enchanting Table.json": [55624, 421],
      "./Diamond Spikes.json": [55631, 422],
      "./Diamond Trophy.json": [55634, 423],
      "./Draugr Banner.json": [55640, 424],
      "./Dreaming Canine.json": [55645, 425],
      "./Duo Blocchino Statue.json": [55647, 426],
      "./Extractor Pipe.json": [55651, 427],
      "./Fat Brown Mushroom.json": [55654, 428],
      "./Fat Red Mushroom.json": [55662, 429],
      "./Filter Pipe.json": [55665, 430],
      "./Fluid Pipe.json": [55673, 431],
      "./Football.json": [55677, 432],
      "./Frying Pan.json": [55680, 433],
      "./Furnace.json": [55685, 434],
      "./Glowing Mushroom.json": [55693, 435],
      "./Gold Antlers.json": [55695, 436],
      "./Gold Enchanting Table.json": [55703, 437],
      "./Gold Spikes.json": [55711, 438],
      "./Gold Trophy.json": [55720, 439],
      "./Grant Wool.json": [55722, 440],
      "./Gray Banner.json": [55728, 441],
      "./Gray Bed.json": [55735, 442],
      "./Gray Carpet.json": [55738, 443],
      "./Gray Strongbed.json": [55742, 444],
      "./Gray Torch.json": [55749, 445],
      "./Green Banner.json": [55751, 446],
      "./Green Bed.json": [55758, 447],
      "./Green Carpet.json": [55760, 448],
      "./Green Directional Arrow.json": [55766, 449],
      "./Green Present.json": [55769, 450],
      "./Green Strongbed.json": [55772, 451],
      "./Green Torch.json": [55780, 452],
      "./Green Wave.json": [55785, 453],
      "./Grey Directional Arrow.json": [55792, 454],
      "./Grey Wave.json": [55797, 455],
      "./Hob Boiling.json": [55801, 456],
      "./Hob Frying.json": [55808, 457],
      "./Hump Day.json": [55810, 458],
      "./Il Wizardini Del Porko Statue.json": [55812, 459],
      "./Iron Enchanting Table.json": [55815, 460],
      "./Iron Ladder.json": [55824, 461],
      "./Iron Spikes.json": [55826, 462],
      "./Iron Trophy.json": [55834, 463],
      "./Job Application Statue.json": [55840, 464],
      "./John Beef Statue.json": [55845, 465],
      "./Jump Pad.json": [55854, 466],
      "./Jungle Door.json": [55861, 467],
      "./Jungle Item Pedestal.json": [55868, 468],
      "./Jungle Ladder.json": [55875, 469],
      "./Jungle Trapdoor.json": [55881, 470],
      "./Kill Spikes.json": [55889, 471],
      "./Kitchen Worktop.json": [55897, 472],
      "./Landing Pad.json": [55906, 473],
      "./Lantern.json": [55910, 474],
      "./Leaf Bed.json": [55918, 475],
      "./Light Blue Banner.json": [55925, 476],
      "./Light Blue Bed.json": [55927, 477],
      "./Light Blue Carpet.json": [55930, 478],
      "./Light Blue Directional Arrow.json": [55935, 479],
      "./Light Blue Strongbed.json": [55939, 480],
      "./Light Blue Torch.json": [55948, 481],
      "./Light Blue Wave.json": [55955, 482],
      "./Light Gray Banner.json": [55963, 483],
      "./Light Gray Bed.json": [55967, 484],
      "./Light Gray Carpet.json": [55972, 485],
      "./Light Gray Strongbed.json": [55981, 486],
      "./Light Gray Torch.json": [55990, 487],
      "./Light Grey Directional Arrow.json": [55997, 488],
      "./Light Grey Wave.json": [56e3, 489],
      "./Lily Pad.json": [56003, 490],
      "./Lime Banner.json": [56012, 491],
      "./Lime Bed.json": [56015, 492],
      "./Lime Carpet.json": [56022, 493],
      "./Lime Directional Arrow.json": [56028, 494],
      "./Lime Strongbed.json": [56030, 495],
      "./Lime Torch.json": [56038, 496],
      "./Lime Wave.json": [56043, 497],
      "./Lucchia Blocchi Statue.json": [56052, 498],
      "./Lunite Auto Miner.json": [56061, 499],
      "./Magenta Banner.json": [56065, 500],
      "./Magenta Bed.json": [56070, 501],
      "./Magenta Carpet.json": [56076, 502],
      "./Magenta Directional Arrow.json": [56079, 503],
      "./Magenta Strongbed.json": [56081, 504],
      "./Magenta Torch.json": [56089, 505],
      "./Magenta Wave.json": [56096, 506],
      "./Mango Door.json": [56100, 507],
      "./Mango Item Pedestal.json": [56106, 508],
      "./Mango Ladder.json": [56111, 509],
      "./Mango Trapdoor.json": [56115, 510],
      "./Maple Door.json": [56120, 511],
      "./Maple Ladder.json": [56127, 512],
      "./Maple Trapdoor.json": [56135, 513],
      "./Merger Pipe.json": [56139, 514],
      "./Monsieur Bedwar Statue.json": [56148, 515],
      "./Moonstone Trophy.json": [56151, 516],
      "./Noticeboard Standing Bottom Left.json": [56160, 517],
      "./Noticeboard Standing Bottom Right.json": [56168, 518],
      "./Noticeboard Standing Bottom.json": [56174, 519],
      "./Noticeboard Standing Left.json": [56177, 520],
      "./Noticeboard Standing Leg.json": [56185, 521],
      "./Noticeboard Standing Right.json": [56191, 522],
      "./Noticeboard Standing Top Left.json": [56199, 523],
      "./Noticeboard Standing Top Right.json": [56206, 524],
      "./Noticeboard Standing Top.json": [56212, 525],
      "./Noticeboard Standing.json": [56219, 526],
      "./Noticeboard Wall Bottom Left.json": [56228, 527],
      "./Noticeboard Wall Bottom Right.json": [56231, 528],
      "./Noticeboard Wall Bottom.json": [56239, 529],
      "./Noticeboard Wall Left.json": [56241, 530],
      "./Noticeboard Wall Right.json": [56250, 531],
      "./Noticeboard Wall Top Left.json": [56257, 532],
      "./Noticeboard Wall Top Right.json": [56259, 533],
      "./Noticeboard Wall Top.json": [56263, 534],
      "./Noticeboard Wall.json": [56272, 535],
      "./Noticeboard.json": [56280, 536],
      "./Nova Trophy.json": [56282, 537],
      "./Orange Banner.json": [56291, 538],
      "./Orange Bed.json": [56298, 539],
      "./Orange Carpet.json": [56303, 540],
      "./Orange Directional Arrow.json": [56309, 541],
      "./Orange Strongbed.json": [56317, 542],
      "./Orange Torch.json": [56319, 543],
      "./Orange Wave.json": [56324, 544],
      "./Palm Door.json": [56330, 545],
      "./Palm Item Pedestal.json": [56335, 546],
      "./Palm Ladder.json": [56343, 547],
      "./Palm Trapdoor.json": [56348, 548],
      "./Pear Door.json": [56357, 549],
      "./Pear Item Pedestal.json": [56361, 550],
      "./Pear Ladder.json": [56365, 551],
      "./Pear Trapdoor.json": [56367, 552],
      "./Pine Door.json": [56373, 553],
      "./Pine Item Pedestal.json": [56376, 554],
      "./Pine Ladder.json": [56379, 555],
      "./Pine Trapdoor.json": [56382, 556],
      "./Pink Banner.json": [56386, 557],
      "./Pink Bed.json": [56389, 558],
      "./Pink Carpet.json": [56398, 559],
      "./Pink Directional Arrow.json": [56406, 560],
      "./Pink Strongbed.json": [56409, 561],
      "./Pink Torch.json": [56412, 562],
      "./Pink Wave.json": [56418, 563],
      "./Pipe.json": [56421, 564],
      "./Plum Door.json": [56425, 565],
      "./Plum Item Pedestal.json": [56431, 566],
      "./Plum Ladder.json": [56433, 567],
      "./Plum Trapdoor.json": [56436, 568],
      "./Potion Table.json": [56438, 569],
      "./Purple Banner.json": [56440, 570],
      "./Purple Bed.json": [56447, 571],
      "./Purple Carpet.json": [56453, 572],
      "./Purple Directional Arrow.json": [56459, 573],
      "./Purple Strongbed.json": [56462, 574],
      "./Purple Torch.json": [56470, 575],
      "./Purple Wave.json": [56472, 576],
      "./Rainbow Banner.json": [56476, 577],
      "./Red Banner.json": [56483, 578],
      "./Red Bed.json": [56488, 579],
      "./Red Carpet.json": [56490, 580],
      "./Red Directional Arrow.json": [56494, 581],
      "./Red Present.json": [56501, 582],
      "./Red Strongbed.json": [56507, 583],
      "./Red Torch.json": [56514, 584],
      "./Red Wave.json": [56520, 585],
      "./Rocket Ship S2.json": [56522, 586],
      "./Rocket Ship S3.json": [56531, 587],
      "./Rocket Ship S4.json": [56537, 588],
      "./Rocket Ship S5.json": [56541, 589],
      "./Rocket Ship.json": [56544, 590],
      "./Salvaging Table.json": [56547, 591],
      "./Showcase.json": [56554, 592],
      "./Skull Banner.json": [56560, 593],
      "./Slicing Board.json": [56565, 594],
      "./Slime Trail.json": [56567, 595],
      "./Small Black Pod.json": [56571, 596],
      "./Small Blue Pod.json": [56574, 597],
      "./Small Brown Pod.json": [56577, 598],
      "./Small Cyan Pod.json": [56585, 599],
      "./Small Gray Pod.json": [56593, 600],
      "./Small Green Pod.json": [56598, 601],
      "./Small Light Blue Pod.json": [56603, 602],
      "./Small Light Gray Pod.json": [56611, 603],
      "./Small Lime Pod.json": [56613, 604],
      "./Small Magenta Pod.json": [56615, 605],
      "./Small Orange Pod.json": [56624, 606],
      "./Small Pink Pod.json": [56631, 607],
      "./Small Purple Pod.json": [56635, 608],
      "./Small Red Pod.json": [56644, 609],
      "./Small White Pod.json": [56653, 610],
      "./Small Yellow Pod.json": [56661, 611],
      "./Spectral Door.json": [56669, 612],
      "./Spectral Item Pedestal.json": [56677, 613],
      "./Spectral Ladder.json": [56682, 614],
      "./Spectral Trapdoor.json": [56690, 615],
      "./Splitter Pipe.json": [56698, 616],
      "./Stampede.json": [56702, 617],
      "./Standing Noticeboard.json": [56709, 618],
      "./Stone Enchanting Table.json": [56714, 619],
      "./Stone Spikes.json": [56722, 620],
      "./Stone Trophy.json": [56729, 621],
      "./Strong Jump Pad.json": [56735, 622],
      "./Sunbathed Gallope.json": [56740, 623],
      "./Super Jump Pad.json": [56744, 624],
      "./Timed Spike Bomb Block.json": [56751, 625],
      "./Torch.json": [56753, 626],
      "./Twirlina Cappucina Statue.json": [56758, 627],
      "./UFO.json": [56764, 628],
      "./Unforgotten Pig.json": [56769, 629],
      "./Vending Machine.json": [56778, 630],
      "./Vines.json": [56780, 631],
      "./Weak Jump Pad.json": [56786, 632],
      "./Whiskers.json": [56793, 633],
      "./White Banner.json": [56795, 634],
      "./White Bed.json": [56800, 635],
      "./White Carpet.json": [56806, 636],
      "./White Directional Arrow.json": [56809, 637],
      "./White Strongbed.json": [56816, 638],
      "./White Torch.json": [56818, 639],
      "./White Wave.json": [56823, 640],
      "./Wire.json": [56830, 641],
      "./Wood Enchanting Table.json": [56834, 642],
      "./Wood Spikes.json": [56841, 643],
      "./Wood Trophy.json": [56850, 644],
      "./Workbench.json": [56855, 645],
      "./Yellow Banner.json": [56858, 646],
      "./Yellow Bed.json": [56862, 647],
      "./Yellow Carpet.json": [56865, 648],
      "./Yellow Directional Arrow.json": [56867, 649],
      "./Yellow Present.json": [56869, 650],
      "./Yellow Strongbed.json": [56871, 651],
      "./Yellow Torch.json": [56875, 652],
      "./Yellow Wave.json": [56883, 653]
    };

    function Me(ee) {
      if (!je.o(le, ee)) return Promise.resolve().then((() => {
        var Qe = new Error("Cannot find module '" + ee + "'");
        throw Qe.code = "MODULE_NOT_FOUND", Qe
      }));
      var Qe = le[ee],
        Me = Qe[0];
      return je.e(Qe[1]).then((() => je(Me)))
    }
    Me.keys = () => Object.keys(le), Me.id = 40090, ee.exports = Me
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);