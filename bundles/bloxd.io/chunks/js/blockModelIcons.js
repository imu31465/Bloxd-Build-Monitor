export const id = 4;
export const ids = [4];
export const modules = {
  37885: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => St,
      g: () => Mt,
      k: () => lt,
      o: () => Rt,
      r: () => Bt
    });
    var dt = bt(269),
      qt = bt(75);
    const Kt = new(bt(37888).d)(new URL(bt.p + bt.u(3), bt.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var Wt = bt(1775),
      Dt = bt(2299);
    const Qt = 1e4,
      Ct = 3e4;
    let Jt = null,
      Vt = null,
      pt = null,
      It = !1,
      Tt = 0;
    const nt = new Map;
    let ot = null;
    const rt = new Map,
      it = new Map;

    function Rt(tt) {
      const jt = new Promise(((jt, bt) => {
        const dt = new Image;
        dt.crossOrigin = "anonymous", dt.fetchPriority = "high", dt.onload = () => {
          jt(dt)
        }, dt.onerror = () => {
          bt(new Error(`A block icon's texture did not load: ${tt.slice(0,100)}`))
        }, dt.src = tt
      }));
      return (0, Dt.g)(jt)
    }

    function zt(tt) {
      var jt, bt;
      It || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${tt}`), It = !0, null === (jt = Jt) || void 0 === jt || jt.terminate(), Jt = null, Vt = null, rt.clear(), it.clear();
      for (const dt of nt.values()) dt(null);
      nt.clear(), null === (bt = ot) || void 0 === bt || bt()
    }

    function lt() {
      return null !== Vt
    }

    function Bt() {
      return pt ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === dt.e.ios_icon_worker_v1 && (0, qt.isWebKit)()) return;
        try {
          Jt = await async function() {
            return await Kt.ready(), Kt.start()
          }()
        } catch (Dt) {
          return void zt(`did not start (${String(Dt)})`)
        }
        let tt = () => {};
        const jt = new Promise((jt => {
          tt = jt
        }));
        Jt.onmessage = jt => {
          let {
            data: bt
          } = jt;
          if ("started" === bt.type) Vt = Jt, tt();
          else if ("failed" === bt.type) zt(`failed a draw (${bt.message})`);
          else {
            var dt, qt;
            null === (dt = nt.get(bt.id)) || void 0 === dt || dt(bt.url), nt.delete(bt.id), null === (qt = ot) || void 0 === qt || qt()
          }
        }, Jt.onerror = jt => {
          jt.preventDefault(), zt(`stopped (${jt.message||"its script did not load or run"})`), tt()
        };
        const bt = `did not start in ${Ct/1e3} s`;
        await (0, Wt.h)(jt, Ct, bt).catch((() => {
          zt(bt)
        }))
      }(), pt
    }

    function Yt() {
      if (null !== ot || 0 === nt.size) return;
      const tt = new Promise((tt => {
          ot = tt
        })),
        jt = `did not answer in ${Qt/1e3} s`;
      (0, Wt.h)(tt, Qt, jt).then((() => {
        ot = null, Yt()
      }), (() => {
        ot = null, zt(jt)
      }))
    }

    function Nt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      tt.postMessage(jt, bt)
    }

    function vt(tt, jt, bt, dt) {
      let qt = jt.get(bt);
      return void 0 === qt && (qt = dt().then((async jt => {
        let {
          image: bt,
          request: dt
        } = jt;
        try {
          const jt = await createImageBitmap(bt);
          Nt(tt, dt(jt), [jt])
        } catch (qt) {
          zt(`could not take an image (${String(qt)})`)
        }
      })), qt.catch((() => {
        jt.get(bt) === qt && jt.delete(bt)
      })), jt.set(bt, qt)), qt
    }
    async function Ot(tt, jt) {
      Bt();
      const bt = Vt;
      if (null === bt) return null;
      if (await tt(bt), Vt !== bt) return null;
      const dt = ++Tt;
      return new Promise((tt => {
        nt.set(dt, tt), Nt(bt, jt(dt)), Yt()
      }))
    }

    function St(tt, jt, bt) {
      return Ot((jt => Promise.all([tt.top, tt.left, tt.right].map((tt => function(tt, jt) {
        return vt(tt, rt, jt, (async () => ({
          image: await Rt(jt),
          request: tt => ({
            type: "texture",
            url: jt,
            bitmap: tt
          })
        })))
      }(jt, tt))))), (dt => ({
        type: "draw",
        id: dt,
        ...tt,
        size: jt,
        outlineWidth: bt
      })))
    }

    function Mt(tt, jt, bt, dt) {
      return Ot((bt => function(tt, jt, bt) {
        return vt(tt, it, jt, (async () => {
          const {
            texture: tt,
            ...dt
          } = await bt();
          return {
            image: await Rt(tt),
            request: tt => ({
              type: "model",
              name: jt,
              bitmap: tt,
              geometry: dt
            })
          }
        }))
      }(bt, tt, jt)), (jt => ({
        type: "drawModel",
        id: jt,
        name: tt,
        size: bt,
        outlineWidth: dt
      })))
    }
  },
  37897: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      blockModelIconModels: () => pt,
      drawnBlockModelIconUrl: () => ot,
      getBlockModelIconUrl: () => nt,
      hasBlockModelIcon: () => Vt
    });
    var dt = bt(37885),
      qt = bt(37877);
    const Kt = JSON.parse('{"67 Statue":["67"],"A Doe Through The Green":["_Deer Painting Bottom Left","_Deer Painting Bottom Right","_Deer Painting Top Left","_Deer Painting Top Right"],"Aspen Door":["Aspen Door","_Aspen Door Top"],"Auto Miner":["auto_miner_body","auto_miner_drill_back","auto_miner_drill_front","auto_miner_foot_back","auto_miner_foot_front"],"Bebek Bebek Bebek Statue":["bebek_bebek_bebek"],"Bin":["bin"],"Black Banner":["Black Banner","_Black Banner Flag"],"Black Bed":["Black Bed","_Black Bed Head"],"Black Carpet":["carpet_black_model"],"Black Strongbed":["Black Strongbed","_Black Strongbed Head"],"Black Torch":["torch_black"],"Black Wave":["wave_black"],"Blue Banner":["Blue Banner","_Blue Banner Flag"],"Blue Bed":["Blue Bed","_Blue Bed Head"],"Blue Carpet":["carpet_blue_model"],"Blue Strongbed":["Blue Strongbed","_Blue Strongbed Head"],"Blue Torch":["torch_blue"],"Blue Wave":["wave_blue"],"Bobino Musculino Statue":["bobino_musculino"],"Bobzilla Statue":["bobzilla"],"Boiling Pot":["boiling_pot"],"Bone Antlers":["bone_antlers_model"],"Brown Banner":["Brown Banner","_Brown Banner Flag"],"Brown Bed":["Brown Bed","_Brown Bed Head"],"Brown Carpet":["carpet_brown_model"],"Brown Strongbed":["Brown Strongbed","_Brown Strongbed Head"],"Brown Torch":["torch_brown"],"Brown Wave":["wave_brown"],"Brra Brra Pachim Statue":["brra_brra_pachim"],"Cannon":["cannon_barrel_back","cannon_barrel_front","cannon_bottom_back","cannon_bottom_front","cannon_top_back","cannon_top_front"],"Capitano Explovissimo Statue":["capitano_explovissimo"],"Cappuccino Ninjino Statue":["cappuccino_ninjino"],"Cedar Door":["Cedar Door","_Cedar Door Top"],"Cherry Door":["Cherry Door","_Cherry Door Top"],"Chili Pepper Plant":["chili_pepper_stage5_model"],"Chili Pepper Plant_stage1":["chili_pepper_stage1_model"],"Chili Pepper Plant_stage2":["chili_pepper_stage2_model"],"Chili Pepper Plant_stage3":["chili_pepper_stage3_model"],"Chili Pepper Plant_stage4":["chili_pepper_stage4_model"],"Chili Pepper Plant_stage5":["chili_pepper_stage5_model"],"Chimpanzano Bananano Statue":["chimpanzano_bananano"],"Chopping Board":["chopping_board"],"Coloured Wheel":["wheel"],"Coolant Pipe":["baf2_fluid_pipe_nz_pz"],"Crystal":["crystal"],"Cyan Banner":["Cyan Banner","_Cyan Banner Flag"],"Cyan Bed":["Cyan Bed","_Cyan Bed Head"],"Cyan Carpet":["carpet_cyan_model"],"Cyan Strongbed":["Cyan Strongbed","_Cyan Strongbed Head"],"Cyan Torch":["torch_cyan"],"Cyan Wave":["wave_cyan"],"Diamond Spikes":["Spikes_Diamond"],"Draugr Banner":["Draugr Banner","_Draugr Banner Flag"],"Dreaming Canine":["_Wolf Painting Bottom Left","_Wolf Painting Bottom Right","_Wolf Painting Top Left","_Wolf Painting Top Right"],"Duo Blocchino Statue":["2_block"],"Extractor Pipe":["extractor_pipe_straight_z"],"Filter Pipe":["filter_pipe_input_pz"],"Fluid Pipe":["baf2_fluid_pipe_nz_pz"],"Football":["football"],"Frying Pan":["frying_pan"],"Glowing Mushroom":["glowing_mushroom"],"Gold Antlers":["gold_antlers_model"],"Gold Spikes":["Spikes_Gold"],"Grant Wool":["_Sheep Painting Bottom Left","_Sheep Painting Bottom Right","_Sheep Painting Top Left","_Sheep Painting Top Right"],"Gray Banner":["Gray Banner","_Gray Banner Flag"],"Gray Bed":["Gray Bed","_Gray Bed Head"],"Gray Carpet":["carpet_gray_model"],"Gray Strongbed":["Gray Strongbed","_Gray Strongbed Head"],"Gray Torch":["torch_gray"],"Green Banner":["Green Banner","_Green Banner Flag"],"Green Bed":["Green Bed","_Green Bed Head"],"Green Carpet":["carpet_green_model"],"Green Strongbed":["Green Strongbed","_Green Strongbed Head"],"Green Torch":["torch_green"],"Green Wave":["wave_green"],"Grey Wave":["wave_grey"],"Hob Boiling":["hob_boiling"],"Hob Frying":["hob_frying"],"Hump Day":["_Camel Painting Bottom Left","_Camel Painting Bottom Right","_Camel Painting Top Left","_Camel Painting Top Right"],"Il Wizardini Del Porko Statue":["il_wizardini_del_porko"],"Iron Spikes":["Spikes_Iron"],"Job Application Statue":["job_application"],"John Beef Statue":["john_beef"],"Jump Pad":["jump_pad"],"Jungle Door":["Jungle Door","_Jungle Door Top"],"Kill Spikes":["Spikes_Kill"],"Kitchen Worktop":["kitchen_worktop"],"Landing Pad":["landing_pad"],"Lantern":["lantern"],"Light Blue Banner":["Light Blue Banner","_Light Blue Banner Flag"],"Light Blue Bed":["Light Blue Bed","_Light Blue Bed Head"],"Light Blue Carpet":["carpet_light_blue_model"],"Light Blue Strongbed":["Light Blue Strongbed","_Light Blue Strongbed Head"],"Light Blue Torch":["torch_light_blue"],"Light Blue Wave":["wave_light_blue"],"Light Gray Banner":["Light Gray Banner","_Light Gray Banner Flag"],"Light Gray Bed":["Light Gray Bed","_Light Gray Bed Head"],"Light Gray Carpet":["carpet_light_gray_model"],"Light Gray Strongbed":["Light Gray Strongbed","_Light Gray Strongbed Head"],"Light Gray Torch":["torch_light_gray"],"Light Grey Wave":["wave_light_grey"],"Lily Pad":["lily_pad_model"],"Lime Banner":["Lime Banner","_Lime Banner Flag"],"Lime Bed":["Lime Bed","_Lime Bed Head"],"Lime Carpet":["carpet_lime_model"],"Lime Strongbed":["Lime Strongbed","_Lime Strongbed Head"],"Lime Torch":["torch_lime"],"Lime Wave":["wave_lime"],"Lucchia Blocchi Statue":["lucchia_blocchi"],"Lunite Auto Miner":["auto_miner_lunite_body","auto_miner_lunite_drill_back","auto_miner_lunite_drill_front","auto_miner_lunite_foot_back","auto_miner_lunite_foot_front"],"Magenta Banner":["Magenta Banner","_Magenta Banner Flag"],"Magenta Bed":["Magenta Bed","_Magenta Bed Head"],"Magenta Carpet":["carpet_magenta_model"],"Magenta Strongbed":["Magenta Strongbed","_Magenta Strongbed Head"],"Magenta Torch":["torch_magenta"],"Magenta Wave":["wave_magenta"],"Mango Door":["Mango Door","_Mango Door Top"],"Maple Door":["Maple Door","_Maple Door Top"],"Merger Pipe":["merger_pipe_output_pz"],"Monsieur Bedwar Statue":["monsieur_bedwar"],"Noticeboard":["noticeboard_wall_single"],"Noticeboard Standing":["noticeboard_standing"],"Noticeboard Standing Bottom":["noticeboard_standing_bottom"],"Noticeboard Standing Bottom Left":["noticeboard_standing_bottom_left"],"Noticeboard Standing Bottom Right":["noticeboard_standing_bottom_right"],"Noticeboard Standing Left":["noticeboard_standing_left"],"Noticeboard Standing Leg":["noticeboard_standing_leg"],"Noticeboard Standing Right":["noticeboard_standing_right"],"Noticeboard Standing Top":["noticeboard_standing_top"],"Noticeboard Standing Top Left":["noticeboard_standing_top_left"],"Noticeboard Standing Top Right":["noticeboard_standing_top_right"],"Noticeboard Wall":["noticeboard_wall"],"Noticeboard Wall Bottom":["noticeboard_wall_bottom"],"Noticeboard Wall Bottom Left":["noticeboard_wall_bottom_left"],"Noticeboard Wall Bottom Right":["noticeboard_wall_bottom_right"],"Noticeboard Wall Left":["noticeboard_wall_left"],"Noticeboard Wall Right":["noticeboard_wall_right"],"Noticeboard Wall Top":["noticeboard_wall_top"],"Noticeboard Wall Top Left":["noticeboard_wall_top_left"],"Noticeboard Wall Top Right":["noticeboard_wall_top_right"],"Orange Banner":["Orange Banner","_Orange Banner Flag"],"Orange Bed":["Orange Bed","_Orange Bed Head"],"Orange Carpet":["carpet_orange_model"],"Orange Strongbed":["Orange Strongbed","_Orange Strongbed Head"],"Orange Torch":["torch_orange"],"Orange Wave":["wave_orange"],"Palm Door":["Palm Door","_Palm Door Top"],"Pear Door":["Pear Door","_Pear Door Top"],"Pine Door":["Pine Door","_Pine Door Top"],"Pink Banner":["Pink Banner","_Pink Banner Flag"],"Pink Bed":["Pink Bed","_Pink Bed Head"],"Pink Carpet":["carpet_pink_model"],"Pink Strongbed":["Pink Strongbed","_Pink Strongbed Head"],"Pink Torch":["torch_pink"],"Pink Wave":["wave_pink"],"Pipe":["pipe_straight_z"],"Plum Door":["Plum Door","_Plum Door Top"],"Purple Banner":["Purple Banner","_Purple Banner Flag"],"Purple Bed":["Purple Bed","_Purple Bed Head"],"Purple Carpet":["carpet_purple_model"],"Purple Strongbed":["Purple Strongbed","_Purple Strongbed Head"],"Purple Torch":["torch_purple"],"Purple Wave":["wave_purple"],"Rainbow Banner":["Rainbow Banner","_Rainbow Banner Flag"],"Red Banner":["Red Banner","_Red Banner Flag"],"Red Bed":["Red Bed","_Red Bed Head"],"Red Carpet":["carpet_red_model"],"Red Strongbed":["Red Strongbed","_Red Strongbed Head"],"Red Torch":["torch_red"],"Red Wave":["wave_red"],"Rocket Ship":["rocket_northeast_1","rocket_northwest_1","rocket_southeast_1","rocket_southwest_1"],"Rocket Ship S2":["rocket_northeast_1","rocket_northeast_2","rocket_northwest_1","rocket_northwest_2","rocket_southeast_1","rocket_southeast_2","rocket_southwest_1","rocket_southwest_2"],"Rocket Ship S3":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3"],"Rocket Ship S4":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4"],"Rocket Ship S5":["rocket_northeast_1","rocket_northeast_2","rocket_northeast_3","rocket_northeast_4","rocket_northeast_5","rocket_northwest_1","rocket_northwest_2","rocket_northwest_3","rocket_northwest_4","rocket_northwest_5","rocket_southeast_1","rocket_southeast_2","rocket_southeast_3","rocket_southeast_4","rocket_southeast_5","rocket_southwest_1","rocket_southwest_2","rocket_southwest_3","rocket_southwest_4","rocket_southwest_5"],"Skull Banner":["Skull Banner","_Skull Banner Flag"],"Slicing Board":["slicing_board"],"Slime Trail":["slime_trail"],"Small Black Pod":["Small Black Pod","_Small Black Pod Mid","_Small Black Pod Top"],"Small Blue Pod":["Small Blue Pod","_Small Blue Pod Mid","_Small Blue Pod Top"],"Small Brown Pod":["Small Brown Pod","_Small Brown Pod Mid","_Small Brown Pod Top"],"Small Cyan Pod":["Small Cyan Pod","_Small Cyan Pod Mid","_Small Cyan Pod Top"],"Small Gray Pod":["Small Gray Pod","_Small Gray Pod Mid","_Small Gray Pod Top"],"Small Green Pod":["Small Green Pod","_Small Green Pod Mid","_Small Green Pod Top"],"Small Light Blue Pod":["Small Light Blue Pod","_Small Light Blue Pod Mid","_Small Light Blue Pod Top"],"Small Light Gray Pod":["Small Light Gray Pod","_Small Light Gray Pod Mid","_Small Light Gray Pod Top"],"Small Lime Pod":["Small Lime Pod","_Small Lime Pod Mid","_Small Lime Pod Top"],"Small Magenta Pod":["Small Magenta Pod","_Small Magenta Pod Mid","_Small Magenta Pod Top"],"Small Orange Pod":["Small Orange Pod","_Small Orange Pod Mid","_Small Orange Pod Top"],"Small Pink Pod":["Small Pink Pod","_Small Pink Pod Mid","_Small Pink Pod Top"],"Small Purple Pod":["Small Purple Pod","_Small Purple Pod Mid","_Small Purple Pod Top"],"Small Red Pod":["Small Red Pod","_Small Red Pod Mid","_Small Red Pod Top"],"Small White Pod":["Small White Pod","_Small White Pod Mid","_Small White Pod Top"],"Small Yellow Pod":["Small Yellow Pod","_Small Yellow Pod Mid","_Small Yellow Pod Top"],"Spectral Door":["Spectral Door","_Spectral Door Top"],"Splitter Pipe":["splitter_pipe"],"Stampede":["_Cow Painting Bottom Left","_Cow Painting Bottom Right","_Cow Painting Top Left","_Cow Painting Top Right"],"Standing Noticeboard":["noticeboard_standing_single"],"Stone Spikes":["Spikes_Stone"],"Strong Jump Pad":["jump_pad_strong"],"Sunbathed Gallope":["_Horse Painting Bottom Left","_Horse Painting Bottom Right","_Horse Painting Top Left","_Horse Painting Top Right"],"Super Jump Pad":["jump_pad_super"],"Torch":["torch"],"Twirlina Cappucina Statue":["twirlina_cappucina"],"UFO":["ufo"],"Unforgotten Pig":["_Pig Painting Bottom Left","_Pig Painting Bottom Right","_Pig Painting Top Left","_Pig Painting Top Right"],"Vending Machine":["vending_machine_bottom","vending_machine_top"],"Weak Jump Pad":["jump_pad_weak"],"Whiskers":["_Wildcat Painting Bottom Left","_Wildcat Painting Bottom Right","_Wildcat Painting Top Left","_Wildcat Painting Top Right"],"White Banner":["White Banner","_White Banner Flag"],"White Bed":["White Bed","_White Bed Head"],"White Carpet":["carpet_white_model"],"White Strongbed":["White Strongbed","_White Strongbed Head"],"White Torch":["torch_white"],"White Wave":["wave_white"],"Wire":["wire_straight_z"],"Wood Spikes":["Spikes_Wood"],"Yellow Banner":["Yellow Banner","_Yellow Banner Flag"],"Yellow Bed":["Yellow Bed","_Yellow Bed Head"],"Yellow Carpet":["carpet_yellow_model"],"Yellow Strongbed":["Yellow Strongbed","_Yellow Strongbed Head"],"Yellow Torch":["torch_yellow"],"Yellow Wave":["wave_yellow"]}'),
      Wt = bt(37904),
      Dt = new Map(Wt.keys().filter((tt => tt.startsWith("./"))).map((tt => [tt.slice(2, -5), tt]))),
      Qt = new Map,
      Ct = new Map,
      Jt = new Map;

    function Vt(tt) {
      return Dt.has(tt)
    }

    function pt(tt) {
      var jt;
      return null !== (jt = Kt[tt]) && void 0 !== jt ? jt : [tt]
    }

    function It(tt) {
      return Wt(Dt.get(tt))
    }
    async function Tt(tt, jt, bt) {
      const {
        data: dt,
        texture: Kt
      } = await
      function(tt) {
        let jt = Qt.get(tt);
        return jt || (jt = It(tt).then((async tt => {
          const jt = new Image;
          jt.src = tt.texture, await jt.decode();
          const bt = document.createElement("canvas");
          bt.width = jt.width, bt.height = jt.height;
          const dt = bt.getContext("2d");
          return dt.drawImage(jt, 0, 0), {
            data: tt,
            texture: {
              width: jt.width,
              height: jt.height,
              pixels: dt.getImageData(0, 0, jt.width, jt.height).data
            }
          }
        })), jt.catch((() => {
          Qt.delete(tt)
        })), Qt.set(tt, jt)), jt
      }(tt), Wt = document.createElement("canvas");
      return Wt.width = jt, Wt.height = jt, Wt.getContext("2d").putImageData(new ImageData((0, qt.m)(dt, Kt, jt, bt), jt, jt), 0, 0), Wt.toDataURL()
    }

    function nt(tt, jt, bt) {
      const qt = `${jt}|${bt}|${tt}`;
      let Kt = Ct.get(qt);
      return Kt || (Kt = (0, dt.g)(tt, (() => It(tt)), jt, bt).then((dt => null !== dt && void 0 !== dt ? dt : Tt(tt, jt, bt))), Kt.then((bt => {
        const dt = Jt.get(tt);
        bt && (void 0 === dt || dt.size < jt) && Jt.set(tt, {
          size: jt,
          url: bt
        })
      }), (() => {
        Ct.delete(qt)
      })), Ct.set(qt, Kt)), Kt
    }

    function ot(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = Jt.get(tt)) || void 0 === bt ? void 0 : bt.url) && void 0 !== jt ? jt : null
    }
  },
  37877: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      e: () => Qt,
      f: () => Wt,
      j: () => pt,
      m: () => Ct
    });
    const dt = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      qt = .6,
      Kt = {
        width: 2 * dt.across,
        height: 2 * dt.down + dt.up
      };

    function Wt(tt, jt) {
      const bt = jt > 0 ? jt + 1 : 0,
        Wt = tt * qt - jt / dt.across;
      return Math.max(0, Math.min(Wt, (tt - 2 * bt) / Kt.height))
    }
    const Dt = [15, 15, 15],
      Qt = {
        top: 1,
        left: .85,
        right: .7
      };

    function Ct(tt, jt, bt, dt) {
      const {
        vertices: qt,
        uvs: Dt,
        indices: Qt,
        shades: Ct
      } = tt, Jt = function(tt, jt) {
        const bt = Wt(tt, jt),
          dt = Kt.width * bt,
          qt = Kt.height * bt;
        return {
          left: (tt - dt) / 2,
          top: (tt - qt) / 2,
          width: dt,
          height: qt
        }
      }(bt, dt), Vt = new Float32Array(qt.length);
      for (let Kt = 0; Kt < qt.length; Kt += 3) Vt[Kt] = Jt.left + qt[Kt] * Jt.width, Vt[Kt + 1] = Jt.top + qt[Kt + 1] * Jt.height, Vt[Kt + 2] = qt[Kt + 2];
      const It = new Float32Array(bt * bt).fill(-1 / 0),
        Tt = new Uint8ClampedArray(bt * bt * 4),
        nt = 255 * tt.alphaCutoff;
      for (let Kt = 0; Kt < Qt.length; Kt += 3) {
        const [tt, dt, qt] = [Qt[Kt], Qt[Kt + 1], Qt[Kt + 2]], [Wt, Jt, pt] = [3 * tt, 3 * dt, 3 * qt], [ot, rt, it, Rt, zt, lt] = [Vt[Wt], Vt[Wt + 1], Vt[Jt], Vt[Jt + 1], Vt[pt], Vt[pt + 1]], Bt = (it - ot) * (lt - rt) - (zt - ot) * (Rt - rt);
        if (Math.abs(Bt) < 1e-9) continue;
        const Yt = Ct[Kt / 3],
          [Nt, vt, Ot, St, Mt, Ht] = [Dt[2 * tt], Dt[2 * tt + 1], Dt[2 * dt], Dt[2 * dt + 1], Dt[2 * qt], Dt[2 * qt + 1]],
          ct = Math.max(0, Math.floor(Math.min(ot, it, zt))),
          st = Math.min(bt - 1, Math.ceil(Math.max(ot, it, zt))),
          mt = Math.max(0, Math.floor(Math.min(rt, Rt, lt))),
          et = Math.min(bt - 1, Math.ceil(Math.max(rt, Rt, lt)));
        for (let Kt = mt; Kt <= et; Kt++)
          for (let tt = ct; tt <= st; tt++) {
            const [dt, qt] = [tt + .5, Kt + .5], Dt = ((dt - ot) * (lt - rt) - (zt - ot) * (qt - rt)) / Bt, Qt = ((it - ot) * (qt - rt) - (dt - ot) * (Rt - rt)) / Bt, Ct = 1 - Dt - Qt;
            if (Ct < 0 || Dt < 0 || Qt < 0) continue;
            const ct = Ct * Vt[Wt + 2] + Dt * Vt[Jt + 2] + Qt * Vt[pt + 2],
              st = Kt * bt + tt;
            if (ct <= It[st]) continue;
            const mt = Math.max(0, Math.min(jt.width - 1, Math.floor((Ct * Nt + Dt * Ot + Qt * Mt) * jt.width))),
              et = 4 * (Math.max(0, Math.min(jt.height - 1, Math.floor((Ct * vt + Dt * St + Qt * Ht) * jt.height))) * jt.width + mt);
            jt.pixels[et + 3] < nt || (It[st] = ct, Tt[4 * st] = jt.pixels[et] * Yt, Tt[4 * st + 1] = jt.pixels[et + 1] * Yt, Tt[4 * st + 2] = jt.pixels[et + 2] * Yt, Tt[4 * st + 3] = 255)
          }
      }
      return pt(Tt, bt, dt), Tt
    }
    let Jt = NaN,
      Vt = new Int32Array(0);

    function pt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jt => 0 !== tt[4 * jt + 3];
      const qt = new Uint8Array(jt * jt);
      for (let Dt = 0; Dt < jt * jt; Dt++) qt[Dt] = dt(Dt) ? 1 : 0;
      const Kt = (tt, bt) => tt >= 0 && bt >= 0 && tt < jt && bt < jt && 0 === qt[bt * jt + tt],
        Wt = new Float32Array(jt * jt).fill(1 / 0),
        Qt = function(tt) {
          if (tt !== Jt) {
            const jt = Math.ceil(tt + 1),
              bt = [];
            for (let dt = -jt; dt <= jt; dt++)
              for (let qt = -jt; qt <= jt; qt++) {
                const jt = qt * qt + dt * dt;
                jt > 0 && jt < (tt + 1) ** 2 && bt.push(qt, dt, jt)
              }
            Jt = tt, Vt = Int32Array.from(bt)
          }
          return Vt
        }(bt);
      for (let Dt = 0; Dt < jt; Dt++)
        for (let tt = 0; tt < jt; tt++) {
          if (1 === qt[Dt * jt + tt] && (Kt(tt - 1, Dt) || Kt(tt + 1, Dt) || Kt(tt, Dt - 1) || Kt(tt, Dt + 1)))
            for (let bt = 0; bt < Qt.length; bt += 3) {
              const dt = tt + Qt[bt],
                qt = Dt + Qt[bt + 1];
              if (dt >= 0 && qt >= 0 && dt < jt && qt < jt) {
                const tt = qt * jt + dt;
                Wt[tt] = Math.min(Wt[tt], Qt[bt + 2])
              }
            }
        }
      for (let Ct = 0; Ct < jt * jt; Ct++) 1 !== qt[Ct] && Wt[Ct] !== 1 / 0 && (tt.set(Dt, 4 * Ct), tt[4 * Ct + 3] = Math.round(255 * Math.min(1, bt + 1 - Math.sqrt(Wt[Ct]))))
    }
  },
  37888: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    const dt = {
      wait: function(tt) {
        return new Promise((jt => {
          setTimeout(jt, tt)
        }))
      },
      stallMs: 2e4
    };
    class qt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dt;
        this.url = tt, this.options = jt, this.timing = bt, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = tt
      }
      ready() {
        if (null === this.fetched) {
          const tt = new AbortController;
          this.fetchAbort = tt, this.fetched = this.fetchWithRetries(tt.signal).then((jt => (this.fetchAbort === tt && (this.fetchAbort = null), jt)))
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
      async fetchWithRetries(tt) {
        for (let jt = 0;; jt++) {
          const bt = new URL(this.url);
          if (jt > 0 && bt.searchParams.set("cache-bust", `${Date.now()}-${jt}`), await this.fetchWhole(bt, tt)) return this.scriptUrl = bt, !0;
          if (jt >= 3 || tt.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** jt), tt.aborted) return !1
        }
      }
      async fetchWhole(tt, jt) {
        const bt = new AbortController;
        let dt;
        const qt = () => {
            clearTimeout(dt), dt = setTimeout((() => {
              bt.abort()
            }), this.timing.stallMs)
          },
          Kt = () => {
            bt.abort()
          };
        jt.addEventListener("abort", Kt, {
          once: !0
        }), qt();
        try {
          var Wt;
          const jt = await fetch(tt, {
            signal: bt.signal
          });
          if (!jt.ok) return !1;
          const dt = null === (Wt = jt.body) || void 0 === Wt ? void 0 : Wt.getReader();
          if (!dt) return !1;
          for (;;) {
            const {
              done: tt
            } = await dt.read();
            if (tt) return !0;
            qt()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(dt), jt.removeEventListener("abort", Kt)
        }
      }
    }
  },
  37904: (tt, jt, bt) => {
    var dt = {
      "./67 Statue.json": [43643, 313],
      "./A Doe Through The Green.json": [43649, 314],
      "./Artisan Bench.json": [43652, 315],
      "./Aspen Door.json": [43657, 316],
      "./Aspen Item Pedestal.json": [43660, 317],
      "./Aspen Ladder.json": [43662, 318],
      "./Aspen Trapdoor.json": [43664, 319],
      "./Auto Miner.json": [43672, 320],
      "./Bebek Bebek Bebek Statue.json": [43678, 321],
      "./Bin.json": [43686, 322],
      "./Black Banner.json": [43692, 323],
      "./Black Bed.json": [43695, 324],
      "./Black Carpet.json": [43699, 325],
      "./Black Directional Arrow.json": [43701, 326],
      "./Black Strongbed.json": [43709, 327],
      "./Black Torch.json": [43717, 328],
      "./Black Wave.json": [43726, 329],
      "./Blue Banner.json": [43729, 330],
      "./Blue Bed.json": [43733, 331],
      "./Blue Carpet.json": [43736, 332],
      "./Blue Directional Arrow.json": [43740, 333],
      "./Blue Strongbed.json": [43748, 334],
      "./Blue Torch.json": [43752, 335],
      "./Blue Wave.json": [43757, 336],
      "./Board.json": [43760, 337],
      "./Bobino Musculino Statue.json": [43768, 338],
      "./Bobzilla Statue.json": [43771, 339],
      "./Boiling Pot.json": [43778, 340],
      "./Bone Antlers.json": [43781, 341],
      "./Brown Banner.json": [43786, 342],
      "./Brown Bed.json": [43788, 343],
      "./Brown Carpet.json": [43797, 344],
      "./Brown Directional Arrow.json": [43805, 345],
      "./Brown Strongbed.json": [43809, 346],
      "./Brown Torch.json": [43818, 347],
      "./Brown Wave.json": [43827, 348],
      "./Brra Brra Pachim Statue.json": [43833, 349],
      "./Cannon.json": [43837, 350],
      "./Capitano Explovissimo Statue.json": [43841, 351],
      "./Cappuccino Ninjino Statue.json": [43849, 352],
      "./Cedar Door.json": [43855, 353],
      "./Cedar Item Pedestal.json": [43861, 354],
      "./Cedar Ladder.json": [43863, 355],
      "./Cedar Trapdoor.json": [43865, 356],
      "./Cherry Door.json": [43871, 357],
      "./Cherry Item Pedestal.json": [43875, 358],
      "./Cherry Ladder.json": [43879, 359],
      "./Cherry Trapdoor.json": [43887, 360],
      "./Chili Pepper Plant.json": [43889, 361],
      "./Chili Pepper Plant_stage1.json": [43891, 362],
      "./Chili Pepper Plant_stage2.json": [43894, 363],
      "./Chili Pepper Plant_stage3.json": [43903, 364],
      "./Chili Pepper Plant_stage4.json": [43908, 365],
      "./Chili Pepper Plant_stage5.json": [43915, 366],
      "./Chimpanzano Bananano Statue.json": [43921, 367],
      "./Chopping Board.json": [43923, 368],
      "./Coloured Wheel.json": [43931, 369],
      "./Coolant Pipe.json": [43938, 370],
      "./Crystal.json": [43947, 371],
      "./Cyan Banner.json": [43954, 372],
      "./Cyan Bed.json": [43963, 373],
      "./Cyan Carpet.json": [43967, 374],
      "./Cyan Directional Arrow.json": [43975, 375],
      "./Cyan Strongbed.json": [43977, 376],
      "./Cyan Torch.json": [43982, 377],
      "./Cyan Wave.json": [43988, 378],
      "./Dangling Rope.json": [43993, 379],
      "./Dangling Vine.json": [43997, 380],
      "./Diamond Enchanting Table.json": [44002, 381],
      "./Diamond Spikes.json": [44011, 382],
      "./Diamond Trophy.json": [44013, 383],
      "./Draugr Banner.json": [44016, 384],
      "./Dreaming Canine.json": [44025, 385],
      "./Duo Blocchino Statue.json": [44028, 386],
      "./Extractor Pipe.json": [44037, 387],
      "./Fat Brown Mushroom.json": [44042, 388],
      "./Fat Red Mushroom.json": [44046, 389],
      "./Filter Pipe.json": [44054, 390],
      "./Fluid Pipe.json": [44059, 391],
      "./Football.json": [44064, 392],
      "./Frying Pan.json": [44073, 393],
      "./Furnace.json": [44081, 394],
      "./Glowing Mushroom.json": [44085, 395],
      "./Gold Antlers.json": [44088, 396],
      "./Gold Enchanting Table.json": [44094, 397],
      "./Gold Spikes.json": [44103, 398],
      "./Gold Trophy.json": [44108, 399],
      "./Grant Wool.json": [44112, 400],
      "./Gray Banner.json": [44119, 401],
      "./Gray Bed.json": [44121, 402],
      "./Gray Carpet.json": [44129, 403],
      "./Gray Strongbed.json": [44131, 404],
      "./Gray Torch.json": [44137, 405],
      "./Green Banner.json": [44139, 406],
      "./Green Bed.json": [44142, 407],
      "./Green Carpet.json": [44149, 408],
      "./Green Directional Arrow.json": [44157, 409],
      "./Green Strongbed.json": [44162, 410],
      "./Green Torch.json": [44165, 411],
      "./Green Wave.json": [44167, 412],
      "./Grey Directional Arrow.json": [44173, 413],
      "./Grey Wave.json": [44179, 414],
      "./Hob Boiling.json": [44181, 415],
      "./Hob Frying.json": [44188, 416],
      "./Hump Day.json": [44192, 417],
      "./Il Wizardini Del Porko Statue.json": [44197, 418],
      "./Iron Enchanting Table.json": [44206, 419],
      "./Iron Ladder.json": [44211, 420],
      "./Iron Spikes.json": [44216, 421],
      "./Iron Trophy.json": [44223, 422],
      "./Job Application Statue.json": [44228, 423],
      "./John Beef Statue.json": [44233, 424],
      "./Jump Pad.json": [44236, 425],
      "./Jungle Door.json": [44238, 426],
      "./Jungle Item Pedestal.json": [44243, 427],
      "./Jungle Ladder.json": [44248, 428],
      "./Jungle Trapdoor.json": [44252, 429],
      "./Kill Spikes.json": [44259, 430],
      "./Kitchen Worktop.json": [44267, 431],
      "./Landing Pad.json": [44273, 432],
      "./Lantern.json": [44280, 433],
      "./Leaf Bed.json": [44283, 434],
      "./Light Blue Banner.json": [44289, 435],
      "./Light Blue Bed.json": [44296, 436],
      "./Light Blue Carpet.json": [44300, 437],
      "./Light Blue Directional Arrow.json": [44306, 438],
      "./Light Blue Strongbed.json": [44309, 439],
      "./Light Blue Torch.json": [44314, 440],
      "./Light Blue Wave.json": [44320, 441],
      "./Light Gray Banner.json": [44324, 442],
      "./Light Gray Bed.json": [44327, 443],
      "./Light Gray Carpet.json": [44331, 444],
      "./Light Gray Strongbed.json": [44340, 445],
      "./Light Gray Torch.json": [44349, 446],
      "./Light Grey Directional Arrow.json": [44351, 447],
      "./Light Grey Wave.json": [44353, 448],
      "./Lily Pad.json": [44356, 449],
      "./Lime Banner.json": [44365, 450],
      "./Lime Bed.json": [44367, 451],
      "./Lime Carpet.json": [44371, 452],
      "./Lime Directional Arrow.json": [44378, 453],
      "./Lime Strongbed.json": [44383, 454],
      "./Lime Torch.json": [44391, 455],
      "./Lime Wave.json": [44396, 456],
      "./Lucchia Blocchi Statue.json": [44402, 457],
      "./Lunite Auto Miner.json": [44408, 458],
      "./Magenta Banner.json": [44413, 459],
      "./Magenta Bed.json": [44416, 460],
      "./Magenta Carpet.json": [44424, 461],
      "./Magenta Directional Arrow.json": [44433, 462],
      "./Magenta Strongbed.json": [44438, 463],
      "./Magenta Torch.json": [44444, 464],
      "./Magenta Wave.json": [44447, 465],
      "./Mango Door.json": [44453, 466],
      "./Mango Item Pedestal.json": [44461, 467],
      "./Mango Ladder.json": [44469, 468],
      "./Mango Trapdoor.json": [44472, 469],
      "./Maple Door.json": [44475, 470],
      "./Maple Ladder.json": [44483, 471],
      "./Maple Trapdoor.json": [44489, 472],
      "./Merger Pipe.json": [44492, 473],
      "./Monsieur Bedwar Statue.json": [44499, 474],
      "./Moonstone Trophy.json": [44508, 475],
      "./Noticeboard Standing Bottom Left.json": [44515, 476],
      "./Noticeboard Standing Bottom Right.json": [44521, 477],
      "./Noticeboard Standing Bottom.json": [44523, 478],
      "./Noticeboard Standing Left.json": [44527, 479],
      "./Noticeboard Standing Leg.json": [44535, 480],
      "./Noticeboard Standing Right.json": [44544, 481],
      "./Noticeboard Standing Top Left.json": [44550, 482],
      "./Noticeboard Standing Top Right.json": [44559, 483],
      "./Noticeboard Standing Top.json": [44562, 484],
      "./Noticeboard Standing.json": [44566, 485],
      "./Noticeboard Wall Bottom Left.json": [44568, 486],
      "./Noticeboard Wall Bottom Right.json": [44575, 487],
      "./Noticeboard Wall Bottom.json": [44579, 488],
      "./Noticeboard Wall Left.json": [44581, 489],
      "./Noticeboard Wall Right.json": [44585, 490],
      "./Noticeboard Wall Top Left.json": [44590, 491],
      "./Noticeboard Wall Top Right.json": [44593, 492],
      "./Noticeboard Wall Top.json": [44600, 493],
      "./Noticeboard Wall.json": [44602, 494],
      "./Noticeboard.json": [44611, 495],
      "./Nova Trophy.json": [44617, 496],
      "./Orange Banner.json": [44626, 497],
      "./Orange Bed.json": [44631, 498],
      "./Orange Carpet.json": [44639, 499],
      "./Orange Directional Arrow.json": [44644, 500],
      "./Orange Strongbed.json": [44653, 501],
      "./Orange Torch.json": [44660, 502],
      "./Orange Wave.json": [44666, 503],
      "./Palm Door.json": [44673, 504],
      "./Palm Item Pedestal.json": [44675, 505],
      "./Palm Ladder.json": [44683, 506],
      "./Palm Trapdoor.json": [44688, 507],
      "./Pear Door.json": [44694, 508],
      "./Pear Item Pedestal.json": [44701, 509],
      "./Pear Ladder.json": [44706, 510],
      "./Pear Trapdoor.json": [44715, 511],
      "./Pine Door.json": [44720, 512],
      "./Pine Item Pedestal.json": [44722, 513],
      "./Pine Ladder.json": [44729, 514],
      "./Pine Trapdoor.json": [44738, 515],
      "./Pink Banner.json": [44746, 516],
      "./Pink Bed.json": [44749, 517],
      "./Pink Carpet.json": [44753, 518],
      "./Pink Directional Arrow.json": [44757, 519],
      "./Pink Strongbed.json": [44759, 520],
      "./Pink Torch.json": [44768, 521],
      "./Pink Wave.json": [44770, 522],
      "./Pipe.json": [44772, 523],
      "./Plum Door.json": [44781, 524],
      "./Plum Item Pedestal.json": [44790, 525],
      "./Plum Ladder.json": [44798, 526],
      "./Plum Trapdoor.json": [44807, 527],
      "./Potion Table.json": [44809, 528],
      "./Purple Banner.json": [44811, 529],
      "./Purple Bed.json": [44813, 530],
      "./Purple Carpet.json": [44818, 531],
      "./Purple Directional Arrow.json": [44823, 532],
      "./Purple Strongbed.json": [44830, 533],
      "./Purple Torch.json": [44832, 534],
      "./Purple Wave.json": [44841, 535],
      "./Rainbow Banner.json": [44848, 536],
      "./Red Banner.json": [44851, 537],
      "./Red Bed.json": [44859, 538],
      "./Red Carpet.json": [44862, 539],
      "./Red Directional Arrow.json": [44870, 540],
      "./Red Strongbed.json": [44875, 541],
      "./Red Torch.json": [44881, 542],
      "./Red Wave.json": [44884, 543],
      "./Rocket Ship S2.json": [44889, 544],
      "./Rocket Ship S3.json": [44896, 545],
      "./Rocket Ship S4.json": [44901, 546],
      "./Rocket Ship S5.json": [44907, 547],
      "./Rocket Ship.json": [44909, 548],
      "./Salvaging Table.json": [44917, 549],
      "./Showcase.json": [44919, 550],
      "./Skull Banner.json": [44921, 551],
      "./Slicing Board.json": [44924, 552],
      "./Slime Trail.json": [44931, 553],
      "./Small Black Pod.json": [44936, 554],
      "./Small Blue Pod.json": [44940, 555],
      "./Small Brown Pod.json": [44943, 556],
      "./Small Cyan Pod.json": [44946, 557],
      "./Small Gray Pod.json": [44955, 558],
      "./Small Green Pod.json": [44958, 559],
      "./Small Light Blue Pod.json": [44960, 560],
      "./Small Light Gray Pod.json": [44965, 561],
      "./Small Lime Pod.json": [44968, 562],
      "./Small Magenta Pod.json": [44970, 563],
      "./Small Orange Pod.json": [44978, 564],
      "./Small Pink Pod.json": [44980, 565],
      "./Small Purple Pod.json": [44987, 566],
      "./Small Red Pod.json": [44994, 567],
      "./Small White Pod.json": [45003, 568],
      "./Small Yellow Pod.json": [45011, 569],
      "./Spectral Door.json": [45020, 570],
      "./Spectral Item Pedestal.json": [45024, 571],
      "./Spectral Ladder.json": [45030, 572],
      "./Spectral Trapdoor.json": [45039, 573],
      "./Splitter Pipe.json": [45043, 574],
      "./Stampede.json": [45048, 575],
      "./Standing Noticeboard.json": [45051, 576],
      "./Stone Enchanting Table.json": [45054, 577],
      "./Stone Spikes.json": [45057, 578],
      "./Stone Trophy.json": [45065, 579],
      "./Strong Jump Pad.json": [45069, 580],
      "./Sunbathed Gallope.json": [45071, 581],
      "./Super Jump Pad.json": [45077, 582],
      "./Timed Spike Bomb Block.json": [45086, 583],
      "./Torch.json": [45095, 584],
      "./Twirlina Cappucina Statue.json": [45100, 585],
      "./UFO.json": [45105, 586],
      "./Unforgotten Pig.json": [45114, 587],
      "./Vending Machine.json": [45119, 588],
      "./Vines.json": [45123, 589],
      "./Weak Jump Pad.json": [45126, 590],
      "./Whiskers.json": [45132, 591],
      "./White Banner.json": [45134, 592],
      "./White Bed.json": [45143, 593],
      "./White Carpet.json": [45151, 594],
      "./White Directional Arrow.json": [45160, 595],
      "./White Strongbed.json": [45168, 596],
      "./White Torch.json": [45176, 597],
      "./White Wave.json": [45180, 598],
      "./Wire.json": [45188, 599],
      "./Wood Enchanting Table.json": [45190, 600],
      "./Wood Spikes.json": [45192, 601],
      "./Wood Trophy.json": [45196, 602],
      "./Workbench.json": [45200, 603],
      "./Yellow Banner.json": [45207, 604],
      "./Yellow Bed.json": [45213, 605],
      "./Yellow Carpet.json": [45222, 606],
      "./Yellow Directional Arrow.json": [45229, 607],
      "./Yellow Strongbed.json": [45237, 608],
      "./Yellow Torch.json": [45244, 609],
      "./Yellow Wave.json": [45251, 610]
    };

    function qt(tt) {
      if (!bt.o(dt, tt)) return Promise.resolve().then((() => {
        var jt = new Error("Cannot find module '" + tt + "'");
        throw jt.code = "MODULE_NOT_FOUND", jt
      }));
      var jt = dt[tt],
        qt = jt[0];
      return bt.e(jt[1]).then((() => bt(qt)))
    }
    qt.keys = () => Object.keys(dt), qt.id = 37904, tt.exports = qt
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);