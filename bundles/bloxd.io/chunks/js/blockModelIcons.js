export const id = 4;
export const ids = [4];
export const modules = {
  37918: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => pX,
      e: () => BX,
      h: () => jX,
      k: () => TX,
      l: () => SX
    });
    var fX = CX(305),
      aX = CX(104);
    const nX = new(CX(37920).e)(new URL(CX.p + CX.u(3), CX.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var AX = CX(1837),
      oX = CX(2371);
    const iX = 1e4,
      LX = 3e4;
    let cX = null,
      dX = null,
      hX = null,
      PX = !1,
      GX = 0;
    const NX = new Map;
    let eX = null;
    const bX = new Map,
      QX = new Map;

    function TX(XX) {
      const RX = new Promise(((RX, CX) => {
        const fX = new Image;
        fX.crossOrigin = "anonymous", fX.fetchPriority = "high", fX.onload = () => {
          RX(fX)
        }, fX.onerror = () => {
          CX(new Error(`A block icon's texture did not load: ${XX.slice(0,100)}`))
        }, fX.src = XX
      }));
      return (0, oX.i)(RX)
    }

    function uX(XX) {
      var RX, CX;
      PX || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${XX}`), PX = !0, null === (RX = cX) || void 0 === RX || RX.terminate(), cX = null, dX = null, bX.clear(), QX.clear();
      for (const fX of NX.values()) fX(null);
      NX.clear(), null === (CX = eX) || void 0 === CX || CX()
    }

    function jX() {
      return null !== dX
    }

    function SX() {
      return hX ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === fX.d.ios_icon_worker_v1 && (0, aX.isWebKit)()) return;
        try {
          cX = await async function() {
            return await nX.ready(), nX.start()
          }()
        } catch (oX) {
          return void uX(`did not start (${String(oX)})`)
        }
        let XX = () => {};
        const RX = new Promise((RX => {
          XX = RX
        }));
        cX.onmessage = RX => {
          let {
            data: CX
          } = RX;
          if ("started" === CX.type) dX = cX, XX();
          else if ("failed" === CX.type) uX(`failed a draw (${CX.message})`);
          else {
            var fX, aX;
            null === (fX = NX.get(CX.id)) || void 0 === fX || fX(CX.url), NX.delete(CX.id), null === (aX = eX) || void 0 === aX || aX()
          }
        }, cX.onerror = RX => {
          RX.preventDefault(), uX(`stopped (${RX.message||"its script did not load or run"})`), XX()
        };
        const CX = `did not start in ${LX/1e3} s`;
        await (0, AX.j)(RX, LX, CX).catch((() => {
          uX(CX)
        }))
      }(), hX
    }

    function zX() {
      if (null !== eX || 0 === NX.size) return;
      const XX = new Promise((XX => {
          eX = XX
        })),
        RX = `did not answer in ${iX/1e3} s`;
      (0, AX.j)(XX, iX, RX).then((() => {
        eX = null, zX()
      }), (() => {
        eX = null, uX(RX)
      }))
    }

    function WX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      XX.postMessage(RX, CX)
    }

    function ZX(XX, RX, CX, fX) {
      let aX = RX.get(CX);
      return void 0 === aX && (aX = fX().then((async RX => {
        let {
          image: CX,
          request: fX
        } = RX;
        try {
          const RX = await createImageBitmap(CX);
          WX(XX, fX(RX), [RX])
        } catch (aX) {
          uX(`could not take an image (${String(aX)})`)
        }
      })), aX.catch((() => {
        RX.get(CX) === aX && RX.delete(CX)
      })), RX.set(CX, aX)), aX
    }
    async function JX(XX, RX) {
      SX();
      const CX = dX;
      if (null === CX) return null;
      if (await XX(CX), dX !== CX) return null;
      const fX = ++GX;
      return new Promise((XX => {
        NX.set(fX, XX), WX(CX, RX(fX)), zX()
      }))
    }

    function pX(XX, RX, CX) {
      return JX((RX => Promise.all([XX.top, XX.left, XX.right].map((XX => function(XX, RX) {
        return ZX(XX, bX, RX, (async () => ({
          image: await TX(RX),
          request: XX => ({
            type: "texture",
            url: RX,
            bitmap: XX
          })
        })))
      }(RX, XX))))), (fX => ({
        type: "draw",
        id: fX,
        ...XX,
        size: RX,
        outlineWidth: CX
      })))
    }

    function BX(XX, RX, CX, fX) {
      return JX((CX => function(XX, RX, CX) {
        return ZX(XX, QX, RX, (async () => {
          const {
            texture: XX,
            ...fX
          } = await CX();
          return {
            image: await TX(XX),
            request: XX => ({
              type: "model",
              name: RX,
              bitmap: XX,
              geometry: fX
            })
          }
        }))
      }(CX, XX, RX)), (RX => ({
        type: "drawModel",
        id: RX,
        name: XX,
        size: CX,
        outlineWidth: fX
      })))
    }
  },
  37927: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      blockModelIconModels: () => hX,
      drawnBlockModelIconUrl: () => eX,
      getBlockModelIconUrl: () => NX,
      hasBlockModelIcon: () => dX
    });
    var fX = CX(37918),
      aX = CX(37910);
    const nX = JSON.parse('{"67 Statue":["67"],"A Doe Through The Green":["_Deer Painting Bottom Left","_Deer Painting Bottom Right","_Deer Painting Top Left","_Deer Painting Top Right"],"Aspen Door":["Aspen Door","_Aspen Door Top"],"Auto Miner":["auto_miner_body","auto_miner_drill_back","auto_miner_drill_front","auto_miner_foot_back","auto_miner_foot_front"],"Bebek Bebek Bebek Statue":["bebek_bebek_bebek"],"Bin":["bin"],"Black Banner":["Black Banner","_Black Banner Flag"],"Black Bed":["Black Bed","_Black Bed Head"],"Black Carpet":["carpet_black_model"],"Black Strongbed":["Black Strongbed","_Black Strongbed Head"],"Black Torch":["torch_black"],"Black Wave":["wave_black"],"Blue Banner":["Blue Banner","_Blue Banner Flag"],"Blue Bed":["Blue Bed","_Blue Bed Head"],"Blue Carpet":["carpet_blue_model"],"Blue Strongbed":["Blue Strongbed","_Blue Strongbed Head"],"Blue Torch":["torch_blue"],"Blue Wave":["wave_blue"],"Bobino Musculino Statue":["bobino_musculino"],"Bobzilla Statue":["bobzilla"],"Boiling Pot":["boiling_pot"],"Bone Antlers":["bone_antlers_model"],"Brown Banner":["Brown Banner","_Brown Banner Flag"],"Brown Bed":["Brown Bed","_Brown Bed Head"],"Brown Carpet":["carpet_brown_model"],"Brown Strongbed":["Brown Strongbed","_Brown Strongbed Head"],"Brown Torch":["torch_brown"],"Brown Wave":["wave_brown"],"Brra Brra Pachim Statue":["brra_brra_pachim"],"Cannon":["cannon_barrel_back","cannon_barrel_front","cannon_bottom_back","cannon_bottom_front","cannon_top_back","cannon_top_front"],"Capitano Explovissimo Statue":["capitano_explovissimo"],"Cappuccino Ninjino Statue":["cappuccino_ninjino"],"Cedar Door":["Cedar Door","_Cedar Door Top"],"Cherry Door":["Cherry Door","_Cherry Door Top"],"Chili Pepper Plant":["chili_pepper_stage5_model"],"Chili Pepper Plant_stage1":["chili_pepper_stage1_model"],"Chili Pepper Plant_stage2":["chili_pepper_stage2_model"],"Chili Pepper Plant_stage3":["chili_pepper_stage3_model"],"Chili Pepper Plant_stage4":["chili_pepper_stage4_model"],"Chili Pepper Plant_stage5":["chili_pepper_stage5_model"],"Chimpanzano Bananano Statue":["chimpanzano_bananano"],"Chopping Board":["chopping_board"],"Coloured Wheel":["wheel"],"Coolant Pipe":["baf2_fluid_pipe_nz_pz"],"Crystal":["crystal"],"Cyan Banner":["Cyan Banner","_Cyan Banner Flag"],"Cyan Bed":["Cyan Bed","_Cyan Bed Head"],"Cyan Carpet":["carpet_cyan_model"],"Cyan Strongbed":["Cyan Strongbed","_Cyan Strongbed Head"],"Cyan Torch":["torch_cyan"],"Cyan Wave":["wave_cyan"],"Diamond Spikes":["Spikes_Diamond"],"Draugr Banner":["Draugr Banner","_Draugr Banner Flag"],"Dreaming Canine":["_Wolf Painting Bottom Left","_Wolf Painting Bottom Right","_Wolf Painting Top Left","_Wolf Painting Top Right"],"Duo Blocchino Statue":["2_block"],"Extractor Pipe":["extractor_pipe_straight_z"],"Filter Pipe":["filter_pipe_input_pz"],"Fluid Pipe":["baf2_fluid_pipe_nz_pz"],"Football":["football"],"Frying Pan":["frying_pan"],"Glowing Mushroom":["glowing_mushroom"],"Gold Antlers":["gold_antlers_model"],"Gold Spikes":["Spikes_Gold"],"Grant Wool":["_Sheep Painting Bottom Left","_Sheep Painting Bottom Right","_Sheep Painting Top Left","_Sheep Painting Top Right"],"Gray Banner":["Gray Banner","_Gray Banner Flag"],"Gray Bed":["Gray Bed","_Gray Bed Head"],"Gray Carpet":["carpet_gray_model"],"Gray Strongbed":["Gray Strongbed","_Gray Strongbed Head"],"Gray Torch":["torch_gray"],"Green Banner":["Green Banner","_Green Banner Flag"],"Green Bed":["Green Bed","_Green Bed Head"],"Green Carpet":["carpet_green_model"],"Green Strongbed":["Green Strongbed","_Green Strongbed Head"],"Green Torch":["torch_green"],"Green Wave":["wave_green"],"Grey Wave":["wave_grey"],"Hob Boiling":["hob_boiling"],"Hob Frying":["hob_frying"],"Hump Day":["_Camel Painting Bottom Left","_Camel Painting Bottom Right","_Camel Painting Top Left","_Camel Painting Top Right"],"Il Wizardini Del Porko Statue":["il_wizardini_del_porko"],"Iron Spikes":["Spikes_Iron"],"Job Application Statue":["job_application"],"John Beef Statue":["john_beef"],"Jump Pad":["jump_pad"],"Jungle Door":["Jungle Door","_Jungle Door Top"],"Kill Spikes":["Spikes_Kill"],"Kitchen Worktop":["kitchen_worktop"],"Landing Pad":["landing_pad"],"Lantern":["lantern"],"Light Blue Banner":["Light Blue Banner","_Light Blue Banner Flag"],"Light Blue Bed":["Light Blue Bed","_Light Blue Bed Head"],"Light Blue Carpet":["carpet_light_blue_model"],"Light Blue Strongbed":["Light Blue Strongbed","_Light Blue Strongbed Head"],"Light Blue Torch":["torch_light_blue"],"Light Blue Wave":["wave_light_blue"],"Light Gray Banner":["Light Gray Banner","_Light Gray Banner Flag"],"Light Gray Bed":["Light Gray Bed","_Light Gray Bed Head"],"Light Gray Carpet":["carpet_light_gray_model"],"Light Gray Strongbed":["Light Gray Strongbed","_Light Gray Strongbed Head"],"Light Gray Torch":["torch_light_gray"],"Light Grey Wave":["wave_light_grey"],"Lily Pad":["lily_pad_model"],"Lime Banner":["Lime Banner","_Lime Banner Flag"],"Lime Bed":["Lime Bed","_Lime Bed Head"],"Lime Carpet":["carpet_lime_model"],"Lime Strongbed":["Lime Strongbed","_Lime Strongbed Head"],"Lime Torch":["torch_lime"],"Lime Wave":["wave_lime"],"Lucchia Blocchi Statue":["lucchia_blocchi"],"Lunite Auto Miner":["auto_miner_lunite_body","auto_miner_lunite_drill_back","auto_miner_lunite_drill_front","auto_miner_lunite_foot_back","auto_miner_lunite_foot_front"],"Magenta Banner":["Magenta Banner","_Magenta Banner Flag"],"Magenta Bed":["Magenta Bed","_Magenta Bed Head"],"Magenta Carpet":["carpet_magenta_model"],"Magenta Strongbed":["Magenta Strongbed","_Magenta Strongbed Head"],"Magenta Torch":["torch_magenta"],"Magenta Wave":["wave_magenta"],"Mango Door":["Mango Door","_Mango Door Top"],"Maple Door":["Maple Door","_Maple Door Top"],"Merger Pipe":["merger_pipe_output_pz"],"Monsieur Bedwar Statue":["monsieur_bedwar"],"Noticeboard":["noticeboard_wall_single"],"Noticeboard Standing":["noticeboard_standing"],"Noticeboard Standing Bottom":["noticeboard_standing_bottom"],"Noticeboard Standing Bottom Left":["noticeboard_standing_bottom_left"],"Noticeboard Standing Bottom Right":["noticeboard_standing_bottom_right"],"Noticeboard Standing Left":["noticeboard_standing_left"],"Noticeboard Standing Leg":["noticeboard_standing_leg"],"Noticeboard Standing Right":["noticeboard_standing_right"],"Noticeboard Standing Top":["noticeboard_standing_top"],"Noticeboard Standing Top Left":["noticeboard_standing_top_left"],"Noticeboard Standing Top Right":["noticeboard_standing_top_right"],"Noticeboard Wall":["noticeboard_wall"],"Noticeboard Wall Bottom":["noticeboard_wall_bottom"],"Noticeboard Wall Bottom Left":["noticeboard_wall_bottom_left"],"Noticeboard Wall Bottom Right":["noticeboard_wall_bottom_right"],"Noticeboard Wall Left":["noticeboard_wall_left"],"Noticeboard Wall Right":["noticeboard_wall_right"],"Noticeboard Wall Top":["noticeboard_wall_top"],"Noticeboard Wall Top Left":["noticeboard_wall_top_left"],"Noticeboard Wall Top Right":["noticeboard_wall_top_right"],"Orange Banner":["Orange Banner","_Orange Banner Flag"],"Orange Bed":["Orange Bed","_Orange Bed Head"],"Orange Carpet":["carpet_orange_model"],"Orange Strongbed":["Orange Strongbed","_Orange Strongbed Head"],"Orange Torch":["torch_orange"],"Orange Wave":["wave_orange"],"Palm Door":["Palm Door","_Palm Door Top"],"Pear Door":["Pear Door","_Pear Door Top"],"Pine Door":["Pine Door","_Pine Door Top"],"Pink Banner":["Pink Banner","_Pink Banner Flag"],"Pink Bed":["Pink Bed","_Pink Bed Head"],"Pink Carpet":["carpet_pink_model"],"Pink Strongbed":["Pink Strongbed","_Pink Strongbed Head"],"Pink Torch":["torch_pink"],"Pink Wave":["wave_pink"],"Pipe":["pipe_straight_z"],"Plum Door":["Plum Door","_Plum Door Top"],"Purple Banner":["Purple Banner","_Purple Banner Flag"],"Purple Bed":["Purple Bed","_Purple Bed Head"],"Purple Carpet":["carpet_purple_model"],"Purple Strongbed":["Purple Strongbed","_Purple Strongbed Head"],"Purple Torch":["torch_purple"],"Purple Wave":["wave_purple"],"Rainbow Banner":["Rainbow Banner","_Rainbow Banner Flag"],"Red Banner":["Red Banner","_Red Banner Flag"],"Red Bed":["Red Bed","_Red Bed Head"],"Red Carpet":["carpet_red_model"],"Red Strongbed":["Red Strongbed","_Red Strongbed Head"],"Red Torch":["torch_red"],"Red Wave":["wave_red"],"Rocket Ship":["rocket_northeast_1","rocket_northwest_1","rocket_southeast_1","rocket_southwest_1"],"Rocket Ship S2":["rocket_northeast_1","rocket_northeast_2","rocket_northwest_1","rocket_northwest_2","rocket_southeast_1","rocket_southeast_2","rocket_southwest_1","rocket_southwest_2"],"Rocket Ship S3":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3"],"Rocket Ship S4":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4"],"Rocket Ship S5":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northeast_5","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_northwest_5","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southeast_5","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4","rocket_southwest_5"],"Skull Banner":["Skull Banner","_Skull Banner Flag"],"Slicing Board":["slicing_board"],"Slime Trail":["slime_trail"],"Small Black Pod":["Small Black Pod","_Small Black Pod Mid","_Small Black Pod Top"],"Small Blue Pod":["Small Blue Pod","_Small Blue Pod Mid","_Small Blue Pod Top"],"Small Brown Pod":["Small Brown Pod","_Small Brown Pod Mid","_Small Brown Pod Top"],"Small Cyan Pod":["Small Cyan Pod","_Small Cyan Pod Mid","_Small Cyan Pod Top"],"Small Gray Pod":["Small Gray Pod","_Small Gray Pod Mid","_Small Gray Pod Top"],"Small Green Pod":["Small Green Pod","_Small Green Pod Mid","_Small Green Pod Top"],"Small Light Blue Pod":["Small Light Blue Pod","_Small Light Blue Pod Mid","_Small Light Blue Pod Top"],"Small Light Gray Pod":["Small Light Gray Pod","_Small Light Gray Pod Mid","_Small Light Gray Pod Top"],"Small Lime Pod":["Small Lime Pod","_Small Lime Pod Mid","_Small Lime Pod Top"],"Small Magenta Pod":["Small Magenta Pod","_Small Magenta Pod Mid","_Small Magenta Pod Top"],"Small Orange Pod":["Small Orange Pod","_Small Orange Pod Mid","_Small Orange Pod Top"],"Small Pink Pod":["Small Pink Pod","_Small Pink Pod Mid","_Small Pink Pod Top"],"Small Purple Pod":["Small Purple Pod","_Small Purple Pod Mid","_Small Purple Pod Top"],"Small Red Pod":["Small Red Pod","_Small Red Pod Mid","_Small Red Pod Top"],"Small White Pod":["Small White Pod","_Small White Pod Mid","_Small White Pod Top"],"Small Yellow Pod":["Small Yellow Pod","_Small Yellow Pod Mid","_Small Yellow Pod Top"],"Spectral Door":["Spectral Door","_Spectral Door Top"],"Splitter Pipe":["splitter_pipe"],"Stampede":["_Cow Painting Bottom Left","_Cow Painting Bottom Right","_Cow Painting Top Left","_Cow Painting Top Right"],"Standing Noticeboard":["noticeboard_standing_single"],"Stone Spikes":["Spikes_Stone"],"Strong Jump Pad":["jump_pad_strong"],"Sunbathed Gallope":["_Horse Painting Bottom Left","_Horse Painting Bottom Right","_Horse Painting Top Left","_Horse Painting Top Right"],"Super Jump Pad":["jump_pad_super"],"Torch":["torch"],"Twirlina Cappucina Statue":["twirlina_cappucina"],"UFO":["ufo"],"Unforgotten Pig":["_Pig Painting Bottom Left","_Pig Painting Bottom Right","_Pig Painting Top Left","_Pig Painting Top Right"],"Vending Machine":["vending_machine_bottom","vending_machine_top"],"Weak Jump Pad":["jump_pad_weak"],"Whiskers":["_Wildcat Painting Bottom Left","_Wildcat Painting Bottom Right","_Wildcat Painting Top Left","_Wildcat Painting Top Right"],"White Banner":["White Banner","_White Banner Flag"],"White Bed":["White Bed","_White Bed Head"],"White Carpet":["carpet_white_model"],"White Strongbed":["White Strongbed","_White Strongbed Head"],"White Torch":["torch_white"],"White Wave":["wave_white"],"Wire":["wire_straight_z"],"Wood Spikes":["Spikes_Wood"],"Yellow Banner":["Yellow Banner","_Yellow Banner Flag"],"Yellow Bed":["Yellow Bed","_Yellow Bed Head"],"Yellow Carpet":["carpet_yellow_model"],"Yellow Strongbed":["Yellow Strongbed","_Yellow Strongbed Head"],"Yellow Torch":["torch_yellow"],"Yellow Wave":["wave_yellow"]}'),
      AX = CX(37932),
      oX = new Map(AX.keys().filter((XX => XX.startsWith("./"))).map((XX => [XX.slice(2, -5), XX]))),
      iX = new Map,
      LX = new Map,
      cX = new Map;

    function dX(XX) {
      return oX.has(XX)
    }

    function hX(XX) {
      var RX;
      return null !== (RX = nX[XX]) && void 0 !== RX ? RX : [XX]
    }

    function PX(XX) {
      return AX(oX.get(XX))
    }
    async function GX(XX, RX, CX) {
      const {
        data: fX,
        texture: nX
      } = await
      function(XX) {
        let RX = iX.get(XX);
        return RX || (RX = PX(XX).then((async XX => {
          const RX = new Image;
          RX.src = XX.texture, await RX.decode();
          const CX = document.createElement("canvas");
          CX.width = RX.width, CX.height = RX.height;
          const fX = CX.getContext("2d");
          return fX.drawImage(RX, 0, 0), {
            data: XX,
            texture: {
              width: RX.width,
              height: RX.height,
              pixels: fX.getImageData(0, 0, RX.width, RX.height).data
            }
          }
        })), RX.catch((() => {
          iX.delete(XX)
        })), iX.set(XX, RX)), RX
      }(XX), AX = document.createElement("canvas");
      return AX.width = RX, AX.height = RX, AX.getContext("2d").putImageData(new ImageData((0, aX.q)(fX, nX, RX, CX), RX, RX), 0, 0), AX.toDataURL()
    }

    function NX(XX, RX, CX) {
      const aX = `${RX}|${CX}|${XX}`;
      let nX = LX.get(aX);
      return nX || (nX = (0, fX.e)(XX, (() => PX(XX)), RX, CX).then((fX => null !== fX && void 0 !== fX ? fX : GX(XX, RX, CX))), nX.then((CX => {
        const fX = cX.get(XX);
        CX && (void 0 === fX || fX.size < RX) && cX.set(XX, {
          size: RX,
          url: CX
        })
      }), (() => {
        LX.delete(aX)
      })), LX.set(aX, nX)), nX
    }

    function eX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = cX.get(XX)) || void 0 === CX ? void 0 : CX.url) && void 0 !== RX ? RX : null
    }
  },
  37910: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX,
      g: () => iX,
      i: () => AX,
      m: () => hX,
      q: () => LX
    });
    const fX = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      aX = .6,
      nX = {
        width: 2 * fX.across,
        height: 2 * fX.down + fX.up
      };

    function AX(XX, RX) {
      const CX = RX > 0 ? RX + 1 : 0,
        AX = XX * aX - RX / fX.across;
      return Math.max(0, Math.min(AX, (XX - 2 * CX) / nX.height))
    }
    const oX = [15, 15, 15],
      iX = {
        top: 1,
        left: .85,
        right: .7
      };

    function LX(XX, RX, CX, fX) {
      const {
        vertices: aX,
        uvs: oX,
        indices: iX,
        shades: LX
      } = XX, cX = function(XX, RX) {
        const CX = AX(XX, RX),
          fX = nX.width * CX,
          aX = nX.height * CX;
        return {
          left: (XX - fX) / 2,
          top: (XX - aX) / 2,
          width: fX,
          height: aX
        }
      }(CX, fX), dX = new Float32Array(aX.length);
      for (let nX = 0; nX < aX.length; nX += 3) dX[nX] = cX.left + aX[nX] * cX.width, dX[nX + 1] = cX.top + aX[nX + 1] * cX.height, dX[nX + 2] = aX[nX + 2];
      const PX = new Float32Array(CX * CX).fill(-1 / 0),
        GX = new Uint8ClampedArray(CX * CX * 4),
        NX = 255 * XX.alphaCutoff;
      for (let nX = 0; nX < iX.length; nX += 3) {
        const [XX, fX, aX] = [iX[nX], iX[nX + 1], iX[nX + 2]], [AX, cX, hX] = [3 * XX, 3 * fX, 3 * aX], [eX, bX, QX, TX, uX, jX] = [dX[AX], dX[AX + 1], dX[cX], dX[cX + 1], dX[hX], dX[hX + 1]], SX = (QX - eX) * (jX - bX) - (uX - eX) * (TX - bX);
        if (Math.abs(SX) < 1e-9) continue;
        const zX = LX[nX / 3],
          [WX, ZX, JX, pX, BX, VX] = [oX[2 * XX], oX[2 * XX + 1], oX[2 * fX], oX[2 * fX + 1], oX[2 * aX], oX[2 * aX + 1]],
          MX = Math.max(0, Math.floor(Math.min(eX, QX, uX))),
          UX = Math.min(CX - 1, Math.ceil(Math.max(eX, QX, uX))),
          FX = Math.max(0, Math.floor(Math.min(bX, TX, jX))),
          xX = Math.min(CX - 1, Math.ceil(Math.max(bX, TX, jX)));
        for (let nX = FX; nX <= xX; nX++)
          for (let XX = MX; XX <= UX; XX++) {
            const [fX, aX] = [XX + .5, nX + .5], oX = ((fX - eX) * (jX - bX) - (uX - eX) * (aX - bX)) / SX, iX = ((QX - eX) * (aX - bX) - (fX - eX) * (TX - bX)) / SX, LX = 1 - oX - iX;
            if (LX < 0 || oX < 0 || iX < 0) continue;
            const MX = LX * dX[AX + 2] + oX * dX[cX + 2] + iX * dX[hX + 2],
              UX = nX * CX + XX;
            if (MX <= PX[UX]) continue;
            const FX = Math.max(0, Math.min(RX.width - 1, Math.floor((LX * WX + oX * JX + iX * BX) * RX.width))),
              xX = 4 * (Math.max(0, Math.min(RX.height - 1, Math.floor((LX * ZX + oX * pX + iX * VX) * RX.height))) * RX.width + FX);
            RX.pixels[xX + 3] < NX || (PX[UX] = MX, GX[4 * UX] = RX.pixels[xX] * zX, GX[4 * UX + 1] = RX.pixels[xX + 1] * zX, GX[4 * UX + 2] = RX.pixels[xX + 2] * zX, GX[4 * UX + 3] = 255)
          }
      }
      return hX(GX, CX, fX), GX
    }
    let cX = NaN,
      dX = new Int32Array(0);

    function hX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RX => 0 !== XX[4 * RX + 3];
      const aX = new Uint8Array(RX * RX);
      for (let oX = 0; oX < RX * RX; oX++) aX[oX] = fX(oX) ? 1 : 0;
      const nX = (XX, CX) => XX >= 0 && CX >= 0 && XX < RX && CX < RX && 0 === aX[CX * RX + XX],
        AX = new Float32Array(RX * RX).fill(1 / 0),
        iX = function(XX) {
          if (XX !== cX) {
            const RX = Math.ceil(XX + 1),
              CX = [];
            for (let fX = -RX; fX <= RX; fX++)
              for (let aX = -RX; aX <= RX; aX++) {
                const RX = aX * aX + fX * fX;
                RX > 0 && RX < (XX + 1) ** 2 && CX.push(aX, fX, RX)
              }
            cX = XX, dX = Int32Array.from(CX)
          }
          return dX
        }(CX);
      for (let oX = 0; oX < RX; oX++)
        for (let XX = 0; XX < RX; XX++) {
          if (1 === aX[oX * RX + XX] && (nX(XX - 1, oX) || nX(XX + 1, oX) || nX(XX, oX - 1) || nX(XX, oX + 1)))
            for (let CX = 0; CX < iX.length; CX += 3) {
              const fX = XX + iX[CX],
                aX = oX + iX[CX + 1];
              if (fX >= 0 && aX >= 0 && fX < RX && aX < RX) {
                const XX = aX * RX + fX;
                AX[XX] = Math.min(AX[XX], iX[CX + 2])
              }
            }
        }
      for (let LX = 0; LX < RX * RX; LX++) 1 !== aX[LX] && AX[LX] !== 1 / 0 && (XX.set(oX, 4 * LX), XX[4 * LX + 3] = Math.round(255 * Math.min(1, CX + 1 - Math.sqrt(AX[LX]))))
    }
  },
  37920: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    const fX = {
      wait: function(XX) {
        return new Promise((RX => {
          setTimeout(RX, XX)
        }))
      },
      stallMs: 2e4
    };
    class aX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fX;
        this.url = XX, this.options = RX, this.timing = CX, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = XX
      }
      ready() {
        if (null === this.fetched) {
          const XX = new AbortController;
          this.fetchAbort = XX, this.fetched = this.fetchWithRetries(XX.signal).then((RX => (this.fetchAbort === XX && (this.fetchAbort = null), RX)))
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
      async fetchWithRetries(XX) {
        for (let RX = 0;; RX++) {
          const CX = new URL(this.url);
          if (RX > 0 && CX.searchParams.set("cache-bust", `${Date.now()}-${RX}`), await this.fetchWhole(CX, XX)) return this.scriptUrl = CX, !0;
          if (RX >= 3 || XX.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** RX), XX.aborted) return !1
        }
      }
      async fetchWhole(XX, RX) {
        const CX = new AbortController;
        let fX;
        const aX = () => {
            clearTimeout(fX), fX = setTimeout((() => {
              CX.abort()
            }), this.timing.stallMs)
          },
          nX = () => {
            CX.abort()
          };
        RX.addEventListener("abort", nX, {
          once: !0
        }), aX();
        try {
          var AX;
          const RX = await fetch(XX, {
            signal: CX.signal
          });
          if (!RX.ok) return !1;
          const fX = null === (AX = RX.body) || void 0 === AX ? void 0 : AX.getReader();
          if (!fX) return !1;
          for (;;) {
            const {
              done: XX
            } = await fX.read();
            if (XX) return !0;
            aX()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(fX), RX.removeEventListener("abort", nX)
        }
      }
    }
  },
  37932: (XX, RX, CX) => {
    var fX = {
      "./67 Statue.json": [43847, 313],
      "./A Doe Through The Green.json": [43855, 314],
      "./Artisan Bench.json": [43861, 315],
      "./Aspen Door.json": [43870, 316],
      "./Aspen Item Pedestal.json": [43874, 317],
      "./Aspen Ladder.json": [43877, 318],
      "./Aspen Trapdoor.json": [43886, 319],
      "./Auto Miner.json": [43892, 320],
      "./Bebek Bebek Bebek Statue.json": [43896, 321],
      "./Bin.json": [43901, 322],
      "./Black Banner.json": [43909, 323],
      "./Black Bed.json": [43915, 324],
      "./Black Carpet.json": [43922, 325],
      "./Black Directional Arrow.json": [43926, 326],
      "./Black Strongbed.json": [43930, 327],
      "./Black Torch.json": [43937, 328],
      "./Black Wave.json": [43943, 329],
      "./Blue Banner.json": [43946, 330],
      "./Blue Bed.json": [43952, 331],
      "./Blue Carpet.json": [43955, 332],
      "./Blue Directional Arrow.json": [43963, 333],
      "./Blue Strongbed.json": [43972, 334],
      "./Blue Torch.json": [43977, 335],
      "./Blue Wave.json": [43985, 336],
      "./Board.json": [43990, 337],
      "./Bobino Musculino Statue.json": [43996, 338],
      "./Bobzilla Statue.json": [43998, 339],
      "./Boiling Pot.json": [44005, 340],
      "./Bone Antlers.json": [44008, 341],
      "./Brown Banner.json": [44010, 342],
      "./Brown Bed.json": [44012, 343],
      "./Brown Carpet.json": [44020, 344],
      "./Brown Directional Arrow.json": [44028, 345],
      "./Brown Strongbed.json": [44037, 346],
      "./Brown Torch.json": [44043, 347],
      "./Brown Wave.json": [44049, 348],
      "./Brra Brra Pachim Statue.json": [44058, 349],
      "./Cannon.json": [44065, 350],
      "./Capitano Explovissimo Statue.json": [44070, 351],
      "./Cappuccino Ninjino Statue.json": [44076, 352],
      "./Cedar Door.json": [44079, 353],
      "./Cedar Item Pedestal.json": [44088, 354],
      "./Cedar Ladder.json": [44091, 355],
      "./Cedar Trapdoor.json": [44097, 356],
      "./Cherry Door.json": [44100, 357],
      "./Cherry Item Pedestal.json": [44102, 358],
      "./Cherry Ladder.json": [44108, 359],
      "./Cherry Trapdoor.json": [44112, 360],
      "./Chili Pepper Plant.json": [44115, 361],
      "./Chili Pepper Plant_stage1.json": [44122, 362],
      "./Chili Pepper Plant_stage2.json": [44129, 363],
      "./Chili Pepper Plant_stage3.json": [44138, 364],
      "./Chili Pepper Plant_stage4.json": [44140, 365],
      "./Chili Pepper Plant_stage5.json": [44146, 366],
      "./Chimpanzano Bananano Statue.json": [44150, 367],
      "./Chopping Board.json": [44152, 368],
      "./Coloured Wheel.json": [44155, 369],
      "./Coolant Pipe.json": [44163, 370],
      "./Crystal.json": [44166, 371],
      "./Cyan Banner.json": [44168, 372],
      "./Cyan Bed.json": [44170, 373],
      "./Cyan Carpet.json": [44177, 374],
      "./Cyan Directional Arrow.json": [44179, 375],
      "./Cyan Strongbed.json": [44184, 376],
      "./Cyan Torch.json": [44188, 377],
      "./Cyan Wave.json": [44197, 378],
      "./Dangling Rope.json": [44205, 379],
      "./Dangling Vine.json": [44214, 380],
      "./Diamond Enchanting Table.json": [44220, 381],
      "./Diamond Spikes.json": [44226, 382],
      "./Diamond Trophy.json": [44232, 383],
      "./Draugr Banner.json": [44235, 384],
      "./Dreaming Canine.json": [44239, 385],
      "./Duo Blocchino Statue.json": [44247, 386],
      "./Extractor Pipe.json": [44254, 387],
      "./Fat Brown Mushroom.json": [44263, 388],
      "./Fat Red Mushroom.json": [44266, 389],
      "./Filter Pipe.json": [44271, 390],
      "./Fluid Pipe.json": [44280, 391],
      "./Football.json": [44286, 392],
      "./Frying Pan.json": [44290, 393],
      "./Furnace.json": [44294, 394],
      "./Glowing Mushroom.json": [44299, 395],
      "./Gold Antlers.json": [44301, 396],
      "./Gold Enchanting Table.json": [44306, 397],
      "./Gold Spikes.json": [44309, 398],
      "./Gold Trophy.json": [44311, 399],
      "./Grant Wool.json": [44318, 400],
      "./Gray Banner.json": [44326, 401],
      "./Gray Bed.json": [44332, 402],
      "./Gray Carpet.json": [44337, 403],
      "./Gray Strongbed.json": [44339, 404],
      "./Gray Torch.json": [44341, 405],
      "./Green Banner.json": [44346, 406],
      "./Green Bed.json": [44348, 407],
      "./Green Carpet.json": [44356, 408],
      "./Green Directional Arrow.json": [44359, 409],
      "./Green Strongbed.json": [44367, 410],
      "./Green Torch.json": [44369, 411],
      "./Green Wave.json": [44374, 412],
      "./Grey Directional Arrow.json": [44376, 413],
      "./Grey Wave.json": [44380, 414],
      "./Hob Boiling.json": [44383, 415],
      "./Hob Frying.json": [44389, 416],
      "./Hump Day.json": [44397, 417],
      "./Il Wizardini Del Porko Statue.json": [44403, 418],
      "./Iron Enchanting Table.json": [44412, 419],
      "./Iron Ladder.json": [44415, 420],
      "./Iron Spikes.json": [44423, 421],
      "./Iron Trophy.json": [44428, 422],
      "./Job Application Statue.json": [44433, 423],
      "./John Beef Statue.json": [44439, 424],
      "./Jump Pad.json": [44446, 425],
      "./Jungle Door.json": [44452, 426],
      "./Jungle Item Pedestal.json": [44457, 427],
      "./Jungle Ladder.json": [44464, 428],
      "./Jungle Trapdoor.json": [44473, 429],
      "./Kill Spikes.json": [44477, 430],
      "./Kitchen Worktop.json": [44481, 431],
      "./Landing Pad.json": [44485, 432],
      "./Lantern.json": [44491, 433],
      "./Leaf Bed.json": [44500, 434],
      "./Light Blue Banner.json": [44502, 435],
      "./Light Blue Bed.json": [44505, 436],
      "./Light Blue Carpet.json": [44507, 437],
      "./Light Blue Directional Arrow.json": [44511, 438],
      "./Light Blue Strongbed.json": [44514, 439],
      "./Light Blue Torch.json": [44523, 440],
      "./Light Blue Wave.json": [44526, 441],
      "./Light Gray Banner.json": [44530, 442],
      "./Light Gray Bed.json": [44533, 443],
      "./Light Gray Carpet.json": [44542, 444],
      "./Light Gray Strongbed.json": [44548, 445],
      "./Light Gray Torch.json": [44554, 446],
      "./Light Grey Directional Arrow.json": [44558, 447],
      "./Light Grey Wave.json": [44566, 448],
      "./Lily Pad.json": [44570, 449],
      "./Lime Banner.json": [44573, 450],
      "./Lime Bed.json": [44580, 451],
      "./Lime Carpet.json": [44589, 452],
      "./Lime Directional Arrow.json": [44591, 453],
      "./Lime Strongbed.json": [44595, 454],
      "./Lime Torch.json": [44603, 455],
      "./Lime Wave.json": [44607, 456],
      "./Lucchia Blocchi Statue.json": [44614, 457],
      "./Lunite Auto Miner.json": [44618, 458],
      "./Magenta Banner.json": [44621, 459],
      "./Magenta Bed.json": [44628, 460],
      "./Magenta Carpet.json": [44637, 461],
      "./Magenta Directional Arrow.json": [44642, 462],
      "./Magenta Strongbed.json": [44648, 463],
      "./Magenta Torch.json": [44652, 464],
      "./Magenta Wave.json": [44658, 465],
      "./Mango Door.json": [44665, 466],
      "./Mango Item Pedestal.json": [44671, 467],
      "./Mango Ladder.json": [44674, 468],
      "./Mango Trapdoor.json": [44683, 469],
      "./Maple Door.json": [44687, 470],
      "./Maple Ladder.json": [44695, 471],
      "./Maple Trapdoor.json": [44697, 472],
      "./Merger Pipe.json": [44704, 473],
      "./Monsieur Bedwar Statue.json": [44712, 474],
      "./Moonstone Trophy.json": [44716, 475],
      "./Noticeboard Standing Bottom Left.json": [44724, 476],
      "./Noticeboard Standing Bottom Right.json": [44732, 477],
      "./Noticeboard Standing Bottom.json": [44735, 478],
      "./Noticeboard Standing Left.json": [44744, 479],
      "./Noticeboard Standing Leg.json": [44749, 480],
      "./Noticeboard Standing Right.json": [44751, 481],
      "./Noticeboard Standing Top Left.json": [44753, 482],
      "./Noticeboard Standing Top Right.json": [44756, 483],
      "./Noticeboard Standing Top.json": [44761, 484],
      "./Noticeboard Standing.json": [44768, 485],
      "./Noticeboard Wall Bottom Left.json": [44774, 486],
      "./Noticeboard Wall Bottom Right.json": [44777, 487],
      "./Noticeboard Wall Bottom.json": [44780, 488],
      "./Noticeboard Wall Left.json": [44789, 489],
      "./Noticeboard Wall Right.json": [44791, 490],
      "./Noticeboard Wall Top Left.json": [44796, 491],
      "./Noticeboard Wall Top Right.json": [44805, 492],
      "./Noticeboard Wall Top.json": [44810, 493],
      "./Noticeboard Wall.json": [44817, 494],
      "./Noticeboard.json": [44823, 495],
      "./Nova Trophy.json": [44827, 496],
      "./Orange Banner.json": [44830, 497],
      "./Orange Bed.json": [44838, 498],
      "./Orange Carpet.json": [44840, 499],
      "./Orange Directional Arrow.json": [44844, 500],
      "./Orange Strongbed.json": [44848, 501],
      "./Orange Torch.json": [44855, 502],
      "./Orange Wave.json": [44862, 503],
      "./Palm Door.json": [44870, 504],
      "./Palm Item Pedestal.json": [44873, 505],
      "./Palm Ladder.json": [44880, 506],
      "./Palm Trapdoor.json": [44886, 507],
      "./Pear Door.json": [44891, 508],
      "./Pear Item Pedestal.json": [44897, 509],
      "./Pear Ladder.json": [44899, 510],
      "./Pear Trapdoor.json": [44905, 511],
      "./Pine Door.json": [44907, 512],
      "./Pine Item Pedestal.json": [44911, 513],
      "./Pine Ladder.json": [44918, 514],
      "./Pine Trapdoor.json": [44927, 515],
      "./Pink Banner.json": [44929, 516],
      "./Pink Bed.json": [44934, 517],
      "./Pink Carpet.json": [44943, 518],
      "./Pink Directional Arrow.json": [44949, 519],
      "./Pink Strongbed.json": [44953, 520],
      "./Pink Torch.json": [44960, 521],
      "./Pink Wave.json": [44967, 522],
      "./Pipe.json": [44970, 523],
      "./Plum Door.json": [44973, 524],
      "./Plum Item Pedestal.json": [44981, 525],
      "./Plum Ladder.json": [44987, 526],
      "./Plum Trapdoor.json": [44995, 527],
      "./Potion Table.json": [44998, 528],
      "./Purple Banner.json": [45005, 529],
      "./Purple Bed.json": [45011, 530],
      "./Purple Carpet.json": [45018, 531],
      "./Purple Directional Arrow.json": [45027, 532],
      "./Purple Strongbed.json": [45034, 533],
      "./Purple Torch.json": [45038, 534],
      "./Purple Wave.json": [45040, 535],
      "./Rainbow Banner.json": [45046, 536],
      "./Red Banner.json": [45055, 537],
      "./Red Bed.json": [45057, 538],
      "./Red Carpet.json": [45062, 539],
      "./Red Directional Arrow.json": [45064, 540],
      "./Red Strongbed.json": [45067, 541],
      "./Red Torch.json": [45072, 542],
      "./Red Wave.json": [45076, 543],
      "./Rocket Ship S2.json": [45081, 544],
      "./Rocket Ship S3.json": [45085, 545],
      "./Rocket Ship S4.json": [45094, 546],
      "./Rocket Ship S5.json": [45096, 547],
      "./Rocket Ship.json": [45104, 548],
      "./Salvaging Table.json": [45113, 549],
      "./Showcase.json": [45115, 550],
      "./Skull Banner.json": [45123, 551],
      "./Slicing Board.json": [45128, 552],
      "./Slime Trail.json": [45132, 553],
      "./Small Black Pod.json": [45140, 554],
      "./Small Blue Pod.json": [45146, 555],
      "./Small Brown Pod.json": [45151, 556],
      "./Small Cyan Pod.json": [45154, 557],
      "./Small Gray Pod.json": [45158, 558],
      "./Small Green Pod.json": [45162, 559],
      "./Small Light Blue Pod.json": [45166, 560],
      "./Small Light Gray Pod.json": [45174, 561],
      "./Small Lime Pod.json": [45176, 562],
      "./Small Magenta Pod.json": [45180, 563],
      "./Small Orange Pod.json": [45184, 564],
      "./Small Pink Pod.json": [45191, 565],
      "./Small Purple Pod.json": [45197, 566],
      "./Small Red Pod.json": [45201, 567],
      "./Small White Pod.json": [45206, 568],
      "./Small Yellow Pod.json": [45211, 569],
      "./Spectral Door.json": [45218, 570],
      "./Spectral Item Pedestal.json": [45220, 571],
      "./Spectral Ladder.json": [45224, 572],
      "./Spectral Trapdoor.json": [45231, 573],
      "./Splitter Pipe.json": [45236, 574],
      "./Stampede.json": [45238, 575],
      "./Standing Noticeboard.json": [45244, 576],
      "./Stone Enchanting Table.json": [45253, 577],
      "./Stone Spikes.json": [45257, 578],
      "./Stone Trophy.json": [45266, 579],
      "./Strong Jump Pad.json": [45275, 580],
      "./Sunbathed Gallope.json": [45283, 581],
      "./Super Jump Pad.json": [45287, 582],
      "./Timed Spike Bomb Block.json": [45289, 583],
      "./Torch.json": [45297, 584],
      "./Twirlina Cappucina Statue.json": [45305, 585],
      "./UFO.json": [45312, 586],
      "./Unforgotten Pig.json": [45314, 587],
      "./Vending Machine.json": [45320, 588],
      "./Vines.json": [45323, 589],
      "./Weak Jump Pad.json": [45327, 590],
      "./Whiskers.json": [45335, 591],
      "./White Banner.json": [45343, 592],
      "./White Bed.json": [45348, 593],
      "./White Carpet.json": [45356, 594],
      "./White Directional Arrow.json": [45359, 595],
      "./White Strongbed.json": [45366, 596],
      "./White Torch.json": [45374, 597],
      "./White Wave.json": [45381, 598],
      "./Wire.json": [45390, 599],
      "./Wood Enchanting Table.json": [45397, 600],
      "./Wood Spikes.json": [45406, 601],
      "./Wood Trophy.json": [45415, 602],
      "./Workbench.json": [45422, 603],
      "./Yellow Banner.json": [45429, 604],
      "./Yellow Bed.json": [45435, 605],
      "./Yellow Carpet.json": [45442, 606],
      "./Yellow Directional Arrow.json": [45446, 607],
      "./Yellow Strongbed.json": [45454, 608],
      "./Yellow Torch.json": [45461, 609],
      "./Yellow Wave.json": [45469, 610]
    };

    function aX(XX) {
      if (!CX.o(fX, XX)) return Promise.resolve().then((() => {
        var RX = new Error("Cannot find module '" + XX + "'");
        throw RX.code = "MODULE_NOT_FOUND", RX
      }));
      var RX = fX[XX],
        aX = RX[0];
      return CX.e(RX[1]).then((() => CX(aX)))
    }
    aX.keys = () => Object.keys(fX), aX.id = 37932, XX.exports = aX
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);