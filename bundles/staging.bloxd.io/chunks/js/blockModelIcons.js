export const id = 4;
export const ids = [4];
export const modules = {
  37968: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => aJ,
      c: () => vJ,
      g: () => wJ,
      h: () => jJ,
      i: () => LJ
    });
    var eJ = cJ(289),
      sJ = cJ(80);
    const nJ = new(cJ(37972).d)(new URL(cJ.p + cJ.u(3), cJ.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var WJ = cJ(1777),
      PJ = cJ(2318);
    const xJ = 1e4,
      FJ = 3e4;
    let iJ = null,
      hJ = null,
      SJ = null,
      RJ = !1,
      CJ = 0;
    const tJ = new Map;
    let gJ = null;
    const pJ = new Map,
      qJ = new Map;

    function jJ(JJ) {
      const ZJ = new Promise(((ZJ, cJ) => {
        const eJ = new Image;
        eJ.crossOrigin = "anonymous", eJ.fetchPriority = "high", eJ.onload = () => {
          ZJ(eJ)
        }, eJ.onerror = () => {
          cJ(new Error(`A block icon's texture did not load: ${JJ.slice(0,100)}`))
        }, eJ.src = JJ
      }));
      return (0, PJ.e)(ZJ)
    }

    function IJ(JJ) {
      var ZJ, cJ;
      RJ || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${JJ}`), RJ = !0, null === (ZJ = iJ) || void 0 === ZJ || ZJ.terminate(), iJ = null, hJ = null, pJ.clear(), qJ.clear();
      for (const eJ of tJ.values()) eJ(null);
      tJ.clear(), null === (cJ = gJ) || void 0 === cJ || cJ()
    }

    function wJ() {
      return null !== hJ
    }

    function LJ() {
      return SJ ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === eJ.e.ios_icon_worker_v1 && (0, sJ.isWebKit)()) return;
        try {
          iJ = await async function() {
            return await nJ.ready(), nJ.start()
          }()
        } catch (PJ) {
          return void IJ(`did not start (${String(PJ)})`)
        }
        let JJ = () => {};
        const ZJ = new Promise((ZJ => {
          JJ = ZJ
        }));
        iJ.onmessage = ZJ => {
          let {
            data: cJ
          } = ZJ;
          if ("started" === cJ.type) hJ = iJ, JJ();
          else if ("failed" === cJ.type) IJ(`failed a draw (${cJ.message})`);
          else {
            var eJ, sJ;
            null === (eJ = tJ.get(cJ.id)) || void 0 === eJ || eJ(cJ.url), tJ.delete(cJ.id), null === (sJ = gJ) || void 0 === sJ || sJ()
          }
        }, iJ.onerror = ZJ => {
          ZJ.preventDefault(), IJ(`stopped (${ZJ.message||"its script did not load or run"})`), JJ()
        };
        const cJ = `did not start in ${FJ/1e3} s`;
        await (0, WJ.f)(ZJ, FJ, cJ).catch((() => {
          IJ(cJ)
        }))
      }(), SJ
    }

    function AJ() {
      if (null !== gJ || 0 === tJ.size) return;
      const JJ = new Promise((JJ => {
          gJ = JJ
        })),
        ZJ = `did not answer in ${xJ/1e3} s`;
      (0, WJ.f)(JJ, xJ, ZJ).then((() => {
        gJ = null, AJ()
      }), (() => {
        gJ = null, IJ(ZJ)
      }))
    }

    function bJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      JJ.postMessage(ZJ, cJ)
    }

    function EJ(JJ, ZJ, cJ, eJ) {
      let sJ = ZJ.get(cJ);
      return void 0 === sJ && (sJ = eJ().then((async ZJ => {
        let {
          image: cJ,
          request: eJ
        } = ZJ;
        try {
          const ZJ = await createImageBitmap(cJ);
          bJ(JJ, eJ(ZJ), [ZJ])
        } catch (sJ) {
          IJ(`could not take an image (${String(sJ)})`)
        }
      })), sJ.catch((() => {
        ZJ.get(cJ) === sJ && ZJ.delete(cJ)
      })), ZJ.set(cJ, sJ)), sJ
    }
    async function HJ(JJ, ZJ) {
      LJ();
      const cJ = hJ;
      if (null === cJ) return null;
      if (await JJ(cJ), hJ !== cJ) return null;
      const eJ = ++CJ;
      return new Promise((JJ => {
        tJ.set(eJ, JJ), bJ(cJ, ZJ(eJ)), AJ()
      }))
    }

    function aJ(JJ, ZJ, cJ) {
      return HJ((ZJ => Promise.all([JJ.top, JJ.left, JJ.right].map((JJ => function(JJ, ZJ) {
        return EJ(JJ, pJ, ZJ, (async () => ({
          image: await jJ(ZJ),
          request: JJ => ({
            type: "texture",
            url: ZJ,
            bitmap: JJ
          })
        })))
      }(ZJ, JJ))))), (eJ => ({
        type: "draw",
        id: eJ,
        ...JJ,
        size: ZJ,
        outlineWidth: cJ
      })))
    }

    function vJ(JJ, ZJ, cJ, eJ) {
      return HJ((cJ => function(JJ, ZJ, cJ) {
        return EJ(JJ, qJ, ZJ, (async () => {
          const {
            texture: JJ,
            ...eJ
          } = await cJ();
          return {
            image: await jJ(JJ),
            request: JJ => ({
              type: "model",
              name: ZJ,
              bitmap: JJ,
              geometry: eJ
            })
          }
        }))
      }(cJ, JJ, ZJ)), (ZJ => ({
        type: "drawModel",
        id: ZJ,
        name: JJ,
        size: cJ,
        outlineWidth: eJ
      })))
    }
  },
  37980: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      blockModelIconModels: () => SJ,
      drawnBlockModelIconUrl: () => gJ,
      getBlockModelIconUrl: () => tJ,
      hasBlockModelIcon: () => hJ
    });
    var eJ = cJ(37968),
      sJ = cJ(37963);
    const nJ = JSON.parse('{"67 Statue":["67"],"A Doe Through The Green":["_Deer Painting Bottom Left","_Deer Painting Bottom Right","_Deer Painting Top Left","_Deer Painting Top Right"],"Aspen Door":["Aspen Door","_Aspen Door Top"],"Auto Miner":["auto_miner_body","auto_miner_drill_back","auto_miner_drill_front","auto_miner_foot_back","auto_miner_foot_front"],"Bebek Bebek Bebek Statue":["bebek_bebek_bebek"],"Bin":["bin"],"Black Banner":["Black Banner","_Black Banner Flag"],"Black Bed":["Black Bed","_Black Bed Head"],"Black Carpet":["carpet_black_model"],"Black Strongbed":["Black Strongbed","_Black Strongbed Head"],"Black Torch":["torch_black"],"Black Wave":["wave_black"],"Blue Banner":["Blue Banner","_Blue Banner Flag"],"Blue Bed":["Blue Bed","_Blue Bed Head"],"Blue Carpet":["carpet_blue_model"],"Blue Strongbed":["Blue Strongbed","_Blue Strongbed Head"],"Blue Torch":["torch_blue"],"Blue Wave":["wave_blue"],"Bobino Musculino Statue":["bobino_musculino"],"Bobzilla Statue":["bobzilla"],"Boiling Pot":["boiling_pot"],"Bone Antlers":["bone_antlers_model"],"Brown Banner":["Brown Banner","_Brown Banner Flag"],"Brown Bed":["Brown Bed","_Brown Bed Head"],"Brown Carpet":["carpet_brown_model"],"Brown Strongbed":["Brown Strongbed","_Brown Strongbed Head"],"Brown Torch":["torch_brown"],"Brown Wave":["wave_brown"],"Brra Brra Pachim Statue":["brra_brra_pachim"],"Cannon":["cannon_barrel_back","cannon_barrel_front","cannon_bottom_back","cannon_bottom_front","cannon_top_back","cannon_top_front"],"Capitano Explovissimo Statue":["capitano_explovissimo"],"Cappuccino Ninjino Statue":["cappuccino_ninjino"],"Cedar Door":["Cedar Door","_Cedar Door Top"],"Cherry Door":["Cherry Door","_Cherry Door Top"],"Chili Pepper Plant":["chili_pepper_stage5_model"],"Chili Pepper Plant_stage1":["chili_pepper_stage1_model"],"Chili Pepper Plant_stage2":["chili_pepper_stage2_model"],"Chili Pepper Plant_stage3":["chili_pepper_stage3_model"],"Chili Pepper Plant_stage4":["chili_pepper_stage4_model"],"Chili Pepper Plant_stage5":["chili_pepper_stage5_model"],"Chimpanzano Bananano Statue":["chimpanzano_bananano"],"Chopping Board":["chopping_board"],"Coloured Wheel":["wheel"],"Coolant Pipe":["baf2_fluid_pipe_nz_pz"],"Crystal":["crystal"],"Cyan Banner":["Cyan Banner","_Cyan Banner Flag"],"Cyan Bed":["Cyan Bed","_Cyan Bed Head"],"Cyan Carpet":["carpet_cyan_model"],"Cyan Strongbed":["Cyan Strongbed","_Cyan Strongbed Head"],"Cyan Torch":["torch_cyan"],"Cyan Wave":["wave_cyan"],"Diamond Spikes":["Spikes_Diamond"],"Draugr Banner":["Draugr Banner","_Draugr Banner Flag"],"Dreaming Canine":["_Wolf Painting Bottom Left","_Wolf Painting Bottom Right","_Wolf Painting Top Left","_Wolf Painting Top Right"],"Duo Blocchino Statue":["2_block"],"Extractor Pipe":["extractor_pipe_straight_z"],"Filter Pipe":["filter_pipe_input_pz"],"Fluid Pipe":["baf2_fluid_pipe_nz_pz"],"Football":["football"],"Frying Pan":["frying_pan"],"Glowing Mushroom":["glowing_mushroom"],"Gold Antlers":["gold_antlers_model"],"Gold Spikes":["Spikes_Gold"],"Grant Wool":["_Sheep Painting Bottom Left","_Sheep Painting Bottom Right","_Sheep Painting Top Left","_Sheep Painting Top Right"],"Gray Banner":["Gray Banner","_Gray Banner Flag"],"Gray Bed":["Gray Bed","_Gray Bed Head"],"Gray Carpet":["carpet_gray_model"],"Gray Strongbed":["Gray Strongbed","_Gray Strongbed Head"],"Gray Torch":["torch_gray"],"Green Banner":["Green Banner","_Green Banner Flag"],"Green Bed":["Green Bed","_Green Bed Head"],"Green Carpet":["carpet_green_model"],"Green Strongbed":["Green Strongbed","_Green Strongbed Head"],"Green Torch":["torch_green"],"Green Wave":["wave_green"],"Grey Wave":["wave_grey"],"Hob Boiling":["hob_boiling"],"Hob Frying":["hob_frying"],"Hump Day":["_Camel Painting Bottom Left","_Camel Painting Bottom Right","_Camel Painting Top Left","_Camel Painting Top Right"],"Il Wizardini Del Porko Statue":["il_wizardini_del_porko"],"Iron Spikes":["Spikes_Iron"],"Job Application Statue":["job_application"],"John Beef Statue":["john_beef"],"Jump Pad":["jump_pad"],"Jungle Door":["Jungle Door","_Jungle Door Top"],"Kill Spikes":["Spikes_Kill"],"Kitchen Worktop":["kitchen_worktop"],"Landing Pad":["landing_pad"],"Lantern":["lantern"],"Light Blue Banner":["Light Blue Banner","_Light Blue Banner Flag"],"Light Blue Bed":["Light Blue Bed","_Light Blue Bed Head"],"Light Blue Carpet":["carpet_light_blue_model"],"Light Blue Strongbed":["Light Blue Strongbed","_Light Blue Strongbed Head"],"Light Blue Torch":["torch_light_blue"],"Light Blue Wave":["wave_light_blue"],"Light Gray Banner":["Light Gray Banner","_Light Gray Banner Flag"],"Light Gray Bed":["Light Gray Bed","_Light Gray Bed Head"],"Light Gray Carpet":["carpet_light_gray_model"],"Light Gray Strongbed":["Light Gray Strongbed","_Light Gray Strongbed Head"],"Light Gray Torch":["torch_light_gray"],"Light Grey Wave":["wave_light_grey"],"Lily Pad":["lily_pad_model"],"Lime Banner":["Lime Banner","_Lime Banner Flag"],"Lime Bed":["Lime Bed","_Lime Bed Head"],"Lime Carpet":["carpet_lime_model"],"Lime Strongbed":["Lime Strongbed","_Lime Strongbed Head"],"Lime Torch":["torch_lime"],"Lime Wave":["wave_lime"],"Lucchia Blocchi Statue":["lucchia_blocchi"],"Lunite Auto Miner":["auto_miner_lunite_body","auto_miner_lunite_drill_back","auto_miner_lunite_drill_front","auto_miner_lunite_foot_back","auto_miner_lunite_foot_front"],"Magenta Banner":["Magenta Banner","_Magenta Banner Flag"],"Magenta Bed":["Magenta Bed","_Magenta Bed Head"],"Magenta Carpet":["carpet_magenta_model"],"Magenta Strongbed":["Magenta Strongbed","_Magenta Strongbed Head"],"Magenta Torch":["torch_magenta"],"Magenta Wave":["wave_magenta"],"Mango Door":["Mango Door","_Mango Door Top"],"Maple Door":["Maple Door","_Maple Door Top"],"Merger Pipe":["merger_pipe_output_pz"],"Monsieur Bedwar Statue":["monsieur_bedwar"],"Noticeboard":["noticeboard_wall_single"],"Noticeboard Standing":["noticeboard_standing"],"Noticeboard Standing Bottom":["noticeboard_standing_bottom"],"Noticeboard Standing Bottom Left":["noticeboard_standing_bottom_left"],"Noticeboard Standing Bottom Right":["noticeboard_standing_bottom_right"],"Noticeboard Standing Left":["noticeboard_standing_left"],"Noticeboard Standing Leg":["noticeboard_standing_leg"],"Noticeboard Standing Right":["noticeboard_standing_right"],"Noticeboard Standing Top":["noticeboard_standing_top"],"Noticeboard Standing Top Left":["noticeboard_standing_top_left"],"Noticeboard Standing Top Right":["noticeboard_standing_top_right"],"Noticeboard Wall":["noticeboard_wall"],"Noticeboard Wall Bottom":["noticeboard_wall_bottom"],"Noticeboard Wall Bottom Left":["noticeboard_wall_bottom_left"],"Noticeboard Wall Bottom Right":["noticeboard_wall_bottom_right"],"Noticeboard Wall Left":["noticeboard_wall_left"],"Noticeboard Wall Right":["noticeboard_wall_right"],"Noticeboard Wall Top":["noticeboard_wall_top"],"Noticeboard Wall Top Left":["noticeboard_wall_top_left"],"Noticeboard Wall Top Right":["noticeboard_wall_top_right"],"Orange Banner":["Orange Banner","_Orange Banner Flag"],"Orange Bed":["Orange Bed","_Orange Bed Head"],"Orange Carpet":["carpet_orange_model"],"Orange Strongbed":["Orange Strongbed","_Orange Strongbed Head"],"Orange Torch":["torch_orange"],"Orange Wave":["wave_orange"],"Palm Door":["Palm Door","_Palm Door Top"],"Pear Door":["Pear Door","_Pear Door Top"],"Pine Door":["Pine Door","_Pine Door Top"],"Pink Banner":["Pink Banner","_Pink Banner Flag"],"Pink Bed":["Pink Bed","_Pink Bed Head"],"Pink Carpet":["carpet_pink_model"],"Pink Strongbed":["Pink Strongbed","_Pink Strongbed Head"],"Pink Torch":["torch_pink"],"Pink Wave":["wave_pink"],"Pipe":["pipe_straight_z"],"Plum Door":["Plum Door","_Plum Door Top"],"Purple Banner":["Purple Banner","_Purple Banner Flag"],"Purple Bed":["Purple Bed","_Purple Bed Head"],"Purple Carpet":["carpet_purple_model"],"Purple Strongbed":["Purple Strongbed","_Purple Strongbed Head"],"Purple Torch":["torch_purple"],"Purple Wave":["wave_purple"],"Rainbow Banner":["Rainbow Banner","_Rainbow Banner Flag"],"Red Banner":["Red Banner","_Red Banner Flag"],"Red Bed":["Red Bed","_Red Bed Head"],"Red Carpet":["carpet_red_model"],"Red Strongbed":["Red Strongbed","_Red Strongbed Head"],"Red Torch":["torch_red"],"Red Wave":["wave_red"],"Rocket Ship":["rocket_northeast_1","rocket_northwest_1","rocket_southeast_1","rocket_southwest_1"],"Rocket Ship S2":["rocket_northeast_1","rocket_northeast_2","rocket_northwest_1","rocket_northwest_2","rocket_southeast_1","rocket_southeast_2","rocket_southwest_1","rocket_southwest_2"],"Rocket Ship S3":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3"],"Rocket Ship S4":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4"],"Rocket Ship S5":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northeast_5","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_northwest_5","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southeast_5","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4","rocket_southwest_5"],"Skull Banner":["Skull Banner","_Skull Banner Flag"],"Slicing Board":["slicing_board"],"Slime Trail":["slime_trail"],"Small Black Pod":["Small Black Pod","_Small Black Pod Mid","_Small Black Pod Top"],"Small Blue Pod":["Small Blue Pod","_Small Blue Pod Mid","_Small Blue Pod Top"],"Small Brown Pod":["Small Brown Pod","_Small Brown Pod Mid","_Small Brown Pod Top"],"Small Cyan Pod":["Small Cyan Pod","_Small Cyan Pod Mid","_Small Cyan Pod Top"],"Small Gray Pod":["Small Gray Pod","_Small Gray Pod Mid","_Small Gray Pod Top"],"Small Green Pod":["Small Green Pod","_Small Green Pod Mid","_Small Green Pod Top"],"Small Light Blue Pod":["Small Light Blue Pod","_Small Light Blue Pod Mid","_Small Light Blue Pod Top"],"Small Light Gray Pod":["Small Light Gray Pod","_Small Light Gray Pod Mid","_Small Light Gray Pod Top"],"Small Lime Pod":["Small Lime Pod","_Small Lime Pod Mid","_Small Lime Pod Top"],"Small Magenta Pod":["Small Magenta Pod","_Small Magenta Pod Mid","_Small Magenta Pod Top"],"Small Orange Pod":["Small Orange Pod","_Small Orange Pod Mid","_Small Orange Pod Top"],"Small Pink Pod":["Small Pink Pod","_Small Pink Pod Mid","_Small Pink Pod Top"],"Small Purple Pod":["Small Purple Pod","_Small Purple Pod Mid","_Small Purple Pod Top"],"Small Red Pod":["Small Red Pod","_Small Red Pod Mid","_Small Red Pod Top"],"Small White Pod":["Small White Pod","_Small White Pod Mid","_Small White Pod Top"],"Small Yellow Pod":["Small Yellow Pod","_Small Yellow Pod Mid","_Small Yellow Pod Top"],"Spectral Door":["Spectral Door","_Spectral Door Top"],"Splitter Pipe":["splitter_pipe"],"Stampede":["_Cow Painting Bottom Left","_Cow Painting Bottom Right","_Cow Painting Top Left","_Cow Painting Top Right"],"Standing Noticeboard":["noticeboard_standing_single"],"Stone Spikes":["Spikes_Stone"],"Strong Jump Pad":["jump_pad_strong"],"Sunbathed Gallope":["_Horse Painting Bottom Left","_Horse Painting Bottom Right","_Horse Painting Top Left","_Horse Painting Top Right"],"Super Jump Pad":["jump_pad_super"],"Torch":["torch"],"Twirlina Cappucina Statue":["twirlina_cappucina"],"UFO":["ufo"],"Unforgotten Pig":["_Pig Painting Bottom Left","_Pig Painting Bottom Right","_Pig Painting Top Left","_Pig Painting Top Right"],"Vending Machine":["vending_machine_bottom","vending_machine_top"],"Weak Jump Pad":["jump_pad_weak"],"Whiskers":["_Wildcat Painting Bottom Left","_Wildcat Painting Bottom Right","_Wildcat Painting Top Left","_Wildcat Painting Top Right"],"White Banner":["White Banner","_White Banner Flag"],"White Bed":["White Bed","_White Bed Head"],"White Carpet":["carpet_white_model"],"White Strongbed":["White Strongbed","_White Strongbed Head"],"White Torch":["torch_white"],"White Wave":["wave_white"],"Wire":["wire_straight_z"],"Wood Spikes":["Spikes_Wood"],"Yellow Banner":["Yellow Banner","_Yellow Banner Flag"],"Yellow Bed":["Yellow Bed","_Yellow Bed Head"],"Yellow Carpet":["carpet_yellow_model"],"Yellow Strongbed":["Yellow Strongbed","_Yellow Strongbed Head"],"Yellow Torch":["torch_yellow"],"Yellow Wave":["wave_yellow"]}'),
      WJ = cJ(37989),
      PJ = new Map(WJ.keys().filter((JJ => JJ.startsWith("./"))).map((JJ => [JJ.slice(2, -5), JJ]))),
      xJ = new Map,
      FJ = new Map,
      iJ = new Map;

    function hJ(JJ) {
      return PJ.has(JJ)
    }

    function SJ(JJ) {
      var ZJ;
      return null !== (ZJ = nJ[JJ]) && void 0 !== ZJ ? ZJ : [JJ]
    }

    function RJ(JJ) {
      return WJ(PJ.get(JJ))
    }
    async function CJ(JJ, ZJ, cJ) {
      const {
        data: eJ,
        texture: nJ
      } = await
      function(JJ) {
        let ZJ = xJ.get(JJ);
        return ZJ || (ZJ = RJ(JJ).then((async JJ => {
          const ZJ = new Image;
          ZJ.src = JJ.texture, await ZJ.decode();
          const cJ = document.createElement("canvas");
          cJ.width = ZJ.width, cJ.height = ZJ.height;
          const eJ = cJ.getContext("2d");
          return eJ.drawImage(ZJ, 0, 0), {
            data: JJ,
            texture: {
              width: ZJ.width,
              height: ZJ.height,
              pixels: eJ.getImageData(0, 0, ZJ.width, ZJ.height).data
            }
          }
        })), ZJ.catch((() => {
          xJ.delete(JJ)
        })), xJ.set(JJ, ZJ)), ZJ
      }(JJ), WJ = document.createElement("canvas");
      return WJ.width = ZJ, WJ.height = ZJ, WJ.getContext("2d").putImageData(new ImageData((0, sJ.j)(eJ, nJ, ZJ, cJ), ZJ, ZJ), 0, 0), WJ.toDataURL()
    }

    function tJ(JJ, ZJ, cJ) {
      const sJ = `${ZJ}|${cJ}|${JJ}`;
      let nJ = FJ.get(sJ);
      return nJ || (nJ = (0, eJ.c)(JJ, (() => RJ(JJ)), ZJ, cJ).then((eJ => null !== eJ && void 0 !== eJ ? eJ : CJ(JJ, ZJ, cJ))), nJ.then((cJ => {
        const eJ = iJ.get(JJ);
        cJ && (void 0 === eJ || eJ.size < ZJ) && iJ.set(JJ, {
          size: ZJ,
          url: cJ
        })
      }), (() => {
        FJ.delete(sJ)
      })), FJ.set(sJ, nJ)), nJ
    }

    function gJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = iJ.get(JJ)) || void 0 === cJ ? void 0 : cJ.url) && void 0 !== ZJ ? ZJ : null
    }
  },
  37963: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      f: () => xJ,
      h: () => WJ,
      i: () => SJ,
      j: () => FJ
    });
    const eJ = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      sJ = .6,
      nJ = {
        width: 2 * eJ.across,
        height: 2 * eJ.down + eJ.up
      };

    function WJ(JJ, ZJ) {
      const cJ = ZJ > 0 ? ZJ + 1 : 0,
        WJ = JJ * sJ - ZJ / eJ.across;
      return Math.max(0, Math.min(WJ, (JJ - 2 * cJ) / nJ.height))
    }
    const PJ = [15, 15, 15],
      xJ = {
        top: 1,
        left: .85,
        right: .7
      };

    function FJ(JJ, ZJ, cJ, eJ) {
      const {
        vertices: sJ,
        uvs: PJ,
        indices: xJ,
        shades: FJ
      } = JJ, iJ = function(JJ, ZJ) {
        const cJ = WJ(JJ, ZJ),
          eJ = nJ.width * cJ,
          sJ = nJ.height * cJ;
        return {
          left: (JJ - eJ) / 2,
          top: (JJ - sJ) / 2,
          width: eJ,
          height: sJ
        }
      }(cJ, eJ), hJ = new Float32Array(sJ.length);
      for (let nJ = 0; nJ < sJ.length; nJ += 3) hJ[nJ] = iJ.left + sJ[nJ] * iJ.width, hJ[nJ + 1] = iJ.top + sJ[nJ + 1] * iJ.height, hJ[nJ + 2] = sJ[nJ + 2];
      const RJ = new Float32Array(cJ * cJ).fill(-1 / 0),
        CJ = new Uint8ClampedArray(cJ * cJ * 4),
        tJ = 255 * JJ.alphaCutoff;
      for (let nJ = 0; nJ < xJ.length; nJ += 3) {
        const [JJ, eJ, sJ] = [xJ[nJ], xJ[nJ + 1], xJ[nJ + 2]], [WJ, iJ, SJ] = [3 * JJ, 3 * eJ, 3 * sJ], [gJ, pJ, qJ, jJ, IJ, wJ] = [hJ[WJ], hJ[WJ + 1], hJ[iJ], hJ[iJ + 1], hJ[SJ], hJ[SJ + 1]], LJ = (qJ - gJ) * (wJ - pJ) - (IJ - gJ) * (jJ - pJ);
        if (Math.abs(LJ) < 1e-9) continue;
        const AJ = FJ[nJ / 3],
          [bJ, EJ, HJ, aJ, vJ, zJ] = [PJ[2 * JJ], PJ[2 * JJ + 1], PJ[2 * eJ], PJ[2 * eJ + 1], PJ[2 * sJ], PJ[2 * sJ + 1]],
          QJ = Math.max(0, Math.floor(Math.min(gJ, qJ, IJ))),
          VJ = Math.min(cJ - 1, Math.ceil(Math.max(gJ, qJ, IJ))),
          GJ = Math.max(0, Math.floor(Math.min(pJ, jJ, wJ))),
          kJ = Math.min(cJ - 1, Math.ceil(Math.max(pJ, jJ, wJ)));
        for (let nJ = GJ; nJ <= kJ; nJ++)
          for (let JJ = QJ; JJ <= VJ; JJ++) {
            const [eJ, sJ] = [JJ + .5, nJ + .5], PJ = ((eJ - gJ) * (wJ - pJ) - (IJ - gJ) * (sJ - pJ)) / LJ, xJ = ((qJ - gJ) * (sJ - pJ) - (eJ - gJ) * (jJ - pJ)) / LJ, FJ = 1 - PJ - xJ;
            if (FJ < 0 || PJ < 0 || xJ < 0) continue;
            const QJ = FJ * hJ[WJ + 2] + PJ * hJ[iJ + 2] + xJ * hJ[SJ + 2],
              VJ = nJ * cJ + JJ;
            if (QJ <= RJ[VJ]) continue;
            const GJ = Math.max(0, Math.min(ZJ.width - 1, Math.floor((FJ * bJ + PJ * HJ + xJ * vJ) * ZJ.width))),
              kJ = 4 * (Math.max(0, Math.min(ZJ.height - 1, Math.floor((FJ * EJ + PJ * aJ + xJ * zJ) * ZJ.height))) * ZJ.width + GJ);
            ZJ.pixels[kJ + 3] < tJ || (RJ[VJ] = QJ, CJ[4 * VJ] = ZJ.pixels[kJ] * AJ, CJ[4 * VJ + 1] = ZJ.pixels[kJ + 1] * AJ, CJ[4 * VJ + 2] = ZJ.pixels[kJ + 2] * AJ, CJ[4 * VJ + 3] = 255)
          }
      }
      return SJ(CJ, cJ, eJ), CJ
    }
    let iJ = NaN,
      hJ = new Int32Array(0);

    function SJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZJ => 0 !== JJ[4 * ZJ + 3];
      const sJ = new Uint8Array(ZJ * ZJ);
      for (let PJ = 0; PJ < ZJ * ZJ; PJ++) sJ[PJ] = eJ(PJ) ? 1 : 0;
      const nJ = (JJ, cJ) => JJ >= 0 && cJ >= 0 && JJ < ZJ && cJ < ZJ && 0 === sJ[cJ * ZJ + JJ],
        WJ = new Float32Array(ZJ * ZJ).fill(1 / 0),
        xJ = function(JJ) {
          if (JJ !== iJ) {
            const ZJ = Math.ceil(JJ + 1),
              cJ = [];
            for (let eJ = -ZJ; eJ <= ZJ; eJ++)
              for (let sJ = -ZJ; sJ <= ZJ; sJ++) {
                const ZJ = sJ * sJ + eJ * eJ;
                ZJ > 0 && ZJ < (JJ + 1) ** 2 && cJ.push(sJ, eJ, ZJ)
              }
            iJ = JJ, hJ = Int32Array.from(cJ)
          }
          return hJ
        }(cJ);
      for (let PJ = 0; PJ < ZJ; PJ++)
        for (let JJ = 0; JJ < ZJ; JJ++) {
          if (1 === sJ[PJ * ZJ + JJ] && (nJ(JJ - 1, PJ) || nJ(JJ + 1, PJ) || nJ(JJ, PJ - 1) || nJ(JJ, PJ + 1)))
            for (let cJ = 0; cJ < xJ.length; cJ += 3) {
              const eJ = JJ + xJ[cJ],
                sJ = PJ + xJ[cJ + 1];
              if (eJ >= 0 && sJ >= 0 && eJ < ZJ && sJ < ZJ) {
                const JJ = sJ * ZJ + eJ;
                WJ[JJ] = Math.min(WJ[JJ], xJ[cJ + 2])
              }
            }
        }
      for (let FJ = 0; FJ < ZJ * ZJ; FJ++) 1 !== sJ[FJ] && WJ[FJ] !== 1 / 0 && (JJ.set(PJ, 4 * FJ), JJ[4 * FJ + 3] = Math.round(255 * Math.min(1, cJ + 1 - Math.sqrt(WJ[FJ]))))
    }
  },
  37972: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    const eJ = {
      wait: function(JJ) {
        return new Promise((ZJ => {
          setTimeout(ZJ, JJ)
        }))
      },
      stallMs: 2e4
    };
    class sJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eJ;
        this.url = JJ, this.options = ZJ, this.timing = cJ, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = JJ
      }
      ready() {
        if (null === this.fetched) {
          const JJ = new AbortController;
          this.fetchAbort = JJ, this.fetched = this.fetchWithRetries(JJ.signal).then((ZJ => (this.fetchAbort === JJ && (this.fetchAbort = null), ZJ)))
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
      async fetchWithRetries(JJ) {
        for (let ZJ = 0;; ZJ++) {
          const cJ = new URL(this.url);
          if (ZJ > 0 && cJ.searchParams.set("cache-bust", `${Date.now()}-${ZJ}`), await this.fetchWhole(cJ, JJ)) return this.scriptUrl = cJ, !0;
          if (ZJ >= 3 || JJ.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** ZJ), JJ.aborted) return !1
        }
      }
      async fetchWhole(JJ, ZJ) {
        const cJ = new AbortController;
        let eJ;
        const sJ = () => {
            clearTimeout(eJ), eJ = setTimeout((() => {
              cJ.abort()
            }), this.timing.stallMs)
          },
          nJ = () => {
            cJ.abort()
          };
        ZJ.addEventListener("abort", nJ, {
          once: !0
        }), sJ();
        try {
          var WJ;
          const ZJ = await fetch(JJ, {
            signal: cJ.signal
          });
          if (!ZJ.ok) return !1;
          const eJ = null === (WJ = ZJ.body) || void 0 === WJ ? void 0 : WJ.getReader();
          if (!eJ) return !1;
          for (;;) {
            const {
              done: JJ
            } = await eJ.read();
            if (JJ) return !0;
            sJ()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(eJ), ZJ.removeEventListener("abort", nJ)
        }
      }
    }
  },
  37989: (JJ, ZJ, cJ) => {
    var eJ = {
      "./67 Statue.json": [43813, 313],
      "./A Doe Through The Green.json": [43819, 314],
      "./Artisan Bench.json": [43821, 315],
      "./Aspen Door.json": [43828, 316],
      "./Aspen Item Pedestal.json": [43837, 317],
      "./Aspen Ladder.json": [43843, 318],
      "./Aspen Trapdoor.json": [43850, 319],
      "./Auto Miner.json": [43858, 320],
      "./Bebek Bebek Bebek Statue.json": [43861, 321],
      "./Bin.json": [43863, 322],
      "./Black Banner.json": [43872, 323],
      "./Black Bed.json": [43877, 324],
      "./Black Carpet.json": [43879, 325],
      "./Black Directional Arrow.json": [43886, 326],
      "./Black Strongbed.json": [43890, 327],
      "./Black Torch.json": [43895, 328],
      "./Black Wave.json": [43900, 329],
      "./Blue Banner.json": [43906, 330],
      "./Blue Bed.json": [43915, 331],
      "./Blue Carpet.json": [43924, 332],
      "./Blue Directional Arrow.json": [43932, 333],
      "./Blue Strongbed.json": [43938, 334],
      "./Blue Torch.json": [43946, 335],
      "./Blue Wave.json": [43949, 336],
      "./Board.json": [43955, 337],
      "./Bobino Musculino Statue.json": [43958, 338],
      "./Bobzilla Statue.json": [43963, 339],
      "./Boiling Pot.json": [43969, 340],
      "./Bone Antlers.json": [43974, 341],
      "./Brown Banner.json": [43977, 342],
      "./Brown Bed.json": [43985, 343],
      "./Brown Carpet.json": [43988, 344],
      "./Brown Directional Arrow.json": [43991, 345],
      "./Brown Strongbed.json": [43998, 346],
      "./Brown Torch.json": [44006, 347],
      "./Brown Wave.json": [44014, 348],
      "./Brra Brra Pachim Statue.json": [44021, 349],
      "./Cannon.json": [44027, 350],
      "./Capitano Explovissimo Statue.json": [44031, 351],
      "./Cappuccino Ninjino Statue.json": [44033, 352],
      "./Cedar Door.json": [44041, 353],
      "./Cedar Item Pedestal.json": [44043, 354],
      "./Cedar Ladder.json": [44051, 355],
      "./Cedar Trapdoor.json": [44056, 356],
      "./Cherry Door.json": [44065, 357],
      "./Cherry Item Pedestal.json": [44070, 358],
      "./Cherry Ladder.json": [44073, 359],
      "./Cherry Trapdoor.json": [44082, 360],
      "./Chili Pepper Plant.json": [44090, 361],
      "./Chili Pepper Plant_stage1.json": [44099, 362],
      "./Chili Pepper Plant_stage2.json": [44107, 363],
      "./Chili Pepper Plant_stage3.json": [44113, 364],
      "./Chili Pepper Plant_stage4.json": [44118, 365],
      "./Chili Pepper Plant_stage5.json": [44127, 366],
      "./Chimpanzano Bananano Statue.json": [44133, 367],
      "./Chopping Board.json": [44136, 368],
      "./Coloured Wheel.json": [44140, 369],
      "./Coolant Pipe.json": [44149, 370],
      "./Crystal.json": [44156, 371],
      "./Cyan Banner.json": [44162, 372],
      "./Cyan Bed.json": [44171, 373],
      "./Cyan Carpet.json": [44176, 374],
      "./Cyan Directional Arrow.json": [44178, 375],
      "./Cyan Strongbed.json": [44187, 376],
      "./Cyan Torch.json": [44194, 377],
      "./Cyan Wave.json": [44198, 378],
      "./Dangling Rope.json": [44200, 379],
      "./Dangling Vine.json": [44207, 380],
      "./Diamond Enchanting Table.json": [44215, 381],
      "./Diamond Spikes.json": [44217, 382],
      "./Diamond Trophy.json": [44226, 383],
      "./Draugr Banner.json": [44229, 384],
      "./Dreaming Canine.json": [44231, 385],
      "./Duo Blocchino Statue.json": [44234, 386],
      "./Extractor Pipe.json": [44241, 387],
      "./Fat Brown Mushroom.json": [44245, 388],
      "./Fat Red Mushroom.json": [44251, 389],
      "./Filter Pipe.json": [44254, 390],
      "./Fluid Pipe.json": [44260, 391],
      "./Football.json": [44262, 392],
      "./Frying Pan.json": [44268, 393],
      "./Furnace.json": [44277, 394],
      "./Glowing Mushroom.json": [44283, 395],
      "./Gold Antlers.json": [44291, 396],
      "./Gold Enchanting Table.json": [44295, 397],
      "./Gold Spikes.json": [44297, 398],
      "./Gold Trophy.json": [44304, 399],
      "./Grant Wool.json": [44311, 400],
      "./Gray Banner.json": [44313, 401],
      "./Gray Bed.json": [44315, 402],
      "./Gray Carpet.json": [44317, 403],
      "./Gray Strongbed.json": [44320, 404],
      "./Gray Torch.json": [44328, 405],
      "./Green Banner.json": [44336, 406],
      "./Green Bed.json": [44340, 407],
      "./Green Carpet.json": [44347, 408],
      "./Green Directional Arrow.json": [44351, 409],
      "./Green Strongbed.json": [44353, 410],
      "./Green Torch.json": [44358, 411],
      "./Green Wave.json": [44365, 412],
      "./Grey Directional Arrow.json": [44369, 413],
      "./Grey Wave.json": [44376, 414],
      "./Hob Boiling.json": [44383, 415],
      "./Hob Frying.json": [44391, 416],
      "./Hump Day.json": [44400, 417],
      "./Il Wizardini Del Porko Statue.json": [44404, 418],
      "./Iron Enchanting Table.json": [44410, 419],
      "./Iron Ladder.json": [44415, 420],
      "./Iron Spikes.json": [44421, 421],
      "./Iron Trophy.json": [44426, 422],
      "./Job Application Statue.json": [44431, 423],
      "./John Beef Statue.json": [44440, 424],
      "./Jump Pad.json": [44445, 425],
      "./Jungle Door.json": [44450, 426],
      "./Jungle Item Pedestal.json": [44457, 427],
      "./Jungle Ladder.json": [44466, 428],
      "./Jungle Trapdoor.json": [44471, 429],
      "./Kill Spikes.json": [44477, 430],
      "./Kitchen Worktop.json": [44486, 431],
      "./Landing Pad.json": [44492, 432],
      "./Lantern.json": [44495, 433],
      "./Leaf Bed.json": [44500, 434],
      "./Light Blue Banner.json": [44503, 435],
      "./Light Blue Bed.json": [44506, 436],
      "./Light Blue Carpet.json": [44511, 437],
      "./Light Blue Directional Arrow.json": [44520, 438],
      "./Light Blue Strongbed.json": [44527, 439],
      "./Light Blue Torch.json": [44532, 440],
      "./Light Blue Wave.json": [44537, 441],
      "./Light Gray Banner.json": [44539, 442],
      "./Light Gray Bed.json": [44547, 443],
      "./Light Gray Carpet.json": [44553, 444],
      "./Light Gray Strongbed.json": [44558, 445],
      "./Light Gray Torch.json": [44566, 446],
      "./Light Grey Directional Arrow.json": [44571, 447],
      "./Light Grey Wave.json": [44577, 448],
      "./Lily Pad.json": [44581, 449],
      "./Lime Banner.json": [44590, 450],
      "./Lime Bed.json": [44593, 451],
      "./Lime Carpet.json": [44595, 452],
      "./Lime Directional Arrow.json": [44597, 453],
      "./Lime Strongbed.json": [44603, 454],
      "./Lime Torch.json": [44607, 455],
      "./Lime Wave.json": [44615, 456],
      "./Lucchia Blocchi Statue.json": [44621, 457],
      "./Lunite Auto Miner.json": [44625, 458],
      "./Magenta Banner.json": [44633, 459],
      "./Magenta Bed.json": [44636, 460],
      "./Magenta Carpet.json": [44643, 461],
      "./Magenta Directional Arrow.json": [44645, 462],
      "./Magenta Strongbed.json": [44652, 463],
      "./Magenta Torch.json": [44660, 464],
      "./Magenta Wave.json": [44664, 465],
      "./Mango Door.json": [44670, 466],
      "./Mango Item Pedestal.json": [44672, 467],
      "./Mango Ladder.json": [44677, 468],
      "./Mango Trapdoor.json": [44679, 469],
      "./Maple Door.json": [44687, 470],
      "./Maple Ladder.json": [44690, 471],
      "./Maple Trapdoor.json": [44697, 472],
      "./Merger Pipe.json": [44702, 473],
      "./Monsieur Bedwar Statue.json": [44706, 474],
      "./Moonstone Trophy.json": [44708, 475],
      "./Noticeboard Standing Bottom Left.json": [44711, 476],
      "./Noticeboard Standing Bottom Right.json": [44714, 477],
      "./Noticeboard Standing Bottom.json": [44722, 478],
      "./Noticeboard Standing Left.json": [44728, 479],
      "./Noticeboard Standing Leg.json": [44736, 480],
      "./Noticeboard Standing Right.json": [44738, 481],
      "./Noticeboard Standing Top Left.json": [44742, 482],
      "./Noticeboard Standing Top Right.json": [44747, 483],
      "./Noticeboard Standing Top.json": [44751, 484],
      "./Noticeboard Standing.json": [44753, 485],
      "./Noticeboard Wall Bottom Left.json": [44756, 486],
      "./Noticeboard Wall Bottom Right.json": [44765, 487],
      "./Noticeboard Wall Bottom.json": [44768, 488],
      "./Noticeboard Wall Left.json": [44770, 489],
      "./Noticeboard Wall Right.json": [44777, 490],
      "./Noticeboard Wall Top Left.json": [44785, 491],
      "./Noticeboard Wall Top Right.json": [44787, 492],
      "./Noticeboard Wall Top.json": [44795, 493],
      "./Noticeboard Wall.json": [44799, 494],
      "./Noticeboard.json": [44807, 495],
      "./Nova Trophy.json": [44816, 496],
      "./Orange Banner.json": [44818, 497],
      "./Orange Bed.json": [44821, 498],
      "./Orange Carpet.json": [44830, 499],
      "./Orange Directional Arrow.json": [44835, 500],
      "./Orange Strongbed.json": [44837, 501],
      "./Orange Torch.json": [44842, 502],
      "./Orange Wave.json": [44848, 503],
      "./Palm Door.json": [44857, 504],
      "./Palm Item Pedestal.json": [44866, 505],
      "./Palm Ladder.json": [44868, 506],
      "./Palm Trapdoor.json": [44873, 507],
      "./Pear Door.json": [44878, 508],
      "./Pear Item Pedestal.json": [44884, 509],
      "./Pear Ladder.json": [44893, 510],
      "./Pear Trapdoor.json": [44895, 511],
      "./Pine Door.json": [44903, 512],
      "./Pine Item Pedestal.json": [44911, 513],
      "./Pine Ladder.json": [44915, 514],
      "./Pine Trapdoor.json": [44920, 515],
      "./Pink Banner.json": [44927, 516],
      "./Pink Bed.json": [44934, 517],
      "./Pink Carpet.json": [44938, 518],
      "./Pink Directional Arrow.json": [44943, 519],
      "./Pink Strongbed.json": [44945, 520],
      "./Pink Torch.json": [44951, 521],
      "./Pink Wave.json": [44956, 522],
      "./Pipe.json": [44961, 523],
      "./Plum Door.json": [44965, 524],
      "./Plum Item Pedestal.json": [44973, 525],
      "./Plum Ladder.json": [44975, 526],
      "./Plum Trapdoor.json": [44983, 527],
      "./Potion Table.json": [44989, 528],
      "./Purple Banner.json": [44993, 529],
      "./Purple Bed.json": [44996, 530],
      "./Purple Carpet.json": [45001, 531],
      "./Purple Directional Arrow.json": [45007, 532],
      "./Purple Strongbed.json": [45013, 533],
      "./Purple Torch.json": [45020, 534],
      "./Purple Wave.json": [45025, 535],
      "./Rainbow Banner.json": [45030, 536],
      "./Red Banner.json": [45036, 537],
      "./Red Bed.json": [45043, 538],
      "./Red Carpet.json": [45047, 539],
      "./Red Directional Arrow.json": [45055, 540],
      "./Red Strongbed.json": [45064, 541],
      "./Red Torch.json": [45072, 542],
      "./Red Wave.json": [45076, 543],
      "./Rocket Ship S2.json": [45085, 544],
      "./Rocket Ship S3.json": [45091, 545],
      "./Rocket Ship S4.json": [45095, 546],
      "./Rocket Ship S5.json": [45099, 547],
      "./Rocket Ship.json": [45106, 548],
      "./Salvaging Table.json": [45110, 549],
      "./Showcase.json": [45114, 550],
      "./Skull Banner.json": [45116, 551],
      "./Slicing Board.json": [45123, 552],
      "./Slime Trail.json": [45129, 553],
      "./Small Black Pod.json": [45134, 554],
      "./Small Blue Pod.json": [45141, 555],
      "./Small Brown Pod.json": [45148, 556],
      "./Small Cyan Pod.json": [45151, 557],
      "./Small Gray Pod.json": [45157, 558],
      "./Small Green Pod.json": [45163, 559],
      "./Small Light Blue Pod.json": [45167, 560],
      "./Small Light Gray Pod.json": [45171, 561],
      "./Small Lime Pod.json": [45180, 562],
      "./Small Magenta Pod.json": [45182, 563],
      "./Small Orange Pod.json": [45185, 564],
      "./Small Pink Pod.json": [45187, 565],
      "./Small Purple Pod.json": [45192, 566],
      "./Small Red Pod.json": [45197, 567],
      "./Small White Pod.json": [45202, 568],
      "./Small Yellow Pod.json": [45204, 569],
      "./Spectral Door.json": [45209, 570],
      "./Spectral Item Pedestal.json": [45213, 571],
      "./Spectral Ladder.json": [45216, 572],
      "./Spectral Trapdoor.json": [45222, 573],
      "./Splitter Pipe.json": [45225, 574],
      "./Stampede.json": [45229, 575],
      "./Standing Noticeboard.json": [45231, 576],
      "./Stone Enchanting Table.json": [45236, 577],
      "./Stone Spikes.json": [45241, 578],
      "./Stone Trophy.json": [45246, 579],
      "./Strong Jump Pad.json": [45249, 580],
      "./Sunbathed Gallope.json": [45255, 581],
      "./Super Jump Pad.json": [45262, 582],
      "./Timed Spike Bomb Block.json": [45269, 583],
      "./Torch.json": [45271, 584],
      "./Twirlina Cappucina Statue.json": [45279, 585],
      "./UFO.json": [45285, 586],
      "./Unforgotten Pig.json": [45294, 587],
      "./Vending Machine.json": [45296, 588],
      "./Vines.json": [45298, 589],
      "./Weak Jump Pad.json": [45302, 590],
      "./Whiskers.json": [45308, 591],
      "./White Banner.json": [45312, 592],
      "./White Bed.json": [45318, 593],
      "./White Carpet.json": [45323, 594],
      "./White Directional Arrow.json": [45327, 595],
      "./White Strongbed.json": [45329, 596],
      "./White Torch.json": [45334, 597],
      "./White Wave.json": [45339, 598],
      "./Wire.json": [45348, 599],
      "./Wood Enchanting Table.json": [45357, 600],
      "./Wood Spikes.json": [45360, 601],
      "./Wood Trophy.json": [45364, 602],
      "./Workbench.json": [45368, 603],
      "./Yellow Banner.json": [45376, 604],
      "./Yellow Bed.json": [45380, 605],
      "./Yellow Carpet.json": [45385, 606],
      "./Yellow Directional Arrow.json": [45388, 607],
      "./Yellow Strongbed.json": [45396, 608],
      "./Yellow Torch.json": [45403, 609],
      "./Yellow Wave.json": [45409, 610]
    };

    function sJ(JJ) {
      if (!cJ.o(eJ, JJ)) return Promise.resolve().then((() => {
        var ZJ = new Error("Cannot find module '" + JJ + "'");
        throw ZJ.code = "MODULE_NOT_FOUND", ZJ
      }));
      var ZJ = eJ[JJ],
        sJ = ZJ[0];
      return cJ.e(ZJ[1]).then((() => cJ(sJ)))
    }
    sJ.keys = () => Object.keys(eJ), sJ.id = 37989, JJ.exports = sJ
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);