export const id = 308;
export const ids = [308];
export const modules = {
  42174: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      f: () => bx,
      i: () => Fx,
      k: () => zx,
      o: () => sx,
      r: () => ax,
      v: () => kx
    });
    const Zx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Px = [0, 1, 2, 0, 2, 3],
      Ux = [4, 5];

    function bx(xx, px, gx, Zx, Px) {
      for (let bx = 0; bx < 6; bx++) Ux.includes(bx) === Px && wx(xx, px, gx, Zx, bx)
    }

    function Fx(xx, px, gx, Zx) {
      for (let Px = 0; Px < 6; Px++) wx(xx, px, gx, Zx, Px)
    }

    function fx(xx, px, gx, Zx, Px) {
      for (let Ux = 0; Ux < 3; Ux++) {
        const [bx, fx] = [(Ux + 1) % 3, (Ux + 2) % 3];
        for (const zx of [-1, 1])
          for (const kx of [-1, 1]) {
            const sx = [gx[0], gx[1], gx[2]];
            sx[bx] += zx * Zx[bx] / 2, sx[fx] += kx * Zx[fx] / 2;
            const ax = [Px, Px, Px];
            ax[Ux] = Zx[Ux] + Px, Fx(xx, px, sx, ax)
          }
      }
    }

    function zx(xx, px, gx, Ux, bx) {
      for (let Fx = 0; Fx < 6; Fx++)
        for (const fx of [0, 1]) {
          const [zx, kx, sx] = [fx + 2, fx + 1, (fx + 3) % 4], ax = xx.length / 3;
          for (const [px, Px] of [
              [fx, kx],
              [zx, kx],
              [zx, sx],
              [fx, sx]
            ])
            for (let fx = 0; fx < 3; fx++) {
              const zx = Zx[3 * (4 * Fx + px) + fx],
                kx = Zx[3 * (4 * Fx + Px) + fx];
              xx.push((zx + (kx - zx) * bx) * Ux / 2 + gx[fx])
            }
          for (const xx of Px) px.push(ax + xx)
        }
    }

    function kx(xx, px, gx) {
      const Zx = [px[0] - xx[0], px[1] - xx[1], px[2] - xx[2]],
        Px = [(xx[0] + px[0]) / 2, (xx[1] + px[1]) / 2, (xx[2] + px[2]) / 2],
        Ux = [];
      for (let bx = 0; bx < 3; bx++) {
        const Fx = (bx + 1) % 3,
          fx = (bx + 2) % 3;
        for (const zx of [xx[Fx], px[Fx]])
          for (const kx of [xx[fx], px[fx]]) {
            const xx = [0, 0, 0],
              px = [gx, gx, gx];
            xx[bx] = Px[bx], px[bx] = Zx[bx] + gx, xx[Fx] = zx, xx[fx] = kx, Ux.push([xx, px])
          }
      }
      return Ux
    }

    function sx(xx, px, gx) {
      const Zx = px[0][0],
        Px = [],
        Ux = [];
      for (const [bx, fx] of px) Fx(Px, Ux, [bx[0] - Zx[0], bx[1] - Zx[1], bx[2] - Zx[2]], fx);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function ax(xx, px, gx, Zx) {
      const Px = [],
        Ux = [];
      for (const [bx, fx, zx, kx, sx, ax] of px) Fx(Px, Ux, [kx + .5, sx + .5, ax + .5], [bx, fx, zx]);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function wx(xx, px, gx, Ux, bx) {
      let [Fx, fx, zx] = gx, [kx, sx, ax] = Ux;
      const wx = xx.length / 3;
      for (let Px = 4 * bx; Px < 4 * bx + 4; Px++) xx.push(Zx[3 * Px] * kx / 2 + Fx, Zx[3 * Px + 1] * sx / 2 + fx, Zx[3 * Px + 2] * ax / 2 + zx);
      for (const Zx of Px) px.push(wx + Zx)
    }
  },
  42130: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Oc
    });
    var Zx = gx(74);
    const Px = [{
        nameKey: "tierBurner",
        cost: [],
        islandRadius: 11.5,
        machineAllowance: 16,
        beltAllowance: 64,
        newDeposits: [],
        unlocks: [],
        reward: null
      }, {
        nameKey: "tierCurrent",
        cost: [{
          item: "Iron Bar",
          amount: 40
        }, {
          item: "Glass",
          amount: 12
        }, {
          item: "Copper Bar",
          amount: 10
        }],
        islandRadius: 17,
        machineAllowance: 40,
        beltAllowance: 256,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [-14, 0, 4]
        }],
        unlocks: ["Parts Bench", "Generator", "Wire Mill", "Press", "Motor", "Splitter", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Iron Hammer"],
        reward: null
      }, {
        nameKey: "tierPrecision",
        cost: [{
          item: "Motor",
          amount: 8
        }, {
          item: "Copper Wire",
          amount: 32
        }, {
          item: "Iron Plate",
          amount: 32
        }, {
          item: "Gold Bar",
          amount: 4
        }, {
          item: "Relay Coil",
          amount: 2
        }],
        islandRadius: 24,
        machineAllowance: 80,
        beltAllowance: 384,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [16, 0, -14]
        }, {
          block: "Coal Deposit",
          offset: [-20, 0, 10]
        }],
        unlocks: ["Alloy Kiln", "Electric Drill", "Assembler", "Power Coupler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Logic Board", "Machine Hull", "Ore Lens", "Vein Breaker", "Arc Caster"],
        reward: null
      }, {
        nameKey: "tierVoltaic",
        cost: [{
          item: "Logic Board",
          amount: 12
        }, {
          item: "Steel Bar",
          amount: 48
        }, {
          item: "Motor",
          amount: 16
        }, {
          item: "Raw Voltite",
          amount: 8
        }, {
          item: "Diamond",
          amount: 2
        }],
        islandRadius: 32,
        machineAllowance: 140,
        beltAllowance: 512,
        newDeposits: [{
          block: "Iron Deposit",
          offset: [-22, 0, -20]
        }, {
          block: "Voltite Deposit",
          offset: [26, 0, 12]
        }],
        unlocks: ["Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Voltite Cell", "Sky Pack", "Charge Vault", "Homing Beacon", "Pull Charm"],
        reward: null
      }, {
        nameKey: "tierStarforge",
        cost: [{
          item: "Voltite Cell",
          amount: 12
        }, {
          item: "Logic Board",
          amount: 16
        }, {
          item: "Machine Hull",
          amount: 8
        }, {
          item: "Steel Bar",
          amount: 128
        }, {
          item: "Moonstone",
          amount: 4
        }, {
          item: "Diamond",
          amount: 4
        }],
        islandRadius: 42,
        machineAllowance: 220,
        beltAllowance: 768,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [30, 0, 22]
        }, {
          block: "Stone Deposit",
          offset: [-36, 0, 8]
        }],
        unlocks: ["Crystal Vat", "Star Alloy", "Comet Core", "Starbore Drill", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"],
        reward: null
      }, {
        nameKey: "tierStage1",
        stage: 1,
        cost: [{
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 46,
        machineAllowance: 248,
        beltAllowance: 912,
        newDeposits: [],
        unlocks: ["Belt Tunnel"],
        reward: null
      }, {
        nameKey: "tierStage2",
        stage: 2,
        cost: [{
          item: "Star Alloy",
          amount: 12
        }, {
          item: "Diamond",
          amount: 6
        }, {
          item: "Voltite Cell",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Iron Plate",
            amount: 60
          }, {
            item: "Copper Wire",
            amount: 120
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 50,
        machineAllowance: 280,
        beltAllowance: 1072,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [-8, 0, 46]
        }],
        unlocks: [],
        reward: "Iron Trophy"
      }, {
        nameKey: "tierStage3",
        stage: 3,
        cost: [{
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Logic Board",
          amount: 48
        }, {
          item: "Motor",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Logic Board",
            amount: 20
          }],
          powerPerS: 0,
          seconds: 120
        },
        islandRadius: 54,
        machineAllowance: 316,
        beltAllowance: 1248,
        newDeposits: [],
        unlocks: [],
        reward: "Gold Trophy"
      }, {
        nameKey: "tierStage4",
        stage: 4,
        cost: [{
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Diamond",
          amount: 12
        }, {
          item: "Moonstone",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Voltite Cell",
            amount: 20
          }],
          powerPerS: 200,
          seconds: 120
        },
        islandRadius: 58,
        machineAllowance: 356,
        beltAllowance: 1440,
        newDeposits: [],
        unlocks: [],
        reward: "Diamond Trophy"
      }, {
        nameKey: "tierStage5",
        stage: 5,
        cost: [{
          item: "Star Alloy",
          amount: 32
        }, {
          item: "Voltite Cell",
          amount: 64
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Star Alloy",
            amount: 10
          }, {
            item: "Voltite Cell",
            amount: 10
          }, {
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 62,
        machineAllowance: 400,
        beltAllowance: 1648,
        newDeposits: [],
        unlocks: ["Forge Hopper", "Starframe"],
        reward: "Moonstone Trophy"
      }, {
        nameKey: "tierIsotope",
        reactorTier: 1,
        cost: [{
          item: "Uranium Grit",
          amount: 256
        }, {
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 3
        }, {
          item: "Glass",
          amount: 16
        }],
        charge: {
          items: [{
            item: "Uranium Grit",
            amount: 24
          }, {
            item: "Star Alloy",
            amount: 4
          }],
          powerPerS: 200,
          seconds: 180
        },
        islandRadius: 66,
        machineAllowance: 448,
        beltAllowance: 1872,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [45, 0, 44]
        }, {
          block: "Uranium Deposit",
          offset: [-44, 0, -45]
        }],
        unlocks: ["Atomic Bench", "Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Heat Exchanger", "Synthesizer", "Containment Plate", "Battery Cell"],
        reward: null
      }, {
        nameKey: "tierFission",
        reactorTier: 2,
        cost: [{
          item: "Uranium Pellet",
          amount: 16
        }, {
          item: "Heat Exchanger",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 6
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 70,
        machineAllowance: 500,
        beltAllowance: 2112,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [0, 0, 67]
        }],
        unlocks: ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Jet Chestplate", "Mob Farm", "Mob Cage"],
        reward: null
      }, {
        nameKey: "tierCritical",
        reactorTier: 3,
        cost: [{
          item: "Uranium Pellet",
          amount: 24
        }, {
          item: "Spent Pellet",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 4
          }],
          powerPerS: 2e3,
          seconds: 120
        },
        islandRadius: 74,
        machineAllowance: 556,
        beltAllowance: 2368,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [71, 0, 0]
        }],
        unlocks: ["Express Belt", "Fast Loader", "Advanced Coupler", "Dense Silo", "Uranium Glass", "Glow Lamp", "Reactor Blueprint", "Coolant Mixer"],
        reward: null
      }, {
        nameKey: "tierCollider",
        reactorTier: 4,
        cost: [{
          item: "Plutonium Pellet",
          amount: 2
        }, {
          item: "Battery Cell",
          amount: 4
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Glow Dust",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Glow Dust",
            amount: 4
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 78,
        machineAllowance: 616,
        beltAllowance: 2640,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [53, 0, -53]
        }],
        unlocks: ["Collider", "Laser", "Focus Lens", "Wireless Terminal", "Comet Beacon"],
        reward: null
      }, {
        nameKey: "tierNovaCore",
        reactorTier: 5,
        cost: [{
          item: "Nova Matter",
          amount: 8
        }, {
          item: "Uranium Pellet",
          amount: 32
        }, {
          item: "Plutonium Pellet",
          amount: 6
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Spent Pellet",
            amount: 4
          }, {
            item: "Plutonium Pellet",
            amount: 1
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 80,
        machineAllowance: 680,
        beltAllowance: 2928,
        newDeposits: [],
        unlocks: ["Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool", "Nova Coupler", "Pocket Terminal", "Atomic Bomb", "Nova Wrench", "Nova Bomb"],
        reward: "Deposit Seed (Uranium)"
      }],
      Ux = 10;
    let bx = !0;

    function Fx() {
      return bx
    }

    function fx(xx) {
      bx = xx
    }
    const zx = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function kx() {
      return bx ? Px.length : Ux
    }

    function sx(xx) {
      var px, gx;
      return null !== (px = null === (gx = Px[xx - 1]) || void 0 === gx ? void 0 : gx.reactorTier) && void 0 !== px ? px : 0
    }

    function ax(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sx(xx) > 0;
      return gx && !bx ? "hidden" : xx <= px ? "open" : gx ? px < 5 ? "hidden" : px < Ux ? "teaser" : "locked" : "locked"
    }

    function wx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Zx,
        n: Px
      } = Ix(xx);
      return {
        key: px[Zx],
        params: {
          [Zx]: gx ? String(Px) : Px
        }
      }
    }
    const Nx = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function lx(xx, px) {
      return sx(xx) > 0 && px < Ux
    }

    function Ix(xx) {
      const px = sx(xx);
      if (px > 0) return {
        kind: "atomic",
        n: px,
        short: `A${px}`
      };
      const gx = function(xx) {
        return xx >= 6 && xx <= 10 ? xx - 6 + 1 : 0
      }(xx);
      return gx > 0 ? {
        kind: "stage",
        n: gx,
        short: `S${gx}`
      } : {
        kind: "tier",
        n: xx,
        short: String(xx)
      }
    }

    function cx(xx) {
      return Px[Math.max(1, Math.min(xx, Px.length)) - 1]
    }

    function vx(xx, px) {
      return xx < px ? function(xx) {
        var px;
        return null !== (px = Px[xx]) && void 0 !== px ? px : null
      }(xx) : null
    }
    const dx = "baf2CoreRequest";

    function Yx(xx) {
      var px;
      return null !== (px = xx.baf2CoreOpen) && void 0 !== px ? px : Ux
    }
    const qx = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function hx(xx) {
      return qx.includes(xx)
    }
    const nx = (xx, px) => px.map((px => [px, [xx]])),
      ox = Object.fromEntries([...nx("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...nx("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...nx("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...nx("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...nx("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...nx("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...nx("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...nx("Parts Bench", ["Focus Lens"]), ...nx("Machine Bench", ["Laser", "Collider"]), ...nx("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...nx("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...nx("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...nx("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...nx("Tool Bench", ["Mob Cage"]), ...nx("Tool Bench", ["Pocket Terminal"]), ...nx("Tool Bench", ["Comet Beacon"]), ...nx("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Lx(xx) {
      var px;
      return null !== (px = ox[xx]) && void 0 !== px ? px : ["Workbench"]
    }

    function Tx(xx) {
      return Lx(xx)[0]
    }
    Px.slice(1).map(((xx, px) => `Core Tier ${px+2}`));
    var Cx = gx(11659);
    const Hx = ["on", "hud", "off"];

    function Bx(xx) {
      return "on" === xx
    }
    const ex = "baf2RxRequest";

    function Xx(xx, px) {
      for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px];
      return {
        baf2RxAt: [xx[0], xx[1], xx[2]],
        baf2RxVerb: px,
        baf2RxArgs: Zx
      }
    }
    const yx = 2,
      Dx = 4,
      Jx = 8,
      Qx = 16,
      Kx = 32,
      Wx = 64,
      tx = 128,
      Ox = 256,
      Vx = 512;
    var Mx = gx(488);
    const Gx = "Mob Farm",
      Sx = {
        Pig: 1,
        Cow: 1,
        Sheep: 1,
        Deer: 1,
        Stag: 1,
        "Draugr Zombie": 2,
        "Draugr Skeleton": 2,
        "Cave Golem": 3,
        "Magma Golem": 3
      },
      ux = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      ix = {
        1: 20,
        2: 60,
        3: 120
      },
      rx = "Caged ",
      mx = " Spawner Block";

    function Ex(xx) {
      return `lifeform:${(0,Mx.Ke)(xx)}`
    }

    function jx(xx) {
      if (!xx) return null;
      if (xx.startsWith(rx)) {
        const px = xx.slice(6);
        return ux.includes(px) ? px : null
      }
      if (xx.endsWith(mx)) {
        const px = xx.slice(0, -14);
        return void 0 !== Sx[px] ? px : null
      }
      return null
    }

    function Rx(xx) {
      return !0 === xx.mobFarm
    }

    function Ax(xx, px) {
      return ix[Sx[px]] * xx.opMs / 1e3
    }
    const xp = new Map;
    const pp = "baf2IslandsRequest",
      gp = "baf2CoopRequest";

    function Zp(xx) {
      const px = Px.findIndex((px => px.unlocks.includes(xx)));
      return px < 0 ? 1 : px + 1
    }

    function Pp(xx) {
      return Math.floor(xx).toLocaleString("en-US")
    }
    var Up = gx(42065);
    const bp = "baf2TerminalRequest";

    function Fp(xx, px) {
      const gx = "number" === typeof xx ? xx : "one" === xx ? 1 : "stack" === xx ? 99 : px;
      return Math.min(px, gx)
    }
    const fp = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function zp(xx) {
      return [0, 1, 2, 3].map((px => 0 !== (xx & 1 << px)))
    }

    function kp(xx) {
      const px = [];
      for (let gx = 8; gx + 2 < xx.length; gx += 3) px.push([xx[gx], xx[gx + 1], xx[gx + 2]]);
      return {
        focus: [xx[0], xx[1], xx[2]],
        lasers: zp(xx[3]),
        open: zp(xx[4]),
        live: zp(xx[5]),
        on: 1 === xx[6],
        state: fp[xx[7]],
        blockers: px
      }
    }
    const sp = "baf2ColRequest",
      ap = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      wp = [{
        item: "Raw Voltite",
        chance: .545
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }, {
        item: "Comet Shard",
        chance: .0025
      }, {
        item: "Dusk Moss",
        chance: .0025
      }];
    const Np = "Biomass",
      lp = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Ip(xx) {
      return {
        input: Np,
        inputAmount: 1,
        output: xx,
        outputAmount: 1
      }
    }
    const cp = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      vp = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      dp = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Yp = function(xx, px) {
        return {
          input: xx,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: px,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      qp = function(xx, px) {
        return {
          ...Yp(xx, px, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      hp = vp.map((xx => qp(xx, "Biomass", 2))),
      np = {
        "Burner Drill": {
          kind: "Burner Drill",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: []
        },
        Crusher: {
          kind: "Crusher",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Yp("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Yp("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Yp("Raw Gold", "Gold Grit", 2), Yp("Messy Stone", "Sand"), Yp("Gravel", "Sand"), Yp("Raw Voltite", "Voltite Dust", 2), Yp("Moonstone", "Moonstone Dust", 4), Yp("Wheat Seeds", "Fertiliser"), Yp("Raw Uranium", "Uranium Grit", 2), qp("Mossy Messy Stone", "Sand"), ...hp],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Yp("Iron Grit", "Iron Bar"), Yp("Copper Grit", "Copper Bar"), Yp("Gold Grit", "Gold Bar"), Yp("Raw Iron", "Iron Bar"), Yp("Raw Copper", "Copper Bar"), Yp("Raw Gold", "Gold Bar"), Yp("Sand", "Glass"), Yp("Messy Stone", "Stone"), ...Mx.od.map((xx => Yp(xx, "Charcoal", 1, 4))), Yp("Wheat", "Bread", 1, 2), ...vp.map(((xx, px) => qp(xx, dp[px])))],
          couplable: !0
        },
        Generator: {
          kind: "Generator",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Coal", "Charcoal"],
          powerMade: 80
        },
        Press: {
          kind: "Press",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Yp("Iron Bar", "Iron Plate"), Yp("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Yp("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Yp("Iron Grit", "Steel Bar", 1, 2)],
          fuels: ["Coal", "Charcoal"],
          couplable: !0
        },
        "Electric Drill": {
          kind: "Electric Drill",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 16
        },
        Assembler: {
          kind: "Assembler",
          opMs: 6e3,
          inputSlot: null,
          inputSlots: [0, 1, 2, 3],
          fuelSlot: null,
          outputSlots: [4, 5, 6],
          recipes: [],
          powerPerOp: 48,
          bench: null
        },
        "Tree Cutter": {
          kind: "Tree Cutter",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: [],
          treeCutter: !0
        },
        "Volt Engine": {
          kind: "Volt Engine",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Voltite Cell"],
          powerMade: 400
        },
        "Deep Drill": {
          kind: "Deep Drill",
          opMs: 1e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 24
        },
        "Shatter Mill": {
          kind: "Shatter Mill",
          opMs: 1e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Yp("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Yp("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Yp("Raw Gold", "Gold Grit", 3), Yp("Raw Voltite", "Voltite Dust", 3), Yp("Messy Stone", "Sand", 2), Yp("Gravel", "Sand", 2), Yp("Moonstone", "Moonstone Dust", 6), Yp("Raw Uranium", "Uranium Grit", 3), qp("Mossy Messy Stone", "Sand", 2), ...hp],
          powerPerOp: 24
        },
        "Sky Tap": {
          kind: "Sky Tap",
          opMs: 12e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 72,
          table: ap
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Yp("Coal", "Diamond", 1, 24), Yp("Voltite Dust", "Moonstone", 1, 12)],
          powerPerOp: 1200
        },
        Recycler: {
          kind: "Recycler",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 48,
          recycles: !0
        },
        "Crop Harvester": {
          kind: "Crop Harvester",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 16,
          field: !0
        },
        "Mob Farm": {
          kind: "Mob Farm",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3, 4, 5, 6],
          recipes: [],
          powerPerOp: 240,
          mobFarm: !0
        },
        ...Up.h
      },
      op = {
        Crusher: [Yp("Spent Pellet", "Glow Dust"), Yp("Wheat Seeds", "Biomass"), Yp("Wheat", "Biomass"), Yp("Dead Bush", "Biomass"), Yp("Dusk Moss", "Biomass"), Yp("Rotten Flesh", "Biomass"), Yp("Bone", "Biomass", 2)],
        "Shatter Mill": [Yp("Spent Pellet", "Glow Dust"), Yp("Wheat Seeds", "Biomass"), Yp("Wheat", "Biomass"), Yp("Dead Bush", "Biomass"), Yp("Dusk Moss", "Biomass"), Yp("Rotten Flesh", "Biomass"), Yp("Bone", "Biomass", 2), ...Mx.od.map((xx => Yp(xx, "Biomass")))],
        Smelter: [Yp("Biomass", "Fertiliser", 2)],
        Press: [Yp("Coal", "Graphite", 1, 4)]
      },
      Lp = "Power Coupler",
      Tp = "Advanced Coupler",
      Cp = "Nova Coupler",
      Hp = [{
        item: Lp,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Tp,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Cp,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Bp = new Map;

    function ep(xx) {
      var px, gx;
      return null !== (px = null !== (gx = xx.fuelSlot) && void 0 !== gx ? gx : xx.couplerSlot) && void 0 !== px ? px : null
    }

    function Xp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!xx.couplable) throw new Error(`${xx.kind} takes no Power Coupler`);
      let gx = Bp.get(xx);
      gx || (gx = [], Bp.set(xx, gx));
      let Zx = gx[px];
      if (!Zx) {
        var Px;
        const {
          divisor: Ux,
          powerPerS: bx
        } = Hp[px - 1], Fx = xx.opMs / Ux, fx = void 0 !== xx.fluidMade || void 0 !== xx.cryoMade ? xx.powerPerOp : bx * Fx / 1e3;
        Zx = {
          ...xx,
          fuelSlot: null,
          couplerSlot: null !== (Px = ep(xx)) && void 0 !== Px ? Px : void 0,
          opMs: Fx,
          powerPerOp: fx,
          coupled: !0
        }, px > 1 && (Zx = {
          ...Zx,
          couplerLevel: px
        }), gx[px] = Zx
      }
      return Zx
    }
    const yp = new Map;
    const Dp = new Map;

    function Jp(xx, px) {
      if (null === px || (gx = px, !lp.includes(gx))) return xx;
      var gx;
      let Zx = Dp.get(px);
      return Zx || (Zx = {
        ...xx,
        recipes: [Ip(px)]
      }, Dp.set(px, Zx)), Zx
    }

    function Qp(xx) {
      return !0 === xx.synth
    }
    const Kp = (xx, px, gx, Zx) => ({
        output: xx,
        outputAmount: px,
        tier: gx,
        inputs: Zx.map((xx => {
          let [px, gx] = xx;
          return {
            item: px,
            amount: gx
          }
        }))
      }),
      Wp = Object.fromEntries([Kp("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Kp("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Kp("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Kp("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Kp("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Kp("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Kp("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Kp("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Kp("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Kp("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Kp("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Kp("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Kp("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Kp("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Kp("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Kp("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Kp("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Kp("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Kp("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Kp("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Kp("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Kp("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Kp("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Kp("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Kp("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Kp("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Kp("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Kp("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Kp("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Kp("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((xx => [xx.output, xx]))),
      tp = new Map;

    function Op(xx, px) {
      let gx = np[xx];
      if (px.atomic && (gx = function(xx) {
          const px = op[xx.kind];
          if (!px) return xx;
          let gx = yp.get(xx.kind);
          if (!gx) {
            const Zx = new Set(px.map((xx => xx.input))),
              Px = xx.recipes.filter((xx => !Zx.has(xx.input)));
            gx = {
              ...xx,
              recipes: [...Px, ...px]
            }, yp.set(xx.kind, gx)
          }
          return gx
        }(gx)), gx.synth) return Jp(gx, px.taught);
      if (px.coupled && gx.couplable) return Xp(gx, px.level);
      const Zx = gx.inputSlots && null !== px.taught ? Wp[px.taught] : void 0;
      if (!Zx) return gx;
      const Px = `${xx}|${Zx.output}`;
      let Ux = tp.get(Px);
      return Ux || (Ux = {
        ...gx,
        bench: Zx
      }, tp.set(Px, Ux)), Ux
    }
    const Vp = ["Diamond", "Moonstone"];

    function Mp(xx) {
      return new Set(xx.flatMap((xx => xx.bonus ? [xx.output, xx.bonus.item] : [xx.output])).filter((xx => !Vp.includes(xx))))
    }
    const Gp = Object.values(np).flatMap((xx => xx.recipes));
    Mp(Gp.filter((xx => !0 !== xx.nuclear))), Mp([...Gp.filter((xx => !0 === xx.nuclear)), ...Object.values(op).flat()]);

    function Sp(xx) {
      return null === xx.inputSlot && void 0 === xx.inputSlots && void 0 === xx.powerMade && void 0 === xx.fluidMade && !xx.treeCutter && void 0 === xx.table
    }

    function ip(xx) {
      return !0 === xx.treeCutter
    }
    const rp = ["Voltite Cell"];

    function mp(xx) {
      var px, gx;
      return null !== (px = null === (gx = xx.fuels) || void 0 === gx ? void 0 : gx.some((xx => rp.includes(xx)))) && void 0 !== px && px
    }
    const Ep = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Mx.od.map((xx => [xx, 8e3]))),
        ...Object.fromEntries(Mx.Sd.map((xx => [xx, 2e3]))),
        "Voltite Cell": 12e4
      },
      jp = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Rp = {
        "Uranium Deposit": 4e3
      };

    function Ap(xx) {
      var px;
      return null !== (px = Object.keys(jp).find((px => jp[px] === xx))) && void 0 !== px ? px : null
    }

    function xg(xx) {
      return cp.includes(xx)
    }

    function pg(xx) {
      return !0 !== xx.nuclear || Fx()
    }
    var gg = gx(475);
    var Zg = gx(11734),
      Pg = gx(11666),
      Ug = gx(11738),
      bg = gx(11731);
    const Fg = "Reactor Controller",
      fg = "Reactor Port",
      zg = "Battery Cell",
      kg = ["fuel", "water", "waste"],
      sg = {
        fuel: fg,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      ag = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      wg = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Ng = "Reactor Frame",
      lg = "Reactor Glass",
      Ig = {
        edge: [Ng],
        cap: [lg, fg],
        wall: [lg, fg],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Fg]
      },
      cg = {
        edge: [zg],
        cap: [zg],
        wall: [zg],
        inside: [zg],
        ctrl: [zg]
      },
      vg = ["edge", "cap", "wall", "inside"],
      dg = ["Reactor Slag"];

    function Yg(xx) {
      return dg.includes(qg(xx))
    }

    function qg(xx) {
      const px = xx.indexOf("|");
      return px < 0 ? xx : xx.slice(0, px)
    }

    function hg(xx) {
      return qg(xx) === Fg ? "reactor" : null
    }

    function ng(xx) {
      return qg(xx) !== fg ? null : xx.endsWith("|Water") ? "water" : xx.endsWith("|Waste") ? "waste" : "fuel"
    }

    function og(xx) {
      const px = ng(xx);
      return null === px ? null : Cg(sg[kg[(kg.indexOf(px) + 1) % kg.length]], function(xx) {
        return xx.includes(Lg)
      }(xx))
    }
    const Lg = "|meta|rot1|Formed",
      Tg = new Set([Ng, lg, fg]);

    function Cg(xx, px) {
      var gx;
      const Zx = qg(xx);
      if (!Tg.has(Zx)) return xx;
      if (Zx !== fg) return px ? Zx + Lg : Zx;
      const Px = null !== (gx = ng(xx)) && void 0 !== gx ? gx : "fuel";
      return px ? "fuel" === Px ? Zx + Lg : `${Zx}${Lg}|${"water"===Px?"Water":"Waste"}` : sg[Px]
    }

    function Hg(xx, px) {
      const gx = rg(xx, px);
      if ("Air" === gx) return !1;
      const Zx = "reactor" === xx ? Ig : cg;
      return vg.some((xx => Zx[xx].includes(gx))) || "reactor" === xx && dg.includes(gx)
    }

    function Bg(xx) {
      return wg[xx]
    }

    function eg(xx) {
      var px;
      return null !== (px = ag[xx]) && void 0 !== px ? px : ag[1]
    }

    function Xg(xx) {
      const [px, , gx] = eg(xx);
      return [gx, 0, -px]
    }

    function yg(xx, px, gx, Zx, Px, Ux) {
      return {
        ctrl: [xx[0], xx[1], xx[2]],
        rot: ag[px] ? px : 1,
        w: gx,
        h: Zx,
        d: Px,
        cu: Ux[0],
        cv: Ux[1]
      }
    }

    function Dg(xx, px) {
      return "reactor" === xx ? [Math.floor((px - 1) / 2), 0] : [0, 0]
    }

    function Jg(xx, px, gx, Zx, Px) {
      let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xx.rot;
      if (gx === xx.w && Zx === xx.h && Px === xx.d && Ux === xx.rot) return xx;
      const [bx] = Dg(px, xx.w);
      if (xx.cu === bx && xx.cv <= 1) return yg(xx.ctrl, Ux, gx, Zx, Px, Dg(px, gx));
      const Fx = (xx, px) => Math.max(1, Math.min(px, xx));
      return yg(xx.ctrl, Ux, gx, Zx, Px, [Fx(xx.cu, gx - 2), 0 === xx.cv ? 0 : Fx(xx.cv, Zx - 2)])
    }
    const Qg = 11,
      Kg = 2 * Qg + 1;
    new Uint8Array(Kg * Kg * Kg);

    function Wg(xx) {
      return xx.w * xx.h * xx.d
    }

    function tg(xx) {
      const px = Xg(xx.rot);
      return [xx.ctrl[0] - px[0] * xx.cu, xx.ctrl[1] - xx.cv, xx.ctrl[2] - px[2] * xx.cu]
    }

    function Og(xx) {
      return xx.cv * xx.d * xx.w + xx.cu
    }

    function Vg(xx, px) {
      const gx = px % xx.w,
        Zx = Math.floor(px / xx.w) % xx.d;
      return [gx, Math.floor(px / (xx.w * xx.d)), Zx]
    }

    function Mg(xx, px) {
      const [gx, Zx, Px] = Vg(xx, px), Ux = tg(xx), bx = eg(xx.rot), Fx = Xg(xx.rot);
      return [Ux[0] + Fx[0] * gx - bx[0] * Px, Ux[1] + Zx, Ux[2] + Fx[2] * gx - bx[2] * Px]
    }

    function Gg(xx, px) {
      const gx = tg(xx),
        Zx = eg(xx.rot),
        Px = Xg(xx.rot),
        Ux = px[0] - gx[0],
        bx = px[2] - gx[2],
        Fx = Ux * Px[0] + bx * Px[2],
        fx = -(Ux * Zx[0] + bx * Zx[2]),
        zx = px[1] - gx[1];
      return Fx < 0 || Fx >= xx.w || zx < 0 || zx >= xx.h || fx < 0 || fx >= xx.d ? -1 : (zx * xx.d + fx) * xx.w + Fx
    }

    function Sg(xx, px) {
      if (px === Og(xx)) return "ctrl";
      const [gx, Zx, Px] = Vg(xx, px), Ux = 0 === Zx || Zx === xx.h - 1, bx = Number(0 === gx || gx === xx.w - 1) + Number(Ux) + Number(0 === Px || Px === xx.d - 1);
      return bx >= 2 ? "edge" : 1 === bx ? Ux ? "cap" : "wall" : "inside"
    }

    function ug(xx, px) {
      const [gx, Zx, Px] = Vg(xx, px);
      return 0 === gx || gx === xx.w - 1 || 0 === Zx || Zx === xx.h - 1 || 0 === Px || Px === xx.d - 1 ? -1 : ((Zx - 1) * (xx.d - 2) + (Px - 1)) * (xx.w - 2) + (gx - 1)
    }

    function ig(xx, px) {
      const gx = xx.w - 2,
        Zx = xx.d - 2,
        Px = px % gx + 1,
        Ux = Math.floor(px / gx) % Zx + 1;
      return ((Math.floor(px / (gx * Zx)) + 1) * xx.d + Ux) * xx.w + Px
    }

    function rg(xx, px) {
      const gx = qg(px);
      return "reactor" === xx && gx === Fg ? Ng : gx
    }

    function mg(xx, px, gx) {
      const Zx = "ctrl" === px ? qg(gx) : rg(xx, gx);
      return ("reactor" === xx ? Ig : cg)[px].includes(Zx) ? "ok" : "Air" === Zx ? "missing" : Hg(xx, gx) ? "wrong" : "blocked"
    }

    function Eg(xx, px) {
      return "battery" === xx ? zg : "inside" === px ? null : function(xx, px) {
        if ("inside" === px || "ctrl" === px || "battery" === xx) return null;
        return "edge" === px ? Ng : lg
      }(xx, px)
    }
    const jg = {
        LASER_DRAW: 5e3,
        FOCUS_BY_LASERS: [0, 1e3, 2500, 5e3, 8e3],
        NOVA_FOCUS: 48e4,
        NOVA_SA: 16,
        NOVA_GD: 4,
        SA_CAP: 128,
        GD_CAP: 32,
        OUT_CAP: 16,
        MIN_SPOTS: 2,
        LASER_D: 3,
        RESERVE_MIN: 8e3,
        RESERVE_CAP_SHARE: .5,
        SHORT_BACKOFF_MS: 5e3,
        BEAM_OFF_MS: 7e3,
        HIT_MS: 250,
        HIT_HP: 10,
        WARN_CLEAR_MS: 1e4,
        GHOST_REACH: 12,
        MAX_PER_ISLAND: 8
      },
      Rg = "Collider",
      Ag = "Laser",
      xZ = "Star Alloy",
      pZ = "Glow Dust",
      gZ = [Rg, "_Collider Focus"];

    function ZZ(xx) {
      return gZ.indexOf(qg(xx))
    }

    function PZ(xx) {
      return qg(xx) === Ag
    }

    function UZ(xx) {
      return [
        [xx[0], xx[1], xx[2]],
        [xx[0], xx[1] + 1, xx[2]]
      ]
    }
    const bZ = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function FZ(xx, px, gx) {
      const Zx = bZ[px];
      return [xx[0] + Zx[0] * gx, xx[1], xx[2] + Zx[2] * gx]
    }

    function fZ(xx, px) {
      if (px[1] !== xx[1]) return null;
      const gx = px[0] - xx[0],
        Zx = px[2] - xx[2];
      if (0 !== gx === (0 !== Zx)) return null;
      const Px = Math.abs(gx + Zx);
      if (Px > jg.LASER_D) return null;
      return {
        dir: Zx < 0 ? 0 : gx > 0 ? 1 : Zx > 0 ? 2 : 3,
        Gb: Px
      }
    }

    function zZ(xx, px, gx) {
      const Zx = px => Math.abs(xx[0] - px[0]) <= 1 && Math.abs(xx[1] - px[1]) <= 1;
      return Zx(px) || Zx(gx)
    }

    function kZ(xx, px) {
      return function(xx, px, gx, Zx) {
        return [0, 1, 2, 3].map((Px => {
          for (let Ux = 1; Ux <= jg.LASER_D; Ux++) {
            const bx = FZ(xx, Px, Ux);
            if (zZ([bx[0], bx[2]], px, gx) || !Zx(bx)) return !1
          }
          return !0
        }))
      }(UZ(xx)[1], px.spawnXZ, px.coreXZ, (xx => xx[1] >= Zg.u && xx[1] < Zg.u + Zg.x && xx[0] >= px.minXZ[0] && xx[0] <= px.maxXZ[0] && xx[2] >= px.minXZ[1] && xx[2] <= px.maxXZ[1]))
    }
    const sZ = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function aZ(xx) {
      return Math.max(48 + 16 * xx, cx(xx).machineAllowance)
    }
    const wZ = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function NZ(xx) {
      const px = xx.split("|")[0];
      return wZ.includes(px) ? "Solar Panel" : px === Ug.d ? "Fluid Pipe" : ZZ(px) >= 0 ? "Collider" : (gx = px, sZ.includes(gx) ? px : null);
      var gx
    }
    const lZ = "buildAFactory2Game:solarPanelDescription";
    const IZ = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function cZ(xx, px) {
      var gx;
      return null !== (gx = IZ.find((gx => {
        var Zx;
        return (null !== (Zx = xx.level(gx)) && void 0 !== Zx ? Zx : 0) >= px
      }))) && void 0 !== gx ? gx : null
    }
    const vZ = "buildAFactory2Game:";
    let dZ = null;
    const YZ = {
        Workbench: "lookWorkbench",
        Furnace: "lookFurnace",
        Chest: "lookChest",
        Stone: "lookStone",
        "Messy Stone": "lookMessyStone",
        Gravel: "lookGravel",
        Sand: "lookSand",
        "Tilled Soil": "lookTilledSoil",
        "Fertilised Soil": "lookFertilisedSoil",
        "Wheat Seeds": "lookWheatGrowing",
        Wheat: "lookWheatRipe",
        "Loot Chest": "lookRuinChest"
      },
      qZ = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      hZ = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      nZ = {
        "Loot Chest": `${vZ}lookRuinChestName`
      };

    function oZ(xx, px) {
      var gx, Zx, Px;
      let Ux = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px;
      if ("Solar Panel" === NZ(px)) return {
        name: (0, Mx.Re)(xx.displayName("Solar Panel")),
        detail: lZ,
        detailItem: null
      };
      const bx = px.endsWith(" Ore"),
        fx = (dZ ??= new Set([...Object.keys((0, Pg.h)()), ...Object.keys((0, Ug.v)())].map((xx => xx.split("|")[0]))), dZ).has(px),
        zx = bx || fx ? null : function(xx) {
          var px;
          return xx.endsWith(" Log") && !xx.startsWith("Barkless ") ? "lookLog" : xx.endsWith(" Sapling") ? "lookSapling" : xx.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (px = YZ[xx]) && void 0 !== px ? px : null
        }(px);
      if (!xx.isBlock(px) || !bx && !fx && null === zx) return null;
      const kx = null !== (gx = nZ[px]) && void 0 !== gx ? gx : (0, Mx.cc)(px, null !== (Zx = xx.displayName(Ux)) && void 0 !== Zx ? Zx : xx.displayName(px));
      if (null !== zx) return {
        name: kx,
        detail: `${vZ}${zx}`,
        detailItem: null
      };
      const sx = null !== (Px = qZ[px]) && void 0 !== Px ? Px : Fx() ? hZ[px] : void 0;
      if (fx && void 0 !== sx) return {
        name: kx,
        detail: `${vZ}${sx}`,
        detailItem: null
      };
      const ax = jp[px];
      if (void 0 !== ax) return {
        name: kx,
        detail: `${vZ}lookDeposit`,
        detailItem: (0, Mx.cc)(ax, xx.displayName(ax))
      };
      const wx = xx.harvestLevel(px);
      if (bx && "rock" === xx.harvestType(px) && 0 !== wx) {
        const px = cZ(xx, null !== wx && void 0 !== wx ? wx : 0);
        if (px === IZ[0]) return {
          name: kx,
          detail: `${vZ}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== px) return {
          name: kx,
          detail: `${vZ}lookPickaxe`,
          detailItem: (0, Mx.cc)(px, xx.displayName(px))
        }
      }
      return {
        name: kx,
        detail: (0, Mx.Re)(xx.description(px)),
        detailItem: null
      }
    }

    function LZ(xx) {
      return xx < Zg.u - 24
    }
    const TZ = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const CZ = "Wrench",
      HZ = "Nova Wrench";

    function BZ(xx) {
      return xx === CZ || xx === HZ
    }
    const eZ = [...Zg.N, "Belt Lift", "Belt Drop"];
    const XZ = ["Belt Lift", "Belt Drop"],
      yZ = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function DZ(xx) {
      return xx.split("|")[0]
    }

    function JZ(xx) {
      const px = /\|rot(\d)/.exec(xx);
      return px ? Number(px[1]) : 1
    }

    function QZ(xx) {
      return xx % 4 + 1
    }

    function KZ(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === px && "" === gx ? xx : `${xx}|meta|rot${px}${gx}`
    }

    function WZ(xx) {
      return DZ(xx) === Zg.F ? (0, Zg.W)(xx) ? "gateRight" : "gateLeft" : (0, Zg.Z)(xx)
    }

    function tZ(xx) {
      const px = DZ(xx),
        gx = JZ(xx);
      if (Zg.N.includes(px)) return (0, Zg.P)(px, QZ(gx), null);
      if (px === Zg.l) return (0, Zg.db)(QZ(gx), (0, Zg.X)(xx));
      if (px === Zg.H) {
        const Zx = yZ[(0, Zg.Z)(xx)];
        return null === Zx ? KZ(px, QZ(gx)) : KZ(px, gx, Zg.L[Zx])
      }
      return px === Zg.F ? (0, Zg.W)(xx) ? KZ(px, QZ(gx)) : KZ(px, gx, Zg.q) : bg.e.includes(px) && !XZ.includes(px) || xg(px) ? KZ(px, QZ(gx)) : null
    }

    function OZ(xx) {
      return bg.e.includes(xx) || xg(xx) || null !== NZ(xx)
    }

    function VZ(xx) {
      return "Solar Panel" === NZ(xx)
    }
    const MZ = "buildAFactory2Game:",
      GZ = {
        leftFront: `${MZ}lookSplitDetail_leftFront`,
        frontRight: `${MZ}lookSplitDetail_frontRight`,
        gateRight: `${MZ}lookGateDetail_gateRight`
      };

    function SZ(xx, px) {
      var gx;
      let Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Px = WZ(xx),
        Ux = null === Px ? null : `${MZ}${Px.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Px}`,
        bx = null === Px ? null : null !== (gx = GZ[Px]) && void 0 !== gx ? gx : null;
      if (BZ(px) && Zx) {
        const gx = DZ(xx);
        return px === HZ && Fx() && function(xx) {
          return eZ.includes(DZ(xx))
        }(xx) ? {
          mode: Ux,
          detail: bx,
          next: `${MZ}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Ux,
          detail: bx,
          next: OZ(gx) && !VZ(gx) ? `${MZ}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const fx = BZ(px) ? tZ(xx) : null;
      if (null === fx) return {
        mode: Ux,
        detail: bx,
        next: null,
        nextState: null
      };
      const zx = WZ(fx);
      return null === zx || JZ(fx) !== JZ(xx) ? {
        mode: Ux,
        detail: bx,
        next: `${MZ}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Ux,
        detail: bx,
        next: `${MZ}lookWrenchNext`,
        nextState: `${MZ}lookWrenchState_${zx}`
      }
    }
    const uZ = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const iZ = "Arc Caster",
      rZ = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      mZ = (Object.values(rZ), "Jet Chestplate"),
      EZ = "Nova Jet Chestplate",
      jZ = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      RZ = Object.values(jZ);

    function AZ(xx, px, gx) {
      return Math.min(function(xx) {
        return Fx() && sx(xx) >= 5 ? 20 : 10
      }(gx), Math.floor(function(xx, px) {
        return Math.max(0, xx) + (Fx() ? Math.max(0, px) : 0)
      }(xx, px) / 5))
    }

    function xP(xx, px, gx) {
      const Zx = AZ(px, gx, xx),
        Px = sx(xx),
        Ux = (Px >= 3 ? 55 : Px >= 1 ? 50 : xx >= 8 ? 45 : 30) + Zx,
        bx = Math.max(100 + Zx, 2 * Ux);
      return {
        arcDamage: Ux,
        arcPierce: xx >= 7 ? 2 : 1,
        arcChain: xx >= 10,
        barrierMax: (Px >= 4 ? 100 : Px >= 2 ? 90 : xx >= 9 ? 80 : xx >= 6 ? 60 : 40) + 5 * Zx,
        barrierRegenPerS: Px >= 5 ? 20 : xx >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Zx,
        novaShieldRegenPerS: 32,
        bladeDamage: bx,
        bladePunch: Math.round(.5 * bx),
        forgeRank: Zx
      }
    }
    const pP = {
      6: "gearPerkStage1",
      7: "gearPerkStage2",
      8: "gearPerkStage3",
      9: "gearPerkStage4",
      10: "gearPerkStage5",
      11: "gearPerkAtomic1",
      12: "gearPerkAtomic2",
      13: "gearPerkAtomic3",
      14: "gearPerkAtomic4",
      15: "gearPerkAtomic5"
    };
    var gP = gx(40344),
      ZP = gx(3911),
      PP = gx(3903),
      UP = gx(24),
      bP = gx(1980),
      FP = gx(1352),
      fP = gx.n(FP);

    function zP(xx) {
      return !0 === xx.field
    }
    const kP = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function sP(xx) {
      return kP.has(xx) ? `buildAFactory2Game:itemPlural_${(0,Mx.Ke)(xx)}` : null
    }
    var aP = gx(1429),
      wP = gx(1693),
      NP = gx(2556),
      lP = gx(2357),
      IP = gx(1720),
      cP = gx(40338),
      vP = gx(32),
      dP = gx(40330),
      YP = gx(42135);
    const qP = "baf2QuestView",
      hP = "baf2PlayerY",
      nP = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class oP {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = xx, this.view = {
          name: null,
          rows: [],
          reward: null,
          goal: null,
          pulse: 0,
          itemNames: {},
          side: null,
          sideCameUpAt: 0,
          tier: null,
          core: null,
          chapters: null,
          also: [],
          depth: null,
          tutorial: "on",
          tutorialKnown: !1
        }, this.pickedTutorial = null, this.pickSeq = 0, this.serverTutorial = "on", this.pickTimer = null, this.clearTimer = null, this.sidesSeen = new Set, this.playerY = null
      }
      get() {
        return this.view
      }
      set(xx, px) {
        var gx, Zx, Px, Ux, bx, Fx, fx, zx;
        const kx = JSON.stringify(xx.baf2QuestName) === JSON.stringify(this.view.name),
          sx = new Set(this.view.rows.filter((xx => xx.done)).map((xx => xx.id))),
          ax = new Set(this.view.rows.filter((xx => xx.justFinished)).map((xx => xx.id))),
          wx = xx.baf2QuestSide,
          Nx = null !== wx && !0 === xx.baf2QuestSideFocus;
        let lx = !1,
          Ix = 0;
        const cx = xx.baf2QuestSteps.map((xx => {
            const px = yP(xx, nP.has(xx[0]) ? xx[0] : "" + Ix++),
              gx = kx && px.done && !sx.has(px.id);
            return px.justFinished = gx || kx && px.done && ax.has(px.id), lx ||= gx, px
          })),
          vx = XP(cx);
        vx >= 0 && !Nx && (cx[vx].current = !0);
        const dx = !kx && null !== xx.baf2QuestName,
          Yx = JSON.stringify(wx && [wx[0], wx[1]]),
          qx = Yx === JSON.stringify(null !== (gx = null === (Zx = this.view.side) || void 0 === Zx ? void 0 : Zx.name) && void 0 !== gx ? gx : null),
          hx = null !== wx && !this.sidesSeen.has(Yx);
        hx && this.sidesSeen.add(Yx), this.serverTutorial = null !== (Px = xx.baf2QuestTutorial) && void 0 !== Px ? Px : "on", (null !== (Ux = xx.baf2QuestTutorialSeq) && void 0 !== Ux ? Ux : 0) >= this.pickSeq && this.endPick();
        const nx = !kx || !qx || xx.baf2QuestTier !== this.view.tier;
        this.view = {
          name: xx.baf2QuestName,
          rows: cx,
          reward: xx.baf2QuestReward,
          goal: xx.baf2QuestGoal,
          pulse: this.view.pulse + (lx || dx ? 1 : 0),
          itemNames: px,
          side: wx && {
            name: [wx[0], wx[1]],
            row: {
              ...yP(wx[2], "side"),
              current: Nx
            },
            goal: null !== (bx = wx[3]) && void 0 !== bx ? bx : null
          },
          sideCameUpAt: hx ? Date.now() : this.view.sideCameUpAt,
          tier: xx.baf2QuestTier,
          core: xx.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Fx = xx.baf2QuestAlso) && void 0 !== Fx ? Fx : [],
          depth: null !== (fx = xx.baf2QuestDepth) && void 0 !== fx ? fx : null,
          tutorial: null !== (zx = this.pickedTutorial) && void 0 !== zx ? zx : this.serverTutorial,
          tutorialKnown: !0
        }, this.Ak(), lx && this.scheduleClear(), nx && this.requestBook()
      }
      setTutorial(xx) {
        return this.endPick(), this.pickedTutorial = xx, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Ak()
        }), YP.b), this.view = {
          ...this.view,
          tutorial: xx
        }, this.Ak(), this.pickSeq
      }
      onPlayerY(xx) {
        const px = Math.floor(xx);
        px !== this.playerY && (this.playerY = px, this.view.depth && vP.m.Ak(hP, px))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(xx) {
        this.view = {
          ...this.view,
          chapters: xx.baf2BookChapters
        }, this.Ak()
      }
      dispose() {
        this.stopClear(), this.endPick()
      }
      endPick() {
        this.pickedTutorial = null, null !== this.pickTimer && (clearTimeout(this.pickTimer), this.pickTimer = null)
      }
      stopClear() {
        null !== this.clearTimer && (clearTimeout(this.clearTimer), this.clearTimer = null)
      }
      scheduleClear() {
        this.stopClear(), this.clearTimer = setTimeout((() => {
          this.clearTimer = null, this.view = {
            ...this.view,
            rows: this.view.rows.map((xx => xx.justFinished ? {
              ...xx,
              justFinished: !1
            } : xx))
          }, this.Ak()
        }), 2400)
      }
      Ak() {
        vP.m.Ak(qP, this.view, !0)
      }
    }

    function LP(xx, px) {
      return xx.sideCameUpAt > 0 && px - xx.sideCameUpAt < 2400
    }

    function TP(xx) {
      return (null === xx.name || CP(xx)) && null === xx.side && null !== xx.chapters
    }

    function CP(xx) {
      var px;
      return "quest_forgeOngoing" === (null === (px = xx.name) || void 0 === px ? void 0 : px[0])
    }

    function HP(xx) {
      return xx.filter((xx => !nP.has(xx.key)))
    }

    function BP(xx) {
      return xx.key.startsWith("stepCraft")
    }

    function eP(xx, px) {
      const gx = new Set,
        Zx = xx.side ? [...xx.rows, xx.side.row] : xx.rows;
      for (const Ux of Zx)
        if (!Ux.done) {
          !Ux.item || px && !BP(Ux) || gx.add(Ux.item);
          for (const [xx, px, Zx] of null !== (Px = Ux.chips) && void 0 !== Px ? Px : []) {
            var Px;
            px < Zx && gx.add(xx)
          }
        } return gx
    }

    function XP(xx) {
      const px = xx.findIndex((xx => !xx.done && !xx.away));
      return px >= 0 ? px : xx.findIndex((xx => !xx.done))
    }

    function yP(xx, px) {
      let [gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx] = xx;
      return {
        id: px,
        key: gx,
        params: Zx,
        item: Px,
        amount: Ux,
        total: bx,
        done: Fx,
        chips: null !== fx && void 0 !== fx ? fx : null,
        current: !1,
        away: !0 === zx,
        madeFor: null !== kx && void 0 !== kx ? kx : [],
        also: null !== sx && void 0 !== sx ? sx : [],
        justFinished: !1
      }
    }
    const DP = "baf2QuestItems",
      JP = new Set;
    let QP = new Set,
      KP = null;

    function WP(xx) {
      const px = Bx(xx.tutorial),
        gx = px ? eP(xx, !0) : JP;
      "inventory" === UP.e.get("openInGameMenuName") ? (KP = null, (0, dP.u)(gx)) : KP = gx;
      const Zx = px ? eP(xx, !1) : JP;
      (0, cP.b)(Zx, QP) || (QP = Zx, vP.m.Ak(DP, QP))
    }

    function tP() {
      return (0, IP.d)(DP, (() => QP))
    }
    var OP = gx(42138);
    const VP = [{
      item: "Relay Coil",
      amount: 1,
      weight: 25,
      fromTier: 1,
      untilTier: 2,
      prize: !0
    }, {
      item: "Iron Bar",
      amount: 4,
      weight: 12,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Bar",
      amount: 4,
      weight: 14,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Wire",
      amount: 6,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Iron Plate",
      amount: 3,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Gold Bar",
      amount: 2,
      weight: 10,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Motor",
      amount: 1,
      weight: 8,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Deposit Seed (Copper)",
      amount: 1,
      weight: 4,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 6
      },
      prize: !0
    }, {
      item: "Steel Bar",
      amount: 2,
      weight: 2,
      fromTier: 3
    }, {
      item: "Logic Board",
      amount: 1,
      weight: 6,
      fromTier: 3
    }, {
      item: "Raw Voltite",
      amount: 2,
      weight: 10,
      fromTier: 3,
      later: {
        tier: 4,
        weight: 3
      }
    }, {
      item: "Machine Hull",
      amount: 1,
      weight: 4,
      fromTier: 3
    }, {
      item: "Diamond",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Gold)",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Voltite)",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Voltite Cell",
      amount: 1,
      weight: 4,
      fromTier: 4
    }, {
      item: "Dusk Moss",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Moonstone",
      amount: 1,
      weight: 12,
      fromTier: 4,
      later: {
        tier: 5,
        weight: 6
      },
      prize: !0
    }, {
      item: "Comet Shard",
      amount: 2,
      weight: 12,
      fromTier: 5,
      prize: !0
    }];

    function MP(xx, px) {
      return [`Deposit Seed (${xx})`, {
        item: jp[`${xx} Deposit`],
        amount: px
      }]
    }
    const GP = Object.fromEntries([MP("Coal", 8), MP("Iron", 8), MP("Copper", 8), MP("Gold", 6), MP("Voltite", 4), MP("Uranium", 4)]),
      SP = "Relay Coil",
      uP = new Map;

    function iP(xx) {
      let px = uP.get(xx);
      if (!px) {
        const gx = Math.max(1, xx);
        px = VP.filter((xx => {
          var px;
          return gx >= xx.fromTier && gx <= (null !== (px = xx.untilTier) && void 0 !== px ? px : 1 / 0)
        })).map((xx => xx.later && gx >= xx.later.tier ? {
          ...xx,
          weight: xx.later.weight
        } : xx)), uP.set(xx, px)
      }
      return px
    }

    function rP(xx) {
      return iP(xx).some((xx => {
        let {
          item: px
        } = xx;
        return px === SP
      }))
    }

    function mP(xx) {
      return xx.startsWith("Deposit Seed (")
    }

    function EP(xx, px) {
      const gx = iP(xx);
      return px ? gx.filter((xx => px(xx.item))) : gx
    }

    function jP(xx) {
      return xx.reduce(((xx, px) => xx + px.weight), 0)
    }

    function RP(xx, px) {
      const gx = EP(xx, px),
        Zx = jP(gx);
      return gx.map((xx => ({
        find: xx,
        chance: xx.weight / Zx
      })))
    }
    const AP = 6e4,
      xU = new Intl.NumberFormat("en-US");

    function pU(xx, px) {
      const gx = xx >= 10 ? Math.round(xx) : Math.round(10 * xx) / 10;
      return 0 === gx ? "0" : `${px}${xU.format(gx)}`
    }

    function gU(xx) {
      return xx < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? xU.format(xx) : xx < 1e6 ? `${xx<1e5?Math.floor(xx/100)/10:Math.floor(xx/1e3)}k` : Math.floor(xx / 1e5) / 10 + "M"
    }

    function ZU(xx) {
      return xx < 0 ? "\u2212" + -xx : String(xx)
    }

    function PU(xx, px) {
      const gx = Math.max(1, Math.round(px));
      if (gx < 60) return xx("buildAFactory2Game:durationSeconds", {
        seconds: String(gx)
      });
      const Zx = Math.round(gx / 60);
      if (Zx < 60) return xx("buildAFactory2Game:durationMinutes", {
        minutes: String(Zx)
      });
      const Px = String(Math.floor(Zx / 60));
      return Zx % 60 === 0 ? xx("buildAFactory2Game:durationWholeHours", {
        hours: Px
      }) : xx("buildAFactory2Game:durationHours", {
        hours: Px,
        minutes: String(Zx % 60)
      })
    }
    var UU = gx(42143),
      bU = gx(1526);

    function FU(xx, px) {
      return null !== xx && xx > px + 1
    }

    function fU(xx) {
      const px = 100 * xx;
      return String(px <= 0 || px >= 1 ? Math.round(px) : Math.max(.1, Math.round(10 * px) / 10))
    }

    function zU(xx) {
      let {
        item: px,
        amount: gx
      } = xx;
      return (0, bU.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, bU.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, bU.jsx)(NP.d, {
            itemName: px,
            amount: 0
          })
        }), gx > 1 && (0, bU.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", gx]
        })]
      })
    }

    function kU(xx) {
      let {
        label: px,
        names: gx
      } = xx;
      const [Px, Ux] = (0, Zx.useState)(!1), bx = gx.join(" / ");
      return (0, bU.jsxs)(bU.Fragment, {
        children: [(0, bU.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: bx,
          "aria-expanded": Px,
          onClick: () => {
            Ux(!Px)
          },
          children: px
        }), Px && (0, bU.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: bx
        })]
      })
    }

    function sU(xx) {
      let {
        tier: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)(), {
        key: Zx,
        params: Px
      } = wx(px, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Ux = gx(`buildAFactory2Game:${Zx}`, Px);
      return (0, bU.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, bU.jsx)(wP.b, {
          name: "lock"
        }), Ux]
      })
    }
    const aU = (0, Zx.createContext)(null);

    function wU() {
      const {
        t: xx
      } = (0, aP.D)(), px = (0, Zx.useContext)(aU);
      return (0, Zx.useEffect)((() => null === px || void 0 === px ? void 0 : px()), [px]), (0, bU.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: xx("buildAFactory2Game:recipeForQuest"),
        "aria-label": xx("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function NU(xx) {
      let {
        title: px,
        count: gx,
        children: Px,
        startOpen: Ux = !0
      } = xx;
      const {
        t: bx
      } = (0, aP.D)(), [Fx, fx] = (0, Zx.useState)((() => Ux && !(0, UU.b)())), [zx, kx] = (0, Zx.useState)(0), sx = (0, Zx.useCallback)((() => (kx((xx => xx + 1)), () => {
        kx((xx => xx - 1))
      })), []);
      return (0, bU.jsxs)("div", {
        className: fP()("Baf2Recipes", {
          Open: Fx
        }),
        children: [(0, bU.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            fx(!Fx)
          },
          "aria-expanded": Fx,
          children: [bx("buildAFactory2Game:recipesToggle", {
            title: px,
            count: String(gx)
          }), (0, bU.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Fx ? "\u25be" : "\u25b8"
          })]
        }), Fx && (0, bU.jsxs)(aU.Provider, {
          value: sx,
          children: [(0, bU.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Px
          }), zx > 0 && (0, bU.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, bU.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), bx("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const lU = "buildAFactory2Game:",
      IU = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const cU = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      vU = {
        "Uranium Grit": Ux,
        "Raw Uranium": Ux
      };

    function dU(xx) {
      var px;
      return null !== (px = vU[xx]) && void 0 !== px ? px : Math.max(Zp(xx), cU[xx] ? Zp(cU[xx]) : 1, function(xx) {
        const px = Px.findIndex((px => px.cost.some((px => px.item === xx))));
        return px > Ux ? px : 1
      }(xx))
    }

    function YU(xx, px) {
      return qU(px) ? dU(px) : function(xx) {
        if (IU.has(xx)) return 1;
        const px = Px.findIndex((px => px.newDeposits.some((px => {
          let {
            block: gx
          } = px;
          return gx === xx
        }))));
        return px < 0 ? 1 : px + 1
      }(xx)
    }

    function qU(xx) {
      return xx in vU || sx(dU(xx)) > 0
    }

    function hU(xx, px) {
      return Op(xx, {
        coupled: !1,
        taught: null,
        atomic: Fx() && px >= 11
      }).recipes
    }

    function nU(xx, px) {
      const gx = ax(xx, px, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sx(xx) > 0);
      return "open" === gx || "locked" === gx
    }

    function oU(xx, px) {
      return xx.map(((xx, gx) => ({
        value: xx,
        idx: gx,
        tier: px(xx)
      }))).sort(((xx, px) => xx.tier - px.tier || xx.idx - px.idx)).map((xx => {
        let {
          value: px
        } = xx;
        return px
      }))
    }

    function LU(xx, px, gx) {
      const Zx = ax(xx, px);
      if ("hidden" === Zx || "open" === Zx) return null;
      if ("teaser" === Zx) return {
        tag: {
          translationKey: `${lU}${gx?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${lU}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Px = wx(xx, {
          tier: gx ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Ux = wx(xx, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${lU}${Px.key}`,
          params: Px.params
        },
        reason: {
          translationKey: `${lU}${Ux.key}`,
          params: Ux.params
        }
      }
    }

    function TU(xx) {
      return !mP(xx)
    }

    function CU(xx) {
      let {
        seconds: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)();
      return (0, bU.jsx)(NU, {
        title: gx("buildAFactory2Game:recipesCuts", {
          seconds: px
        }),
        count: 1,
        children: (0, bU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, bU.jsx)(zU, {
            item: "Maple Sapling",
            amount: 1
          }), (0, bU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, bU.jsx)(zU, {
            item: "Maple Log",
            amount: 1
          }), (0, bU.jsx)("span", {
            className: "Baf2RecipeName",
            children: gx("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function HU(xx) {
      let {
        fertilised: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)();
      return (0, bU.jsxs)(NU, {
        title: gx("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, bU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, bU.jsx)(zU, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, bU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, bU.jsx)(zU, {
            item: "Wheat",
            amount: 1
          }), (0, bU.jsx)(zU, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, bU.jsx)("span", {
            className: "Baf2RecipeName",
            children: gx("buildAFactory2Game:recipeField")
          })]
        }), (0, bU.jsxs)("li", {
          className: fP()("Baf2Recipe", {
            InUse: px
          }),
          children: [(0, bU.jsx)(zU, {
            item: "Fertiliser",
            amount: 1
          }), (0, bU.jsx)("span", {
            className: "Baf2RecipeName",
            children: gx("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function BU(xx) {
      let {
        tier: px,
        seconds: gx
      } = xx;
      const {
        t: Zx
      } = (0, aP.D)(), Px = function(xx) {
        return xx >= 5 ? wp : ap
      }(px);
      return (0, bU.jsx)(NU, {
        title: Zx("buildAFactory2Game:recipesBringsUp", {
          seconds: gx
        }),
        count: Px.length,
        children: Px.map((xx => {
          let {
            item: px,
            chance: gx
          } = xx;
          return (0, bU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, bU.jsx)(zU, {
              item: px,
              amount: 1
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OP.f)(Zx, px)
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Zx("buildAFactory2Game:recipeChance", {
                percent: fU(gx)
              })
            })]
          }, px)
        }))
      })
    }

    function eU(xx) {
      let {
        tier: px,
        seconds: gx,
        noSeeds: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), Ux = tP(), bx = RP(px, Zx ? TU : void 0), Fx = Zx && RP(px).length > bx.length, fx = rP(px);
      return (0, bU.jsxs)(NU, {
        title: Px("buildAFactory2Game:recipesRecycles", {
          seconds: gx
        }),
        count: bx.length,
        children: [bx.map((xx => {
          let {
            find: px,
            chance: gx
          } = xx;
          return (0, bU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Ux.has(px.item) && (0, bU.jsx)(wU, {}), (0, bU.jsx)(zU, {
              item: px.item,
              amount: px.amount
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OP.f)(Px, px.item)
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Px("buildAFactory2Game:recipeChance", {
                percent: fU(gx)
              })
            })]
          }, px.item)
        })), Fx && (0, bU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, bU.jsx)("span", {
            className: "Baf2RecipeName",
            children: Px("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), fx && (0, bU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, bU.jsx)("span", {
            className: "Baf2RecipeName",
            children: Px("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function XU(xx) {
      let {
        tier: px,
        seconds: gx
      } = xx;
      const {
        t: Zx
      } = (0, aP.D)(), Px = Object.entries(GP).filter((xx => {
        let [, {
          item: gx
        }] = xx;
        return nU(dU(gx), px, qU(gx))
      }));
      return (0, bU.jsx)(NU, {
        title: Zx("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: gx
        }),
        count: Px.length,
        children: Px.map((xx => {
          let [px, {
            item: gx,
            amount: Px
          }] = xx;
          return (0, bU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, bU.jsx)(zU, {
              item: px,
              amount: 1
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, bU.jsx)(zU, {
              item: gx,
              amount: Px
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OP.f)(Zx, gx)
            })]
          }, px)
        }))
      })
    }

    function yU(xx) {
      let {
        tier: px,
        seconds: gx
      } = xx;
      const {
        t: Zx
      } = (0, aP.D)(), Px = tP(), Ux = oU(Object.entries(jp).filter((xx => {
        let [gx, Zx] = xx;
        return nU(YU(gx, Zx), px, qU(Zx))
      })), (xx => {
        let [px, gx] = xx;
        return YU(px, gx)
      }));
      return (0, bU.jsx)(NU, {
        title: Zx("buildAFactory2Game:recipesDigs", {
          seconds: gx
        }),
        count: Ux.length,
        children: Ux.map((xx => {
          let [gx, Ux] = xx;
          const bx = YU(gx, Ux),
            Fx = bx > px ? bx : null,
            fx = Rp[gx],
            zx = null === Fx && Px.has(Ux);
          return (0, bU.jsxs)("li", {
            className: fP()("Baf2Recipe", {
              Locked: null !== Fx,
              Far: FU(Fx, px)
            }),
            children: [zx && (0, bU.jsx)(wU, {}), (0, bU.jsx)(zU, {
              item: gx,
              amount: 1
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, bU.jsx)(zU, {
              item: Ux,
              amount: 1
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OP.f)(Zx, Ux)
            }), void 0 !== fx && (0, bU.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Zx("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / fx)
              })
            }), null !== Fx && (0, bU.jsx)(sU, {
              tier: Fx
            })]
          }, gx)
        }))
      })
    }

    function DU(xx) {
      var px;
      let {
        def: gx,
        seconds: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)();
      return (0, bU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, bU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (px = gx.fuels) && void 0 !== px ? px : []).map((xx => (0, bU.jsx)(zU, {
            item: xx,
            amount: 1
          }, xx))), (0, bU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, bU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, bU.jsx)(wP.b, {
              name: "bolt"
            }), Px("buildAFactory2Game:recipePower", {
              power: Pp(gx.powerMade),
              seconds: Zx
            })]
          })]
        })
      })
    }

    function JU(xx) {
      let {
        def: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)();
      return (0, bU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, bU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, bU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, bU.jsx)(wP.b, {
              name: "bolt"
            }), gx("buildAFactory2Game:recipeMixer", {
              cryo: pU((0, Up.C)(px, px.cryoMade), "")
            })]
          })
        })
      })
    }

    function QU(xx) {
      let {
        def: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)();
      return (0, bU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, bU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, bU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, bU.jsx)(wP.b, {
              name: "bolt"
            }), gx("buildAFactory2Game:recipeCondenser", {
              power: pU((0, Up.C)(px, px.powerPerOp), ""),
              water: pU((0, Up.C)(px, px.fluidMade), "")
            })]
          })
        })
      })
    }

    function KU(xx) {
      let {
        kind: px,
        def: gx,
        input: Zx,
        tier: Px,
        noSeeds: Ux = !1
      } = xx;
      const bx = String(gx.opMs / 1e3);
      return ip(gx) ? (0, bU.jsx)(CU, {
        seconds: bx
      }) : gx.field ? (0, bU.jsx)(HU, {
        fertilised: null !== Zx
      }) : gx.table ? (0, bU.jsx)(BU, {
        tier: Px,
        seconds: bx
      }) : gx.recycles ? (0, bU.jsxs)(bU.Fragment, {
        children: [(0, bU.jsx)(eU, {
          tier: Px,
          seconds: bx,
          noSeeds: Ux
        }), (0, bU.jsx)(XU, {
          tier: Px,
          seconds: bx
        })]
      }) : Sp(gx) ? (0, bU.jsx)(yU, {
        tier: Px,
        seconds: bx
      }) : void 0 !== gx.fluidMade ? (0, bU.jsx)(QU, {
        def: gx
      }) : void 0 !== gx.cryoMade ? (0, bU.jsx)(JU, {
        def: gx
      }) : void 0 !== gx.powerMade ? (0, bU.jsx)(DU, {
        def: gx,
        seconds: bx
      }) : (0, bU.jsx)(WU, {
        kind: px,
        input: Zx,
        tier: Px,
        seconds: bx
      })
    }

    function WU(xx) {
      let {
        kind: px,
        input: gx,
        tier: Zx,
        seconds: Px
      } = xx;
      const {
        t: Ux
      } = (0, aP.D)(), bx = tP(), Fx = oU(function(xx) {
        const px = new Map;
        for (const Px of xx) {
          var gx, Zx;
          const xx = [Px.output, Px.outputAmount, Px.inputAmount, null === (gx = Px.bonus) || void 0 === gx ? void 0 : gx.item, null === (Zx = Px.bonus) || void 0 === Zx ? void 0 : Zx.chance].join("|"),
            Ux = px.get(xx);
          Ux ? Ux.inputs.push(Px.input) : px.set(xx, {
            inputs: [Px.input],
            inputAmount: Px.inputAmount,
            output: Px.output,
            outputAmount: Px.outputAmount,
            bonus: Px.bonus
          })
        }
        return [...px.values()]
      }(hU(px, Zx).filter(pg)), (xx => dU(xx.output))).filter((xx => nU(dU(xx.output), Zx, qU(xx.output))));
      return (0, bU.jsx)(NU, {
        title: Ux("buildAFactory2Game:recipesEach", {
          seconds: Px
        }),
        count: Fx.length,
        children: Fx.map((xx => {
          const px = null !== gx && xx.inputs.includes(gx),
            Px = xx.inputs.length > 3 ? [px ? gx : xx.inputs[0]] : xx.inputs,
            Fx = dU(xx.output) > Zx ? dU(xx.output) : null,
            fx = null === Fx && bx.has(xx.output);
          return (0, bU.jsxs)("li", {
            className: fP()("Baf2Recipe", {
              InUse: px,
              Locked: null !== Fx,
              Far: FU(Fx, Zx)
            }),
            children: [fx && (0, bU.jsx)(wU, {}), Px.map(((px, gx) => (0, bU.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [gx > 0 && (0, bU.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, bU.jsx)(zU, {
                item: px,
                amount: xx.inputAmount
              })]
            }, px))), Px.length < xx.inputs.length && (0, bU.jsx)(kU, {
              label: Ux("buildAFactory2Game:recipeMore", {
                count: String(xx.inputs.length - Px.length)
              }),
              names: xx.inputs.filter((xx => !Px.includes(xx))).map((xx => (0, OP.f)(Ux, xx)))
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, bU.jsx)(zU, {
              item: xx.output,
              amount: xx.outputAmount
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OP.f)(Ux, xx.output)
            }), xx.bonus && (0, bU.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Ux("buildAFactory2Game:recipeBonus", {
                percent: fU(xx.bonus.chance)
              }), (0, bU.jsx)(zU, {
                item: xx.bonus.item,
                amount: 1
              })]
            }), null !== Fx && (0, bU.jsx)(sU, {
              tier: Fx
            })]
          }, `${xx.output}|${xx.inputs[0]}`)
        }))
      })
    }

    function tU(xx) {
      let {
        taught: px,
        tier: gx
      } = xx;
      const {
        t: Zx
      } = (0, aP.D)(), Px = tP(), Ux = oU(Object.values(Wp), (xx => xx.tier)).filter((xx => nU(xx.tier, gx)));
      return (0, bU.jsx)(NU, {
        title: Zx("buildAFactory2Game:benchCanMake"),
        count: Ux.length,
        startOpen: !1,
        children: Ux.map((xx => {
          const Ux = xx.tier > gx,
            bx = !Ux && Px.has(xx.output);
          return (0, bU.jsxs)("li", {
            className: fP()("Baf2Recipe", {
              InUse: xx.output === px,
              Locked: Ux,
              Far: FU(Ux ? xx.tier : null, gx)
            }),
            children: [bx && (0, bU.jsx)(wU, {}), (0, bU.jsx)(zU, {
              item: xx.output,
              amount: xx.outputAmount
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OP.f)(Zx, xx.output)
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), xx.inputs.map((xx => (0, bU.jsx)(zU, {
              item: xx.item,
              amount: xx.amount
            }, xx.item))), Ux && (0, bU.jsx)(sU, {
              tier: xx.tier
            })]
          }, xx.output)
        }))
      })
    }
    var OU, VU, MU, GU, SU;
    const uU = np.Generator,
      iU = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      rU = 1e3 * (null !== (OU = uU.powerMade) && void 0 !== OU ? OU : 0) / uU.opMs,
      mU = Math.min(...(null !== (VU = uU.fuels) && void 0 !== VU ? VU : []).map((xx => Ep[xx]))) / 1e3,
      EU = np["Volt Engine"],
      jU = 1e3 * (null !== (MU = EU.powerMade) && void 0 !== MU ? MU : 0) / EU.opMs,
      RU = Ep[null !== (GU = null === (SU = EU.fuels) || void 0 === SU ? void 0 : SU[0]) && void 0 !== GU ? GU : ""] / 1e3;

    function AU(xx) {
      let {
        item: px,
        label: gx,
        value: Zx,
        note: Px,
        dim: Ux
      } = xx;
      return (0, bU.jsxs)("li", {
        className: fP()("Baf2PowerRow", {
          Dim: Ux
        }),
        children: [(0, bU.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, bU.jsx)(NP.d, {
            itemName: px,
            amount: 0
          })
        }), (0, bU.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, bU.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: gx
          }), Px && (0, bU.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Px
          })]
        }), (0, bU.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Zx
        })]
      })
    }

    function xb(xx, px, gx, Zx) {
      var Px;
      const Ux = void 0 === Zx ? np[xx] : function(xx, px) {
          if (null === px) return xx;
          let gx = xp.get(px);
          return gx || (gx = {
            ...xx,
            powerPerOp: Ax(xx, px),
            farmMob: px
          }, xp.set(px, gx)), gx
        }(np[xx], Zx),
        bx = px && Ux.couplable ? Xp(Ux, gx) : Ux;
      return 1e3 * (null !== (Px = bx.powerPerOp) && void 0 !== Px ? Px : 0) / bx.opMs
    }

    function pb(xx) {
      var px, gx, Zx, Px, Ux, bx, Fx, fx;
      let {
        message: zx
      } = xx;
      const {
        t: kx
      } = (0, aP.D)(), sx = (xx, px) => kx("buildAFactory2Game:powerPerSecond", {
        rate: pU(xx, px)
      }), [ax, wx] = zx.baf2PowerGenerators, Nx = zx.baf2PowerGeneratorFuel, lx = zx.baf2PowerSunPanels, Ix = null !== (px = zx.baf2PowerSunShare) && void 0 !== px ? px : 1, cx = zx.baf2PowerVaults, vx = zx.baf2PowerUsers, [dx, Yx] = null !== (gx = zx.baf2PowerEngines) && void 0 !== gx ? gx : [0, 0], qx = null !== (Zx = zx.baf2PowerEngineCells) && void 0 !== Zx ? Zx : 0, hx = null !== (Px = zx.baf2PowerPads) && void 0 !== Px ? Px : 0, nx = null !== (Ux = zx.baf2PowerCharge) && void 0 !== Ux ? Ux : 0, [ox, Lx] = null !== (bx = zx.baf2PowerReactors) && void 0 !== bx ? bx : [0, 0], [Tx, Cx] = null !== (Fx = zx.baf2PowerBatteries) && void 0 !== Fx ? Fx : [0, 0];
      let Hx = kx("buildAFactory2Game:powerEngineCells", {
        amount: String(qx)
      });
      qx > 0 && Yx > 0 && (Hx = kx("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(qx),
        time: PU(kx, qx * RU / Yx)
      }));
      let Bx = kx("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Nx)
      });
      Nx > 0 && wx > 0 && (Bx = kx("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Nx),
        time: PU(kx, Nx * mU / wx)
      }));
      const ex = ax + dx + lx + ox;
      return (0, bU.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, bU.jsxs)("section", {
          children: [(0, bU.jsxs)("h3", {
            children: [kx("buildAFactory2Game:powerMaking"), (0, bU.jsx)("span", {
              children: sx(zx.baf2PowerMadePerS, "+")
            })]
          }), (0, bU.jsxs)("ul", {
            children: [0 === ex && (0, bU.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: kx("buildAFactory2Game:powerNoMakers")
            }), ax > 0 && (0, bU.jsx)(AU, {
              item: "Generator",
              label: `${(0,OP.f)(kx,"Generator")} \xd7${ax}`,
              note: `${kx("buildAFactory2Game:powerRunning",{amount:String(wx)})} \xb7 ${Bx}`,
              value: sx(wx * rU, "+"),
              dim: 0 === wx
            }), dx > 0 && (0, bU.jsx)(AU, {
              item: "Volt Engine",
              label: `${(0,OP.f)(kx,"Volt Engine")} \xd7${dx}`,
              note: `${kx("buildAFactory2Game:powerRunning",{amount:String(Yx)})} \xb7 ${Hx}`,
              value: sx(Yx * jU, "+"),
              dim: 0 === Yx
            }), lx > 0 && (0, bU.jsx)(AU, {
              item: "Solar Panel",
              label: `${(0,OP.f)(kx,"Solar Panel")} \xd7${lx}`,
              note: kx(Ix < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: sx(4 * lx * Ix, "+")
            }), ox > 0 && (0, bU.jsx)(AU, {
              item: "Reactor Frame",
              label: `${kx("buildAFactory2Game:powerReactors")} \xd7${ox}`,
              note: kx("buildAFactory2Game:powerRunning", {
                amount: String(Lx)
              }),
              value: sx(null !== (fx = zx.baf2PowerReactorPerS) && void 0 !== fx ? fx : 0, "+"),
              dim: 0 === Lx
            })]
          })]
        }), (0, bU.jsxs)("section", {
          children: [(0, bU.jsxs)("h3", {
            children: [kx("buildAFactory2Game:powerStorage"), (0, bU.jsx)("span", {
              children: Pp(zx.baf2PowerCap)
            })]
          }), (cx > 0 || Tx > 0) && (0, bU.jsxs)("ul", {
            children: [cx > 0 && (0, bU.jsx)(AU, {
              item: "Charge Vault",
              label: `${(0,OP.f)(kx,"Charge Vault")} \xd7${cx}`,
              value: `+${Pp(8e3*cx)}`
            }), Tx > 0 && (0, bU.jsx)(AU, {
              item: "Battery Cell",
              label: `${kx("buildAFactory2Game:powerBatteries")} \xd7${Tx}`,
              value: `+${Pp(Cx)}`
            })]
          })]
        }), (0, bU.jsxs)("section", {
          children: [(0, bU.jsxs)("h3", {
            children: [kx("buildAFactory2Game:powerUsing"), (0, bU.jsx)("span", {
              children: sx(zx.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, bU.jsxs)("ul", {
            children: [0 === vx.length && 0 === hx && 0 === nx && (0, bU.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: kx("buildAFactory2Game:powerNoUsers")
            }), vx.map((xx => {
              let [px, gx, Zx, Px, Ux = 1, bx] = xx, Fx = gx ? kx(iU[Ux - 1], {
                name: (0, OP.f)(kx, px)
              }) : (0, OP.f)(kx, px);
              return void 0 !== bx && (Fx = kx("buildAFactory2Game:powerFarmName", {
                name: Fx,
                mob: kx(Ex(bx))
              })), (0, bU.jsx)(AU, {
                item: px,
                label: `${Fx} \xd7${Zx}`,
                note: kx("buildAFactory2Game:powerRunning", {
                  amount: String(Px)
                }),
                value: Px > 0 ? sx(Px * xb(px, gx, Ux, bx), "\u2212") : kx("buildAFactory2Game:powerIdle"),
                dim: 0 === Px
              }, `${px}|${gx}|${Ux}|${bx}`)
            })), hx > 0 && (0, bU.jsx)(AU, {
              item: "Charging Pad",
              label: `${(0,OP.f)(kx,"Charging Pad")} \xd7${hx}`,
              value: kx("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), nx > 0 && (0, bU.jsx)(AU, {
              item: "Homestead Core",
              label: kx("buildAFactory2Game:powerCharge"),
              value: sx(nx, "\u2212")
            }), zx.baf2PowerStarved > 0 && (0, bU.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, bU.jsx)(wP.b, {
                name: "triangle-exclamation"
              }), kx("buildAFactory2Game:powerStarved", {
                amount: String(zx.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var gb = gx(6090),
      Zb = gx(1770),
      Pb = gx(39751);
    class Ub extends Pb.d {}

    function bb(xx, px) {
      const gx = () => {
          const gx = xx.get();
          if (!gx || !px) return gx;
          const [Zx, Px, Ux] = gx.baf2PowerAt;
          return Zx === px[0] && Px === px[1] && Ux === px[2] ? gx : null
        },
        [Px, Ux] = (0, Zx.useState)(gx);
      return (0, Zx.useEffect)((() => (Ux(gx()), xx.subscribe((() => {
        Ux(gx())
      })))), [xx, ...null !== px && void 0 !== px ? px : []]), Px
    }

    function Fb(xx) {
      return {
        stored: xx.baf2PowerStored,
        cap: xx.baf2PowerCap,
        madePerS: xx.baf2PowerMadePerS,
        usedPerS: xx.baf2PowerUsedPerS
      }
    }

    function fb(xx) {
      let {
        stored: px,
        cap: gx
      } = xx;
      return (0, bU.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, bU.jsx)("div", {
          style: {
            width: `${Math.min(100,100*px/Math.max(1,gx))}%`
          }
        })
      })
    }

    function zb(xx) {
      let {
        figures: px,
        labelled: gx = !1
      } = xx;
      const {
        t: Zx
      } = (0, aP.D)(), Px = px.madePerS - px.usedPerS, {
        text: Ux,
        draining: bx
      } = function(xx, px) {
        let {
          stored: gx,
          cap: Zx,
          madePerS: Px,
          usedPerS: Ux
        } = px;
        const bx = Px - Ux;
        return gx >= Zx ? {
          text: xx("buildAFactory2Game:powerFull"),
          draining: !1
        } : bx > .05 ? {
          text: xx("buildAFactory2Game:powerFullIn", {
            time: PU(xx, (Zx - gx) / bx)
          }),
          draining: !1
        } : bx < -.05 ? {
          text: xx("buildAFactory2Game:powerEmptyIn", {
            time: PU(xx, gx / -bx)
          }),
          draining: !0
        } : {
          text: xx("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Zx, px);
      return (0, bU.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, bU.jsx)(fb, {
          stored: px.stored,
          cap: px.cap
        }), (0, bU.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, bU.jsx)("span", {
            children: Zx(gx ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Pp(px.stored),
              cap: Pp(px.cap)
            })
          }), (0, bU.jsxs)("span", {
            className: fP()("Baf2PowerNet", {
              Draining: bx
            }),
            children: [Zx("buildAFactory2Game:powerPerSecond", {
              rate: pU(Math.abs(Px), Px < 0 ? "\u2212" : "+")
            }), " \xb7 ", Ux]
          })]
        })]
      })
    }

    function kb(xx) {
      let {
        stored: px,
        cap: gx,
        rates: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)();
      return Zx ? (0, bU.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, bU.jsx)(zb, {
          figures: {
            stored: px,
            cap: gx,
            madePerS: Zx[0],
            usedPerS: Zx[1]
          },
          labelled: !0
        })
      }) : (0, bU.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, bU.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, bU.jsx)(fb, {
            stored: px,
            cap: gx
          }), (0, bU.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, bU.jsx)("span", {
              children: Px("buildAFactory2Game:powerStoredLabelled", {
                stored: Pp(px),
                cap: Pp(gx)
              })
            })
          })]
        })
      })
    }

    function sb(xx) {
      let {
        store: px,
        close: gx
      } = xx;
      const {
        t: Zx
      } = (0, aP.D)(), Px = bb(px);
      return (0, bU.jsx)(gb.b, {
        close: gx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, bU.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              children: [(0, bU.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Zx("buildAFactory2Game:powerTitle")
              }), (0, bU.jsx)("p", {
                children: Zx("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, bU.jsx)(Zb.m, {
              onClick: gx
            })]
          }), Px && (0, bU.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, bU.jsx)(zb, {
              figures: Fb(Px)
            }), (0, bU.jsx)(pb, {
              message: Px
            })]
          })]
        })
      })
    }

    function ab(xx) {
      var px;
      let {
        kind: gx,
        def: Px,
        kp: Ux,
        power: bx,
        stored: Fx,
        cap: fx
      } = xx;
      const {
        t: zx
      } = (0, aP.D)(), kx = bb(bx, Ux), [sx, ax] = (0, Zx.useState)(!1);
      return (0, bU.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, bU.jsx)(KU, {
          kind: gx,
          def: Px,
          input: null,
          tier: null !== (px = null === kx || void 0 === kx ? void 0 : kx.baf2PowerTier) && void 0 !== px ? px : 1
        }), (0, bU.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: zx("buildAFactory2Game:powerTitle")
        }), kx && (0, bU.jsx)(zb, {
          figures: Fb(kx)
        }), !kx && (0, bU.jsx)(kb, {
          stored: Fx,
          cap: fx,
          rates: null
        }), kx && (0, bU.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            ax(!sx)
          },
          "aria-expanded": sx,
          children: zx(sx ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), kx && sx && (0, bU.jsx)(pb, {
          message: kx
        })]
      })
    }
    class wb {
      constructor(xx) {
        this.sendMessageToServer = xx, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(xx, px) {
        this.sendMessageToServer(xx, px)
      }
      sendIslandEdit(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = gx, this.send(xx, px), this.islandEdits.count
      }
      syncIslandEdits(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: gx
        } = this, Zx = px - gx.lastAtMs < YP.b;
        gx.count = Zx ? Math.max(gx.count, xx) : xx
      }
    }
    const Nb = (0, Zx.createContext)(null);

    function lb() {
      const xx = (0, Zx.useContext)(Nb);
      if (!xx) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return xx
    }

    function Ib(xx, px) {
      return null !== px && void 0 !== px ? px : 1 === xx
    }

    function cb(xx, px) {
      return xx.every((xx => {
        var gx;
        let [Zx, , Px] = xx;
        return !Ib(Px, null === (gx = px.get(Zx)) || void 0 === gx ? void 0 : gx.gs)
      }))
    }

    function vb(xx, px, gx) {
      if (0 === xx.size) return xx;
      const Zx = new Map(xx);
      for (const [Px, Ux] of xx) {
        const xx = px.find((xx => {
          let [px] = xx;
          return px === Px
        }));
        (!xx || Ux.gs === (1 === xx[2]) || Ux.atMs < gx) && Zx.delete(Px)
      }
      return Zx
    }

    function db(xx) {
      var px;
      let {
        kp: gx,
        input: Px,
        drops: Ux,
        seconds: bx
      } = xx;
      const {
        t: Fx
      } = (0, aP.D)(), fx = lb(), [zx, kx] = (0, Zx.useState)(new Map);
      (0, Zx.useEffect)((() => {
        Ux && kx((xx => vb(xx, Ux, Date.now() - YP.b)))
      }), [Ux]), (0, Zx.useEffect)((() => {
        const xx = function(xx, px) {
          let gx = null;
          for (const {
              atMs: Zx
            }
            of xx.values()) gx = null === gx ? Zx : Math.min(gx, Zx);
          return null === gx ? null : gx + px
        }(zx, YP.b);
        if (null === xx || !Ux) return;
        const px = setTimeout((() => {
          kx((xx => vb(xx, Ux, Date.now() - YP.b)))
        }), Math.max(0, xx - Date.now()) + 1);
        return () => {
          clearTimeout(px)
        }
      }), [zx, Ux]);
      const sx = jx(Px),
        ax = null !== sx && null !== Ux && cb(Ux, zx),
        wx = function(xx, px, gx) {
          return null === xx || null === px || cb(px, gx) ? 0 : ix[Sx[xx]]
        }(sx, Ux, zx);
      return (0, bU.jsxs)(NU, {
        title: Fx("buildAFactory2Game:farmDropsTitle", {
          seconds: bx
        }),
        count: null !== (px = null === Ux || void 0 === Ux ? void 0 : Ux.length) && void 0 !== px ? px : 0,
        children: [wx > 0 && (0, bU.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Fx("buildAFactory2Game:farmDropsPower", {
            power: String(wx)
          })
        }), (null === sx || !Ux) && (0, bU.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Fx("buildAFactory2Game:farmDropsEmpty")
        }), ax && (0, bU.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Fx("buildAFactory2Game:farmDropsAllVoided")
        }), null !== sx && (null === Ux || void 0 === Ux ? void 0 : Ux.map((xx => {
          var px;
          let [Zx, Px, Ux] = xx;
          const bx = Px < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            sx = Ib(Ux, null === (px = zx.get(Zx)) || void 0 === px ? void 0 : px.gs);
          return (0, bU.jsxs)("li", {
            className: fP()("Baf2Recipe Baf2FarmDrop", {
              Voided: !sx
            }),
            children: [(0, bU.jsx)(zU, {
              item: Zx,
              amount: 1
            }), (0, bU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, OP.f)(Fx, Zx)
            }), (0, bU.jsx)("span", {
              className: "Baf2FarmRate",
              children: Fx(bx, {
                amount: String(Px)
              })
            }), (0, bU.jsx)("button", {
              type: "button",
              className: fP()("Baf2FarmToggle SmallTextBold", {
                Kept: sx
              }),
              "aria-pressed": sx,
              onClick: () => {
                kx(new Map(zx).set(Zx, {
                  gs: !sx,
                  atMs: Date.now()
                })), fx.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [gx[0], gx[1], gx[2]],
                  baf2FarmVoidItem: Zx
                })
              },
              children: Fx(sx ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Zx)
        })))]
      })
    }
    var Yb;
    const qb = String(null !== (Yb = np.Synthesizer.waterPerOp) && void 0 !== Yb ? Yb : 0);

    function hb(xx) {
      let {
        kp: px,
        taught: gx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), Ux = lb(), [bx, Fx] = (0, Zx.useState)(null);
      (0, Zx.useEffect)((() => {
        null !== bx && gx === bx && Fx(null)
      }), [bx, gx]);
      const fx = null !== bx && void 0 !== bx ? bx : gx;
      let zx = Px("buildAFactory2Game:synthPick");
      return null !== fx && (zx = Px("buildAFactory2Game:synthGrows", {
        name: (0, OP.f)(Px, fx),
        input: (0, OP.f)(Px, Np),
        water: qb
      })), (0, bU.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, bU.jsx)("div", {
          className: fP()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === fx
          }),
          children: zx
        }), (0, bU.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: lp.map(((xx, gx) => {
            const Zx = (0, OP.f)(Px, xx),
              bx = xx === fx;
            return (0, bU.jsx)("li", {
              children: (0, bU.jsx)("button", {
                type: "button",
                className: fP()("Baf2SynthTile", {
                  Selected: bx
                }),
                title: Zx,
                "aria-label": Zx,
                "aria-pressed": bx,
                onClick: () => {
                  bx || (Fx(xx), Ux.send("baf2Synth", {
                    baf2SynthAt: [px[0], px[1], px[2]],
                    baf2SynthChoice: gx
                  }))
                },
                children: (0, bU.jsx)(NP.d, {
                  itemName: xx,
                  amount: 0
                })
              })
            }, xx)
          }))
        })]
      })
    }
    const nb = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function ob(xx) {
      let {
        kind: px,
        tier: gx,
        coupled: Zx,
        level: Px,
        slot: Ux
      } = xx;
      const {
        t: bx
      } = (0, aP.D)(), fx = Zp(Lp);
      if (!Zx && null !== gx && gx < fx) return (0, bU.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, bU.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, bU.jsx)(wP.b, {
            name: "lock"
          })
        }), (0, bU.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: bx("buildAFactory2Game:upgradeLocked")
        }), (0, bU.jsx)("span", {
          className: "Baf2TierTag",
          children: bx("buildAFactory2Game:tierTag", {
            tier: String(fx)
          })
        })]
      });
      const zx = function(xx, px) {
          if (Fx() && "Crusher" !== xx && null !== px) {
            if (Lb(Cp, px)) return {
              item: Cp,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Lb(Tp, px)) return {
              item: Tp,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Lp,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(px, gx),
        kx = bx(Zx ? nb[Px - 1] : zx.emptyKey),
        sx = null !== gx ? function(xx, px, gx, Zx) {
          if (!Fx() || !gx || "Crusher" === xx || px < 10) return null;
          const Px = Zp(Cp);
          if (Zx < 3 && Px > 1 && (2 === Zx || px >= Px)) return {
            tier: Px,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Ux = Zp(Tp);
          if (1 === Zx && Ux > 1) return {
            tier: Ux,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(px, gx, Zx, Px) : null;
      return (0, bU.jsxs)("div", {
        className: fP()("Baf2UpgradeSocket", {
          Fitted: Zx
        }),
        children: [(0, bU.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Zx && Ux, !Zx && (0, bU.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, bU.jsx)(NP.d, {
              itemName: zx.item,
              amount: 0
            })
          })]
        }), (0, bU.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, bU.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: bx("buildAFactory2Game:upgradeTitle")
          }), (0, bU.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: kx
          }), Zx && Px >= 2 && "Crusher" === px && (0, bU.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: bx("buildAFactory2Game:couplerCrusherHint")
          }), sx && null !== gx && gx < sx.tier && (0, bU.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, bU.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, bU.jsx)(wP.b, {
                name: "lock"
              })
            }), bx(sx.lockedKey), (0, bU.jsx)("span", {
              className: "Baf2TierTag",
              children: bx("buildAFactory2Game:tierTag", {
                tier: String(sx.tier)
              })
            })]
          }), sx && null !== gx && gx >= sx.tier && (0, bU.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: bx(sx.nextKey)
          })]
        })]
      })
    }

    function Lb(xx, px) {
      const gx = Zp(xx);
      return gx > 1 && px >= gx
    }
    var Tb = gx(40602);
    const Cb = (0, Up.C)(np.Condenser, np.Condenser.fluidMade),
      Hb = .05;
    class Bb extends Pb.d {}

    function eb(xx) {
      return pU(xx, "")
    }

    function Xb(xx, px, gx) {
      return xx(px ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: gx
      })
    }

    function yb(xx, px, gx, Zx) {
      return gx <= Hb && Zx <= Hb ? null : Zx <= Hb || gx <= Hb ? Xb(xx, px, Zx <= Hb ? pU(gx, "+") : pU(Zx, "\u2212")) : xx(px ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: eb(gx),
        used: eb(Zx)
      })
    }

    function Db(xx, px) {
      return Math.min(100, 100 * xx / Math.max(1, px))
    }

    function Jb(xx) {
      let {
        stored: px,
        cap: gx,
        netPerS: Zx,
        rates: Px,
        cryo: Ux
      } = xx;
      const {
        t: bx
      } = (0, aP.D)(), Fx = function(xx, px, gx, Zx) {
        return gx <= 0 ? xx("buildAFactory2Game:waterNoStorage") : px >= gx ? xx("buildAFactory2Game:powerFull") : Zx > Hb ? xx("buildAFactory2Game:powerFullIn", {
          time: PU(xx, (gx - px) / Zx)
        }) : Zx < -.05 ? px <= 0 ? xx("buildAFactory2Game:waterEmpty") : xx("buildAFactory2Game:powerEmptyIn", {
          time: PU(xx, px / -Zx)
        }) : xx("buildAFactory2Game:powerSteady")
      }(bx, px, gx, Zx), fx = gx > 0 && px < gx && Math.abs(Zx) <= Hb, zx = bx(Ux ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), kx = null !== Px ? `${Px} \xb7 ${Fx}` : fx ? zx : `${zx} \xb7 ${Fx}`;
      return (0, bU.jsxs)(bU.Fragment, {
        children: [(0, bU.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, bU.jsx)("div", {
            style: {
              width: `${Db(px,gx)}%`
            }
          })
        }), (0, bU.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, bU.jsx)("span", {
            children: gx > 0 && bx("buildAFactory2Game:powerStored", {
              stored: (0, Up.L)(px),
              cap: (0, Up.L)(gx)
            })
          }), (0, bU.jsx)("span", {
            className: fP()("Baf2WaterNet", {
              Draining: Zx < -.05
            }),
            children: kx
          })]
        })]
      })
    }

    function Qb(xx) {
      let {
        water: px,
        at: gx,
        side: Zx = null
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), Ux = lb(), [bx, Fx, fx] = px;
      return (0, bU.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, bU.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, bU.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Px(null === Zx ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Zx}`)
          }), (0, bU.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Ux.send(Up.A, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [gx[0], gx[1], gx[2]],
                baf2WaterOpenCryo: "cryoOut" === Zx
              })
            },
            children: Px("buildAFactory2Game:waterDetails")
          })]
        }), (0, bU.jsx)(Jb, {
          stored: bx,
          cap: Fx,
          netPerS: fx,
          rates: Xb(Px, "cryoOut" === Zx, pU(Math.abs(fx), fx < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Zx
        })]
      })
    }

    function Kb(xx, px) {
      var gx, Zx, Px;
      const Ux = !0 === px.baf2WaterCryo,
        bx = null !== (gx = null === (Zx = px.baf2WaterMakers.find((xx => xx[0] === (Ux ? Up.c : "Condenser")))) || void 0 === Zx ? void 0 : Zx[1]) && void 0 !== gx ? gx : 0,
        Fx = [],
        fx = (px, gx, Zx) => {
          px > 0 && Fx.push(xx(1 === px ? gx : Zx, {
            count: String(px)
          }))
        };
      return Ux ? fx(bx, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : fx(bx, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), fx(null !== (Px = px.baf2WaterPipes) && void 0 !== Px ? Px : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), fx(px.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Fx.join(" \xb7 ")
    }

    function Wb(xx, px) {
      if (!0 === px.baf2WaterCryo) return function(xx, px) {
        const gx = np[Up.c];
        switch (px.baf2WaterThis) {
          case "pipe":
            return {
              text: xx("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: xx("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var Zx;
            const [Px, Ux] = null !== (Zx = px.baf2WaterThisRates) && void 0 !== Zx ? Zx : [(0, Up.C)(gx, gx.cryoMade), (0, Up.C)(gx, gx.powerPerOp)];
            return !0 === px.baf2WaterDriven ? {
              text: xx("buildAFactory2Game:cryoThisMixerDriven", {
                rate: eb(Px)
              }),
              bad: !1
            } : {
              text: xx("buildAFactory2Game:cryoThisMixer", {
                rate: eb(Px),
                power: eb(Ux)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: xx("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(xx, px);
      const gx = !0 === px.baf2WaterDriven,
        Zx = np.Condenser;
      switch (px.baf2WaterThis) {
        case "pipe":
          return {
            text: xx("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: xx("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: xx("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: xx("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: xx("buildAFactory2Game:waterThisTank", {
              tank: (0, Up.L)(Up.u),
              cap: (0, Up.L)(px.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Px;
          const [Ux, bx] = null !== (Px = px.baf2WaterThisRates) && void 0 !== Px ? Px : [Cb, (0, Up.C)(Zx, Zx.powerPerOp)];
          return gx ? {
            text: xx("buildAFactory2Game:waterThisCondenserDriven", {
              rate: eb(Ux)
            }),
            bad: !1
          } : {
            text: xx("buildAFactory2Game:waterThisCondenser", {
              rate: eb(Ux),
              power: eb(bx)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: xx("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function tb(xx, px) {
      const gx = px.baf2WaterMakers.some((xx => !0 === xx[5]));
      if (!0 === px.baf2WaterCryo) {
        const Zx = px.baf2WaterUsedPerS - px.baf2WaterMadePerS,
          Px = gx || Zx <= Hb ? 0 : (0, Up.B)(Zx);
        return 0 === Px ? null : Px > 1 ? xx("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Px)
        }) : xx("buildAFactory2Game:cryoNextOne")
      }
      const Zx = gx ? null : function(xx, px) {
        const gx = px - xx;
        return gx <= Hb ? null : Math.ceil(gx / Cb)
      }(px.baf2WaterMadePerS, px.baf2WaterUsedPerS);
      return null === Zx ? null : Zx > 1 ? xx("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Zx)
      }) : xx("buildAFactory2Game:waterNextOne")
    }

    function Ob(xx) {
      let {
        item: px,
        label: gx,
        note: Zx,
        value: Px,
        dim: Ux,
        bad: bx
      } = xx;
      return (0, bU.jsxs)("li", {
        className: fP()("Baf2WaterRow", {
          Dim: Ux,
          Bad: bx
        }),
        children: [(0, bU.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, bU.jsx)(NP.d, {
            itemName: px,
            amount: 0
          })
        }), (0, bU.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, bU.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: gx
          }), Zx && (0, bU.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Zx
          })]
        }), (0, bU.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Px
        })]
      })
    }

    function Vb(xx) {
      return Tb.j[xx] ? xx : "Reactor Port"
    }

    function Mb(xx) {
      let {
        message: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)(), Zx = !0 === px.baf2WaterCryo, Px = (xx, px) => Xb(gx, Zx, pU(xx, px));
      return (0, bU.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, bU.jsxs)("section", {
          children: [(0, bU.jsxs)("h3", {
            children: [gx("buildAFactory2Game:waterMakes"), (0, bU.jsx)("span", {
              children: Px(px.baf2WaterMadePerS, "+")
            })]
          }), (0, bU.jsxs)("ul", {
            children: [0 === px.baf2WaterMakers.length && (0, bU.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: gx(Zx ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), px.baf2WaterMakers.map((xx => {
              let [px, Zx, Ux, bx, Fx, fx] = xx;
              const zx = gx("buildAFactory2Game:powerRunning", {
                amount: String(Ux)
              });
              let kx = Fx > 0 ? gx("buildAFactory2Game:waterMakerPower", {
                running: zx,
                power: eb(Fx)
              }) : zx;
              return fx && (kx = gx(0 === Ux && bx <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, bU.jsx)(Ob, {
                item: px,
                label: `${(0,OP.f)(gx,px)} \xd7${Zx}`,
                note: kx,
                value: Ux > 0 || fx && bx > 0 ? Px(bx, "+") : gx("buildAFactory2Game:powerIdle"),
                dim: 0 === Ux && !fx,
                bad: fx
              }, px)
            }))]
          })]
        }), (0, bU.jsxs)("section", {
          children: [(0, bU.jsxs)("h3", {
            children: [gx("buildAFactory2Game:waterUses"), (0, bU.jsx)("span", {
              children: Px(px.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, bU.jsxs)("ul", {
            children: [0 === px.baf2WaterUsers.length && (0, bU.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: gx(Zx ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), px.baf2WaterUsers.map((xx => {
              let [px, Zx, Ux, bx] = xx;
              const Fx = Tb.j[px] ? (0, OP.f)(gx, px) : px;
              return (0, bU.jsx)(Ob, {
                item: Vb(px),
                label: Zx > 1 ? `${Fx} \xd7${Zx}` : Fx,
                note: bx ? gx("buildAFactory2Game:waterPortFirst") : void 0,
                value: Ux > 0 ? Px(Ux, "\u2212") : gx("buildAFactory2Game:powerIdle"),
                dim: 0 === Ux
              }, px)
            }))]
          })]
        })]
      })
    }

    function Gb(xx) {
      var px, gx, Zx, Px, Ux;
      let {
        store: bx,
        close: Fx
      } = xx;
      const {
        t: fx
      } = (0, aP.D)(), zx = (0, Pb.g)(bx), kx = null !== (px = null === zx || void 0 === zx ? void 0 : zx.baf2WaterStored) && void 0 !== px ? px : 0, sx = null !== (gx = null === zx || void 0 === zx ? void 0 : zx.baf2WaterCap) && void 0 !== gx ? gx : 0, ax = null !== (Zx = null === zx || void 0 === zx ? void 0 : zx.baf2WaterMadePerS) && void 0 !== Zx ? Zx : 0, wx = null !== (Px = null === zx || void 0 === zx ? void 0 : zx.baf2WaterUsedPerS) && void 0 !== Px ? Px : 0, Nx = null !== (Ux = null === zx || void 0 === zx ? void 0 : zx.baf2WaterNetPerS) && void 0 !== Ux ? Ux : ax - wx, lx = zx && Wb(fx, zx), Ix = zx && tb(fx, zx), cx = !0 === (null === zx || void 0 === zx ? void 0 : zx.baf2WaterCryo);
      return (0, bU.jsx)(gb.b, {
        close: Fx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, bU.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== zx && sx <= 0 ? (0, bU.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, bU.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, bU.jsx)(NP.d, {
                  itemName: cx ? Ug.e : Up.j,
                  amount: 0
                })
              }), (0, bU.jsxs)("div", {
                children: [(0, bU.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: fx(cx ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), zx && (0, bU.jsx)("p", {
                  children: Kb(fx, zx)
                })]
              })]
            }), (0, bU.jsx)(Zb.m, {
              onClick: Fx
            })]
          }), zx && lx && (0, bU.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, bU.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, bU.jsx)(Jb, {
                stored: kx,
                cap: sx,
                netPerS: Nx,
                cryo: cx,
                rates: yb(fx, cx, ax, wx)
              })
            }), (0, bU.jsx)("div", {
              className: fP()("Baf2WaterThis", {
                Bad: lx.bad
              }),
              children: lx.text
            }), zx.baf2WaterDriven && (0, bU.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, bU.jsx)(wP.b, {
                name: "bolt"
              }), fx(cx ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Ix && (0, bU.jsx)("p", {
              className: "Baf2WaterNext",
              children: Ix
            }), (0, bU.jsx)(Mb, {
              message: zx
            })]
          })]
        })
      })
    }

    function Sb(xx) {
      let {
        requests: px,
        children: gx
      } = xx;
      return (0, bU.jsx)(Nb.Provider, {
        value: px,
        children: (0, bU.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: xx => {
            xx.repeat && "Enter" === xx.key && (xx.preventDefault(), xx.stopPropagation())
          },
          children: gx
        })
      })
    }
    class ub {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(xx, px) {
        const gx = this.get(xx);
        gx && null === px.opLeftMs && null === px.fuelLeftMs && px.status === gx.status ? px = {
          ...px,
          opLeftMs: gx.opLeftMs,
          fuelLeftMs: gx.fuelLeftMs,
          burning: gx.burning
        } : this.updates++, this.pos = xx, this.view = px;
        for (const Zx of this.listeners) Zx()
      }
      get(xx) {
        return null !== this.pos && this.pos[0] === xx[0] && this.pos[1] === xx[1] && this.pos[2] === xx[2] ? this.view : null
      }
      forget(xx) {
        null !== this.get(xx) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function ib(xx, px, gx, Zx) {
      return "noFuel" === px && Zx && !mp(np[xx]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === px && !0 === (null === gx || void 0 === gx ? void 0 : gx.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === px && !0 === (null === gx || void 0 === gx ? void 0 : gx.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === px && !0 === (null === gx || void 0 === gx ? void 0 : gx.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === px && !0 === (null === gx || void 0 === gx ? void 0 : gx.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : rb(px, gx) ? "buildAFactory2Game:machineStatus_noInputShort" : function(xx, px) {
        const gx = np[xx];
        if ("noFuel" === px && void 0 !== gx.fuels) return mp(gx) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (gx.mobFarm && ("noInput" === px || "badInput" === px)) return `buildAFactory2Game:machineStatus_${px}MobFarm`;
        if ("outputFull" === px && (void 0 !== gx.table || gx.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === px && Qp(gx)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== gx.cryoMade && ("noInput" === px || "noOutlet" === px || "fluidFull" === px)) return `buildAFactory2Game:machineStatus_${px}Mixer`;
        return `buildAFactory2Game:machineStatus_${px}`
      }(xx, px)
    }

    function rb(xx, px) {
      return "noInput" === xx && null !== px && void 0 !== px && px.input && px.inputShort ? {
        input: px.input,
        short: px.inputShort
      } : null
    }

    function mb(xx) {
      return zP(xx) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== xx.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Eb(xx) {
      const px = (0, Mx.Ke)(xx);
      return `Baf2Pane Baf2Pane${px.charAt(0).toUpperCase()}${px.slice(1)}`
    }

    function jb(xx, px) {
      const [gx, Px] = (0, Zx.useState)((() => xx.get(px)));
      return (0, Zx.useEffect)((() => {
        Px(xx.get(px));
        const gx = xx.subscribe((() => {
          Px(xx.get(px))
        }));
        return () => {
          gx(), xx.forget(px)
        }
      }), [xx, ...px]), gx
    }

    function Rb(xx, px, gx, Zx) {
      const Px = np[xx],
        Ux = px && Px.couplable ? Xp(Px, gx) : Px,
        bx = null !== Zx && Sp(Ux) ? function(xx, px) {
          var gx;
          return null !== (gx = null !== px && Sp(xx) ? Rp[px] : void 0) && void 0 !== gx ? gx : xx.opMs
        }(Ux, Ap(Zx)) : Ux.opMs;
      return bx === Ux.opMs ? Ux : {
        ...Ux,
        opMs: bx
      }
    }

    function Ab(xx) {
      let {
        running: px,
        opMs: gx,
        opLeftMs: Zx,
        updateCount: Px
      } = xx;
      return (0, bU.jsx)("div", {
        className: fP()("Baf2MachineProgress", {
          Running: px
        }),
        children: (0, bU.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: gx / 1e3 + "s",
            animationDelay: null === Zx ? void 0 : (Zx - gx) / 1e3 + "s"
          }
        }, Px)
      })
    }

    function xF(xx) {
      let {
        running: px,
        leftMs: gx,
        periodMs: Zx,
        updateCount: Px
      } = xx;
      const {
        t: Ux
      } = (0, aP.D)(), bx = Math.min(Math.max(null !== gx && void 0 !== gx ? gx : 0, 0), Zx), Fx = px && bx > 0, fx = Ux("buildAFactory2Game:machineBarFuel");
      return (0, bU.jsx)("div", {
        className: fP()("Baf2FuelBurn", {
          Draining: Fx
        }),
        role: "img",
        title: fx,
        "aria-label": fx,
        children: (0, bU.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Fx ? {
            animationDuration: Zx / 1e3 + "s",
            animationDelay: (bx - Zx) / 1e3 + "s"
          } : {
            transform: `scaleY(${bx/Zx})`
          }
        }, Px)
      })
    }

    function pF(xx, px, gx) {
      let [Zx, Px] = gx;
      const Ux = 1 !== Zx ? sP(px) : null;
      return {
        amount: Zx,
        have: Px,
        item: xx(Ux || (0, OP.e)(px))
      }
    }

    function gF(xx) {
      return Sp(xx) ? "buildAFactory2Game:machineBarMining" : ip(xx) ? "buildAFactory2Game:machineBarCutting" : void 0 !== xx.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function ZF(xx) {
      var px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx;
      let {
        kind: Yx,
        kp: qx,
        store: hx,
        power: nx,
        renderSlot: ox
      } = xx;
      const {
        t: Lx
      } = (0, aP.D)(), Tx = jb(hx, qx), Cx = np[Yx], Hx = null !== (px = null === Tx || void 0 === Tx ? void 0 : Tx.coupled) && void 0 !== px && px, Bx = null !== (gx = null === Tx || void 0 === Tx ? void 0 : Tx.couplerLevel) && void 0 !== gx ? gx : 1, ex = Rb(Yx, Hx, Bx, null !== (Zx = null === Tx || void 0 === Tx || null === (Px = Tx.dug) || void 0 === Px ? void 0 : Px.item) && void 0 !== Zx ? Zx : null), Xx = null !== (Ux = null === Tx || void 0 === Tx ? void 0 : Tx.status) && void 0 !== Ux ? Ux : null, yx = null !== (bx = null === Tx || void 0 === Tx ? void 0 : Tx.power) && void 0 !== bx ? bx : null, Dx = null !== (Fx = null === Tx || void 0 === Tx ? void 0 : Tx.opLeftMs) && void 0 !== Fx ? Fx : null, Jx = null !== (fx = null === Tx || void 0 === Tx ? void 0 : Tx.dug) && void 0 !== fx ? fx : null, Qx = null !== Jx && Sp(Cx) ? Rp[null !== (zx = Ap(Jx.item)) && void 0 !== zx ? zx : ""] : void 0, Kx = void 0 === Qx ? null : 6e4 / Qx, Wx = null !== (kx = null === Tx || void 0 === Tx ? void 0 : Tx.powerCap) && void 0 !== kx ? kx : 4e3, tx = null !== (sx = null === Tx || void 0 === Tx ? void 0 : Tx.tier) && void 0 !== sx ? sx : null, Ox = void 0 !== ex.powerMade, Vx = null !== Cx.fuelSlot ? ox(Cx.fuelSlot) : null, Mx = ep(Cx), Gx = !Hx && !0 === (null === Tx || void 0 === Tx ? void 0 : Tx.fuelFed), Sx = !Hx && !0 === (null === Tx || void 0 === Tx ? void 0 : Tx.fuelFeeds), ux = null !== Cx.fuelSlot && !Hx, ix = null !== (ax = null === Tx || void 0 === Tx ? void 0 : Tx.fuelLeftMs) && void 0 !== ax ? ax : null, rx = function(xx, px, gx) {
        var Zx;
        const Px = null === px ? void 0 : Ep[px];
        return Math.max(null !== (Zx = null !== Px && void 0 !== Px ? Px : gx) && void 0 !== Zx ? Zx : 0, xx.opMs)
      }(ex, null !== (wx = null === Tx || void 0 === Tx ? void 0 : Tx.burning) && void 0 !== wx ? wx : null, ix), mx = null !== (Nx = null === Tx || void 0 === Tx ? void 0 : Tx.fuelKeep) && void 0 !== Nx ? Nx : null, Ex = null === Xx ? null : ib(Yx, Xx, Tx, Gx), jx = null === Xx ? null : rb(Xx, Tx);
      return (0, bU.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, bU.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, bU.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Lx((0, OP.e)(Yx))
          }), Jx && (0, bU.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Lx("Tree Cutter" === Yx ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, bU.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, bU.jsx)(NP.d, {
                itemName: Jx.item,
                amount: 0
              })
            }), (0, bU.jsx)(lP.e, {
              text: Jx.name
            })]
          }), null !== Kx && (0, bU.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Lx("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Kx)
            })
          }), (null === Tx || void 0 === Tx ? void 0 : Tx.field) && (0, bU.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, bU.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, bU.jsx)(NP.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), Lx("buildAFactory2Game:machineField", {
              planted: String(Tx.field[0]),
              ripe: String(Tx.field[1])
            })]
          }), (0, bU.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, bU.jsxs)("div", {
              className: fP()("Baf2MachineColumn", {
                Baf2Burns: ux
              }),
              children: [null !== ex.inputSlot && (0, bU.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, bU.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Lx(mb(ex))
                }), ox(ex.inputSlot)]
              }), null !== Cx.fuelSlot && !Hx && (0, bU.jsxs)("div", {
                className: fP()("Baf2MachineSlot", {
                  Baf2FuelFed: Gx
                }),
                children: [(0, bU.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Gx && (0, bU.jsx)(wP.b, {
                    name: "fire"
                  }), Lx("buildAFactory2Game:machineFuel")]
                }), (0, bU.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, bU.jsx)(xF, {
                    running: "running" === Xx,
                    leftMs: ix,
                    periodMs: rx,
                    updateCount: hx.updateCount
                  }), Vx]
                })]
              }), null !== Cx.fuelSlot && Hx && (0, bU.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, bU.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Lx("buildAFactory2Game:machineFuel")
                }), (0, bU.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Lx("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Lx("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, bU.jsx)(wP.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, bU.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, bU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Lx(gF(ex))
              }), (0, bU.jsx)(Ab, {
                running: "running" === Xx,
                opMs: ex.opMs,
                opLeftMs: Dx,
                updateCount: hx.updateCount
              })]
            }), ex.outputSlots.length > 0 && (0, bU.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, bU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Lx("buildAFactory2Game:machineOutput")
              }), (0, bU.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: ex.outputSlots.map((xx => (0, bU.jsx)("div", {
                  children: ox(xx)
                }, xx)))
              })]
            }), null !== yx && Ox && (0, bU.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, bU.jsx)("div", {
                style: {
                  height: 100 * yx / Wx + "%"
                }
              })
            })]
          }), ux && null !== mx && (0, bU.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, bU.jsx)(wP.b, {
              name: "arrows-rotate"
            }), Lx(ip(ex) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(mx)
            })]
          }), (Gx || Sx) && (0, bU.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, bU.jsx)(wP.b, {
              name: "fire"
            }), Lx(Gx ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Cx.couplable && (0, bU.jsx)(ob, {
            kind: Yx,
            tier: tx,
            coupled: Hx,
            level: Bx,
            slot: Mx === Cx.fuelSlot ? Vx : null !== Mx ? ox(Mx) : null
          }), null !== yx && !Ox && !0 === (null === Tx || void 0 === Tx ? void 0 : Tx.reactorPowered) && (0, bU.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Lx("buildAFactory2Game:machineReactorPowered")
          }), null !== yx && !Ox && !0 !== (null === Tx || void 0 === Tx ? void 0 : Tx.reactorPowered) && (0, bU.jsx)(kb, {
            stored: yx,
            cap: Wx,
            rates: null !== (lx = null === Tx || void 0 === Tx ? void 0 : Tx.powerRates) && void 0 !== lx ? lx : null
          }), (null === Tx || void 0 === Tx ? void 0 : Tx.water) && (0, bU.jsx)(Qb, {
            water: Tx.water,
            at: qx,
            side: Tx.cryo ? "waterIn" : null
          }), (null === Tx || void 0 === Tx ? void 0 : Tx.cryo) && (0, bU.jsx)(Qb, {
            water: Tx.cryo,
            at: qx,
            side: "cryoOut"
          }), null !== Tx && void 0 !== Tx && Tx.inertCoupler ? (0, bU.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Lx("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, OP.f)(Lx, Tx.inertCoupler)
            })
          }) : null !== Ex && (0, bU.jsx)("div", {
            className: fP()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Xx
            }),
            children: Lx(Ex, jx ? pF(Lx, jx.input, jx.short) : void 0)
          })]
        }), (0, bU.jsxs)("div", {
          className: fP()("Baf2MachineSide", {
            Baf2SynthSide: Qp(Cx)
          }),
          children: [Qp(Cx) && (0, bU.jsx)(hb, {
            kp: qx,
            taught: null !== (Ix = null === Tx || void 0 === Tx ? void 0 : Tx.taught) && void 0 !== Ix ? Ix : null
          }, qx.join(",")), Ox && (0, bU.jsx)(ab, {
            kind: Yx,
            def: ex,
            kp: qx,
            power: nx,
            stored: null !== yx && void 0 !== yx ? yx : 0,
            cap: Wx
          }), Rx(Cx) && (0, bU.jsx)(db, {
            kp: qx,
            input: null !== (cx = null === Tx || void 0 === Tx ? void 0 : Tx.input) && void 0 !== cx ? cx : null,
            drops: null !== (vx = null === Tx || void 0 === Tx ? void 0 : Tx.farm) && void 0 !== vx ? vx : null,
            seconds: String(ex.opMs / 1e3)
          }), !Ox && !Rx(Cx) && !Qp(Cx) && (0, bU.jsx)(KU, {
            kind: Yx,
            def: ex,
            input: null !== (dx = null === Tx || void 0 === Tx ? void 0 : Tx.input) && void 0 !== dx ? dx : null,
            tier: null !== tx && void 0 !== tx ? tx : 1,
            noSeeds: !0 === (null === Tx || void 0 === Tx ? void 0 : Tx.noSeeds)
          })]
        })]
      })
    }

    function PF(xx, px, gx, Zx) {
      var Px;
      const Ux = np[xx],
        bx = [Ux.inputSlot, Ux.fuelSlot, ...null !== (Px = Ux.inputSlots) && void 0 !== Px ? Px : []].filter((xx => null !== xx));
      return {
        render: Px => {
          let {
            kp: Ux,
            renderSlot: bx
          } = Px;
          return (0, bU.jsx)(Sb, {
            requests: Zx,
            children: (0, bU.jsx)(ZF, {
              kind: xx,
              kp: Ux,
              store: px,
              power: gx,
              renderSlot: bx
            })
          })
        },
        quickMoveRange: bx.length > 0 ? [Math.min(...bx), Math.max(...bx) + 1] : [0, 0],
        className: Eb(xx)
      }
    }
    const UF = "Assembler";

    function bF(xx) {
      var px, gx, Zx, Px, Ux, bx, Fx, fx, zx;
      let {
        kp: kx,
        store: sx,
        renderSlot: ax
      } = xx;
      const {
        t: wx
      } = (0, aP.D)(), Nx = jb(sx, kx), lx = null !== (px = null === Nx || void 0 === Nx ? void 0 : Nx.tier) && void 0 !== px ? px : 1, Ix = null !== (gx = null === Nx || void 0 === Nx ? void 0 : Nx.taught) && void 0 !== gx ? gx : null, cx = Op(UF, {
        coupled: !1,
        taught: Ix
      }), vx = null !== (Zx = cx.bench) && void 0 !== Zx ? Zx : null, dx = null !== (Px = null === Nx || void 0 === Nx ? void 0 : Nx.status) && void 0 !== Px ? Px : null, Yx = null !== (Ux = null === Nx || void 0 === Nx ? void 0 : Nx.power) && void 0 !== Ux ? Ux : null, qx = null !== (bx = null === Nx || void 0 === Nx ? void 0 : Nx.powerCap) && void 0 !== bx ? bx : 4e3;
      return (0, bU.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, bU.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, bU.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: wx((0, OP.e)(UF))
          }), vx && (0, bU.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [wx("buildAFactory2Game:benchMakes"), (0, bU.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, bU.jsx)(NP.d, {
                itemName: vx.output,
                amount: 0
              })
            }), (null === Nx || void 0 === Nx ? void 0 : Nx.taughtName) && (0, bU.jsx)(lP.e, {
              text: Nx.taughtName
            }), vx.outputAmount > 1 && (0, bU.jsxs)("span", {
              children: ["\xd7", vx.outputAmount]
            })]
          }), !vx && (0, bU.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: wx("buildAFactory2Game:benchTeachHint")
          }), (0, bU.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, bU.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Fx = cx.inputSlots) && void 0 !== Fx ? Fx : []).map(((xx, px) => {
                const gx = null === vx || void 0 === vx ? void 0 : vx.inputs[px];
                return (0, bU.jsxs)("div", {
                  className: fP()("Baf2BenchInput", {
                    Spare: !gx
                  }),
                  children: [(0, bU.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [ax(xx), gx && (0, bU.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, bU.jsx)(NP.d, {
                        itemName: gx.item,
                        amount: 0
                      })
                    })]
                  }), (0, bU.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: gx ? `\xd7${gx.amount}` : "\xa0"
                  })]
                }, xx)
              }))
            }), (0, bU.jsx)(Ab, {
              running: "running" === dx,
              opMs: cx.opMs,
              opLeftMs: null !== (fx = null === Nx || void 0 === Nx ? void 0 : Nx.opLeftMs) && void 0 !== fx ? fx : null,
              updateCount: sx.updateCount
            }), (0, bU.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, bU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: wx("buildAFactory2Game:machineOutput")
              }), (0, bU.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: cx.outputSlots.map((xx => (0, bU.jsx)("div", {
                  children: ax(xx)
                }, xx)))
              })]
            })]
          }), null !== Yx && (0, bU.jsx)(kb, {
            stored: Yx,
            cap: qx,
            rates: null !== (zx = null === Nx || void 0 === Nx ? void 0 : Nx.powerRates) && void 0 !== zx ? zx : null
          }), null !== dx && (0, bU.jsx)("div", {
            className: fP()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== dx
            }),
            children: wx(ib(UF, dx, Nx, !1))
          }), vx && vx.inputs.length > 1 && (0, bU.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: wx("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, bU.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, bU.jsx)(tU, {
            taught: Ix,
            tier: lx
          }), vx && (0, bU.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: wx("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function FF(xx) {
      var px;
      const gx = null !== (px = np[UF].inputSlots) && void 0 !== px ? px : [];
      return {
        render: px => {
          let {
            kp: gx,
            renderSlot: Zx
          } = px;
          return (0, bU.jsx)(bF, {
            kp: gx,
            store: xx,
            renderSlot: Zx
          })
        },
        quickMoveRange: [Math.min(...gx), Math.max(...gx) + 1],
        className: Eb(UF)
      }
    }
    var fF = gx(110),
      zF = gx(1369),
      kF = gx(3595);
    const sF = 600,
      aF = .5,
      wF = 4,
      NF = 1200,
      lF = 140,
      IF = 100,
      cF = 32,
      vF = 16,
      dF = 100.5,
      YF = 90,
      qF = 1.5,
      hF = 50;

    function nF(xx) {
      switch (qg(xx)) {
        case "Fuel Rod":
          return 1;
        case "Graphite Block":
          return 2;
        case "Coolant Channel":
          return 3;
        default:
          return 0
      }
    }
    const oF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function LF(xx) {
      const px = Math.ceil(60 * xx / IF);
      return {
        fuel: Math.max(cF, px),
        waste: Math.max(vF, px)
      }
    }

    function TF(xx, px, gx) {
      const [Zx, Px, Ux] = [xx - 2, px - 2, gx - 2];
      return 2 * (Zx * Px + Px * Ux + Ux * Zx) * lF
    }

    function CF(xx, px, gx) {
      return Math.max(0, xx - 2) * Math.max(0, px - 2) * Math.max(0, gx - 2)
    }

    function HF(xx, px) {
      const [gx, Zx, Px] = xx, Ux = gx * Zx * Px, bx = new Float32Array(Ux);
      let Fx = 0,
        fx = 0,
        zx = 0,
        kx = 0,
        sx = 0;
      const ax = (xx, Ux, bx) => xx < 0 || xx >= gx || Ux < 0 || Ux >= Zx || bx < 0 || bx >= Px ? 0 : px[(Ux * Px + bx) * gx + xx];
      for (let Ix = 0; Ix < Zx; Ix++)
        for (let xx = 0; xx < Px; xx++)
          for (let Zx = 0; Zx < gx; Zx++) {
            const Ux = (Ix * Px + xx) * gx + Zx,
              wx = px[Ux];
            if (1 === wx) {
              Fx++;
              let px = 0;
              for (const [gx, Px, Ux] of oF) {
                const bx = ax(Zx + gx, Ix + Px, xx + Ux);
                1 !== bx && 2 !== bx || px++
              }
              bx[Ux] = sF * (1 + aF * Math.min(px, wF)), kx += bx[Ux]
            } else if (2 === wx) fx++;
            else if (3 === wx) {
              zx++;
              oF.some((px => {
                let [gx, Px, Ux] = px;
                return 1 === ax(Zx + gx, Ix + Px, xx + Ux)
              })) && (sx += NF)
            }
          }
      const wx = TF(gx + 2, Zx + 2, Px + 2),
        Nx = Math.min(kx, sx, wx),
        lx = Fx > 0 ? kx * IF / Fx : 0;
      return {
        rods: Fx,
        graphite: fx,
        channels: zx,
        fuelHeat: kx,
        cooling: sx,
        size: wx,
        max: Nx,
        vol: Ux,
        powerPerUnit: lx,
        pelletsPerMin: lx > 0 ? Nx / lx * 60 : 0,
        waterPerS: Nx * Up.q,
        rodHeat: bx
      }
    }
    const BF = 0,
      eF = 1,
      XF = 6,
      yF = 7,
      DF = 8;

    function JF(xx, px) {
      const [gx, Zx, Px] = xx, Ux = new Uint8Array(gx * Zx * Px), bx = (xx, Ux, bx) => xx < 0 || xx >= gx || Ux < 0 || Ux >= Zx || bx < 0 || bx >= Px ? 0 : px[(Ux * Px + bx) * gx + xx];
      for (let Fx = 0; Fx < Zx; Fx++)
        for (let xx = 0; xx < Px; xx++)
          for (let Zx = 0; Zx < gx; Zx++) {
            const fx = (Fx * Px + xx) * gx + Zx,
              zx = px[fx];
            if (1 === zx) {
              let px = 0;
              for (const [gx, Px, Ux] of oF) {
                const fx = bx(Zx + gx, Fx + Px, xx + Ux);
                px += 1 === fx || 2 === fx ? 1 : 0
              }
              Ux[fx] = eF + Math.min(px, wF)
            } else if (3 === zx) {
              const px = oF.some((px => {
                let [gx, Px, Ux] = px;
                return 1 === bx(Zx + gx, Fx + Px, xx + Ux)
              }));
              Ux[fx] = px ? XF : yF
            } else 2 === zx && (Ux[fx] = DF)
          }
      return Ux
    }

    function QF(xx) {
      return xx.fuelHeat <= xx.cooling && xx.fuelHeat <= xx.size ? "fuel" : xx.cooling <= xx.size ? "cooling" : "size"
    }
    const KF = YF;

    function WF(xx, px, gx) {
      return Math.round(xx * px * gx * 25e3 * (1 + .25 * (Math.min(xx, px, gx) - 2)))
    }

    function tF(xx) {
      return Math.max(0, Math.min(Up.g, xx))
    }

    function OF(xx, px, gx) {
      const Zx = px * tF(gx);
      return xx <= 0 ? 0 : Zx > 0 ? Math.min(200, 100 * xx / Zx) : 200
    }

    function VF(xx, px) {
      const gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? qF : 1;
      return Math.min(xx.fuelHeat * gx, xx.cooling * tF(px), xx.size * gx)
    }

    function MF(xx) {
      return 2 + xx / 10
    }
    const GF = "buildAFactory2Game:";

    function SF(xx) {
      var px;
      return null !== (px = xx.baf2RxMood) && void 0 !== px ? px : function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const gx = [
          ["calm", 50],
          ["warm", KF],
          ["hot", dF]
        ];
        for (const [Zx, Px] of gx)
          if (xx < Px + (Zx === px ? 3 : 0)) return Zx;
        return "alarm"
      }(xx.baf2RxHeat)
    }
    const uF = 120;

    function iF(xx) {
      const px = xx.baf2RxState;
      if ("running" === px && xx.baf2RxHeat > dF) return {
        label: `${GF}rxState_tooHot`,
        tone: "bad",
        fix: `${GF}rxFix_tooHot`
      };
      switch (px) {
        case "running":
          return {
            label: `${GF}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${GF}rxState_idle`, tone: "off", fix: `${GF}rxFix_idle`
          };
        case "scram":
          return {
            label: `${GF}rxState_scram`, tone: "off", fix: xx.baf2RxHeat < hF ? `${GF}rxFix_scramCool` : `${GF}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${GF}rxState_${px}`, tone: "off", fix: `${GF}rxFix_${px}`
          };
        case "melted":
          return {
            label: `${GF}rxState_melted`, tone: "bad", fix: `${GF}rxFix_melted`
          };
        default:
          return {
            label: `${GF}rxState_${px}`, tone: "warn", fix: `${GF}rxFix_${px}`
          }
      }
    }

    function rF(xx) {
      const [px, gx, Zx] = xx.baf2RxStats;
      return {
        fuelHeat: px,
        cooling: gx * (xx.baf2RxCryo ? Math.max(1, tF(xx.baf2RxWater / 100)) : 1),
        size: Zx
      }
    }

    function mF(xx) {
      var px;
      const gx = "idle" === xx.baf2RxState || "running" === xx.baf2RxState && xx.baf2RxHeat <= dF || "scram" === xx.baf2RxState && xx.baf2RxHeat < hF;
      if (0 === (xx.baf2RxFlags & Vx) || !xx.baf2RxFormed || !gx) return null;
      const {
        fuelHeat: Zx,
        cooling: Px,
        size: Ux
      } = rF(xx), bx = Math.min(Zx, Px, Ux), Fx = QF({
        fuelHeat: Zx,
        cooling: Px,
        size: Ux
      }), fx = "cooling" === Fx && !0 === xx.baf2RxCryoOpen && !xx.baf2RxCryo, zx = null !== (px = xx.baf2RxCells) && void 0 !== px ? px : "", kx = ("fuel" === Fx || "cooling" === Fx && !0 === xx.baf2RxCryo) && zx.length > 0 && !zx.includes(String(0)), sx = fx ? "Cryo" : "scram" === xx.baf2RxState ? "Off" : "";
      return bx < 12e3 ? {
        key: `${GF}rxGrow_${kx?"full":Fx}${sx}`,
        amount: bx
      } : null
    }

    function EF(xx, px) {
      return xx[0] === px[0] && xx[1] === px[1] && xx[2] === px[2]
    }

    function jF(xx) {
      return [...xx].sort(((xx, px) => Number(px[2] < px[1]) - Number(xx[2] < xx[1])))
    }

    function RF(xx, px) {
      return px.some((px => {
        let [gx, Zx] = px;
        return !(Zx <= 0) && ["edge", "cap", "wall", "inside"].some((px => gx === Eg(xx, px)))
      }))
    }

    function AF(xx, px, gx) {
      const Zx = xx.baf2RxFuel - xx.baf2RxPu > 0 ? gx : 0;
      return {
        full: xx.baf2RxWaste > px - 3,
        fullInS: Zx > 0 ? Math.max(0, px - xx.baf2RxWaste) / Zx : null
      }
    }
    const xf = {
      frame: {
        size: .4,
        colour: [.2, .24, .32],
        alpha: .55
      },
      casing: {
        size: .4,
        colour: [.9, .94, 1],
        alpha: .55
      },
      cell: {
        size: .35,
        colour: [1, .82, .3],
        alpha: .55
      },
      rod: {
        size: .3,
        colour: [.71, 1, .23],
        alpha: .55
      },
      channel: {
        size: .3,
        colour: [.25, .82, .94],
        alpha: .55
      },
      graphite: {
        size: .3,
        colour: [.12, .12, .14],
        alpha: .6
      },
      wrong: {
        size: 1.04,
        colour: [1, .22, .18],
        alpha: .35
      }
    };

    function pf(xx) {
      return gf[xx]
    }
    const gf = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Zf(xx) {
      let [px, gx, Zx] = xx;
      return Math.ceil(TF(px, gx, Zx) * Up.q)
    }

    function Pf(xx, px) {
      return "battery" === xx ? px[0] * px[1] * px[2] : function(xx) {
        let [px, gx, Zx] = xx;
        return px * gx * Zx - Math.max(0, px - 2) * Math.max(0, gx - 2) * Math.max(0, Zx - 2)
      }(px) - 1
    }

    function Uf(xx) {
      const px = Math.max(0, xx);
      if (px < 10) return String(Math.round(10 * px) / 10);
      if (px < 1e4) return Math.round(px).toLocaleString("en-US");
      if (px < 1e6) return `${px<1e5?(Math.floor(px/100)/10).toFixed(1):Math.floor(px/1e3)}k`;
      const gx = px / 1e6;
      return `${gx<10?(Math.floor(100*gx)/100).toFixed(2):gx<100?(Math.floor(10*gx)/10).toFixed(1):Math.floor(gx)}M`
    }

    function bf(xx) {
      return xx <= 0 ? "0" : xx >= 10 ? String(Math.round(xx)) : xx.toFixed(xx >= 1 ? 1 : 2)
    }

    function Ff(xx) {
      const px = Mg(xx, 0),
        gx = Mg(xx, Wg(xx) - 1);
      return {
        lo: [Math.min(px[0], gx[0]), Math.min(px[1], gx[1]), Math.min(px[2], gx[2])],
        hi: [Math.max(px[0], gx[0]) + 1, Math.max(px[1], gx[1]) + 1, Math.max(px[2], gx[2]) + 1]
      }
    }
    const ff = "buildAFactory2Game:",
      zf = [`${ff}colNorth`, `${ff}colEast`, `${ff}colSouth`, `${ff}colWest`];

    function kf(xx) {
      return function(xx) {
        if (!Number.isFinite(xx)) return "";
        const px = Math.max(1, Math.round(xx));
        if (px < 60) return `${px}s`;
        const gx = px % 60;
        return 0 === gx ? px / 60 + "m" : `${Math.floor(px/60)}m ${gx}s`
      }(function(xx) {
        const px = jg.FOCUS_BY_LASERS[Math.max(0, Math.min(4, xx))];
        return px > 0 ? jg.NOVA_FOCUS / px : 1 / 0
      }(xx))
    }

    function sf(xx) {
      const px = Math.abs(Math.round(xx));
      return px < 1e3 ? Math.round(xx).toLocaleString("en-US") : px < 1e6 ? `${px<1e5?(xx/1e3).toFixed(1).replace(/\.0$/,""):Math.round(xx/1e3)}k` : `${(xx/1e6).toFixed(px<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function af(xx, px, gx) {
      if (ZZ(px) >= 0) {
        const px = function(xx, px) {
          return xx.find((xx => {
            let {
              focus: gx
            } = xx;
            return gx[0] === px[0] && gx[2] === px[2] && (px[1] === gx[1] || px[1] === gx[1] - 1)
          }))
        }(xx, gx);
        if (!px) return null;
        const Px = function(xx) {
          let px = 0,
            gx = 0;
          for (let Zx = 0; Zx < 4; Zx++) px += xx.laser[Zx] ? 1 : 0, gx += xx.live[Zx] ? 1 : 0;
          return {
            lasers: px,
            live: gx,
            focusPerS: jg.FOCUS_BY_LASERS[gx],
            drawPerS: jg.LASER_DRAW * gx
          }
        }({
          laser: px.lasers,
          live: px.live
        });
        if (0 === Px.lasers || "noLasers" === px.state) return {
          key: `${ff}lookColNoLasers`
        };
        if (0 === Px.live) return {
          key: `${ff}lookColOff_blocked`
        };
        if (!(px.on && Px.live > 0) && ("running" !== (Zx = px.state) && "slowed" !== Zx)) return {
          key: `${ff}lookColOff_${px.state}`
        };
        if (Px.live < Px.lasers) return {
          key: `${ff}lookColLasersSome`,
          params: {
            lasers: String(Px.lasers),
            live: String(Px.live)
          }
        };
        const Ux = px.open.filter(Boolean).length;
        return Ux < 4 ? {
          key: `${ff}lookColLasersSpots`,
          params: {
            live: String(Px.live),
            spots: String(Ux),
            time: kf(Px.live)
          }
        } : {
          key: `${ff}lookColLasers`,
          params: {
            live: String(Px.live),
            time: kf(Px.live)
          }
        }
      }
      var Zx;
      if (!PZ(px)) return null;
      const Px = function(xx, px) {
        for (const gx of xx) {
          const xx = fZ(gx.focus, [px[0], px[1], px[2]]);
          if (xx && xx.Gb === jg.LASER_D && gx.lasers[xx.dir]) return {
            entry: gx,
            dir: xx.dir
          }
        }
        return null
      }(xx, gx);
      if (!Px) return {
        key: `${ff}lookLaserNoCollider`
      };
      const {
        entry: Ux,
        dir: bx
      } = Px;
      return Ux.open[bx] ? Ux.live[bx] ? {
        key: Ux.on ? `${ff}lookLaserFiring` : `${ff}lookLaserReady`
      } : {
        key: `${ff}lookLaserBlocked`
      } : {
        key: `${ff}lookLaserClosed`
      }
    }

    function wf(xx, px) {
      const gx = [];
      for (let Zx = 1; Zx < jg.LASER_D; Zx++) xx & 1 << px * (jg.LASER_D - 1) + Zx - 1 && gx.push(Zx);
      return gx
    }
    const Nf = {
      firing: `${ff}colSlotFiring`,
      ready: `${ff}colSlotReady`,
      blocked: `${ff}colSlotBlocked`,
      empty: `${ff}colSlotEmpty`,
      closed: `${ff}colSlotClosed`
    };

    function lf(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Ux = zp(xx),
        bx = zp(px),
        Fx = zp(gx),
        fx = Fx.filter(Boolean).length,
        zx = Ux.filter(Boolean).length,
        kx = [0, 1, 2, 3].map((xx => bx[xx] ? Ux[xx] ? Fx[xx] ? Zx ? "firing" : "ready" : "blocked" : (xx => wf(Px, xx).length > 0)(xx) ? "blocked" : "empty" : "closed")),
        sx = kx.indexOf("blocked"),
        ax = sx < 0 && zx > 0 ? kx.indexOf("empty") : -1;
      return kx.map(((xx, px) => {
        const gx = px === sx ? {
          key: `${ff}colSlotClear`
        } : px === ax ? {
          key: `${ff}colSlotAdd`,
          params: {
            time: kf(Math.min(4, fx + 1))
          }
        } : null;
        return {
          dir: px,
          tone: xx,
          title: {
            key: "blocked" !== xx || Ux[px] ? Nf[xx] : `${ff}colSlotGap`,
            keys: {
              dir: zf[px]
            }
          },
          hint: gx
        }
      }))
    }

    function If(xx) {
      var px;
      return "noPower" === xx.baf2ColState && xx.baf2ColRxState ? iF({
        baf2RxState: xx.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (px = xx.baf2ColRxHeat) && void 0 !== px ? px : 0
      }) : null
    }

    function vf(xx) {
      const px = zp(xx.baf2ColSpots).filter(Boolean).length,
        gx = zp(xx.baf2ColLive);
      let Zx = 0,
        Px = 0;
      return zp(xx.baf2ColLasers).forEach(((xx, px) => {
        xx && (Zx++, Px += gx[px] ? 0 : 1)
      })), Px > 0 ? {
        key: `${ff}colSubSome`,
        params: {
          blocked: String(Px),
          lasers: String(Zx)
        }
      } : px < 4 ? {
        key: `${ff}colSubSpots`,
        params: {
          lasers: String(Zx),
          spots: String(px)
        }
      } : {
        key: `${ff}colSub`,
        params: {
          lasers: String(Zx)
        }
      }
    }

    function df(xx) {
      const px = If(xx);
      if ("idle" === xx.baf2ColRxState && px) return {
        key: `${ff}colState_noPowerIdle`
      };
      if (px) return {
        key: `${ff}colState_noPowerReactor`,
        keys: {
          state: px.label
        }
      };
      if ("noInput" !== xx.baf2ColState) return {
        key: `${ff}colState_${xx.baf2ColState}`
      };
      const gx = String(Math.max(0, jg.NOVA_SA - xx.baf2ColSa)),
        Zx = String(Math.max(0, jg.NOVA_GD - xx.baf2ColGd));
      return "0" !== gx && "0" !== Zx ? {
        key: `${ff}colState_noInput`,
        params: {
          sa: gx,
          gd: Zx
        }
      } : "0" !== gx ? {
        key: `${ff}colState_noStarAlloy`,
        params: {
          sa: gx
        }
      } : "0" !== Zx ? {
        key: `${ff}colState_noGlowDust`,
        params: {
          gd: Zx
        }
      } : {
        key: `${ff}colState_running`
      }
    }

    function Yf(xx) {
      return xx.baf2ColP < 0 ? `${ff}colNext` : function(xx) {
        const px = xx.baf2ColState;
        return xx.baf2ColP >= 0 && ("blocked" === px || "noLasers" === px || "noPower" === px)
      }(xx) ? `${ff}colStalled` : null === qf(xx) ? `${ff}colMaking` : `${ff}colNovaIn`
    }

    function qf(xx) {
      if (xx.baf2ColP < 0 || xx.baf2ColWant <= 0) return null;
      const px = xx.baf2ColFocusPerS * Math.min(1, xx.baf2ColDraw / xx.baf2ColWant);
      return px > 0 ? Math.max(0, jg.NOVA_FOCUS - xx.baf2ColP) / px : null
    }

    function hf(xx, px) {
      const gx = [];
      for (let Zx = 1; Zx <= 3; Zx++) {
        const Px = [xx[0], xx[1] - Zx, xx[2]];
        if (!px(Px)) return gx;
        gx.push(Px)
      }
      return []
    }

    function nf(xx, px) {
      const gx = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Zx = 0; Zx < 4; Zx++) {
        const Px = Zx,
          Ux = FZ(xx.focus, Px, jg.LASER_D);
        if (xx.lasers[Zx] || !xx.open[Zx] || !px(Ux)) continue;
        const bx = [];
        for (let gx = 1; gx < jg.LASER_D; gx++) {
          const Zx = FZ(xx.focus, Px, gx);
          px(Zx) || bx.push(Zx)
        }
        gx.supports.push(...hf(Ux, px)), 0 === bx.length ? gx.free.push(Ux) : (gx.blocked.push(Ux), gx.gaps.push(...bx))
      }
      return gx
    }
    const of = jg.LASER_D - .25, Lf = 4, Tf = 2, Cf = 16;
    const Hf = {
        colours: [
          [90, 255, 60],
          [30, 200, 40]
        ],
        alpha: .9,
        size: [.07, .14],
        life: [.8, 1.4],
        power: [.2, .45],
        lift: .5,
        spread: .35,
        count: 2,
        blendMode: kF.g.Standard,
        soft: !0
      },
      Bf = {
        green: Hf,
        pink: {
          ...Hf,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function ef(xx, px) {
      const gx = {
        ...px.params
      };
      for (const [Px, Ux] of Object.entries(null !== (Zx = px.keys) && void 0 !== Zx ? Zx : {})) {
        var Zx;
        gx[Px] = xx(Ux)
      }
      return gx
    }
    const Xf = "buildAFactory2Game:",
      yf = 2 * jg.LASER_D + 1,
      Df = jg.LASER_D;

    function Jf(xx) {
      return xx(`${Xf}colFocusTip`, {
        need: sf(jg.NOVA_FOCUS)
      })
    }

    function Qf(xx, px) {
      return xx(px.key, ef(xx, px))
    }

    function Kf(xx) {
      const px = xx.getStatus();
      return {
        status: px,
        entry: px ? xx.entryAtRoot(px.baf2ColAt) : void 0
      }
    }

    function Wf(xx, px) {
      return {
        left: 100 * (Df + xx) / yf + "%",
        top: 100 * (Df + px) / yf + "%"
      }
    }

    function tf(xx) {
      let {
        status: px,
        entry: gx
      } = xx;
      const Zx = zp(px.baf2ColLasers),
        Px = zp(px.baf2ColSpots),
        Ux = zp(px.baf2ColLive),
        bx = !0 === (null === gx || void 0 === gx ? void 0 : gx.on),
        Fx = jg.LASER_D,
        fx = [];
      for (let wx = 0; wx < 4; wx++) {
        const [xx, , px] = bZ[wx];
        if (Ux[wx]) {
          const gx = 100 * (Fx - 1) / yf,
            Zx = xx + px > 0 ? 100 * (Df + 1) / yf : 100 * (Df - (Fx - 1)) / yf,
            Px = 100 * (Df + .35) / yf,
            Ux = 30 / yf,
            zx = 0 !== xx ? {
              left: `${Zx}%`,
              width: `${gx}%`,
              top: `${Px}%`,
              height: `${Ux}%`
            } : {
              top: `${Zx}%`,
              height: `${gx}%`,
              left: `${Px}%`,
              width: `${Ux}%`
            };
          fx.push((0, bU.jsx)("i", {
            className: fP()("Baf2ColDiagramBeam", {
              Off: !bx
            }),
            style: zx
          }, `beam${wx}`))
        }
        const gx = Zx[wx] ? "Baf2ColDiagramLaser" : Px[wx] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        fx.push((0, bU.jsx)("i", {
          className: gx,
          style: Wf(xx * Fx, px * Fx)
        }, `spot${wx}`))
      }
      for (let wx = 0; wx < 4; wx++) {
        if (Zx[wx] || !Px[wx]) continue;
        const [xx, , gx] = bZ[wx];
        for (const Zx of wf(null !== (zx = px.baf2ColGaps) && void 0 !== zx ? zx : 0, wx)) {
          var zx;
          fx.push((0, bU.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Wf(xx * Zx, gx * Zx)
          }, `gap${wx},${Zx}`))
        }
      }
      for (const [wx, , Nx] of null !== (kx = null === gx || void 0 === gx ? void 0 : gx.blockers) && void 0 !== kx ? kx : []) {
        var kx, sx, ax;
        const xx = wx - (null !== (sx = null === gx || void 0 === gx ? void 0 : gx.focus[0]) && void 0 !== sx ? sx : 0),
          px = Nx - (null !== (ax = null === gx || void 0 === gx ? void 0 : gx.focus[2]) && void 0 !== ax ? ax : 0);
        fx.push((0, bU.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Wf(xx, px)
        }, `block${xx},${px}`))
      }
      return (0, bU.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [fx, (0, bU.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Of(xx) {
      let {
        status: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)(), Zx = zp(px.baf2ColLive).filter(Boolean).length;
      return (0, bU.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, bU.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Jf(gx),
          children: gx(`${Xf}colLadder`)
        }), (0, bU.jsx)("ul", {
          children: [1, 2, 3, 4].map((xx => (0, bU.jsx)("li", {
            className: fP()({
              On: xx === Zx
            }),
            children: gx(`${Xf}colLadderChip`, {
              lasers: String(xx),
              time: kf(xx)
            })
          }, xx)))
        })]
      })
    }

    function Vf(xx) {
      let {
        item: px,
        vk: gx,
        need: Zx,
        cap: Px
      } = xx;
      const {
        t: Ux
      } = (0, aP.D)(), bx = Math.min(gx, Zx);
      return (0, bU.jsxs)("li", {
        className: fP()("Baf2ColTile", {
          Short: gx < Zx
        }),
        children: [(0, bU.jsx)(Mf, {
          item: px
        }), (0, bU.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Ux(`${Xf}colOutOf`, {
            amount: String(bx),
            cap: String(Zx)
          })
        }), (0, bU.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, bU.jsx)("i", {
            style: {
              width: 100 * bx / Zx + "%"
            }
          })
        }), gx > Zx && (0, bU.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Ux(`${Xf}colIntakeHeld`, {
            amount: String(gx),
            cap: String(Px)
          })
        })]
      })
    }

    function Mf(xx) {
      let {
        item: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)();
      return (0, bU.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, bU.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, bU.jsx)(NP.d, {
            itemName: px,
            amount: 0
          })
        }), (0, bU.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, OP.f)(gx, px)
        })]
      })
    }

    function Gf(xx) {
      switch (xx.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Sf(xx) {
      var px, gx, Px;
      let {
        store: Ux,
        close: bx
      } = xx;
      const {
        t: Fx
      } = (0, aP.D)(), fx = lb(), {
        status: zx,
        entry: kx
      } = function(xx) {
        const [px, gx] = (0, Zx.useState)((() => Kf(xx)));
        return (0, Zx.useEffect)((() => (gx(Kf(xx)), xx.subscribe((() => {
          gx(Kf(xx))
        })))), [xx]), px
      }(Ux), [sx, ax] = (0, Zx.useState)(null), wx = null === zx || void 0 === zx ? void 0 : zx.baf2ColHold;
      (0, Zx.useEffect)((() => {
        ax(null)
      }), [wx]);
      const Nx = (0, Zx.useRef)({
          p: -1,
          n: 0
        }),
        lx = null !== (px = null === zx || void 0 === zx ? void 0 : zx.baf2ColP) && void 0 !== px ? px : -1;
      lx < Nx.current.p && Nx.current.n++, Nx.current.p = lx;
      const Ix = (0, Zx.useRef)(null),
        [cx] = (0, Zx.useState)((() => {
          return (xx = Ux.heldAtOpen()) === xZ || xx === pZ ? {
            key: `${ff}colBeltItIn`,
            item: xx
          } : null;
          var xx
        }));
      if (!zx) return null;
      const vx = zx.baf2ColMember,
        dx = zx.baf2ColP >= 0,
        Yx = function(xx, px) {
          if (xx.baf2ColP >= 0 && xx.baf2ColDraw > 0) {
            const px = xx.baf2ColWant > 0 ? Math.min(1, xx.baf2ColDraw / xx.baf2ColWant) : 0;
            return {
              focus: xx.baf2ColFocusPerS * px,
              draw: xx.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === xx.baf2ColState && px && px.draw > 0 ? {
            ...px,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(zx, Ix.current);
      Ix.current = Yx.draw > 0 ? Yx : null;
      const qx = "slowed" === zx.baf2ColState || "noPower" === zx.baf2ColState,
        hx = qf(zx),
        nx = null !== sx && void 0 !== sx ? sx : zx.baf2ColHold,
        ox = function(xx) {
          var px, gx;
          return "idle" === xx.baf2ColRxState ? null : null !== (px = null === (gx = If(xx)) || void 0 === gx ? void 0 : gx.fix) && void 0 !== px ? px : null
        }(zx),
        Lx = null === ox && null === cx ? function(xx) {
          var px;
          const gx = xx.baf2ColSentTo;
          if (!gx) return null;
          const Zx = null !== (px = xx.baf2ColSentHeld) && void 0 !== px ? px : null;
          return {
            key: null === Zx ? `${ff}colNovaSentToMachine` : `${ff}colNovaSentTo`,
            target: gx,
            vk: Zx
          }
        }(zx) : null,
        Tx = dx ? Fx(`${Xf}colFocusOf`, {
          focus: sf(zx.baf2ColP),
          need: sf(jg.NOVA_FOCUS)
        }) : null;
      return (0, bU.jsx)(gb.b, {
        close: bx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, bU.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, bU.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, bU.jsx)(NP.d, {
                  itemName: Rg,
                  amount: 0
                })
              }), (0, bU.jsxs)("div", {
                children: [(0, bU.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, OP.f)(Fx, Rg)
                }), (0, bU.jsx)("p", {
                  children: Qf(Fx, vf(zx))
                })]
              })]
            }), (0, bU.jsx)(Zb.m, {
              onClick: bx
            })]
          }), (0, bU.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, bU.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, bU.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, bU.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Fx(Yf(zx), {
                    time: null === hx ? "" : PU(Fx, hx)
                  })
                }), (0, bU.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, bU.jsx)("i", {
                    style: {
                      width: (dx ? 100 * zx.baf2ColP / jg.NOVA_FOCUS : 0) + "%"
                    }
                  }, Nx.current.n)
                }), (0, bU.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, bU.jsxs)("span", {
                    title: Jf(Fx),
                    children: [(0, bU.jsx)("b", {
                      children: sf(Yx.focus)
                    }), " ", Fx(`${Xf}colFocusPerS`)]
                  }), (0, bU.jsxs)("span", {
                    className: fP()("Baf2ColDraw", {
                      Short: qx
                    }),
                    children: [(0, bU.jsx)(wP.b, {
                      name: "bolt"
                    }), qx ? Fx(`${Xf}colDrawOf`, {
                      draw: sf(zx.baf2ColDraw),
                      want: sf(zx.baf2ColWant)
                    }) : Fx(`${Xf}colPowerPerS`, {
                      rate: sf(Yx.draw)
                    })]
                  }), null !== Tx && (0, bU.jsx)("span", {
                    className: "Soft",
                    children: Tx
                  })]
                })]
              }), (0, bU.jsx)("p", {
                className: fP()("Baf2ColState", Gf(zx)),
                children: Qf(Fx, df(zx))
              }), null !== ox && (0, bU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Fx(ox)
              }), null === ox && null !== cx && (0, bU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Fx(cx.key, {
                  item: (0, OP.f)(Fx, cx.item)
                })
              }), Lx && (0, bU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Fx(Lx.key, {
                  target: (0, OP.f)(Fx, Lx.target),
                  amount: String(null !== (gx = Lx.vk) && void 0 !== gx ? gx : 0)
                })
              }), (0, bU.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, bU.jsx)(Vf, {
                  item: xZ,
                  vk: zx.baf2ColSa,
                  need: jg.NOVA_SA,
                  cap: jg.SA_CAP
                }), (0, bU.jsx)(Vf, {
                  item: pZ,
                  vk: zx.baf2ColGd,
                  need: jg.NOVA_GD,
                  cap: jg.GD_CAP
                }), (0, bU.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, bU.jsx)(Mf, {
                    item: "Nova Matter"
                  }), (0, bU.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Fx(`${Xf}colNovaHeld`, {
                      amount: String(zx.baf2ColOut),
                      cap: String(jg.OUT_CAP)
                    })
                  }), vx && (0, bU.jsx)(Zb.p, {
                    className: "Baf2ColTake",
                    disabled: 0 === zx.baf2ColOut,
                    onClick: () => {
                      fx.send(sp, {
                        baf2ColAt: zx.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Fx(`${Xf}colTake`)
                  })]
                })]
              }), vx && (0, bU.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": nx,
                className: fP()("Baf2ColHold", {
                  On: nx
                }),
                onClick: xx => {
                  xx.detail > 0 && xx.currentTarget.blur(), ax(!nx), fx.send(sp, {
                    baf2ColAt: zx.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !nx
                  })
                },
                children: [(0, bU.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, bU.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, bU.jsx)("b", {
                    children: Fx(`${Xf}colHold`)
                  }), (0, bU.jsx)("span", {
                    children: Fx(`${Xf}colHoldNote`)
                  })]
                })]
              })]
            }), (0, bU.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, bU.jsx)(tf, {
                status: zx,
                entry: kx
              }), (0, bU.jsx)("ul", {
                className: "Baf2ColSlots",
                children: lf(zx.baf2ColLasers, zx.baf2ColSpots, zx.baf2ColLive, Yx.beamsOn, null !== (Px = zx.baf2ColGaps) && void 0 !== Px ? Px : 0).map((xx => (0, bU.jsxs)("li", {
                  className: xx.tone,
                  children: [(0, bU.jsx)("b", {
                    children: Qf(Fx, xx.title)
                  }), null !== xx.hint && (0, bU.jsx)("span", {
                    children: Qf(Fx, xx.hint)
                  })]
                }, xx.dir)))
              }), (0, bU.jsx)(Of, {
                status: zx
              })]
            })]
          })]
        })
      })
    }
    const uf = "buildAFactory2Game:",
      rf = 36e5,
      mf = 864e5;

    function Ef(xx, px, gx) {
      return Math.max(0, Math.ceil((xx + px - Math.max(gx, xx)) / 1e3))
    }

    function jf(xx) {
      return xx.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Rf(xx) {
      return "Homestead" === xx
    }

    function Af(xx) {
      return function(xx) {
        let px = 0;
        for (const gx of xx) {
          const xx = /^Island ([1-9]\d{0,5})$/.exec(gx);
          xx && (px = Math.max(px, Number(xx[1])))
        }
        return `Island ${px+1}`
      }(xx.map((xx => xx.baf2IslandName)))
    }

    function xz(xx, px) {
      return function(xx) {
        return `${uf}islandsBlocked${xx[0].toUpperCase()}${xx.slice(1)}`
      }("degraded" === xx && 0 === px ? "stuck" : xx)
    }

    function pz(xx) {
      return xx.filter((xx => {
        var px;
        return !xx.baf2IslandActive && void 0 === xx.baf2IslandUnreadable && void 0 === (null === (px = xx.baf2IslandCoop) || void 0 === px ? void 0 : px.baf2CoopState)
      })).length
    }

    function gz(xx) {
      return "coopMoving" === xx || "coopUnreachable" === xx
    }

    function Zz(xx, px) {
      const gx = px > 0;
      return {
        change: null === xx && !gx,
        switch: (null === xx || "degraded" === xx || gz(xx)) && !gx,
        rename: "loading" !== xx && "degraded" !== xx && "stuck" !== xx
      }
    }

    function Pz(xx, px) {
      return void 0 === xx || "corrupt" === xx && px
    }
    const Uz = YP.b + 15e3;

    function bz(xx, px, gx) {
      if (null !== xx && void 0 !== xx && xx.untilGone) {
        var Zx;
        return !("dismiss" === xx.untilGone && void 0 === (null === (Zx = px.baf2IslandCoop) || void 0 === Zx ? void 0 : Zx.baf2CoopState)) && gx - xx.atMs < Uz
      }
      return void 0 !== xx && gx - xx.atMs < YP.b && px.baf2IslandName === xx.from
    }

    function Fz(xx) {
      return "core" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.core : "islands" === (null === xx || void 0 === xx ? void 0 : xx.kind) ? xx.backToCore : void 0
    }

    function fz(xx) {
      return `\0${xx}\0`
    }

    function zz(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zx = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Ux of Object.keys(gx)) Zx[Ux] = fz(Ux);
      let Px = Object.keys(Zx).length > 0 ? xx(px, Zx) : xx(px);
      for (const [Ux, bx] of Object.entries(gx)) Px = Px.split(fz(Ux)).join(bx);
      return Px
    }

    function kz(xx, px) {
      return xx ? px ? "enabled" : "disabled" : "hidden"
    }
    const sz = {
      removed: `${uf}islandsCoopRemoved`,
      deleted: `${uf}islandsCoopDeleted`,
      notReady: `${uf}islandsCoopNotReady`,
      gone: `${uf}islandsCoopGone`
    };

    function az(xx) {
      var px;
      return "member" !== (null === (px = xx.baf2IslandCoop) || void 0 === px ? void 0 : px.baf2CoopRole) && "newer" !== xx.baf2IslandUnreadable
    }

    function wz(xx, px, gx, Zx, Px, Ux) {
      const bx = xx.baf2IslandActive,
        Fx = xx.baf2IslandUnreadable,
        fx = xx.baf2IslandCoop,
        zx = function(xx, px, gx) {
          return {
            switch: xx.switch && void 0 === px,
            delete: xx.change && Pz(px, gx)
          }
        }(px, Fx, Zx),
        kx = bx && void 0 !== fx && void 0 === fx.baf2CoopState && "coopUnreachable" === Ux,
        sx = {
          switch: kz((!bx || kx) && void 0 === Fx, kx || zx.switch),
          switchLabel: kx ? "tryAgain" : "switch",
          rename: kz(!0, px.rename),
          delete: kz(!bx, zx.delete),
          deleteWaits: !bx && Pz(Fx, Zx),
          people: kz(void 0 !== xx.baf2IslandInvitable || Px && bx && void 0 === Fx && void 0 === fx, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        ax = !bx && zx.delete;
      if (void 0 === fx) return gx ? {
        ...sx,
        delete: kz(!bx, !1),
        deleteWaits: !1,
        note: ax ? {
          key: `${uf}islandsCoopKeepOwn`
        } : null
      } : sx;
      const wx = fx.baf2CoopState,
        Nx = fx.baf2CoopMembers.length > 1,
        lx = {
          ...sx,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== wx && "member" === fx.baf2CoopRole) return {
        ...lx,
        dismiss: kz(!0, px.rename),
        note: {
          key: sz[wx],
          names: {
            owner: fx.baf2CoopOwner
          }
        }
      };
      if (void 0 !== wx) {
        let xx = {
          key: `${uf}islandsCoopOwnLost`
        };
        return ax && Nx ? xx = {
          key: `${uf}islandsCoopDeleteMembers`
        } : ax && gx && (xx = {
          key: `${uf}islandsCoopKeepOwn`
        }), {
          ...lx,
          delete: kz(!bx, zx.delete && !Nx && !gx),
          deleteWaits: sx.deleteWaits && !Nx && !gx,
          note: xx
        }
      }
      if ("member" === fx.baf2CoopRole) return {
        ...sx,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: kz(!0, bx ? px.switch : px.rename)
      };
      const Ix = fx.baf2CoopManageHere;
      let cx = null;
      var vx;
      Ix || bx ? ax && Nx ? cx = {
        key: `${uf}islandsCoopDeleteMembers`
      } : ax && gx && (cx = {
        key: `${uf}islandsCoopKeepOwn`
      }) : cx = {
        key: null !== (vx = fx.baf2CoopLeft) && void 0 !== vx && vx.length ? `${uf}islandsCoopManageThereClaim` : `${uf}islandsCoopManageThere`
      };
      return {
        ...sx,
        rename: kz(!0, px.rename && Ix),
        delete: kz(!bx, zx.delete && !Nx && !gx),
        deleteWaits: sx.deleteWaits && !Nx && !gx,
        people: "enabled",
        peopleLabel: "players",
        unshare: kz(Ix && bx && !Nx, px.change),
        remove: Ix,
        note: cx
      }
    }

    function Nz(xx) {
      var px;
      const gx = xx.baf2IslandCoop;
      if ("owner" !== (null === gx || void 0 === gx ? void 0 : gx.baf2CoopRole) || void 0 !== gx.baf2CoopState || null === (px = gx.baf2CoopLeft) || void 0 === px || !px.length) return null;
      const Zx = xx.baf2IslandActive && gx.baf2CoopManageHere;
      return {
        left: gx.baf2CoopLeft,
        claim: Zx,
        goThere: !Zx && gx.baf2CoopManageHere
      }
    }

    function lz(xx) {
      return xx.baf2CoopMembers.length >= xx.baf2CoopMax
    }

    function Iz(xx, px, gx) {
      return void 0 !== xx && px < xx.answer && gx - xx.atMs < YP.b
    }
    const cz = "buildAFactory2Game:";

    function vz(xx, px) {
      return {
        onKeyDown: gx => {
          gx.stopPropagation(), gx.nativeEvent.isComposing || 229 === gx.nativeEvent.keyCode || ("Enter" === gx.key ? (gx.preventDefault(), xx()) : "Escape" === gx.key && (gx.preventDefault(), px()))
        }
      }
    }

    function dz(xx) {
      return {
        onKeyDown: px => {
          "Escape" !== px.key || px.nativeEvent.isComposing || (px.preventDefault(), px.stopPropagation(), xx())
        }
      }
    }

    function Yz(xx) {
      xx.currentTarget.select()
    }

    function qz(xx, px) {
      (0, Zx.useEffect)((() => {
        var gx;
        xx && (null === (gx = px.current) || void 0 === gx || gx.scrollIntoView({
          block: "nearest"
        }))
      }), [xx, px])
    }

    function hz(xx) {
      const [px, gx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        const px = document.querySelector(".UiRequests"),
          Zx = xx.current;
        if (!px || !Zx || "undefined" === typeof ResizeObserver) return;
        const Px = () => {
          const xx = px.getBoundingClientRect(),
            Px = Zx.getBoundingClientRect(),
            Ux = Zx.parentElement,
            bx = Ux && parseFloat(getComputedStyle(Ux).paddingTop) || 0,
            Fx = function(xx, px, gx, Zx) {
              if (!xx || xx.height <= 0 || xx.right <= px.left || xx.left >= px.right) return null;
              const Px = Math.max(Zx, xx.bottom + 8);
              return {
                marginTop: Math.round(Px - Zx),
                maxHeight: Math.max(0, Math.floor(gx - Px - Zx))
              }
            }(xx, Px, window.innerHeight, bx);
          gx((xx => (null === xx || void 0 === xx ? void 0 : xx.marginTop) === (null === Fx || void 0 === Fx ? void 0 : Fx.marginTop) && (null === xx || void 0 === xx ? void 0 : xx.maxHeight) === (null === Fx || void 0 === Fx ? void 0 : Fx.maxHeight) ? xx : Fx))
        };
        Px();
        const Ux = new ResizeObserver(Px);
        return Ux.observe(px), window.addEventListener("resize", Px), () => {
          Ux.disconnect(), window.removeEventListener("resize", Px)
        }
      }), [xx]), px
    }

    function nz() {
      (0, Zx.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function oz(xx) {
      (0, Zx.useEffect)((() => {
        var px;
        null === (px = xx.current) || void 0 === px || px.focus()
      }), [xx])
    }

    function Lz(xx) {
      const [px, gx] = (0, Zx.useState)(Date.now);
      return (0, Zx.useEffect)((() => {
        const px = window.setInterval((() => {
          gx(Date.now())
        }), xx);
        return () => {
          window.clearInterval(px)
        }
      }), [xx]), px
    }

    function Tz(xx) {
      let {
        tier: px,
        t: gx
      } = xx;
      const {
        kind: Zx,
        short: Px
      } = Ix(px), Ux = wx(px, Nx), bx = gx(`${cz}${Ux.key}`, {
        ...Ux.params,
        name: gx(`${cz}${cx(px).nameKey}`)
      });
      return (0, bU.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, bU.jsx)("span", {
          className: fP()("Baf2IslandTierPip", {
            Stage: "tier" !== Zx
          }),
          "aria-hidden": "true",
          children: Px
        }), bx]
      })
    }

    function Cz(xx) {
      let {
        note: px,
        className: gx,
        t: Zx
      } = xx;
      return (0, bU.jsx)("p", {
        className: fP()("Baf2IslandNote", gx),
        children: zz(Zx, px.key, px.names, px.params)
      })
    }
    const Hz = "buildAFactory2Game:";

    function Bz(xx) {
      let {
        message: px,
        arrivedAtMs: gx,
        close: Px,
        leave: Ux
      } = xx;
      const bx = lb(),
        {
          t: Fx
        } = (0, aP.D)(),
        fx = Lz(1e3),
        zx = (0, Zx.useRef)(null);
      nz(), (0, Zx.useEffect)((() => {
        var xx;
        null === (xx = zx.current) || void 0 === xx || xx.focus()
      }), []);
      const kx = Ef(gx, px.baf2TransferInMs, fx),
        sx = gx + px.baf2TransferInMs - 1e3,
        [ax, wx] = (0, Zx.useState)(null);
      (0, Zx.useEffect)((() => {
        const xx = window.setTimeout((() => {
          wx(sx)
        }), Math.max(0, sx - Date.now()));
        return () => {
          window.clearTimeout(xx)
        }
      }), [sx]);
      const Nx = ax === sx || fx >= sx,
        lx = px.baf2TransferIsland,
        Ix = px.baf2TransferOwner;
      return (0, bU.jsx)(gb.b, {
        close: Px,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, bU.jsxs)("section", {
          ref: zx,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              children: [(0, bU.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Ix ? zz(Fx, `${Hz}islandsTransferOwn`, {
                  island: lx
                }) : zz(Fx, `${Hz}islandsTransfer`, {
                  island: lx,
                  owner: Ix
                })
              }), (0, bU.jsx)("p", {
                children: Nx ? Fx(`${Hz}islandsTransferNow`) : Fx(`${Hz}islandsTransferIn`, {
                  time: PU(Fx, kx)
                })
              })]
            }), (0, bU.jsx)(Zb.m, {
              ariaLabel: Fx(`${Hz}islandsClose`),
              onClick: Px
            })]
          }), !Nx && (0, bU.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, bU.jsx)("p", {
              className: "Baf2TransferNote",
              children: Fx(`${Hz}islandsTransferNote`)
            }), (0, bU.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, bU.jsx)(Zb.g, {
                onClick: () => {
                  bx.send(gp, {
                    baf2CoopAction: "stay"
                  }), Ux()
                },
                children: Fx(`${Hz}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var ez = gx(1764),
      Xz = gx(1383),
      yz = gx.n(Xz);
    const Dz = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Jz = "buildAFactory2Game:",
      Qz = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Kz(xx, px, gx) {
      return void 0 === px ? gx : "string" === typeof px ? px : Array.isArray(px) ? px.map((px => "string" === typeof px ? px : "translationKey" in px ? xx(px.translationKey) : "")).join("") : xx(px.translationKey)
    }

    function Wz(xx) {
      const px = {};
      for (const [gx, Zx] of Object.entries(null !== xx && void 0 !== xx ? xx : {})) px[gx] = Zx < 0 ? ZU(Zx) : Zx.toLocaleString("en-US");
      return px
    }

    function tz(xx, px) {
      const gx = px ? "touch" : "mouse";
      return {
        use: xx(`${Jz}lookUse_${gx}`),
        Use: xx(`${Jz}lookUseStart_${gx}`)
      }
    }
    const Oz = (0, Zx.memo)((function(xx) {
      let {
        item: px
      } = xx;
      return (0, bU.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, bU.jsx)(NP.d, {
          itemName: px,
          amount: 0
        })
      })
    }));

    function Vz(xx) {
      let {
        label: px,
        percent: gx,
        progress: Zx
      } = xx;
      return (0, bU.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, bU.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${px}: ${Zx}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": gx,
          children: (0, bU.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${gx}%`
            }
          })
        }), (0, bU.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Zx
        })]
      })
    }

    function Mz(xx) {
      let {
        chips: px
      } = xx;
      return (0, bU.jsx)("span", {
        className: "Baf2QuestChips",
        children: px.map((xx => {
          let [px, gx, Zx] = xx;
          const Px = gx >= Zx;
          return (0, bU.jsxs)("span", {
            className: fP()("Baf2QuestChip", {
              Met: Px
            }),
            children: [(0, bU.jsx)(Oz, {
              item: px
            }), (0, bU.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Px ? `\u2713${Zx}` : `${gx}/${Zx}`
            })]
          }, px)
        }))
      })
    }

    function Gz(xx, px) {
      const {
        key: gx,
        params: Zx
      } = wx(px, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return xx(`${Jz}${gx}`, {
        ...Zx,
        name: xx(`${Jz}${cx(px).nameKey}`)
      })
    }

    function Sz(xx) {
      let {
        core: px,
        t: gx
      } = xx;
      const [Zx, Px] = px, Ux = Px > 0 ? Math.floor(100 * Zx / Px) : 100;
      return (0, bU.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": gx(`${Jz}questCoreLabel`, {
          have: String(Zx),
          need: String(Px)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Ux,
        children: [(0, bU.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: gx(`${Jz}questCore`, {
            percent: String(Ux)
          })
        }), (0, bU.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, bU.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Ux}%`
            }
          })
        })]
      })
    }

    function uz(xx) {
      let {
        rows: px,
        t: gx
      } = xx;
      const Zx = px.filter((xx => xx.done)).length;
      return (0, bU.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": gx(`${Jz}questStepsProgress`, {
          done: String(Zx),
          total: String(px.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": px.length,
        "aria-valuenow": Zx,
        children: px.map((xx => (0, bU.jsx)("span", {
          className: fP()("Baf2QuestSegment", {
            Done: xx.done,
            Current: xx.current
          })
        }, xx.id)))
      })
    }
    const iz = (0, Zx.memo)(mz, rz);

    function rz(xx, px) {
      const gx = gx => xx.view.itemNames[gx] === px.view.itemNames[gx];
      return xx.t === px.t && xx.extra === px.extra && (null === xx.row.item || gx(xx.row.item)) && xx.row.madeFor.every(gx) && xx.row.also.every(gx) && yz()(xx.row, px.row)
    }

    function mz(xx) {
      let {
        row: px,
        view: gx,
        t: Zx,
        extra: Px
      } = xx;
      const {
        isTouchScreen: Ux
      } = (0, UP.p)(["isTouchScreen"]), bx = px.item ? function(xx, px, gx) {
        return 1 !== gx && Dz.has(xx) ? sP(px) : null
      }(px.key, px.item, px.total) : null, Fx = bx ? Zx(bx) : px.item ? Kz(Zx, gx.itemNames[px.item], px.item) : "", fx = px.also.map((xx => Kz(Zx, gx.itemNames[xx], xx))), zx = fx.join(", "), kx = function(xx, px) {
        var gx;
        return px.length < 2 ? null !== (gx = px[0]) && void 0 !== gx ? gx : "" : xx(`${Jz}listAnd`, {
          rest: px.slice(0, -1).join(xx(`${Jz}listComma`)),
          last: px[px.length - 1]
        })
      }(Zx, [Fx, ...fx]), sx = Zx(`${Jz}${px.key}`, {
        ...tz(Zx, Ux),
        ...Wz(px.params),
        item: Fx,
        also: zx,
        itemList: kx,
        total: String(px.total)
      }), [ax, ...wx] = sx.split("\n"), Nx = px.total > 1 && !px.done && !px.away;
      return (0, bU.jsxs)("li", {
        className: fP()("Baf2QuestStep", {
          Done: px.done,
          Current: px.current,
          JustFinished: px.justFinished,
          Away: px.away
        }),
        children: [!px.done && null !== px.item && (0, bU.jsx)(Oz, {
          item: px.item
        }), (px.done || null === px.item) && (0, bU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: px.done ? "\u2713" : "\u25cb"
        }), (0, bU.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, bU.jsx)("strong", {
            children: ax
          }), wx.length > 0 && (0, bU.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: wx.join(" ")
          }), !px.done && px.madeFor.length > 0 && (0, bU.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Zx("buildAFactory2Game:questRowFor", {
              items: px.madeFor.map((xx => Kz(Zx, gx.itemNames[xx], xx))).join(" \u2192 ")
            })
          }), Nx && (0, bU.jsx)(Vz, {
            label: ax,
            percent: Math.round(100 * px.amount / px.total),
            progress: `${px.amount.toLocaleString("en-US")}/${px.total.toLocaleString("en-US")}`
          }), !px.done && !px.away && px.chips && px.chips.length > 0 && (0, bU.jsx)(Mz, {
            chips: px.chips
          }), Px]
        })]
      })
    }
    const Ez = "buildAFactory2Game:",
      jz = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Rz = {
        on: `${Ez}tutorialButtonOn`,
        hud: `${Ez}tutorialButtonHud`,
        off: `${Ez}tutorialButtonOff`
      },
      Az = {
        on: `${Ez}tutorialPickedOn`,
        hud: `${Ez}tutorialPickedHud`,
        off: `${Ez}tutorialPickedOff`
      };
    class xk {
      constructor(xx, px, gx) {
        this.requests = xx, this.quests = px, this.toasts = gx
      }
      next() {
        const xx = function(xx) {
            return Hx[(Hx.indexOf(xx) + 1) % Hx.length]
          }(this.quests.get().tutorial),
          px = this.quests.setTutorial(xx);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: xx,
          baf2TutorialSeq: px
        }), this.toasts.show({
          baf2ToastText: [(0, Mx.oe)({
            translationKey: Az[xx]
          }, Mx.I.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function pk(xx, px) {
      let [gx, Zx] = px;
      return xx(`${Jz}${gx}`, Wz(Zx))
    }

    function gk(xx) {
      let [px, gx] = xx;
      return px + JSON.stringify(gx)
    }

    function Zk(xx) {
      let {
        goal: px,
        t: gx
      } = xx;
      return px ? (0, bU.jsx)("span", {
        className: "Baf2BookGoal",
        children: gx(`${Jz}${px}`)
      }) : null
    }

    function Pk(xx) {
      let {
        view: px,
        t: gx
      } = xx;
      if (!px.name) return null;
      const Zx = HP(px.rows);
      return (0, bU.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, bU.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: gx(`${Jz}currentQuest`)
        }), (0, bU.jsx)("strong", {
          className: "Baf2BookTitle",
          children: pk(gx, px.name)
        }), (0, bU.jsx)(Zk, {
          goal: px.goal,
          t: gx
        }), Zx.length > 1 && (0, bU.jsx)(uz, {
          rows: Zx,
          t: gx
        }), (0, bU.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: px.rows.map((xx => (0, bU.jsx)(iz, {
            row: xx,
            view: px,
            t: gx
          }, xx.id)))
        }), px.reward && (0, bU.jsxs)("span", {
          className: "Baf2BookReward",
          children: [gx(`${Jz}questReward`), (0, bU.jsx)(Oz, {
            item: px.reward
          }), Kz(gx, px.itemNames[px.reward], px.reward)]
        })]
      })
    }

    function Uk(xx) {
      let {
        quest: px,
        upcoming: gx,
        t: Zx
      } = xx;
      return (0, bU.jsxs)("li", {
        className: fP()("Baf2BookQuest", {
          Done: px[3],
          Upcoming: gx
        }),
        children: [(0, bU.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: px[3] ? "\u2713" : "\u25cb"
        }), (0, bU.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, bU.jsx)("strong", {
            className: "Baf2BookTitle",
            children: pk(Zx, px)
          }), (0, bU.jsx)(Zk, {
            goal: px[2],
            t: Zx
          })]
        })]
      })
    }

    function bk(xx) {
      let {
        done: px,
        total: gx,
        t: Zx
      } = xx;
      const Px = gx > 0 ? Math.round(100 * px / gx) : 0,
        Ux = Zx(`${Jz}questBookChapterProgress`, {
          done: String(px),
          total: String(gx)
        });
      return (0, bU.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, bU.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Ux,
          "aria-valuemin": 0,
          "aria-valuemax": gx,
          "aria-valuenow": px,
          children: (0, bU.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Px}%`
            }
          })
        }), (0, bU.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Ux
        })]
      })
    }

    function Fk(xx) {
      let {
        view: px,
        tier: gx,
        quests: Zx,
        t: Px
      } = xx;
      const Ux = gx === px.tier,
        bx = (null !== Zx && void 0 !== Zx ? Zx : []).filter((xx => !xx[4])),
        Fx = (null !== Zx && void 0 !== Zx ? Zx : []).filter((xx => xx[4])),
        fx = bx.filter((xx => xx[3])).length,
        zx = Ux && px.name ? gk(px.name) : null,
        kx = bx.findIndex((xx => !xx[3] && gk(xx) === zx));
      return (0, bU.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, bU.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, bU.jsx)("h3", {
            children: Gz(Px, gx)
          }), bx.length > 0 && (0, bU.jsx)(bk, {
            done: fx,
            total: bx.length,
            t: Px
          }), Ux && px.core && (0, bU.jsx)(Sz, {
            core: px.core,
            t: Px
          })]
        }), (0, bU.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Zx && Ux && (0, bU.jsx)(Pk, {
            view: px,
            t: Px
          }), bx.map(((xx, gx) => gx === kx ? (0, bU.jsx)(Pk, {
            view: px,
            t: Px
          }, gk(xx)) : (0, bU.jsx)(Uk, {
            quest: xx,
            upcoming: !xx[3],
            t: Px
          }, gk(xx))))]
        }), Ux && px.side && (0, bU.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, bU.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Px(`${Jz}questSide`)
          }), (0, bU.jsx)("strong", {
            className: "Baf2BookTitle",
            children: pk(Px, px.side.name)
          }), (0, bU.jsx)(Zk, {
            goal: px.side.goal,
            t: Px
          }), (0, bU.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, bU.jsx)(iz, {
              row: px.side.row,
              view: px,
              t: Px
            })
          })]
        }), Fx.length > 0 && (0, bU.jsxs)(bU.Fragment, {
          children: [(0, bU.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Px(`${Jz}questBookSidesDone`)
          }), (0, bU.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Fx.map((xx => (0, bU.jsx)(Uk, {
              quest: xx,
              upcoming: !1,
              t: Px
            }, gk(xx))))
          })]
        })]
      })
    }

    function fk(xx) {
      var px, gx, Ux;
      let {
        store: bx,
        tutorial: Fx,
        close: fx
      } = xx;
      const {
        t: zx
      } = (0, aP.D)(), sx = (0, ez.h)(qP, bx.get()), ax = null !== (px = sx.tier) && void 0 !== px ? px : 1, [wx, Nx] = (0, Zx.useState)(null), cx = (null === wx || void 0 === wx ? void 0 : wx.at) === ax ? wx.tier : ax, vx = (0, Zx.useRef)(null), dx = null !== sx.chapters;
      (0, Zx.useEffect)((() => {
        var xx;
        vx.current && (vx.current.scrollTop = 0);
        const px = null === (xx = vx.current) || void 0 === xx ? void 0 : xx.querySelector(".Baf2BookQuest.Current");
        if (vx.current && px) {
          const xx = px.getBoundingClientRect().bottom - vx.current.getBoundingClientRect().bottom;
          xx > 0 && (vx.current.scrollTop += Math.min(xx, px.getBoundingClientRect().top - vx.current.getBoundingClientRect().top))
        }
      }), [cx, dx]);
      const Yx = null === (gx = sx.chapters) || void 0 === gx ? void 0 : gx.find((xx => {
        let [px] = xx;
        return px === cx
      }));
      return (0, bU.jsx)(gb.b, {
        close: fx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, bU.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Qz,
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: zx(`${Jz}questBookTitle`)
            }), (0, bU.jsx)(Zb.p, {
              className: "Baf2BookTutorialButton",
              disabled: !sx.tutorialKnown,
              ariaLabel: zx(Rz[sx.tutorial]),
              title: zx(Rz[sx.tutorial]),
              onClick: () => {
                Fx.next()
              },
              children: (0, bU.jsx)(wP.b, {
                name: jz[sx.tutorial]
              })
            }), (0, bU.jsx)(Zb.m, {
              onClick: fx
            })]
          }), (0, bU.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": zx(`${Jz}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Px.slice(0, kx()).map(((xx, px) => {
              const gx = px + 1,
                {
                  kind: Zx,
                  short: Px
                } = Ix(gx),
                Ux = lx(gx, ax),
                bx = Ux ? zx(`${Jz}coreAtomicHidden`) : Gz(zx, gx);
              return (0, bU.jsx)("li", {
                children: (0, bU.jsx)("button", {
                  type: "button",
                  className: fP()({
                    Stage: "tier" !== Zx,
                    Atomic: "atomic" === Zx,
                    Current: gx === ax,
                    Selected: gx === cx
                  }),
                  disabled: gx > ax,
                  "aria-pressed": gx === cx,
                  "aria-label": bx,
                  title: Ux ? void 0 : bx,
                  onClick: () => {
                    Nx({
                      tier: gx,
                      at: ax
                    })
                  },
                  children: Ux ? "?" : Px
                })
              }, xx.nameKey)
            }))
          }), (0, bU.jsxs)("div", {
            ref: vx,
            className: "Baf2BookBody",
            children: [TP(sx) && cx === ax && (0, bU.jsx)("p", {
              className: "Baf2BookEmpty",
              children: zx(`${Jz}questBookAllDone`)
            }), (0, bU.jsx)(Fk, {
              view: sx,
              tier: cx,
              quests: null !== (Ux = null === Yx || void 0 === Yx ? void 0 : Yx[1]) && void 0 !== Ux ? Ux : null,
              t: zx
            })]
          })]
        })
      })
    }
    const zk = "buildAFactory2Game:";

    function kk(xx) {
      let {
        tiers: px,
        from: gx,
        tier: Zx,
        shown: Px,
        Cw: Ux
      } = xx;
      const {
        t: bx
      } = (0, aP.D)(), Fx = px.map(((xx, px) => {
        const Fx = gx + px,
          {
            kind: fx,
            short: zx
          } = Ix(Fx),
          kx = lx(Fx, Zx);
        return (0, bU.jsx)("li", {
          children: (0, bU.jsx)("button", {
            type: "button",
            className: fP()({
              Stage: "tier" !== fx,
              Silhouette: kx,
              Reached: Fx <= Zx,
              Current: Fx === Zx,
              Next: Fx === Zx + 1,
              Selected: Fx === Px
            }),
            disabled: kx,
            "aria-pressed": Fx === Px,
            "aria-label": kx ? bx(`${zk}coreAtomicHidden`) : void 0,
            title: kx ? void 0 : bx(`${zk}${xx.nameKey}`),
            onClick: () => {
              Ux(Fx)
            },
            children: kx ? "?" : zx
          })
        }, xx.nameKey)
      }));
      return (0, bU.jsx)(bU.Fragment, {
        children: Fx
      })
    }

    function sk(xx) {
      let {
        id: px,
        label: gx,
        tiers: Zx,
        from: Px,
        ...Ux
      } = xx;
      return (0, bU.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, bU.jsx)("span", {
          id: px,
          className: "Baf2CoreLadderLabel",
          children: gx
        }), (0, bU.jsx)("ol", {
          "aria-labelledby": px,
          children: (0, bU.jsx)(kk, {
            ...Ux,
            tiers: Zx,
            from: Px
          })
        })]
      })
    }

    function ak(xx) {
      const {
        t: px
      } = (0, aP.D)(), gx = Px.findIndex((xx => void 0 !== xx.stage)), Zx = Px.findIndex((xx => void 0 !== xx.reactorTier)), Ux = gx < 0 ? Px : Px.slice(0, gx), bx = gx < 0 ? [] : Px.slice(gx, Zx < 0 ? void 0 : Zx), fx = Zx < 0 || !Fx() ? [] : Px.slice(Zx);
      return (0, bU.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, bU.jsx)(sk, {
          ...xx,
          id: "baf2CoreTiersLabel",
          label: px(`${zk}coreTiersLabel`),
          tiers: Ux,
          from: 1
        }), bx.length > 0 && (0, bU.jsx)(sk, {
          ...xx,
          id: "baf2CoreStagesLabel",
          label: px(`${zk}coreStagesLabel`),
          tiers: bx,
          from: gx + 1
        }), fx.length > 0 && (0, bU.jsx)(sk, {
          ...xx,
          id: "baf2CoreAtomicLabel",
          label: px(`${zk}coreAtomicLabel`),
          tiers: fx,
          from: Zx + 1
        })]
      })
    }
    const wk = "buildAFactory2Game:";

    function Nk(xx) {
      let {
        item: px,
        itemNames: gx,
        children: Zx
      } = xx;
      return (0, bU.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, bU.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, bU.jsx)(NP.d, {
            itemName: px,
            amount: 0
          })
        }), (0, bU.jsx)(lP.e, {
          text: gx[px]
        }), Zx]
      })
    }

    function lk(xx) {
      const px = new Map;
      for (const {
          block: Zx
        }
        of xx.newDeposits) {
        var gx;
        px.set(Zx, (null !== (gx = px.get(Zx)) && void 0 !== gx ? gx : 0) + 1)
      }
      return [...px]
    }

    function Ik(xx) {
      let {
        value: px,
        label: gx,
        more: Zx
      } = xx;
      return (0, bU.jsxs)("li", {
        children: [(0, bU.jsx)("strong", {
          children: px
        }), (0, bU.jsx)("span", {
          children: gx
        }), Zx > 0 && (0, bU.jsxs)("em", {
          children: ["+", Zx]
        })]
      })
    }

    function ck(xx) {
      let {
        items: px,
        itemNames: gx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), [Ux, bx] = (0, Zx.useState)(null), Fx = null !== Ux && px.includes(Ux) ? Ux : null;
      return (0, bU.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, bU.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Px(`${wk}coreRewardUnlocks`)
        }), (0, bU.jsx)("ul", {
          children: px.map((xx => (0, bU.jsx)("li", {
            children: (0, bU.jsx)("button", {
              type: "button",
              className: fP()("Baf2PanelIcon", {
                Picked: xx === Fx
              }),
              title: (0, OP.f)(Px, xx),
              "aria-label": (0, OP.f)(Px, xx),
              "aria-pressed": xx === Fx,
              onClick: () => {
                bx(xx === Fx ? null : xx)
              },
              children: (0, bU.jsx)(NP.d, {
                itemName: xx,
                amount: 0
              })
            })
          }, xx)))
        }), (0, bU.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Fx && (0, bU.jsxs)(bU.Fragment, {
            children: [(0, bU.jsx)(lP.e, {
              text: gx[Fx]
            }), " \xb7 ", (0, bU.jsx)(lP.e, {
              text: gx[Tx(Fx)]
            })]
          }), null === Fx && Px(`${wk}coreRecipeTap`)]
        })]
      })
    }

    function vk(xx) {
      var px, gx;
      let {
        def: Zx,
        tier: Px,
        itemNames: Ux
      } = xx;
      const {
        t: bx
      } = (0, aP.D)(), Fx = Px > 1 ? cx(Px - 1) : void 0, fx = Math.round(2 * Zx.islandRadius), zx = Fx ? Math.round(2 * Fx.islandRadius) : fx, kx = Px >= 3 ? aZ(Px) : null;
      return (0, bU.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, bU.jsxs)("ul", {
          className: fP()("Baf2CoreStats", {
            Four: null !== kx
          }),
          children: [(0, bU.jsx)(Ik, {
            value: `${fx}\xd7${fx}`,
            label: bx(`${wk}coreStatIsland`),
            more: fx - zx
          }), (0, bU.jsx)(Ik, {
            value: String(Zx.machineAllowance),
            label: bx(`${wk}coreStatMachines`),
            more: Zx.machineAllowance - (null !== (px = null === Fx || void 0 === Fx ? void 0 : Fx.machineAllowance) && void 0 !== px ? px : Zx.machineAllowance)
          }), (0, bU.jsx)(Ik, {
            value: String(Zx.beltAllowance),
            label: bx(`${wk}coreStatBelts`),
            more: Zx.beltAllowance - (null !== (gx = null === Fx || void 0 === Fx ? void 0 : Fx.beltAllowance) && void 0 !== gx ? gx : Zx.beltAllowance)
          }), null !== kx && (0, bU.jsx)(Ik, {
            value: String(kx),
            label: bx(`${wk}coreStatStorage`),
            more: kx - (Fx ? aZ(Px - 1) : kx)
          })]
        }), Zx.reward && (0, bU.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, bU.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: bx(`${wk}coreRewardItem`)
          }), (0, bU.jsx)(Nk, {
            item: Zx.reward,
            itemNames: Ux
          })]
        }), Zx.newDeposits.length > 0 && (0, bU.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, bU.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: bx(Zx.newDeposits.length > 1 ? `${wk}coreRewardDeposits` : `${wk}coreRewardDeposit`)
          }), lk(Zx).map((xx => {
            let [px, gx] = xx;
            return (0, bU.jsx)(Nk, {
              item: px,
              itemNames: Ux,
              children: gx > 1 && ` \xd7${gx}`
            }, px)
          }))]
        }), Zx.unlocks.length > 0 && (0, bU.jsx)(ck, {
          items: Zx.unlocks,
          itemNames: Ux
        }), (0, bU.jsx)(dk, {
          tier: Px
        })]
      })
    }

    function dk(xx) {
      let {
        tier: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)(), Zx = pP[px];
      if (!Zx) return null;
      const Px = xP(px, 0, 0).barrierMax !== xP(px - 1, 0, 0).barrierMax;
      return (0, bU.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, bU.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, bU.jsx)(NP.d, {
            itemName: Px ? rZ.Chestplate : iZ,
            amount: 0
          })
        }), gx(`${wk}gearPerkLine`, {
          perk: gx(`${wk}${Zx}`)
        })]
      })
    }

    function Yk(xx, px) {
      return null === xx ? px : xx.value
    }

    function qk(xx, px, gx, Zx) {
      return null === xx || gx - xx.atMs >= Zx ? null : Object.is(xx.value, px) ? xx.armed ? null : xx : xx.armed ? xx : {
        ...xx,
        armed: !0
      }
    }

    function hk(xx, px) {
      const gx = px.filter((px => {
        var gx;
        return !1 !== (null === (gx = xx.get(px)) || void 0 === gx ? void 0 : gx.value)
      }));
      for (const [Zx, Px] of xx) Px.value && !px.includes(Zx) && gx.push(Zx);
      return gx
    }

    function nk(xx, px) {
      const [gx, Px] = (0, Zx.useState)((() => new Map)), Ux = () => {
        Px((px => function(xx, px, gx, Zx) {
          var Px;
          let Ux = null;
          for (const [bx, Fx] of xx) {
            const Px = qk(Fx, px(bx), gx, Zx);
            Px !== Fx && (Ux ??= new Map(xx), null === Px ? Ux.delete(bx) : Ux.set(bx, Px))
          }
          return null !== (Px = Ux) && void 0 !== Px ? Px : xx
        }(px, xx, Date.now(), YP.b)))
      };
      (0, Zx.useEffect)((() => {
        Ux()
      }), [px]), (0, Zx.useEffect)((() => {
        if (0 === gx.size) return;
        const xx = Math.min(...[...gx.values()].map((xx => xx.atMs))),
          px = setTimeout(Ux, Math.max(0, xx + YP.b - Date.now()) + 1);
        return () => {
          clearTimeout(px)
        }
      }), [gx, px]);
      return [gx, (px, gx) => {
        Px((Zx => {
          const Px = new Map(Zx);
          return Px.set(px, function(xx, px, gx) {
            return {
              value: xx,
              atMs: gx,
              armed: !Object.is(xx, px)
            }
          }(gx, xx(px), Date.now())), Px
        }))
      }]
    }
    const Lk = "buildAFactory2Game:";

    function Tk(xx) {
      let {
        message: px,
        itemNames: gx
      } = xx;
      const Px = lb(),
        {
          t: Ux
        } = (0, aP.D)(),
        [bx, Fx] = (0, Zx.useState)(!1),
        [fx, zx] = function(xx) {
          const [px, gx] = nk((px => xx.includes(px)), xx);
          return [hk(px, xx), gx]
        }(px.baf2CoreBankPaused),
        kx = new Set(fx),
        sx = [...px.baf2CoreBanked];
      for (const Zx of kx) sx.some((xx => {
        let [px] = xx;
        return px === Zx
      })) || sx.push([Zx, 0]);
      return 0 === sx.length ? null : (0, bU.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, bU.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": bx,
          onClick: () => {
            Fx(!bx)
          },
          children: [(0, bU.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Ux(`${Lk}coreBankedLater`)
          }), (0, bU.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: sx.map((xx => {
              let [px, gx] = xx;
              const Zx = kx.has(px);
              return (0, bU.jsxs)("span", {
                className: fP()({
                  Paused: Zx
                }),
                title: Zx ? Ux(`${Lk}coreBankPausedTag`) : void 0,
                children: [(0, bU.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, bU.jsx)(NP.d, {
                    itemName: px,
                    amount: 0
                  })
                }), gx, Zx && (0, bU.jsx)(wP.b, {
                  name: "pause"
                })]
              }, px)
            }))
          }), (0, bU.jsx)(wP.b, {
            name: bx ? "angle-up" : "angle-down"
          })]
        }), bx && (0, bU.jsxs)(bU.Fragment, {
          children: [(0, bU.jsx)("ul", {
            children: sx.map((xx => {
              let [px, Zx] = xx;
              const bx = kx.has(px);
              return (0, bU.jsxs)("li", {
                children: [(0, bU.jsxs)(Nk, {
                  item: px,
                  itemNames: gx,
                  children: [(0, bU.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Zx
                  }), bx && (0, bU.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Ux(`${Lk}coreBankPausedTag`)
                  })]
                }), (0, bU.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, bU.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Zx,
                    onClick: () => {
                      Px.send(dx, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: px,
                        baf2CoreAmount: Zx
                      })
                    },
                    children: Ux(`${Lk}coreTake`)
                  }), (0, bU.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Px.send(dx, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: px
                      }), zx(px, !bx)
                    },
                    children: Ux(bx ? `${Lk}coreBankResume` : `${Lk}coreBankStop`)
                  })]
                })]
              }, px)
            }))
          }), (0, bU.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ux(`${Lk}coreBankNote`)
          })]
        })]
      })
    }
    const Ck = "buildAFactory2Game:";

    function Hk(xx) {
      const px = Math.max(0, Math.floor(xx));
      return `${Math.floor(px/60)}:${String(px%60).padStart(2,"0")}`
    }

    function Bk(xx) {
      let {
        item: px
      } = xx;
      return (0, bU.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, bU.jsx)(NP.d, {
          itemName: px,
          amount: 0
        })
      })
    }

    function ek() {
      return (0, bU.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, bU.jsx)(wP.b, {
          name: "bolt"
        })
      })
    }

    function Xk(xx) {
      let {
        charge: px,
        hint: gx,
        itemNames: Zx
      } = xx;
      const Px = lb(),
        {
          t: Ux
        } = (0, aP.D)(),
        [bx, Fx, fx, zx, kx, sx, ax] = px,
        [wx, Nx] = function(xx) {
          var px;
          const [gx, Zx] = nk((() => xx), xx);
          return [Yk(null !== (px = gx.get("")) && void 0 !== px ? px : null, xx), xx => {
            Zx("", xx)
          }]
        }(ax),
        lx = wx === ax ? sx : !wx,
        Ix = zx >= kx,
        cx = bx.find((xx => {
          let [, px, gx] = xx;
          return gx < .9 * px
        }));
      let vx = `${Ck}coreChargeWaiting`,
        Yx = {};
      return Ix ? vx = `${Ck}coreChargeDone` : wx ? vx = `${Ck}coreChargeStopped` : lx && gx ? (vx = `${Ck}${gx[0]}`, Yx = {
        item: (0, OP.f)(Ux, gx[1])
      }) : lx && cx ? (vx = `${Ck}coreChargeShort`, Yx = {
        item: (0, OP.f)(Ux, cx[0])
      }) : lx && Fx > 0 && !fx ? vx = `${Ck}coreChargePower` : lx && (vx = `${Ck}coreChargeRunning`), (0, bU.jsxs)("div", {
        className: fP()("Baf2CoreCharge", {
          Waiting: !lx && !Ix,
          Done: Ix
        }),
        children: [(0, bU.jsxs)("h4", {
          children: [Ux(`${Ck}coreChargeTitle`), (0, bU.jsx)("span", {
            children: Ux(`${Ck}coreChargeProgress`, {
              done: Hk(zx),
              need: Hk(kx)
            })
          })]
        }), (0, bU.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, bU.jsx)("div", {
            style: {
              width: 100 * Math.min(zx, kx) / kx + "%"
            }
          })
        }), (0, bU.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [bx.map((xx => {
            var px;
            let [gx, Px, bx] = xx;
            const Fx = bx >= .9 * Px;
            return (0, bU.jsxs)("li", {
              className: fP()({
                Done: Fx,
                Short: lx && !Fx
              }),
              children: [(0, bU.jsx)(Bk, {
                item: gx
              }), (0, bU.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, bU.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, bU.jsx)(lP.e, {
                    text: null !== (px = Zx[gx]) && void 0 !== px ? px : gx
                  }), (0, bU.jsx)("span", {
                    children: Ux(`${Ck}coreChargeItem`, {
                      now: String(bx),
                      need: String(Px)
                    })
                  })]
                }), (0, bU.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, bU.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*bx/Px)}%`
                    }
                  })
                })]
              })]
            }, gx)
          })), Fx > 0 && (0, bU.jsxs)("li", {
            className: fP()("Baf2CoreChargePower", {
              Short: lx && !fx
            }),
            children: [(0, bU.jsx)(ek, {}), (0, bU.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, bU.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, bU.jsx)("span", {
                  children: Ux(`${Ck}coreChargePowerRow`, {
                    power: Pp(Fx)
                  })
                })
              })
            })]
          })]
        }), (0, bU.jsx)("p", {
          className: "Baf2CoreHint",
          children: Ux(vx, Yx)
        }), !Ix && (lx || wx) && (0, bU.jsx)("button", {
          type: "button",
          className: fP()("Baf2CoreChargeToggle", {
            Stopped: wx
          }),
          onClick: () => {
            Px.send(dx, {
              baf2CoreAction: "chargePause"
            }), Nx(!wx)
          },
          children: Ux(wx ? `${Ck}coreChargeRestart` : `${Ck}coreChargeStop`)
        })]
      })
    }

    function yk(xx) {
      let {
        charge: px,
        reached: gx,
        itemNames: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)();
      return (0, bU.jsxs)("div", {
        className: fP()("Baf2CoreCharge", {
          Done: gx
        }),
        children: [(0, bU.jsxs)("h4", {
          children: [Px(`${Ck}coreChargeTitle`), (0, bU.jsx)("span", {
            children: Px(`${Ck}coreChargeSpecTime`, {
              time: Hk(px.seconds)
            })
          })]
        }), (0, bU.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [px.items.map((xx => {
            var px;
            let {
              item: Ux,
              amount: bx
            } = xx;
            return (0, bU.jsxs)("li", {
              className: fP()({
                Done: gx
              }),
              children: [(0, bU.jsx)(Bk, {
                item: Ux
              }), (0, bU.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, bU.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, bU.jsx)(lP.e, {
                    text: null !== (px = Zx[Ux]) && void 0 !== px ? px : Ux
                  }), (0, bU.jsx)("span", {
                    children: Px(`${Ck}coreChargeSpecItem`, {
                      need: String(bx)
                    })
                  })]
                })
              })]
            }, Ux)
          })), px.powerPerS > 0 && (0, bU.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, bU.jsx)(ek, {}), (0, bU.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, bU.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, bU.jsx)("span", {
                  children: Px(`${Ck}coreChargePowerRow`, {
                    power: Pp(px.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Dk = "buildAFactory2Game:";

    function Jk(xx) {
      let {
        def: px,
        reached: gx,
        banked: Zx,
        itemNames: Px
      } = xx;
      const {
        t: Ux
      } = (0, aP.D)();
      return (0, bU.jsx)("ul", {
        className: "Baf2CoreCost",
        children: px.cost.map((xx => {
          let {
            item: px,
            amount: bx
          } = xx;
          const Fx = gx ? 0 : Zx(px);
          return (0, bU.jsx)("li", {
            children: (0, bU.jsx)(Nk, {
              item: px,
              itemNames: Px,
              children: (0, bU.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Fx > 0 ? Ux(`${Dk}coreBankedFor`, {
                  amount: String(Fx),
                  total: String(bx)
                }) : `\xd7${bx}`
              })
            })
          }, px)
        }))
      })
    }

    function Qk(xx, px) {
      if (px >= kx()) return xx(`${Dk}coreMaxTier`);
      const gx = zx[px + 1];
      return gx && !gx.startsWith("upgradeCore") ? xx(`${Dk}coreGateQuest`, {
        quest: xx(`${Dk}quest_${gx}`)
      }) : xx(`${Dk}coreGateClosed`)
    }

    function Kk() {
      const {
        t: xx
      } = (0, aP.D)(), px = lb(), gx = (0, Zx.useRef)(null), Px = (0, Zx.useRef)(Date.now());
      return qz(!0, gx), (0, bU.jsx)("div", {
        ref: gx,
        className: "Baf2CoreGrow",
        children: (0, bU.jsx)(Zb.p, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Px.current >= 600 && px.send(dx, {
              baf2CoreAction: "submit"
            })
          },
          children: xx(`${Dk}coreGrow`)
        })
      })
    }

    function Wk(xx) {
      let {
        message: px,
        itemNames: gx,
        next: Zx
      } = xx;
      const Px = lb(),
        {
          t: Ux
        } = (0, aP.D)(),
        bx = px.baf2CoreTier,
        Fx = px.baf2CoreReady,
        fx = px.baf2CoreNeeds.filter((xx => {
          let [, px, gx, Zx] = xx;
          return Zx > 0 && px < gx
        })),
        zx = px.baf2CoreNeeds.every((xx => {
          let [, px, gx] = xx;
          return px >= gx
        })),
        kx = px.baf2CoreKeep;
      return (0, bU.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, bU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Fx && (0, bU.jsx)(Kk, {}), (0, bU.jsx)("h3", {
            children: Ux(`${Dk}coreBring`)
          }), (0, bU.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: px.baf2CoreNeeds.map((xx => {
              let [px, Zx, bx, Fx] = xx;
              return (0, bU.jsxs)("li", {
                className: fP()({
                  Done: Zx >= bx
                }),
                children: [(0, bU.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, bU.jsx)(NP.d, {
                    itemName: px,
                    amount: 0
                  })
                }), (0, bU.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, bU.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, bU.jsx)(lP.e, {
                      text: gx[px]
                    }), (0, bU.jsxs)("span", {
                      children: [Zx, "/", bx]
                    })]
                  }), (0, bU.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, bU.jsx)("div", {
                      style: {
                        width: 100 * Zx / bx + "%"
                      }
                    }), Fx > 0 && (0, bU.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Fx / bx + "%"
                      }
                    })]
                  })]
                }), Fx > 0 && Zx < bx && (0, bU.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Px.send(dx, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: px
                    })
                  },
                  children: Ux(`${Dk}coreDeposit`, {
                    amount: String(Fx)
                  })
                })]
              }, px)
            }))
          }), px.baf2CoreCharge && (0, bU.jsx)(Xk, {
            charge: px.baf2CoreCharge,
            hint: px.baf2CoreChargeHint,
            itemNames: gx
          }), !Fx && fx.length > 1 && (0, bU.jsx)(Zb.p, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Px.send(dx, {
                baf2CoreAction: "submit"
              })
            },
            children: Ux(`${Dk}coreHandOver`)
          }), !Fx && void 0 !== kx && (0, bU.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ux(`${Dk}coreKeepRest`, {
              item: (0, OP.f)(Ux, kx)
            })
          }), !Fx && !zx && 0 === fx.length && void 0 === kx && (0, bU.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ux(`${Dk}coreNothingHeld`)
          }), (0, bU.jsx)(Tk, {
            message: px,
            itemNames: gx
          })]
        }), (0, bU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, bU.jsx)("h3", {
            children: Ux(`${Dk}coreRewards`)
          }), (0, bU.jsx)(vk, {
            def: Zx,
            tier: bx + 1,
            itemNames: gx
          })]
        })]
      })
    }

    function tk(xx) {
      let {
        message: px,
        itemNames: gx,
        shown: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), Ux = px.baf2CoreTier, bx = cx(Zx), Fx = Zx <= Ux, fx = new Map(px.baf2CoreBanked), zx = !vx(Ux, Yx(px)) && Zx === Ux;
      return (0, bU.jsxs)("div", {
        className: fP()("Baf2CoreBody", {
          Locked: !Fx
        }),
        children: [(0, bU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, bU.jsx)("h3", {
            children: Px(Fx ? `${Dk}coreItTook` : `${Dk}coreItNeeds`)
          }), 0 === bx.cost.length && (0, bU.jsx)("p", {
            className: "Baf2CoreHint",
            children: Px(`${Dk}coreTierStart`)
          }), bx.cost.length > 0 && (0, bU.jsx)(Jk, {
            def: bx,
            reached: Fx,
            banked: xx => {
              var px;
              return function(xx, px, gx, Zx) {
                let Px = xx;
                for (let bx = px + 2; bx <= gx; bx++) {
                  var Ux;
                  const xx = cx(bx).cost.find((xx => xx.item === Zx)),
                    px = Math.min(Px, null !== (Ux = null === xx || void 0 === xx ? void 0 : xx.amount) && void 0 !== Ux ? Ux : 0);
                  if (bx === gx) return px;
                  Px -= px
                }
                return 0
              }(null !== (px = fx.get(xx)) && void 0 !== px ? px : 0, Ux, Zx, xx)
            },
            itemNames: gx
          }), bx.charge && (0, bU.jsx)(yk, {
            charge: bx.charge,
            reached: Fx,
            itemNames: gx
          }), zx && (0, bU.jsxs)(bU.Fragment, {
            children: [(0, bU.jsx)("p", {
              className: "Baf2CoreHint",
              children: Qk(Px, Ux)
            }), (0, bU.jsx)(Tk, {
              message: px,
              itemNames: gx
            })]
          })]
        }), (0, bU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, bU.jsx)("h3", {
            children: Px(Fx ? `${Dk}coreGave` : `${Dk}coreLockedRewards`)
          }), (0, bU.jsx)(vk, {
            def: bx,
            tier: Zx,
            itemNames: gx
          })]
        })]
      })
    }

    function Ok(xx, px) {
      const {
        key: gx,
        params: Zx
      } = wx(px - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return xx(`${Dk}${gx}`, Zx)
    }
    const Vk = "buildAFactory2Game:",
      Mk = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Gk = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Sk(xx) {
      let {
        view: px,
        close: gx,
        askIslands: Px
      } = xx;
      const {
        t: Ux
      } = (0, aP.D)(), [bx, Fx] = (0, Zx.useState)(!1);
      (0, Zx.useEffect)((() => {
        if (!bx) return;
        const xx = window.setTimeout((() => {
          Fx(!1)
        }), YP.b);
        return () => {
          window.clearTimeout(xx)
        }
      }), [bx]);
      const {
        message: fx,
        itemNames: zx
      } = px, kx = fx.baf2CoreTier, sx = cx(kx), ax = vx(kx, Yx(fx)), [lx, Ix] = fx.baf2CoreMachines, [dx, qx] = fx.baf2CoreBelts, hx = fx.baf2CoreStorage, nx = fx.baf2CoreReady, [ox, Lx] = (0, Zx.useState)(null), Tx = (null === ox || void 0 === ox ? void 0 : ox.at) === kx && ox.ready === nx ? ox.tier : ax ? kx + 1 : kx;
      let Cx = "coreTierLocked";
      Tx <= kx ? Cx = "coreTierReached" : Tx === kx + 1 && (Cx = "coreTierNext");
      const Hx = Ux(`${Vk}${cx(Tx).nameKey}`),
        Bx = Tx === kx + 1 ? ax : null,
        ex = wx(Tx, {
          tier: Cx,
          stage: Mk[Cx],
          atomic: Gk[Cx]
        }),
        Xx = Ux(`${Vk}${ex.key}`, {
          ...ex.params,
          name: Hx
        }),
        yx = wx(kx, Nx),
        Dx = Ux(`${Vk}${yx.key}`, {
          ...yx.params,
          name: Ux(`${Vk}${sx.nameKey}`)
        });
      return (0, bU.jsx)(gb.b, {
        close: gx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, bU.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              children: [(0, bU.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Ux(`${Vk}coreTitle`)
              }), void 0 !== fx.baf2CoreIslandName && (0, bU.jsx)("p", {
                className: "Baf2CoreIsland",
                children: fx.baf2CoreIslandName
              }), (0, bU.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, bU.jsx)("span", {
                  children: Dx
                }), (0, bU.jsx)("span", {
                  className: fP()({
                    Full: lx >= Ix
                  }),
                  children: Ux(`${Vk}coreMachineCount`, {
                    amount: String(lx),
                    total: String(Ix)
                  })
                }), (0, bU.jsx)("span", {
                  className: fP()({
                    Full: dx >= qx
                  }),
                  children: Ux(`${Vk}coreBeltCount`, {
                    amount: String(dx),
                    total: String(qx)
                  })
                }), void 0 !== hx && (0, bU.jsx)("span", {
                  className: fP()({
                    Full: hx[0] >= hx[1]
                  }),
                  children: Ux(`${Vk}coreStorageCount`, {
                    amount: String(hx[0]),
                    total: String(hx[1])
                  })
                })]
              })]
            }), (0, bU.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [fx.baf2CoreIslands && (0, bU.jsx)(Zb.g, {
                className: "Baf2CoreIslandsButton",
                disabled: bx,
                onClick: () => {
                  Fx(!0), Px()
                },
                children: Ux(`${Vk}islandsOpenButton`)
              }), (0, bU.jsx)(Zb.m, {
                onClick: gx
              })]
            })]
          }), (0, bU.jsx)(ak, {
            tier: kx,
            shown: Tx,
            Cw: xx => {
              Lx({
                tier: xx,
                at: kx,
                ready: nx
              })
            }
          }), (0, bU.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Xx, Tx > kx + 1 && (0, bU.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Ok(Ux, Tx)
            })]
          }), 6 === Tx && Tx > kx && (0, bU.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Ux(`${Vk}coreStagesNote`)
          }), 11 === Tx && Tx > kx && (0, bU.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Ux(`${Vk}coreAtomicNote`)
          }), Bx && (0, bU.jsx)(Wk, {
            message: fx,
            itemNames: zx,
            next: Bx
          }), !Bx && (0, bU.jsx)(tk, {
            message: fx,
            itemNames: zx,
            shown: Tx
          })]
        })
      })
    }
    const uk = {
      stepDropToRuin: "ruin",
      stepDropToOldWorks: "works",
      stepCometDrop: "comet",
      stepIsotopeAfterComet: "comet",
      stepCometOwedReady: "owed",
      stepIsotopeReady: "owed",
      stepIsotopeAgain: "owed",
      stepIsotopeAgainHome: "owed",
      stepCometThenDig: "owed",
      stepDropToDig: "dig"
    };
    const ik = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: SP,
      nameKey: "item:relayCoil",
      useKey: "buildAFactory2Game:dropSalvageCoil",
      params: {
        amount: String(2)
      }
    }, {
      item: "Deposit Seed (Copper)",
      nameKey: "buildAFactory2Game:dropSalvageSeedName",
      useKey: "buildAFactory2Game:dropSalvageSeed"
    }];

    function rk(xx) {
      return xx.baf2DropCometOreOnly ? "dropCometOre" : xx.baf2DropCometIsotope ? "seed" === xx.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function mk(xx) {
      let {
        message: px,
        quests: gx,
        close: Px,
        leave: Ux
      } = xx;
      const bx = lb(),
        {
          t: Fx
        } = (0, aP.D)(),
        fx = (0, ez.h)(qP, gx.get()),
        zx = function(xx) {
          var px;
          if (!Bx(xx.tutorial)) return null;
          const gx = xx.rows.find((xx => xx.current)),
            Zx = gx ? uk[gx.key] : void 0;
          return null !== (px = null !== Zx && void 0 !== Zx ? Zx : xx.side ? uk[xx.side.row.key] : void 0) && void 0 !== px ? px : null
        }(fx),
        kx = null === fx.tier || rP(fx.tier),
        sx = kx ? ik : ik.filter((xx => {
          let {
            item: px
          } = xx;
          return px !== SP
        })),
        [ax, wx] = (0, Zx.useState)(null),
        Nx = null !== ax && void 0 !== ax ? ax : !px.baf2DropFoundSalvage && kx,
        lx = px.baf2DropRuinDistance,
        Ix = px.baf2DropComet,
        cx = px.baf2DropOldWorks,
        vx = px.baf2DropGrove,
        dx = function(xx) {
          return 2 + Number(void 0 !== xx.baf2DropComet) + Number(!!xx.baf2DropOwedComet || void 0 !== xx.baf2DropOwedWaitMinutes) + Number(void 0 !== xx.baf2DropDigDistance) + Number(void 0 !== xx.baf2DropOldWorks) + Number(void 0 !== xx.baf2DropGrove)
        }(px),
        Yx = xx => {
          bx.send("baf2Drop", {
            baf2DropTo: xx
          }), Ux()
        };
      let qx = Fx("buildAFactory2Game:dropRuinNone");
      if (null !== lx) {
        let xx = px.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        px.baf2DropRuinOldWorks && (xx = "dropRuinOldWorks");
        const gx = void 0 === px.baf2DropRuinCluster ? Fx("buildAFactory2Game:dropRuinOpen") : Fx("buildAFactory2Game:dropRuinCluster", {
          count: String(px.baf2DropRuinCluster)
        });
        qx = `${Fx(`buildAFactory2Game:${xx}`,{distance:String(lx)})} ${gx}`
      }
      let hx = Fx("buildAFactory2Game:dropBelowDescription");
      void 0 !== px.baf2DropBelowLook && (hx = Fx("buildAFactory2Game:dropBelowLook", {
        look: Fx(px.baf2DropBelowLook)
      }));
      const nx = "buildAFactory2Game:wildsRegion_survivorGrove" === px.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        ox = PU(Fx, 60 * function(xx) {
          const [px, gx] = (0, Zx.useState)((() => Date.now())), [Px, Ux] = (0, Zx.useState)(px);
          return (0, Zx.useEffect)((() => {
            const xx = Date.now();
            gx(xx), Ux(xx)
          }), [xx]), (0, Zx.useEffect)((() => {
            const xx = window.setInterval((() => {
              Ux(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(xx)
            }
          }), []), Math.max(1, xx.baf2DropRenewMinutes - Math.floor((Px - px) / 6e4))
        }(px)),
        Lx = function(xx, px, gx) {
          return "ruin" === xx && !gx || "owed" === xx && !px.baf2DropOwedComet ? null : xx
        }(zx, px, null !== lx),
        Tx = function(xx) {
          for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
          return fP()("Baf2DropTile", ...gx, {
            Wanted: Lx === xx
          })
        };
      return (0, bU.jsx)(gb.b, {
        close: Px,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, bU.jsxs)("section", {
          className: fP()("Baf2Panel Baf2DropMap", {
            Many: dx >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              children: [(0, bU.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Fx("buildAFactory2Game:dropMapTitle")
              }), (0, bU.jsx)("p", {
                children: Fx("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, bU.jsx)(Zb.m, {
              onClick: Px
            })]
          }), (0, bU.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Ix && (0, bU.jsxs)(Zb.A, {
              className: Tx("comet", "Baf2DropComet"),
              onClick: () => {
                Yx("comet")
              },
              children: [(0, bU.jsx)("strong", {
                children: Fx("buildAFactory2Game:dropComet")
              }), (0, bU.jsx)("span", {
                children: Fx(`buildAFactory2Game:${rk(px)}`, {
                  distance: String(Ix)
                })
              })]
            }), px.baf2DropOwedComet && (0, bU.jsxs)(Zb.A, {
              className: Tx("owed", "Baf2DropComet"),
              onClick: () => {
                Yx("owed")
              },
              children: [(0, bU.jsx)("strong", {
                children: Fx("buildAFactory2Game:dropOwedComet")
              }), (0, bU.jsx)("span", {
                children: px.baf2DropOwedIsotope ? Fx("buildAFactory2Game:dropOwedIsotopeDescription") : Fx("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== px.baf2DropOwedWaitMinutes && (0, bU.jsxs)(Zb.A, {
              className: Tx("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, bU.jsx)("strong", {
                children: Fx("buildAFactory2Game:dropOwedComet")
              }), (0, bU.jsx)("span", {
                children: Fx("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(px.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, bU.jsxs)(Zb.g, {
              className: Tx("below"),
              onClick: () => {
                Yx("below")
              },
              children: [(0, bU.jsx)("strong", {
                children: Fx("buildAFactory2Game:dropBelow")
              }), (0, bU.jsx)("span", {
                children: hx
              })]
            }), void 0 !== px.baf2DropDigDistance && (0, bU.jsxs)(Zb.v, {
              className: Tx("dig"),
              onClick: () => {
                Yx("dig")
              },
              children: [(0, bU.jsx)("strong", {
                children: Fx("buildAFactory2Game:dropDig")
              }), (0, bU.jsx)("span", {
                children: Fx("buildAFactory2Game:dropDigDescription", {
                  distance: String(px.baf2DropDigDistance),
                  y: ZU(px.baf2DropDigY)
                })
              })]
            }), void 0 !== vx && (0, bU.jsxs)(Zb.v, {
              className: Tx("grove", "Baf2DropGrove"),
              onClick: () => {
                Yx("grove")
              },
              children: [(0, bU.jsx)("strong", {
                children: Fx("buildAFactory2Game:dropGrove")
              }), (0, bU.jsx)("span", {
                children: Fx(`buildAFactory2Game:${nx}`, {
                  distance: String(vx)
                })
              })]
            }), (0, bU.jsxs)(Zb.p, {
              className: Tx("ruin"),
              disabled: null === lx,
              onClick: () => {
                Yx("ruin")
              },
              children: [(0, bU.jsx)("strong", {
                children: Fx("buildAFactory2Game:dropRuin")
              }), (0, bU.jsx)("span", {
                children: qx
              })]
            }), void 0 !== cx && (0, bU.jsxs)(Zb.L, {
              className: Tx("works"),
              onClick: () => {
                Yx("works")
              },
              children: [(0, bU.jsx)("strong", {
                children: Fx("buildAFactory2Game:dropOldWorks")
              }), (0, bU.jsx)("span", {
                children: Fx("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(cx)
                })
              })]
            })]
          }), (0, bU.jsx)("p", {
            className: "Baf2DropRenew",
            children: Fx("buildAFactory2Game:dropRenew", {
              time: ox
            })
          }), (0, bU.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Nx,
            onToggle: xx => {
              xx.currentTarget.open !== Nx && wx(xx.currentTarget.open)
            },
            children: [(0, bU.jsx)("summary", {
              children: Fx("buildAFactory2Game:dropSalvageWhat")
            }), (0, bU.jsx)("p", {
              children: Fx("buildAFactory2Game:dropSalvageIntro")
            }), (0, bU.jsx)("ul", {
              children: sx.map((xx => {
                let {
                  item: px,
                  nameKey: gx,
                  useKey: Zx,
                  params: Px
                } = xx;
                return (0, bU.jsxs)("li", {
                  children: [(0, bU.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, bU.jsx)(NP.d, {
                      itemName: px,
                      amount: 0
                    })
                  }), (0, bU.jsxs)("span", {
                    children: [(0, bU.jsx)("strong", {
                      children: Fx(gx)
                    }), ": ", Fx(Zx, Px)]
                  })]
                }, px)
              }))
            })]
          })]
        })
      })
    }
    const Ek = "buildAFactory2Game:";

    function jk(xx, px) {
      return xx.sendIslandEdit(gp, {
        baf2CoopAction: "leave",
        baf2IslandId: px.baf2IslandId
      })
    }

    function Rk(xx) {
      let {
        card: px,
        canRename: gx,
        done: Px,
        t: Ux
      } = xx;
      const bx = lb(),
        [Fx, fx] = (0, Zx.useState)(px.baf2IslandName),
        zx = jf(Fx),
        kx = "" === zx || Rf(zx),
        sx = () => {
          !kx && gx && (zx !== px.baf2IslandName ? Px(bx.sendIslandEdit(pp, {
            baf2IslandsAction: "rename",
            baf2IslandId: px.baf2IslandId,
            baf2IslandName: zx
          })) : Px(null))
        },
        ax = () => {
          Px(null)
        };
      return (0, bU.jsxs)("div", {
        className: "Baf2IslandForm",
        ...dz(ax),
        children: [(0, bU.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Ux(`${Ek}islandsRenameLabel`), (0, bU.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Fx,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Yz,
            onChange: xx => {
              fx(xx.target.value)
            },
            ...vz(sx, ax)
          })]
        }), "" === zx && (0, bU.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Ux(`${Ek}islandsRenameEmpty`)
        }), Rf(zx) && (0, bU.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Ux(`${Ek}islandsNameReserved`)
        }), (0, bU.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, bU.jsx)(Zb.v, {
            disabled: kx || !gx,
            onClick: sx,
            children: Ux(`${Ek}islandsRenameSave`)
          }), (0, bU.jsx)(Zb.g, {
            onClick: ax,
            children: Ux(`${Ek}islandsCancel`)
          })]
        })]
      })
    }

    function Ak(xx) {
      let {
        card: px,
        canDelete: gx,
        done: Px,
        t: Ux
      } = xx;
      const bx = lb(),
        [Fx, fx] = (0, Zx.useState)(""),
        zx = function(xx, px) {
          return jf(xx).toLowerCase() === jf(px).toLowerCase()
        }(Fx, px.baf2IslandName),
        kx = () => {
          zx && gx && Px(bx.sendIslandEdit(pp, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: px.baf2IslandId
          }))
        },
        sx = () => {
          Px(null)
        },
        ax = fz("name"),
        [wx, Nx = ""] = Ux(`${Ek}islandsDeleteConfirm`, {
          name: ax
        }).split(ax);
      return (0, bU.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...dz(sx),
        children: [(0, bU.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, bU.jsxs)("span", {
            children: [wx, (0, bU.jsx)("strong", {
              children: px.baf2IslandName
            }), Nx]
          }), (0, bU.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Fx,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Yz,
            onChange: xx => {
              fx(xx.target.value)
            },
            ...vz(kx, sx)
          })]
        }), Nz(px) && (0, bU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ux(`${Ek}islandsDeleteLeftBack`)
        }), (0, bU.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, bU.jsx)(Zb.L, {
            disabled: !zx || !gx,
            onClick: kx,
            children: Ux(`${Ek}islandsDeleteForGood`)
          }), (0, bU.jsx)(Zb.g, {
            onClick: sx,
            children: Ux(`${Ek}islandsCancel`)
          })]
        })]
      })
    }

    function xs(xx) {
      let {
        members: px,
        t: gx
      } = xx;
      const Zx = px.length;
      return (0, bU.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, bU.jsxs)("span", {
          children: [1 === Zx ? gx(`${Ek}islandsPlayersOne`) : gx(`${Ek}islandsPlayers`, {
            count: String(Zx)
          }), " "]
        }), px.map(((xx, px) => (0, bU.jsxs)("span", {
          className: fP()("Baf2IslandMember", {
            Here: xx.baf2MemberHere
          }),
          title: xx.baf2MemberHere ? gx(`${Ek}islandsPlayerHere`) : void 0,
          children: [xx.baf2MemberName, px < Zx - 1 ? ", " : ""]
        }, xx.baf2MemberKey)))]
      })
    }

    function ps(xx) {
      let {
        card: px,
        answered: gx,
        nowMs: Px,
        t: Ux
      } = xx;
      const bx = lb(),
        [Fx, fx] = (0, Zx.useState)(new Map),
        zx = Nz(px);
      if (!zx) return null;
      return (0, bU.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, bU.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Ux(`${Ek}islandsLeftTitle`)
        }), (0, bU.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: zx.left.map((xx => {
            const Zx = xx.baf2LeftKey,
              kx = Iz(Fx.get(Zx), gx, Px),
              sx = function(xx) {
                return 1 === xx ? [`${uf}islandsLeftItemsOne`] : [`${uf}islandsLeftItems`, {
                  count: String(xx)
                }]
              }(xx.baf2LeftItems);
            return (0, bU.jsx)("li", {
              className: fP()("Baf2IslandPerson", {
                Pending: kx
              }),
              children: (0, bU.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, bU.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: xx.baf2LeftName
                }), (0, bU.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Ux(sx[0], sx[1])
                }), zx.claim && (0, bU.jsx)(Zb.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: kx,
                  onClick: () => {
                    (xx => {
                      const gx = bx.sendIslandEdit(gp, {
                        baf2CoopAction: "claim",
                        baf2IslandId: px.baf2IslandId,
                        baf2LeftKey: xx
                      });
                      fx((px => new Map(px).set(xx, {
                        atMs: Date.now(),
                        answer: gx
                      })))
                    })(Zx)
                  },
                  children: Ux(`${Ek}islandsClaim`)
                })]
              })
            }, Zx)
          }))
        }), zx.goThere && (0, bU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ux(`${Ek}islandsClaimGoThere`)
        })]
      })
    }

    function gs(xx) {
      let {
        card: px,
        view: gx,
        blocked: Px,
        maxIslands: Ux,
        answered: bx,
        nowMs: Fx,
        done: fx,
        openSocial: zx,
        t: kx
      } = xx;
      const sx = lb(),
        [ax, wx] = (0, Zx.useState)(new Map),
        [Nx, lx] = (0, Zx.useState)(new Map),
        [Ix, cx] = (0, Zx.useState)(null),
        vx = (0, Zx.useRef)(null);
      oz(vx);
      const dx = px.baf2IslandId,
        Yx = px.baf2IslandCoop,
        qx = null !== Yx && void 0 !== Yx && Yx.baf2CoopMembers.some((xx => xx.baf2MemberKey === Ix)) ? Ix : null,
        hx = function(xx, px) {
          const gx = xx.baf2IslandCoop;
          return gx && lz(gx) || null !== px ? void 0 : xx.baf2IslandInvitable
        }(px, Px),
        nx = function(xx, px) {
          const gx = xx.baf2IslandCoop;
          return gx && lz(gx) ? {
            key: `${uf}islandsCoopFull`,
            params: {
              max: String(gx.baf2CoopMax)
            }
          } : void 0 !== xx.baf2IslandInvitable && null === px || gx && !gx.baf2CoopManageHere ? null : "degraded" === px || "stuck" === px ? {
            key: `${uf}islandsInviteNotLoaded`
          } : null === px || function(xx) {
            return "notHome" === xx || "wilds" === xx || "visiting" === xx
          }(px) || gz(px) ? {
            key: `${uf}islandsInviteGoThere`
          } : {
            key: `${uf}islandsInviteBusy`
          }
        }(px, Px),
        ox = () => {
          var xx;
          cx(null), null === (xx = vx.current) || void 0 === xx || xx.focus()
        };
      return (0, bU.jsxs)("div", {
        ref: vx,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...dz(null === qx ? fx : ox),
        children: [Yx && (0, bU.jsxs)(bU.Fragment, {
          children: [(0, bU.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: kx(`${Ek}islandsPlayersTitle`, {
              count: String(Yx.baf2CoopMembers.length),
              max: String(Yx.baf2CoopMax)
            })
          }), (0, bU.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Yx.baf2CoopMembers.map(((xx, px) => {
              const Zx = xx.baf2MemberKey,
                Px = Iz(ax.get(Zx), bx, Fx);
              return (0, bU.jsxs)("li", {
                className: fP()("Baf2IslandPerson", {
                  Pending: Px
                }),
                children: [(0, bU.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, bU.jsx)("span", {
                    className: fP()("Baf2IslandPersonName", {
                      Here: xx.baf2MemberHere
                    }),
                    children: xx.baf2MemberName
                  }), xx.baf2MemberHere && (0, bU.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: kx(`${Ek}islandsPlayerHere`)
                  }), 0 === px && (0, bU.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: kx(`${Ek}islandsPlayerOwner`)
                  }), gx.remove && px > 0 && !Px && qx !== Zx && (0, bU.jsx)(Zb.M, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var xx;
                      cx(Zx), null === (xx = vx.current) || void 0 === xx || xx.focus()
                    },
                    children: kx(`${Ek}islandsRemove`)
                  })]
                }), qx === Zx && (0, bU.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, bU.jsx)("p", {
                    children: zz(kx, `${Ek}islandsRemoveConfirm`, {
                      player: xx.baf2MemberName
                    })
                  }), (0, bU.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, bU.jsx)(Zb.L, {
                      onClick: () => {
                        (xx => {
                          const px = sx.sendIslandEdit(gp, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: dx,
                            baf2MemberKey: xx.baf2MemberKey
                          });
                          wx((gx => new Map(gx).set(xx.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: px
                          }))), ox()
                        })(xx)
                      },
                      children: kx(`${Ek}islandsRemoveYes`)
                    }), (0, bU.jsx)(Zb.g, {
                      onClick: ox,
                      children: kx(`${Ek}islandsCancel`)
                    })]
                  })]
                })]
              }, Zx)
            }))
          })]
        }), (void 0 !== hx || null !== nx) && (0, bU.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: kx(`${Ek}islandsInviteTitle`)
        }), !Yx && (void 0 !== hx || null !== nx) && (0, bU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: kx(`${Ek}islandsInviteShareNote`)
        }), 0 === (null === hx || void 0 === hx ? void 0 : hx.length) && (0, bU.jsx)(Zs, {
          openSocial: zx,
          t: kx
        }), void 0 !== hx && hx.length > 0 && (0, bU.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: hx.map((xx => {
            const px = !0 === xx.baf2InvitableSent || Iz(Nx.get(xx.baf2InvitableId), bx, Fx);
            return (0, bU.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, bU.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, bU.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: xx.baf2InvitableName
                }), xx.baf2InvitableFull && !px && (0, bU.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: kx(`${Ek}islandsInviteTheirFull`, {
                    max: String(Ux)
                  })
                }), (px || !xx.baf2InvitableFull) && (0, bU.jsx)(Zb.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: px,
                  onClick: () => {
                    (xx => {
                      const px = sx.sendIslandEdit(gp, {
                        baf2CoopAction: "invite",
                        baf2IslandId: dx,
                        baf2InvitableId: xx
                      });
                      lx((gx => new Map(gx).set(xx, {
                        atMs: Date.now(),
                        answer: px
                      })))
                    })(xx.baf2InvitableId)
                  },
                  children: kx(px ? `${Ek}islandsInvited` : `${Ek}islandsInvite`)
                })]
              })
            }, xx.baf2InvitableId)
          }))
        }), nx && (0, bU.jsx)(Cz, {
          note: nx,
          t: kx
        }), (0, bU.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, bU.jsx)(Zb.g, {
            onClick: fx,
            children: kx(`${Ek}islandsDone`)
          })
        })]
      })
    }

    function Zs(xx) {
      let {
        openSocial: px,
        t: gx
      } = xx;
      return (0, bU.jsxs)(bU.Fragment, {
        children: [(0, bU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: gx(px ? `${Ek}islandsInviteNobody` : `${Ek}islandsInviteNobodyGuest`)
        }), px && (0, bU.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, bU.jsx)(Zb.g, {
            onClick: px,
            children: gx("socialBar:social")
          })
        })]
      })
    }

    function Ps(xx) {
      let {
        className: px,
        text: gx,
        ConfirmButton: Px,
        confirmLabel: Ux,
        canConfirm: bx,
        send: Fx,
        done: fx,
        t: zx
      } = xx;
      const kx = (0, Zx.useRef)(null);
      oz(kx);
      const sx = () => {
        fx(null)
      };
      return (0, bU.jsxs)("div", {
        ref: kx,
        tabIndex: -1,
        className: fP()("Baf2IslandForm", px),
        ...dz(sx),
        children: [(0, bU.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: gx
        }), (0, bU.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, bU.jsx)(Px, {
            disabled: !bx,
            onClick: () => {
              bx && fx(Fx())
            },
            children: Ux
          }), (0, bU.jsx)(Zb.g, {
            onClick: sx,
            children: zx(`${Ek}islandsCancel`)
          })]
        })]
      })
    }

    function Us(xx) {
      return "hidden" !== xx
    }

    function bs(xx) {
      var px, gx;
      let {
        card: Px,
        keepOwn: Ux,
        blocked: bx,
        maxIslands: Fx,
        serverNowMs: fx,
        nowMs: zx,
        actions: kx,
        full: sx,
        waits: ax,
        answered: wx,
        mode: Nx,
        setMode: lx,
        pending: Ix,
        onSent: cx,
        switchTo: vx,
        leave: dx,
        coopOn: Yx,
        openSocial: qx,
        t: hx
      } = xx;
      const nx = lb(),
        ox = Px.baf2IslandActive,
        Lx = ox ? null : function(xx, px) {
          if (xx <= 0) return null;
          const gx = px - xx;
          if (gx < AP) return [`${uf}islandsPlayedJustNow`];
          if (gx < rf) return [`${uf}islandsPlayedMinutes`, {
            minutes: String(Math.floor(gx / AP))
          }];
          if (gx < mf) return [`${uf}islandsPlayedHours`, {
            hours: String(Math.floor(gx / rf))
          }];
          const Zx = Math.floor(gx / mf);
          return 1 === Zx ? [`${uf}islandsPlayedDay`] : [`${uf}islandsPlayedDays`, {
            days: String(Zx)
          }]
        }(Px.baf2IslandLastPlayedMs, fx),
        Tx = void 0 === (Cx = Px.baf2IslandItems) ? null : 0 === Cx ? [`${uf}islandsItemsNone`] : 1 === Cx ? [`${uf}islandsItemsOne`] : [`${uf}islandsItems`, {
          count: String(Cx)
        }];
      var Cx;
      const Hx = function(xx) {
          return xx ? 1 === xx ? [`${uf}islandsWaitingOne`] : [`${uf}islandsWaiting`, {
            count: String(xx)
          }] : null
        }(Px.baf2IslandWaiting),
        Bx = Px.baf2IslandUnreadable,
        ex = Px.baf2IslandCoop,
        Xx = wz(Px, kx, Ux, sx, Yx, bx),
        yx = (0, Zx.useRef)(null);
      qz(null !== Nx, yx);
      const Dx = () => {
          var xx;
          lx(null), null === (xx = yx.current) || void 0 === xx || xx.focus()
        },
        Jx = (xx, px) => {
          Dx(), null !== xx && cx(xx, px)
        },
        Qx = (xx, px) => hx(`${Ek}${xx}`, {
          time: PU(hx, px)
        });
      return (0, bU.jsxs)("li", {
        ref: yx,
        tabIndex: -1,
        className: fP()("Baf2IslandCard", {
          Active: ox,
          Pending: Ix,
          Shared: void 0 !== ex
        }),
        children: [(0, bU.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, bU.jsx)("strong", {
            className: "Baf2IslandName",
            children: Px.baf2IslandName
          }), ox && (0, bU.jsx)("span", {
            className: "Baf2IslandBadge",
            children: hx(`${Ek}islandsOnThis`)
          }), ex && (0, bU.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: hx(`${Ek}islandsShared`)
          })]
        }), "member" === (null === ex || void 0 === ex ? void 0 : ex.baf2CoopRole) && (0, bU.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: zz(hx, `${Ek}islandsSharedBy`, {
            owner: ex.baf2CoopOwner
          })
        }), void 0 !== Bx && (0, bU.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: hx("newer" === Bx ? `${Ek}islandsUnreadable` : `${Ek}islandsDamaged`)
        }), "corrupt" === Bx && sx && (0, bU.jsx)("p", {
          className: "Baf2IslandStats",
          children: hx(`${Ek}islandsDamagedFull`)
        }), void 0 === Bx && (0, bU.jsxs)(bU.Fragment, {
          children: [(0, bU.jsx)(Tz, {
            tier: Px.baf2IslandTier,
            t: hx
          }), (0, bU.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, bU.jsx)("span", {
              children: 1 === Px.baf2IslandQuestsDone ? hx(`${Ek}islandsQuestsDoneOne`) : hx(`${Ek}islandsQuestsDone`, {
                count: String(Px.baf2IslandQuestsDone)
              })
            }), (0, bU.jsx)("span", {
              children: 1 === Px.baf2IslandMachines ? hx(`${Ek}islandsMachinesOne`) : hx(`${Ek}islandsMachines`, {
                count: String(Px.baf2IslandMachines)
              })
            }), Tx && (0, bU.jsx)("span", {
              children: hx(Tx[0], Tx[1])
            }), Hx && (0, bU.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: hx(Hx[0], Hx[1])
            }), Lx && (0, bU.jsx)("span", {
              children: hx(Lx[0], Lx[1])
            })]
          })]
        }), ex && void 0 === ex.baf2CoopState && "people" !== Nx && (0, bU.jsx)(xs, {
          members: ex.baf2CoopMembers,
          t: hx
        }), null === Nx && (0, bU.jsx)(ps, {
          card: Px,
          answered: wx,
          nowMs: zx,
          t: hx
        }), Xx.note && (0, bU.jsx)(Cz, {
          note: Xx.note,
          className: fP()({
            Unreachable: void 0 !== (null === ex || void 0 === ex ? void 0 : ex.baf2CoopState)
          }),
          t: hx
        }), "rename" === Nx && (0, bU.jsx)(Rk, {
          card: Px,
          canRename: "enabled" === Xx.rename,
          done: Jx,
          t: hx
        }), "delete" === Nx && (0, bU.jsx)(Ak, {
          card: Px,
          canDelete: "enabled" === Xx.delete,
          done: xx => {
            Jx(xx, ex ? "delete" : void 0)
          },
          t: hx
        }), "people" === Nx && (0, bU.jsx)(gs, {
          card: Px,
          view: Xx,
          blocked: bx,
          maxIslands: Fx,
          answered: wx,
          nowMs: zx,
          done: Dx,
          openSocial: qx,
          t: hx
        }), "leave" === Nx && (0, bU.jsx)(Ps, {
          className: "Leave",
          text: zz(hx, `${Ek}islandsLeaveConfirm`, {
            island: Px.baf2IslandName,
            owner: null !== (px = null === (gx = Px.baf2IslandCoop) || void 0 === gx ? void 0 : gx.baf2CoopOwner) && void 0 !== px ? px : ""
          }),
          ConfirmButton: Zb.L,
          confirmLabel: hx(`${Ek}islandsLeaveYes`),
          canConfirm: "enabled" === Xx.leave,
          send: () => jk(nx, Px),
          done: xx => {
            Jx(xx, "leave"), null !== xx && ox && dx()
          },
          t: hx
        }), "unshare" === Nx && (0, bU.jsx)(Ps, {
          className: "Unshare",
          text: zz(hx, `${Ek}islandsStopSharingConfirm`, {
            island: Px.baf2IslandName
          }),
          ConfirmButton: Zb.v,
          confirmLabel: hx(`${Ek}islandsStopSharing`),
          canConfirm: "enabled" === Xx.unshare,
          send: () => nx.sendIslandEdit(gp, {
            baf2CoopAction: "unshare",
            baf2IslandId: Px.baf2IslandId
          }),
          done: xx => {
            Jx(xx), null !== xx && dx()
          },
          t: hx
        }), null === Nx && !Ix && (0, bU.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Px.baf2IslandName,
          children: [Us(Xx.switch) && (0, bU.jsx)(Zb.v, {
            disabled: "enabled" !== Xx.switch,
            onClick: vx,
            children: "tryAgain" === Xx.switchLabel ? hx(`${Ek}islandsTryAgain`) : ax.switch > 0 ? Qx("islandsSwitchIn", ax.switch) : hx(`${Ek}islandsSwitch`)
          }), Us(Xx.rename) && (0, bU.jsx)(Zb.g, {
            disabled: "enabled" !== Xx.rename,
            onClick: () => {
              lx("rename")
            },
            children: hx(`${Ek}islandsRename`)
          }), Us(Xx.people) && (0, bU.jsx)(Zb.g, {
            disabled: "enabled" !== Xx.people,
            onClick: () => {
              lx("people")
            },
            children: hx("players" === Xx.peopleLabel ? `${Ek}islandsPlayersButton` : `${Ek}islandsInviteButton`)
          }), Us(Xx.unshare) && (0, bU.jsx)(Zb.g, {
            disabled: "enabled" !== Xx.unshare,
            onClick: () => {
              lx("unshare")
            },
            children: hx(`${Ek}islandsStopSharing`)
          }), Us(Xx.dismiss) && (0, bU.jsx)(Zb.g, {
            disabled: "enabled" !== Xx.dismiss,
            onClick: () => {
              cx(jk(nx, Px), "dismiss"), ox && dx()
            },
            children: hx(`${Ek}islandsDismiss`)
          }), Us(Xx.leave) && (0, bU.jsx)(Zb.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Xx.leave,
            onClick: () => {
              lx("leave")
            },
            children: ox && ax.switch > 0 ? Qx("islandsLeaveIn", ax.switch) : hx(`${Ek}islandsLeave`)
          }), Us(Xx.delete) && (0, bU.jsx)(Zb.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Xx.delete,
            onClick: () => {
              lx("delete")
            },
            children: ax.change > 0 && Xx.deleteWaits ? Qx("islandsDeleteIn", ax.change) : hx(`${Ek}islandsDelete`)
          })]
        })]
      })
    }
    const Fs = "buildAFactory2Game:";

    function fs(xx) {
      let {
        invite: px,
        actions: gx,
        full: Px,
        maxIslands: Ux,
        waitSeconds: bx,
        focus: Fx,
        focused: fx,
        join: zx,
        decline: kx,
        t: sx
      } = xx;
      const [ax, wx] = (0, Zx.useState)(!1), Nx = (0, Zx.useRef)(null);
      qz(ax, Nx), (0, Zx.useEffect)((() => {
        var xx;
        Fx && (wx(!0), null === (xx = Nx.current) || void 0 === xx || xx.focus(), fx())
      }), [Fx, fx]);
      const lx = function(xx, px, gx, Zx, Px) {
          return gx ? {
            join: !1,
            note: {
              key: `${uf}islandsJoinTooMany`,
              params: {
                max: String(Zx)
              }
            }
          } : xx.baf2InvitePlayers >= Px ? {
            join: !1,
            note: {
              key: `${uf}islandsJoinFull`
            }
          } : {
            join: px.switch,
            note: null
          }
        }(px, gx, Px, Ux, 10),
        Ix = px.baf2InviteIsland,
        cx = px.baf2InvitePlayers,
        vx = () => {
          var xx;
          wx(!1), null === (xx = Nx.current) || void 0 === xx || xx.focus()
        },
        dx = bx > 0 && null === lx.note ? sx(`${Fs}islandsJoinIn`, {
          time: PU(sx, bx)
        }) : sx(`${Fs}islandsJoin`);
      return (0, bU.jsxs)("li", {
        ref: Nx,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...ax ? dz(vx) : {},
        children: [(0, bU.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, bU.jsx)("strong", {
            className: "Baf2IslandName",
            children: Ix
          })
        }), (0, bU.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: zz(sx, `${Fs}islandsInvitedBy`, {
            owner: px.baf2InviteOwner
          })
        }), (0, bU.jsx)(Tz, {
          tier: px.baf2InviteTier,
          t: sx
        }), (0, bU.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, bU.jsx)("span", {
            children: 1 === cx ? sx(`${Fs}islandsPlayersCountOne`) : sx(`${Fs}islandsPlayersCount`, {
              count: String(cx)
            })
          })
        }), lx.note && (0, bU.jsx)(Cz, {
          note: lx.note,
          t: sx
        }), ax && (0, bU.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: zz(sx, `${Fs}islandsJoinConfirm`, {
            island: Ix
          })
        }), !ax && (0, bU.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Ix,
          children: [(0, bU.jsx)(Zb.v, {
            disabled: !lx.join,
            onClick: () => {
              var xx;
              wx(!0), null === (xx = Nx.current) || void 0 === xx || xx.focus()
            },
            children: dx
          }), (0, bU.jsx)(Zb.g, {
            onClick: kx,
            children: sx(`${Fs}islandsDecline`)
          })]
        }), ax && (0, bU.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, bU.jsx)(Zb.v, {
            disabled: !lx.join,
            onClick: zx,
            children: sx(`${Fs}islandsJoinYes`)
          }), (0, bU.jsx)(Zb.g, {
            onClick: vx,
            children: sx(`${Fs}islandsCancel`)
          })]
        })]
      })
    }

    function zs(xx) {
      let {
        invites: px,
        actions: gx,
        full: Zx,
        maxIslands: Px,
        waitSeconds: Ux,
        focus: bx,
        focused: Fx,
        leave: fx,
        declined: zx,
        t: kx
      } = xx;
      const sx = lb();
      return (0, bU.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, bU.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: kx(`${Fs}islandsInvitesTitle`)
        }), (0, bU.jsx)("ul", {
          className: "Baf2IslandCards",
          children: px.map((xx => {
            const px = xx.baf2InviteId;
            return (0, bU.jsx)(fs, {
              invite: xx,
              actions: gx,
              full: Zx,
              maxIslands: Px,
              waitSeconds: Ux,
              focus: bx === px,
              focused: Fx,
              join: () => {
                sx.send(gp, {
                  baf2CoopAction: "accept",
                  baf2InviteId: px
                }), fx()
              },
              decline: () => {
                sx.send(gp, {
                  baf2CoopAction: "decline",
                  baf2InviteId: px
                }), zx(px)
              },
              t: kx
            }, px)
          }))
        })]
      })
    }
    const ks = "buildAFactory2Game:";

    function ss(xx) {
      let {
        cards: px,
        activeName: gx,
        canStart: Px,
        waitSeconds: Ux,
        leave: bx,
        t: Fx
      } = xx;
      const fx = lb(),
        [zx, kx] = (0, Zx.useState)(!1),
        [sx, ax] = (0, Zx.useState)(""),
        wx = (0, Zx.useRef)(null);
      qz(zx, wx), (0, Zx.useEffect)((() => {
        var xx;
        zx && (null === (xx = wx.current) || void 0 === xx || xx.focus())
      }), [zx]);
      const Nx = Af(px),
        lx = jf(sx),
        Ix = Rf(lx),
        cx = () => {
          Px && !Ix && (fx.send(pp, {
            baf2IslandsAction: "new",
            baf2IslandName: lx === Nx ? "" : lx
          }), bx())
        },
        vx = () => {
          var xx;
          kx(!1), null === (xx = wx.current) || void 0 === xx || xx.focus()
        };
      return (0, bU.jsxs)("li", {
        ref: wx,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...zx ? dz(vx) : {},
        children: [(0, bU.jsx)("strong", {
          className: "Baf2IslandName",
          children: Fx(`${ks}islandsNewTitle`)
        }), !zx && (0, bU.jsx)("p", {
          className: "Baf2IslandStats",
          children: Fx(`${ks}islandsNewNote`)
        }), zx && (0, bU.jsxs)(bU.Fragment, {
          children: [(0, bU.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: zz(Fx, `${ks}islandsNewConfirm`, {
              name: gx
            })
          }), (0, bU.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Fx(`${ks}islandsNewNameLabel`), (0, bU.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: sx,
              placeholder: Nx,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Yz,
              onChange: xx => {
                ax(xx.target.value)
              },
              ...vz(cx, vx)
            })]
          }), Ix && (0, bU.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Fx(`${ks}islandsNameReserved`)
          })]
        }), (0, bU.jsxs)("div", {
          className: fP()("Baf2IslandButtons", {
            Stacked: zx
          }),
          children: [(0, bU.jsx)(Zb.v, {
            disabled: !Px || zx && Ix,
            onClick: () => {
              if (!zx) return ax(Nx), void kx(!0);
              cx()
            },
            children: Ux > 0 ? Fx(`${ks}islandsNewIn`, {
              time: PU(Fx, Ux)
            }) : Fx(zx ? `${ks}islandsNewConfirmButton` : `${ks}islandsNew`)
          }), zx && (0, bU.jsx)(Zb.g, {
            onClick: vx,
            children: Fx(`${ks}islandsCancel`)
          })]
        })]
      })
    }

    function as(xx) {
      var px, gx;
      let {
        message: Px,
        arrivedAtMs: Ux,
        close: bx,
        leave: Fx,
        openSocial: fx
      } = xx;
      const zx = lb(),
        {
          t: kx
        } = (0, aP.D)(),
        sx = Lz(1e3),
        [ax, wx] = (0, Zx.useState)(null),
        [Nx, lx] = (0, Zx.useState)(new Map),
        [Ix, cx] = (0, Zx.useState)(new Set),
        vx = Px.baf2IslandCards,
        dx = function(xx, px, gx, Zx) {
          return (null !== xx && void 0 !== xx ? xx : []).filter((xx => px + xx.baf2InviteLeftMs > gx && !Zx.has(xx.baf2InviteId)))
        }(Px.baf2IslandsInvites, Ux, sx, Ix),
        Yx = dx.map((xx => xx.baf2InviteId)).join(" "),
        qx = (0, Zx.useRef)(null),
        hx = hz(qx);
      nz(), (0, Zx.useEffect)((() => {
        var xx, px;
        null !== (xx = qx.current) && void 0 !== xx && xx.contains(document.activeElement) || (null === (px = qx.current) || void 0 === px || px.focus())
      }), [Px, Yx]), (0, Zx.useEffect)((() => {
        lx((xx => function(xx, px, gx, Zx) {
          const Px = new Map;
          for (const Ux of px) {
            const px = xx.get(Ux.baf2IslandId);
            px && (void 0 !== px.untilGone || Zx < px.answer) && bz(px, Ux, gx) && Px.set(Ux.baf2IslandId, px)
          }
          return Px.size === xx.size ? xx : Px
        }(xx, Px.baf2IslandCards, Date.now(), Px.baf2IslandsAnswered)))
      }), [Px]);
      const nx = Ef(Ux, Px.baf2IslandsWaitMs, sx),
        ox = Px.baf2IslandsBlocked,
        Lx = Zz(ox, nx),
        Tx = function(xx, px) {
          const gx = Zz(xx, 0);
          return {
            switch: gx.switch ? px : 0,
            change: gx.change ? px : 0
          }
        }(ox, nx),
        Cx = vx.length >= Px.baf2IslandsMax,
        Hx = vx.length > 0,
        Bx = function(xx, px, gx) {
          return xx + Math.max(0, gx - px)
        }(Px.baf2IslandsNowMs, Ux, sx),
        ex = null !== (px = null === (gx = vx.find((xx => xx.baf2IslandActive))) || void 0 === gx ? void 0 : gx.baf2IslandName) && void 0 !== px ? px : "",
        Xx = function(xx) {
          const px = xx.filter(az).length;
          return px <= 1 && px < xx.length
        }(vx),
        yx = !0 === Px.baf2IslandsCoop,
        Dx = function(xx, px) {
          const gx = xx.find((xx => xx.baf2IslandActive)),
            Zx = null === gx || void 0 === gx ? void 0 : gx.baf2IslandCoop;
          return gx && "member" === (null === Zx || void 0 === Zx ? void 0 : Zx.baf2CoopRole) ? {
            key: `${uf}islandsKeepOwnMember`,
            names: {
              owner: Zx.baf2CoopOwner,
              island: gx.baf2IslandName
            }
          } : {
            key: px ? `${uf}islandsKeepOwn` : `${uf}islandsKeepOwnSolo`
          }
        }(vx, yx),
        [Jx, Qx] = (0, Zx.useState)(null);
      (0, Zx.useEffect)((() => {
        void 0 !== Px.baf2IslandsFocusInvite && Qx(Px.baf2IslandsFocusInvite)
      }), [Px]);
      const Kx = (0, Zx.useCallback)((() => {
          Qx(null)
        }), []),
        Wx = ax ? vx.find((xx => xx.baf2IslandId === ax.id)) : void 0,
        tx = ax && Wx && "hidden" !== wz(Wx, Lx, Xx, Cx, yx, ox)[ax.mode] ? ax : null;
      return (0, bU.jsx)(gb.b, {
        close: bx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, bU.jsxs)("section", {
          ref: qx,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: hx ? {
            marginTop: `${hx.marginTop}px`,
            maxHeight: `${hx.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              children: [(0, bU.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: kx(`${ks}islandsTitle`)
              }), Hx && (0, bU.jsx)("p", {
                children: kx(`${ks}islandsSubtitle`, {
                  count: String(vx.length),
                  max: String(Px.baf2IslandsMax)
                })
              })]
            }), (0, bU.jsx)(Zb.m, {
              ariaLabel: kx(`${ks}islandsClose`),
              onClick: bx
            })]
          }), (0, bU.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== ox && (0, bU.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: zz(kx, xz(ox, pz(vx)), {
                island: ex
              })
            }), Hx && dx.length > 0 && (0, bU.jsx)(zs, {
              invites: dx,
              actions: Lx,
              full: Cx,
              maxIslands: Px.baf2IslandsMax,
              waitSeconds: Tx.switch,
              focus: Jx,
              focused: Kx,
              leave: Fx,
              declined: xx => {
                cx((px => new Set(px).add(xx)))
              },
              t: kx
            }), Hx && (0, bU.jsxs)(bU.Fragment, {
              children: [Cx && (0, bU.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: kx(`${ks}islandsFull`, {
                  max: String(Px.baf2IslandsMax)
                })
              }), (0, bU.jsx)("p", {
                className: "Baf2IslandsNote",
                children: zz(kx, Dx.key, Dx.names)
              }), (0, bU.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [vx.map((xx => {
                  const px = xx.baf2IslandId;
                  return (0, bU.jsx)(bs, {
                    card: xx,
                    keepOwn: Xx,
                    coopOn: yx,
                    openSocial: fx,
                    blocked: ox,
                    maxIslands: Px.baf2IslandsMax,
                    serverNowMs: Bx,
                    nowMs: sx,
                    actions: Lx,
                    full: Cx,
                    waits: Tx,
                    answered: Px.baf2IslandsAnswered,
                    mode: (null === tx || void 0 === tx ? void 0 : tx.id) === px ? tx.mode : null,
                    setMode: xx => {
                      wx(null === xx ? null : {
                        id: px,
                        mode: xx
                      })
                    },
                    pending: bz(Nx.get(px), xx, sx),
                    onSent: (gx, Zx) => {
                      lx((Px => {
                        const Ux = {
                          atMs: Date.now(),
                          from: xx.baf2IslandName,
                          answer: gx
                        };
                        return new Map(Px).set(px, Zx ? {
                          ...Ux,
                          untilGone: Zx
                        } : Ux)
                      }))
                    },
                    leave: Fx,
                    switchTo: () => {
                      zx.send(pp, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: px
                      }), Fx()
                    },
                    t: kx
                  }, px)
                })), !Cx && (0, bU.jsx)(ss, {
                  cards: vx,
                  activeName: ex,
                  canStart: Lx.change,
                  waitSeconds: Tx.change,
                  leave: Fx,
                  t: kx
                })]
              })]
            })]
          })]
        })
      })
    }
    var ws = gx(4507);
    const Ns = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        oZ: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      ls = Object.keys(Ns),
      Is = new Set([...Object.keys(Wp), ...[...np.Press.recipes, ...np["Wire Mill"].recipes].map((xx => xx.output))]),
      cs = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      vs = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      ds = / Bar$|Alloy$/,
      Ys = /Porkchop|Beef|Mutton|Venison|Steak/,
      qs = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const hs = (0, Zx.memo)((function(xx) {
      let {
        item: px,
        name: gx,
        amount: Zx,
        selected: Px,
        small: Ux,
        onPick: bx
      } = xx;
      return (0, bU.jsxs)("button", {
        type: "button",
        className: fP()("Baf2TermTile", {
          On: Px,
          Small: Ux
        }),
        "aria-label": `${gx}: ${Zx}`,
        "aria-pressed": Px,
        onClick: () => {
          bx(px)
        },
        children: [(0, bU.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, bU.jsx)(NP.d, {
            itemName: px,
            amount: 0
          })
        }), (0, bU.jsx)("span", {
          className: "Baf2TermCount",
          children: gU(Zx, 1e4)
        }), !Ux && (0, bU.jsx)("span", {
          className: "Baf2TermName",
          children: gx
        })]
      })
    }));

    function ns(xx) {
      let {
        store: px,
        close: gx,
        send: Px
      } = xx;
      const {
        t: Ux
      } = (0, aP.D)(), {
        isTouchScreen: bx
      } = (0, UP.p)(["isTouchScreen"]);
      ! function(xx) {
        const [px, gx] = (0, Zx.useState)(xx.version);
        (0, Zx.useEffect)((() => (gx(xx.version), xx.subscribe((() => {
          gx(xx.version)
        })))), [xx])
      }(px);
      const [Fx, fx] = (0, Zx.useState)("all"), [zx, kx] = (0, Zx.useState)(!1), [sx, ax] = (0, Zx.useState)(""), [wx, Nx] = (0, Zx.useState)(""), [lx, Ix] = (0, Zx.useState)(null), [cx, vx] = (0, Zx.useState)(!1), [dx, Yx, qx] = function() {
        const xx = (0, Zx.useRef)(null),
          [px, gx] = (0, Zx.useState)(!1),
          Px = () => {
            const px = xx.current;
            gx(null !== px && px.scrollLeft + px.clientWidth < px.scrollWidth - 1)
          };
        return (0, Zx.useEffect)(Px), (0, Zx.useEffect)((() => {
          const px = xx.current;
          if (!px) return;
          const gx = new ResizeObserver(Px);
          return gx.observe(px), () => {
            gx.disconnect()
          }
        }), []), [xx, px, Px]
      }(), hx = (0, Zx.useMemo)((() => new Map), [Ux]), nx = xx => {
        let px = hx.get(xx);
        return void 0 === px && (px = function(xx, px) {
          const gx = /^(.+) \((.+)\)$/.exec(xx);
          return gx ? px(gx[2], gx[1]) : xx
        }((0, OP.f)(Ux, xx), ((xx, px) => Ux("buildAFactory2Game:terminalTileKind", {
          kind: xx,
          base: px
        }))), hx.set(xx, px)), px
      }, ox = px.isReadOnly(), Lx = cx && !ox, Tx = px.recent(), Cx = px.items(), Hx = wx.trim().toLowerCase(), Bx = Lx ? px.heldItems(lx) : ("recent" === Fx ? Tx : Cx).filter((xx => {
        const px = nx(xx);
        return ("all" === Fx || "recent" === Fx || function(xx) {
          return mP(xx) ? "farm" : cs.test(xx) ? "nuclear" : ds.test(xx) ? "bars" : Ys.test(xx) ? "farm" : vs.test(xx) ? "oZ" : Is.has(xx) ? "parts" : qs.test(xx) ? "farm" : "other"
        }(xx) === Fx) && ("" === Hx || px.toLowerCase().includes(Hx)) && ("" === sx || px.toUpperCase().startsWith(sx))
      })), ex = new Set(Cx.map((xx => nx(xx).charAt(0).toUpperCase()))), Xx = xx => Lx ? px.heldAmount(xx) : px.amount(xx), yx = !Lx && "recent" !== Fx && Tx.length > 0, Dx = function(xx, px) {
        return null !== xx && px.includes(xx) ? xx : null
      }(lx, yx ? [...Bx, ...Tx] : Bx), Jx = null === Dx ? 0 : px.amount(Dx), Qx = null === Dx ? 0 : Xx(Dx), Kx = (0, Zx.useCallback)((xx => {
        Ix((px => px === xx ? null : xx))
      }), []), Wx = xx => Qx > 0 || Lx && null === Dx && "fill" === xx && Bx.length > 0, tx = Lx ? [
        ["one", Ux("buildAFactory2Game:terminalStoreOne")],
        ["stack", Ux("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Ux(null === Dx ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Ux("buildAFactory2Game:terminalTakeOne")],
        ["stack", Ux("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Ux("buildAFactory2Game:terminalFill")]
      ], Ox = Lx ? Ux("buildAFactory2Game:terminalStoreEmpty") : "" !== sx ? Ux("buildAFactory2Game:terminalEmptyLetter", {
        letter: sx
      }) : "" !== Hx ? Ux("buildAFactory2Game:terminalEmptySearch", {
        query: wx
      }) : Ux("buildAFactory2Game:terminalEmpty");
      return (0, bU.jsx)(gb.b, {
        close: gx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, bU.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              children: [(0, bU.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Ux(px.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, bU.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, bU.jsx)("span", {
                  className: fP()({
                    Off: Lx
                  }),
                  children: Ux("buildAFactory2Game:terminalSubtitle", {
                    count: String(px.siloCount())
                  })
                }), !ox && (0, bU.jsx)("span", {
                  className: fP()({
                    Off: !Lx
                  }),
                  children: Ux("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !ox && (0, bU.jsx)(ws.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Ux("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Ux("buildAFactory2Game:terminalModeStore")
              }],
              value: Lx ? "store" : "take",
              onChange: xx => {
                vx("store" === xx), Ix(null)
              },
              ariaLabel: Ux("buildAFactory2Game:terminalModes")
            }), (0, bU.jsx)(Zb.m, {
              onClick: gx
            })]
          }), (0, bU.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, bU.jsxs)("div", {
              className: fP()("Baf2TermTools", {
                Hidden: Lx
              }),
              children: [(0, bU.jsx)("div", {
                ref: dx,
                className: fP()("Baf2TermChips", {
                  MoreRight: Yx
                }),
                onScroll: qx,
                children: zx ? (0, bU.jsxs)(bU.Fragment, {
                  children: [(0, bU.jsx)("button", {
                    type: "button",
                    "aria-label": Ux("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      kx(!1), ax("")
                    },
                    children: "\u2190"
                  }), [...ex].sort().map((xx => (0, bU.jsx)("button", {
                    type: "button",
                    className: fP()({
                      On: sx === xx
                    }),
                    onClick: () => {
                      ax(sx === xx ? "" : xx)
                    },
                    children: xx
                  }, xx)))]
                }) : (0, bU.jsxs)(bU.Fragment, {
                  children: [(0, bU.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      kx(!0)
                    },
                    children: Ux("buildAFactory2Game:terminalLetters")
                  }), ls.map((xx => (0, bU.jsx)("button", {
                    type: "button",
                    className: fP()({
                      On: Fx === xx
                    }),
                    onClick: () => {
                      fx(xx)
                    },
                    children: Ux(Ns[xx])
                  }, xx)))]
                })
              }), !bx && (0, bU.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: wx,
                placeholder: Ux("buildAFactory2Game:terminalSearch"),
                "aria-label": Ux("buildAFactory2Game:terminalSearch"),
                onChange: xx => {
                  Nx(xx.target.value)
                },
                onKeyDown: xx => {
                  xx.stopPropagation()
                }
              }), (0, bU.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Ux("buildAFactory2Game:terminalResort"),
                title: Ux("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  px.resort()
                },
                children: "\u21c5"
              })]
            }), yx && (0, bU.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, bU.jsx)("span", {
                children: Ux(Ns.recent)
              }), Tx.map((xx => (0, bU.jsx)(hs, {
                item: xx,
                name: nx(xx),
                amount: px.amount(xx),
                selected: Dx === xx,
                small: !0,
                onPick: Kx
              }, xx)))]
            }), (0, bU.jsx)("div", {
              className: "Baf2TermTiles",
              children: Bx.length > 0 ? Bx.map((xx => (0, bU.jsx)(hs, {
                item: xx,
                name: nx(xx),
                amount: Xx(xx),
                selected: Dx === xx,
                onPick: Kx
              }, xx))) : (0, bU.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Ox
              })
            }), (0, bU.jsxs)("div", {
              className: fP()("Baf2TermActions", {
                Hidden: Lx && 0 === Bx.length
              }),
              children: [(0, bU.jsx)("span", {
                className: "Baf2TermPicked",
                children: ox ? (0, bU.jsxs)(bU.Fragment, {
                  children: [null !== Dx && Jx > 0 ? nx(Dx) : Ux("buildAFactory2Game:terminalVisiting"), (0, bU.jsx)("small", {
                    children: Ux("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Dx ? (0, bU.jsxs)(bU.Fragment, {
                  children: [nx(Dx), (0, bU.jsx)("small", {
                    children: Ux("buildAFactory2Game:terminalStored", {
                      amount: Jx.toLocaleString()
                    })
                  })]
                }) : Ux(Lx ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !ox && tx.map((xx => {
                let [gx, Zx] = xx;
                const Ux = "fill" === gx ? Zb.p : Zb.g;
                return (0, bU.jsx)(Ux, {
                  className: "Baf2TermTake",
                  disabled: !Wx(gx),
                  onClick: () => {
                    (xx => {
                      Wx(xx) && Px(null === Dx ? px.putAll() : Lx ? px.put(xx, Dx) : px.take(xx, Dx))
                    })(gx)
                  },
                  children: Zx
                }, gx)
              }))]
            })]
          })]
        })
      })
    }

    function os(xx) {
      let {
        kind: px,
        icon: gx,
        label: Zx,
        number: Px,
        preview: Ux,
        note: bx,
        tone: Fx = null,
        share: fx,
        onExplain: zx
      } = xx;
      return (0, bU.jsxs)("button", {
        type: "button",
        className: fP()("NxLane", px, {
          Warn: "warn" === Fx,
          Danger: "danger" === Fx
        }),
        onClick: zx,
        children: [(0, bU.jsxs)("span", {
          className: "NxLaneHead",
          children: [gx, (0, bU.jsx)("span", {
            className: "NxLaneLabel",
            children: Zx
          })]
        }), (0, bU.jsxs)("span", {
          className: "NxLaneNum",
          children: [Px, Ux && (0, bU.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Ux]
          })]
        }), (0, bU.jsx)("span", {
          className: "NxLaneNote",
          children: bx
        }), void 0 !== fx && (0, bU.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, fx)) + "%"
          }
        })]
      })
    }

    function Ls(xx) {
      let {
        kind: px,
        step: gx,
        short: Zx,
        planned: Px
      } = xx;
      return (0, bU.jsx)("i", {
        className: fP()("NxPipe", px, `Step${gx}`, {
          Short: Zx,
          Planned: Px
        }),
        "aria-hidden": "true"
      })
    }

    function Ts(xx) {
      let {
        max: px,
        bands: gx,
        ticks: Zx,
        now: Px,
        settle: Ux,
        settleTone: bx,
        onExplain: Fx
      } = xx;
      const fx = xx => Math.max(0, Math.min(px, xx)) / px * 100 + "%";
      let zx = 0;
      return (0, bU.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Fx,
        children: [(0, bU.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [gx.map((xx => {
            const px = {
              bottom: fx(zx),
              height: `calc(${fx(xx.upTo)} - ${fx(zx)})`
            };
            return zx = xx.upTo, (0, bU.jsx)("i", {
              className: fP()("NxGaugeBand", xx.kind),
              style: px
            }, xx.kind)
          })), null !== Px && (0, bU.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: fx(Px)
            }
          }), void 0 !== Ux && null !== Ux && (0, bU.jsx)("i", {
            className: fP()("NxGaugeSettle", {
              Bad: "bad" === bx
            }),
            style: {
              bottom: fx(Ux)
            }
          })]
        }), (0, bU.jsx)("span", {
          className: "NxGaugeTicks",
          children: Zx.map((xx => (0, bU.jsx)("small", {
            style: {
              bottom: fx(xx)
            },
            children: xx
          }, xx)))
        })]
      })
    }

    function Cs(xx) {
      const [px, gx] = (0, Zx.useState)(null), [Px, Ux] = (0, Zx.useState)((() => {
        try {
          return null === window.localStorage.getItem(xx)
        } catch {
          return !1
        }
      })), bx = (0, Zx.useRef)(null);
      (0, Zx.useEffect)((() => () => {
        null !== bx.current && clearTimeout(bx.current)
      }), []);
      const Fx = (0, Zx.useCallback)((px => {
          gx(px), Ux(!1);
          try {
            window.localStorage.setItem(xx, "1")
          } catch {}
          null !== bx.current && clearTimeout(bx.current), bx.current = setTimeout((() => {
            bx.current = null, gx(null)
          }), 5e3)
        }), [xx]),
        fx = (0, Zx.useCallback)(((px, gx) => {
          const Zx = `${xx}:${px}`;
          try {
            if (null !== window.localStorage.getItem(Zx)) return;
            window.localStorage.setItem(Zx, "1")
          } catch {
            return
          }
          Fx(gx)
        }), [Fx, xx]);
      return {
        explained: px,
        hinting: Px,
        explain: Fx,
        explainOnce: fx
      }
    }

    function Hs(xx) {
      let {
        text: px,
        tone: gx,
        explained: Zx
      } = xx;
      return (0, bU.jsxs)("p", {
        className: fP()("NxStatus", null === Zx ? gx : "Explain"),
        "aria-live": "polite",
        children: [null !== Zx && (0, bU.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Zx && void 0 !== Zx ? Zx : px]
      })
    }
    const Bs = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function es(xx, px) {
      const gx = Number(xx[px]);
      return 1 === gx || 2 === gx || 3 === gx ? gx : 0
    }

    function Xs(xx) {
      return !!RF("reactor", xx.baf2RxNeed) || void 0 !== xx.baf2RxLayout && xx.baf2RxNeed.some((xx => {
        let [px, gx] = xx;
        return gx > 0 && Bs.includes(px)
      }))
    }
    const ys = "buildAFactory2Game:";

    function Ds(xx) {
      let {
        status: px,
        store: gx,
        busy: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)();
      return function(xx) {
        return 0 !== (xx.baf2RxFlags & Qx) && (!xx.baf2RxFormed || void 0 !== xx.baf2RxLayout)
      }(px) ? (0, bU.jsx)(Zb.p, {
        disabled: !Xs(px) || Zx,
        onClick: () => {
          gx.tap("fill", (() => {
            gx.send("fill")
          }))
        },
        children: Px(void 0 !== px.baf2RxLayout ? `${ys}rxFillLayout` : `${ys}rxFill`)
      }) : null
    }

    function Qs(xx) {
      let {
        status: px,
        store: gx,
        readOnly: Px,
        bare: Ux = !1
      } = xx;
      const {
        t: bx
      } = (0, aP.D)(), Fx = px.baf2RxLayout, [fx, zx, kx] = px.baf2RxDims, sx = (0, Zx.useMemo)((() => {
        if (void 0 === Fx) return 0;
        const xx = Uint8Array.from(Fx, ((xx, px) => es(Fx, px)));
        return HF([fx - 2, zx - 2, kx - 2], xx).max
      }), [Fx, fx, zx, kx]);
      return void 0 === Fx ? null : (0, bU.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Ux && (0, bU.jsx)("span", {
          className: "Baf2RxHint",
          children: bx(`${ys}rxLayoutLine`, {
            amount: Uf(sx)
          })
        }), !Px && (0, bU.jsx)(Zb.g, {
          onClick: () => {
            gx.send("layout", 0)
          },
          children: bx(`${ys}rxLayoutHide`)
        })]
      })
    }
    const Ks = "buildAFactory2Game:",
      Ws = {
        off: {
          colour: "#6b717c",
          rows: ["........", "........", ".oo..oo.", "........", "........", "..oooo..", "........", "........"]
        },
        calm: {
          colour: "#5aa9ff",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", ".o....o.", "..oooo..", "........", "........"]
        },
        warm: {
          colour: "#ffb020",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", "........", ".oooooo.", "........", "........"]
        },
        hot: {
          colour: "#ff7a2b",
          rows: [".......w", "oo....ow", ".oo..oo.", "........", "..oooo..", ".o....o.", "........", "........"]
        },
        alarm: {
          colour: "#ff3b30",
          rows: ["o......o", ".oo..oo.", ".oo..oo.", "........", "..oooo..", "..o..o..", "..oooo..", "........"]
        }
      };

    function ts(xx) {
      let {
        id: px,
        title: gx,
        body: Zx,
        bodyParams: Px,
        yes: Ux,
        cancel: bx,
        confirm: Fx
      } = xx;
      const {
        t: fx
      } = (0, aP.D)();
      return (0, bU.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": px,
        children: [(0, bU.jsx)("h3", {
          id: px,
          children: fx(gx)
        }), (0, bU.jsx)("p", {
          children: fx(Zx, Px)
        }), (0, bU.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, bU.jsx)(Zb.j, {
            onClick: bx,
            children: fx(`${Ks}rxCancel`)
          }), (0, bU.jsx)(Zb.L, {
            onClick: Fx,
            children: fx(Ux)
          })]
        })]
      })
    }

    function Os(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }

    function Vs(xx) {
      let {
        kind: px,
        cap: gx,
        busy: Px = !1,
        whyNot: Ux = null,
        apart: bx
      } = xx;
      const {
        t: Fx
      } = (0, aP.D)(), [fx, zx] = (0, Zx.useState)(!1), kx = null !== Ux, sx = (0, Zx.useRef)(null);
      if ((0, Zx.useEffect)((() => {
          kx && zx(!1)
        }), [kx]), (0, Zx.useLayoutEffect)((() => {
          var xx;
          const px = null === (xx = sx.current) || void 0 === xx ? void 0 : xx.firstElementChild;
          kx ? null === px || void 0 === px || px.setAttribute("aria-disabled", "true") : Px || null === px || void 0 === px || px.removeAttribute("aria-disabled")
        })), !fx || kx) return (0, bU.jsx)("span", {
        ref: sx,
        className: "Baf2RxApartWrap",
        children: (0, bU.jsx)(Zb.j, {
          disabled: Px,
          className: fP()({
            Baf2RxNotYet: kx
          }),
          onClick: () => {
            Ux ? Ux() : zx(!0)
          },
          children: Fx(`${Ks}rxApart`)
        })
      });
      const ax = "battery" === px,
        wx = void 0 === gx ? `${Ks}batApartConfirmBodyPlan` : `${Ks}batApartConfirmBody`;
      return (0, bU.jsx)(ts, {
        id: `baf2ApartTitle_${px}`,
        title: ax ? `${Ks}batApartConfirmTitle` : `${Ks}rxApartConfirmTitle`,
        body: ax ? wx : `${Ks}rxApartConfirmBody`,
        bodyParams: void 0 === gx ? void 0 : {
          cap: gx
        },
        yes: `${Ks}rxApart`,
        cancel: () => {
          zx(!1)
        },
        confirm: () => {
          zx(!1), bx()
        }
      })
    }

    function Ms(xx) {
      let {
        mood: px,
        big: gx
      } = xx;
      const Zx = Ws[px],
        Px = [];
      return Zx.rows.forEach(((xx, px) => {
        for (let gx = 0; gx < xx.length; gx++) "." !== xx[gx] && Px.push((0, bU.jsx)("rect", {
          x: gx + 1,
          y: px + 1,
          width: 1,
          height: 1,
          fill: "w" === xx[gx] ? "#8fd3ff" : Zx.colour
        }, `${gx},${px}`))
      })), (0, bU.jsxs)("svg", {
        className: fP()("Baf2RxFace", {
          Big: gx,
          Alarm: "alarm" === px
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, bU.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, bU.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Px]
      })
    }

    function Gs(xx) {
      return pU(xx, "+").replace("+", "")
    }

    function Ss(xx) {
      let {
        kind: px,
        dims: gx,
        cap: Zx,
        disabled: Px,
        compact: Ux,
        resize: bx
      } = xx;
      const {
        t: Fx
      } = (0, aP.D)(), {
        min: fx,
        max: zx
      } = Bg(px), kx = Math.min(Zx, zx), sx = [`${Ks}rxWide`, `${Ks}rxTall`, `${Ks}rxDeep`], ax = {
        w: String(gx[0]),
        h: String(gx[1]),
        d: String(gx[2]),
        blocks: String(Pf(px, gx))
      };
      return (0, bU.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, bU.jsx)("div", {
          className: "Baf2RxSteppers",
          children: gx.map(((xx, px) => {
            const Ux = Zx => {
                const Px = [gx[0], gx[1], gx[2]];
                Px[px] = xx + Zx, bx(Px)
              },
              ax = xx >= kx;
            return (0, bU.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, bU.jsx)("button", {
                type: "button",
                "aria-label": Fx(`${Ks}rxSmaller`),
                disabled: Px || xx <= fx,
                onClick: () => {
                  Ux(-1)
                },
                children: "\u2212"
              }), (0, bU.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [xx, (0, bU.jsx)("small", {
                  children: Fx(sx[px])
                })]
              }), (0, bU.jsx)("button", {
                type: "button",
                "aria-label": Fx(`${Ks}rxBigger`),
                disabled: Px || ax,
                onClick: () => {
                  Ux(1)
                },
                children: ax && Zx < zx ? "\ud83d\udd12" : "+"
              })]
            }, sx[px])
          }))
        }), !Ux && (0, bU.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === px ? Fx(`${Ks}rxSizeLine`, {
            ...ax,
            water: String(Zf(gx))
          }) : Fx(`${Ks}batSizeLine`, ax)
        })]
      })
    }

    function us(xx) {
      let {
        on: px,
        label: gx,
        disabled: Zx,
        locked: Px,
        pending: Ux,
        toggle: bx
      } = xx;
      return (0, bU.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": px,
        disabled: Zx,
        "aria-disabled": Px || void 0,
        className: fP()("Baf2RxSwitch", {
          On: px,
          Locked: Px,
          Pending: Ux
        }),
        onClick: bx,
        children: [(0, bU.jsx)("span", {
          className: "Baf2RxKnob"
        }), gx]
      })
    }
    const is = "buildAFactory2Game:",
      rs = .95;

    function ms(xx, px) {
      return 0 !== (xx.baf2RxFlags & px)
    }

    function Es(xx) {
      return "cryo" === xx ? Up.n : Up.q
    }

    function Rs(xx) {
      var px, gx, Zx, Px, Ux, bx, Fx, fx, zx;
      return xx.baf2RxCryo ? {
        Jw: "cryo",
        usePerS: null !== (Px = xx.baf2RxCryoUse) && void 0 !== Px ? Px : 0,
        needPerS: null !== (Ux = xx.baf2RxCryoNeed) && void 0 !== Ux ? Ux : 0,
        inPerS: null !== (bx = xx.baf2RxCryoIn) && void 0 !== bx ? bx : 0,
        stored: null !== (Fx = xx.baf2RxCryoStored) && void 0 !== Fx ? Fx : 0,
        makersShort: null !== (fx = xx.baf2RxMixersShort) && void 0 !== fx ? fx : 0,
        waterBeside: null !== (zx = xx.baf2RxWaterUse) && void 0 !== zx ? zx : 0,
        pct: xx.baf2RxWater
      } : {
        Jw: "water",
        usePerS: null !== (px = xx.baf2RxWaterUse) && void 0 !== px ? px : 0,
        needPerS: null !== (gx = xx.baf2RxWaterNeed) && void 0 !== gx ? gx : 0,
        inPerS: xx.baf2RxWaterIn,
        stored: xx.baf2RxWaterStored,
        makersShort: null !== (Zx = xx.baf2RxCondensersShort) && void 0 !== Zx ? Zx : 0,
        waterBeside: 0,
        pct: xx.baf2RxWater
      }
    }

    function As(xx) {
      const px = "running" === xx.baf2RxState || "idle" === xx.baf2RxState;
      return xx.baf2RxFormed && xx.baf2RxTarget !== xx.baf2RxThrottle && px ? xa(xx, xx.baf2RxTarget) : null
    }

    function xa(xx, px) {
      const [gx, Zx, Px, , , , Ux, , bx] = xx.baf2RxStats, Fx = ms(xx, Dx), fx = Rs(xx), zx = fx.pct / 100, {
        gen: kx,
        out: sx,
        load: ax
      } = function(xx, px, gx, Zx) {
        const Px = gx ? qF : 1,
          Ux = Math.min(xx.fuelHeat * Px * Math.max(0, Math.min(1, px)), xx.size * Px);
        return {
          gen: Ux,
          out: Ux,
          load: OF(Ux, xx.cooling, Zx)
        }
      }({
        fuelHeat: gx,
        cooling: Zx,
        size: Px
      }, px / 100, Fx, zx), wx = MF(Ux || CF(...xx.baf2RxDims)), Nx = xx.baf2RxHeat, lx = Math.abs(ax - Nx), Ix = function(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Up.q;
        const Ux = gx ? qF : 1,
          bx = Math.min(xx.fuelHeat * Ux * px / 100, xx.size * Ux),
          Fx = bx,
          fx = xx.fuelHeat * Ux,
          zx = xx.cooling * tF(Zx.pct / 100),
          kx = fx > 0 && zx < xx.size * Ux ? Math.floor(100 * zx / fx) : 100,
          sx = bx * Px - Zx.inPerS;
        return {
          out: Fx,
          hotAbove: kx >= 100 ? null : Math.max(0, kx),
          waterSecs: Zx.pct >= 100 && sx > 1e-6 ? Math.max(0, Zx.stored) / sx : null
        }
      }({
        fuelHeat: gx,
        cooling: Zx,
        size: Px
      }, px, Fx, {
        pct: fx.pct,
        inPerS: fx.inPerS,
        stored: fx.stored
      }, Es(fx.Jw));
      return {
        pct: px,
        out: sx,
        coolPerS: kx * Es(fx.Jw),
        pelletsPerMin: bx > 0 ? sx / bx * 60 : 0,
        settle: ax,
        settleS: lx > 2 ? wx * Math.log(lx / 2) : 0,
        overheatS: ax > 100 && Nx < 100 ? wx * Math.log((ax - Nx) / (ax - 100)) : null,
        hotAbove: Ix.hotAbove,
        coolantSecs: Ix.waterSecs
      }
    }

    function pa(xx) {
      return xx.baf2RxThrottle <= 0 && "running" !== xx.baf2RxState ? 0 : xa(xx, xx.baf2RxTarget).pelletsPerMin / 60
    }

    function ga(xx, px) {
      if (xx <= 0 || px <= 0) return 0;
      const gx = xx / px;
      return gx < .25 ? 1 : gx < .5 ? 2 : gx < .8 ? 3 : 4
    }

    function Za(xx, px) {
      const gx = {};
      for (const [Zx, Px] of Object.entries(px.params)) gx[Zx] = "time" === Zx ? PU(xx, Px) : "amount" === Zx ? Uf(Px) : String(Math.round(Px));
      return xx(px.key, gx)
    }

    function Pa(xx, px) {
      return {
        key: `${is}${xx}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: px
      }
    }

    function Ua(xx) {
      var px;
      const gx = ms(xx, Dx),
        Zx = "running" === xx.baf2RxState,
        Px = iF(xx),
        Ux = xx.baf2RxHeat;
      var bx;
      if (Zx && Ux > dF) return {
        key: null !== (bx = Px.fix) && void 0 !== bx ? bx : `${is}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Fx = Zx ? xa(xx, xx.baf2RxTarget).coolantSecs : null,
        fx = "cryo" === Rs(xx).Jw;
      if (null !== Fx && Fx >= 1 && Fx <= 30) return Pa(fx ? "rxWarnCryo" : "rxWarnWater", "bad");
      const zx = LF(CF(...xx.baf2RxDims)).waste,
        kx = Zx ? AF(xx, zx, pa(xx)).fullInS : null;
      if (null !== kx && kx <= 120 && xx.baf2RxWaste >= .5 * zx) return Pa("rxWarnWaste", "warn");
      if (null !== Fx && Fx >= 1) return Pa(fx ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Fx
      });
      const sx = "noWater" === xx.baf2RxState && Ux > dF;
      if (xx.baf2RxDamage >= 1 && !sx) return Pa("rxDamagedHeals", "warn", {
        pct: xx.baf2RxDamage
      });
      if (xx.baf2RxCryoCut) return Pa("rxFix_cryoCut", "warn");
      const ax = Rs(xx);
      if ("noWater" === xx.baf2RxState && "cryo" === ax.Jw) return Pa("noWater" === xx.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const wx = Px.fix === `${is}rxFix_scramCool` || "idle" === xx.baf2RxState && xx.baf2RxTarget <= 0;
      if (wx && xx.baf2RxFuel <= 0) return Pa("rxFix_noFuel", "warn");
      if (wx && xx.baf2RxWaterIn <= 0 && (null !== (px = xx.baf2RxCryoIn) && void 0 !== px ? px : 0) <= 0) return Pa("rxFix_noWater", "warn");
      const Nx = Px.fix === `${is}rxFix_scramCool` ? mF(xx) : null;
      if (null !== Nx) return {
        key: Nx.key,
        params: {
          amount: Nx.amount
        },
        tone: "info"
      };
      if ("running" !== xx.baf2RxState && "idle" !== xx.baf2RxState && null !== Px.fix) return {
        key: Px.fix,
        params: {},
        tone: "scram" === xx.baf2RxState ? "info" : sx ? "bad" : "warn"
      };
      var lx;
      if ("idle" === xx.baf2RxState && xx.baf2RxTarget <= 0) return {
        key: null !== (lx = Px.fix) && void 0 !== lx ? lx : `${is}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Ix = xx.baf2RxCryoStarved;
      if ("cryo" === ax.Jw && Ix && ax.needPerS > 0 && ax.usePerS < rs * ax.needPerS) return Pa("noWater" === Ix ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const cx = "cryo" === ax.Jw,
        vx = ax.needPerS > 0 && ax.usePerS < rs * ax.needPerS;
      if (cx ? vx || ax.makersShort > 0 && ax.pct < 100 : ax.pct < 100) {
        const px = cx && vx ? Math.floor(100 * ax.usePerS / ax.needPerS) : Math.min(100, ax.pct);
        if (ax.makersShort > 0) {
          return Pa(`${cx?"rxCryoShortLine":"rxWaterShortLine"}${1===ax.makersShort?"One":""}${!cx&&xx.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: px,
            count: ax.makersShort
          })
        }
        return Pa(cx ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: px
        })
      }
      const dx = function(xx) {
        const [px, gx, Zx] = xx.baf2RxStats, Px = Rs(xx), Ux = VF({
          fuelHeat: px,
          cooling: gx,
          size: Zx
        }, "cryo" === Px.Jw ? Up.g : 1, !0);
        return Math.max(0, Ux * Es(Px.Jw) - Px.inPerS)
      }(xx);
      if (gx && dx > 0) return Pa("cryo" === ax.Jw ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(dx)
      });
      if (Ux >= KF) return Pa("rxHotLine", "warn");
      const Yx = xa(xx, xx.baf2RxTarget);
      var qx;
      if (null !== Yx.overheatS) return Pa("rxWillOverheat", "bad", {
        pct: xx.baf2RxTarget,
        time: Yx.overheatS,
        safe: null !== (qx = Yx.hotAbove) && void 0 !== qx ? qx : 100
      });
      if (Math.abs(Yx.settle - Ux) >= 3) return Pa("rxSettling", "info", {
        pct: xx.baf2RxTarget,
        heat: Math.round(Yx.settle),
        time: Yx.settleS
      });
      const hx = mF(xx);
      if (null !== hx) return {
        key: hx.key,
        params: {
          amount: hx.amount
        },
        tone: "info"
      };
      const nx = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== px && ("running" !== px || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === xx.rods ? `${GF}rxLimitNoRods` : `${GF}rxLimit_${QF(xx)}`
      }({
        rods: xx.baf2RxStats[3],
        ...rF(xx)
      }, xx.baf2RxState, xx.baf2RxOut >= rs * xx.baf2RxMaxNow, !1);
      if (nx === `${is}rxLimit_size`) {
        const [px, , gx, Zx] = xx.baf2RxStats, Px = Zx > 0 && px > 0 ? Math.ceil(gx / (px / Zx) - 1e-9) : Zx, Ux = xx.baf2RxDims.every((xx => xx >= Bg("reactor").max));
        if (Px < Zx) return Pa(Ux ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Px,
          have: Zx
        });
        if (Ux) return Pa("rxLimit_sizeMax", "info")
      }
      return null !== nx ? {
        key: nx,
        params: {},
        tone: "info"
      } : Pa("rxSteady", "ok", {
        pct: xx.baf2RxTarget
      })
    }

    function ba(xx) {
      var px;
      if (xx.melted) return Pa("rxMeltedBody", "bad");
      if (-1 === xx.bad) return Pa("rxFix_noRoom", "warn");
      if (xx.bad > 0) return Pa(1 === xx.bad ? "rxBadOne" : "rxBad", "warn", {
        count: xx.bad
      });
      if (xx.left > 0) {
        const px = 1 === xx.left ? "One" : "";
        return Pa(xx.canFill ? `rxPlanLeft${px}` : `rxPlanLeftNoFill${px}`, "info", {
          count: xx.left
        })
      }
      if (0 === xx.rods) return Pa("rxLimitNoRods", "warn");
      const gx = null !== (px = xx.idle) && void 0 !== px ? px : 0;
      return gx > 0 ? Pa(1 === gx ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: gx
      }) : Pa("rxPlanReady", "ok")
    }

    function Fa(xx) {
      return Math.floor(Math.max(0, xx[1] - 1) / 2)
    }

    function fa(xx) {
      if (xx >= eF && xx < XF) {
        const px = xx - eF;
        return {
          key: 0 === px ? `${is}rxWhy_rodAlone` : 1 === px ? `${is}rxWhy_rodOne` : `${is}rxWhy_rod`,
          params: {
            count: String(px),
            heat: String(sF * (1 + aF * px))
          }
        }
      }
      return xx === XF ? {
        key: `${is}rxWhy_channel`,
        params: {
          amount: String(NF)
        }
      } : xx === yF ? {
        key: `${is}rxWhy_deadChannel`,
        params: {}
      } : xx === DF ? {
        key: `${is}rxWhy_graphite`,
        params: {}
      } : {
        key: `${is}rxWhy_core`,
        params: {}
      }
    }
    const za = "buildAFactory2Game:";

    function ka(xx, px) {
      return 0 !== (xx.baf2RxFlags & px)
    }

    function sa(xx) {
      let {
        status: px,
        pending: gx,
        store: Zx,
        explain: Px
      } = xx;
      const {
        t: Ux
      } = (0, aP.D)(), bx = ka(px, yx), Fx = px.baf2RxTarget, fx = px.baf2RxThrottle, zx = function(xx) {
        return {
          press: () => {
            xx.throttlePress()
          },
          drag: px => {
            xx.throttleDrag(px)
          },
          release: () => {
            xx.throttleRelease()
          }
        }
      }(Zx), kx = null === (sx = xa(px, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, sx - 10),
        red: sx
      };
      var sx;
      return (0, bU.jsxs)("div", {
        className: fP()("Baf2RxThrottle", {
          Off: bx
        }),
        onClick: () => {
          bx && Px(`${za}rxWhy_startFirst`)
        },
        children: [(0, bU.jsx)("span", {
          className: "HideNarrow",
          children: Ux(`${za}rxThrottle`)
        }), (0, bU.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, bU.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Fx,
            disabled: bx,
            style: bx ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Ux(`${za}rxThrottle`),
            onPointerDown: () => {
              zx.press();
              const xx = () => {
                window.removeEventListener("pointerup", xx), window.removeEventListener("pointercancel", xx), zx.release()
              };
              window.addEventListener("pointerup", xx), window.addEventListener("pointercancel", xx)
            },
            onKeyUp: zx.release,
            onChange: xx => {
              zx.drag(Number(xx.target.value))
            }
          }), (0, bU.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${kx.amber}%, #ffb020 ${kx.amber}% ${kx.red}%, #ff3b30 ${kx.red}%)`
            },
            "aria-hidden": "true"
          }), (0, bU.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${fx}% + ${8*(1-fx/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, bU.jsxs)("b", {
          children: [`${Fx}%`, (0, bU.jsx)("i", {
            className: fP()("Baf2RxPendingDot", {
              On: gx
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function aa(xx) {
      let {
        status: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)(), Zx = xa(px, px.baf2RxTarget), Px = Rs(px).Jw, Ux = gx("cryo" === Px ? `${za}rxRateCryo` : `${za}rxRateWater`, {
        rate: Gs(Zx.coolPerS)
      }), bx = gx(`${za}rxChain`, {
        pct: String(px.baf2RxTarget),
        out: Uf(Zx.out),
        heat: String(Math.round(Zx.settle)),
        coolant: Ux
      }), Fx = null !== Zx.coolantSecs ? Zx.coolantSecs >= 1 ? gx("cryo" === Px ? `${za}rxThrottleCryoOut` : `${za}rxThrottleWaterOut`, {
        time: PU(gx, Zx.coolantSecs)
      }) : gx("cryo" === Px ? `${za}rxThrottleCryoDry` : `${za}rxThrottleWaterDry`) : null;
      return (0, bU.jsxs)("p", {
        className: "Baf2RxChain",
        children: [bx, null !== Fx ? (0, bU.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Fx]
        }) : (0, bU.jsxs)("span", {
          children: [" \xb7 ", gx(`${za}rxChainPellets`, {
            amount: bf(Zx.pelletsPerMin)
          })]
        })]
      })
    }

    function wa(xx) {
      let {
        view: px,
        store: gx,
        explain: Px,
        explainOnce: Ux
      } = xx;
      const {
        t: bx
      } = (0, aP.D)(), {
        status: Fx
      } = px, [fx, zx] = (0, Zx.useState)(!1), kx = ka(Fx, yx), ax = ka(Fx, Dx), wx = !ka(Fx, Kx), Nx = Fx.baf2RxHeat > 100;
      return (0, bU.jsxs)(bU.Fragment, {
        children: [(0, bU.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, bU.jsx)(sa, {
            status: Fx,
            pending: px.throttlePending,
            store: gx,
            explain: Px
          }), (0, bU.jsx)(us, {
            on: ax,
            label: ax ? bx(`${za}rxOdLeft`, {
              time: PU(bx, Fx.baf2RxOdLeft)
            }) : bx(`${za}rxOverdrive`),
            locked: wx,
            pending: 0 !== (px.pendingFlags & Dx),
            toggle: () => {
              wx ? Px(`${za}rxOverdriveTier`, {
                amount: String(sx(13))
              }) : ax ? gx.setFlag(Dx, !1) : px.odConfirmed ? gx.setFlag(Dx, !0) : zx(!0)
            }
          }), kx || px.startGuard ? (0, bU.jsx)(Zb.v, {
            disabled: px.busy.has("start") || px.startGuard,
            onClick: () => {
              gx.tap("start", (() => {
                gx.setFlag(yx, !1)
              }))
            },
            children: bx(px.startGuard ? `${za}rxStarting` : `${za}rxStart`)
          }) : (0, bU.jsx)("span", {
            className: fP()("Baf2RxScram", {
              Pulse: Nx
            }),
            children: (0, bU.jsx)(Zb.L, {
              onClick: () => {
                gx.shutDown()
              },
              children: bx(`${za}rxScram`)
            })
          })]
        }), (0, bU.jsx)(aa, {
          status: Fx
        }), fx && (0, bU.jsx)(ts, {
          id: "baf2RxOdTitle",
          title: `${za}rxOdConfirmTitle`,
          body: `${za}rxOdConfirmBody`,
          yes: `${za}rxOdConfirm`,
          cancel: () => {
            zx(!1)
          },
          confirm: () => {
            zx(!1), gx.tap("odConfirm", (() => {
              gx.confirmOverdrive(), gx.setFlag(Dx, !0)
            })), Ux(`${za}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Na(xx) {
      let {
        view: px,
        store: gx,
        keepSize: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), {
        status: Ux
      } = px;
      return (0, bU.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, bU.jsx)(Ss, {
          kind: "reactor",
          dims: px.dims,
          cap: Ux.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: xx => {
            gx.resize(xx)
          }
        }), Zx ? (0, bU.jsx)(Zb.j, {
          onClick: Zx,
          children: Px(`${za}rxKeepSize`)
        }) : (0, bU.jsxs)(bU.Fragment, {
          children: [(0, bU.jsx)(us, {
            on: px.guide,
            label: Px(`${za}rxGuide`),
            toggle: () => {
              gx.toggleGuide()
            }
          }), ka(Ux, tx) && (0, bU.jsx)(us, {
            on: px.starter,
            label: Px(`${za}rxStarter`),
            toggle: () => {
              gx.toggleStarter()
            }
          }), (0, bU.jsx)(Ds, {
            status: Ux,
            store: gx,
            busy: px.busy.has("fill")
          })]
        })]
      })
    }

    function la(xx) {
      let {
        need: px,
        kind: gx = "reactor",
        explain: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), Ux = px.length <= 3, bx = px.reduce(((xx, px) => {
        let [, gx] = px;
        return xx + gx
      }), 0);
      return (0, bU.jsxs)("div", {
        className: fP()("Baf2RxParts", {
          Compact: !Ux
        }),
        onClick: () => {
          Zx("battery" === gx ? `${za}batWhy_store` : `${za}rxShellHint`)
        },
        children: [bx > 0 && (0, bU.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === bx ? Px(`${za}rxBlocksOne`) : Px(`${za}rxBlocks`, {
            blocks: String(bx)
          })
        }), 0 === px.length ? (0, bU.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Px("battery" === gx ? `${za}batPartsDone` : `${za}rxShellDone`)
        }) : jF(px).map((xx => {
          let [px, gx, Zx] = xx;
          const bx = function(xx) {
            const px = gf[xx];
            if (void 0 === px) return null;
            const [gx, Zx, Px] = xf[px].colour.map((xx => Math.round(255 * xx)));
            return `rgb(${gx}, ${Zx}, ${Px})`
          }(px);
          return (0, bU.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, OP.f)(Px, px),
            children: [(0, bU.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === bx ? {
                visibility: "hidden"
              } : {
                background: bx
              },
              title: Px(`${za}rxShopGhost`)
            }), (0, bU.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, bU.jsx)(NP.d, {
                itemName: px,
                amount: 0
              })
            }), (0, bU.jsx)("span", {
              className: "Baf2RxChipName",
              children: Ux ? `${gx} ${Fx=(0,OP.f)(Px,px),Fx.replace(/^(Reactor|Battery) (?=\S)/,"")}` : gx
            }), Zx >= gx ? (0, bU.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, bU.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Ux ? Px(`${za}rxShopShort`, {
                count: String(gx - Zx)
              }) : "\u2212" + (gx - Zx)
            })]
          }, px);
          var Fx
        }))]
      })
    }
    const Ia = "buildAFactory2Game:";

    function ca(xx) {
      var px, gx, Px, Ux, bx, Fx, fx;
      let {
        store: zx,
        close: kx
      } = xx;
      const {
        t: sx
      } = (0, aP.D)(), ax = lb(), wx = Os(zx), {
        explained: Nx,
        explain: lx
      } = Cs("baf2RxExplained"), Ix = (0, Zx.useCallback)(((xx, px) => {
        lx(sx(xx, px))
      }), [lx, sx]), cx = null === wx || void 0 === wx ? void 0 : wx.status, vx = !0 === (null === cx || void 0 === cx ? void 0 : cx.baf2BatReadOnly), dx = xx => {
        cx && ax.send(ex, Xx(cx.baf2BatAt, xx))
      }, [Yx, qx, hx] = null !== (px = null === wx || void 0 === wx ? void 0 : wx.dims) && void 0 !== px ? px : [0, 0, 0], nx = Uf(null !== (gx = null === wx || void 0 === wx ? void 0 : wx.capacity) && void 0 !== gx ? gx : 0), ox = !0 === (null === cx || void 0 === cx ? void 0 : cx.baf2BatFormed), Lx = null !== (Px = null === cx || void 0 === cx ? void 0 : cx.baf2BatStored) && void 0 !== Px ? Px : 0, Tx = Math.max(1, null !== (Ux = null === cx || void 0 === cx ? void 0 : cx.baf2BatIslandCap) && void 0 !== Ux ? Ux : 1), Cx = Math.min(100, 100 * Lx / Tx), Hx = null === cx || void 0 === cx ? void 0 : cx.baf2BatNetPerS, Bx = function(xx, px, gx) {
        return gx > 0 && px >= gx ? "full" : void 0 !== xx && xx >= .05 ? "charging" : void 0 !== xx && xx <= -.05 && px > 0 ? "draining" : "steady"
      }(Hx, Lx, null !== (bx = null === cx || void 0 === cx ? void 0 : cx.baf2BatIslandCap) && void 0 !== bx ? bx : 0), yx = null !== (Fx = null === cx || void 0 === cx ? void 0 : cx.baf2BatMadePerS) && void 0 !== Fx ? Fx : 0, Dx = null !== (fx = null === cx || void 0 === cx ? void 0 : cx.baf2BatUsedPerS) && void 0 !== fx ? fx : 0;
      let Jx, Qx = {},
        Kx = "info";
      if (cx)
        if (ox) "charging" === Bx ? (Jx = `${Ia}batLine_charging`, Qx = {
          time: PU(sx, (Tx - Lx) / Math.max(.05, null !== Hx && void 0 !== Hx ? Hx : 0))
        }, Kx = "ok") : "draining" === Bx ? (Jx = `${Ia}batLine_draining`, Qx = {
          time: PU(sx, Lx / Math.max(.05, -(null !== Hx && void 0 !== Hx ? Hx : 0)))
        }, Kx = "warn") : Jx = "full" === Bx ? `${Ia}batLine_full` : Lx <= 0 && Dx > 0 ? `${Ia}batLine_empty` : `${Ia}batLine_steady`;
        else {
          var Wx;
          const xx = ba({
            left: cx.baf2BatNeed.reduce(((xx, px) => {
              let [, gx] = px;
              return xx + gx
            }), 0),
            bad: cx.baf2BatBad,
            rods: 1,
            canFill: !0 === cx.baf2BatCanFill,
            melted: !1
          });
          Jx = xx.key, Qx = {
            count: String(null !== (Wx = xx.params.count) && void 0 !== Wx ? Wx : 0)
          }, Kx = xx.tone
        }
      else Jx = `${Ia}batLine_steady`;
      const tx = Math.max(yx, Dx, 1);
      return (0, bU.jsx)(gb.b, {
        close: kx,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, bU.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, bU.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, bU.jsx)(NP.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, bU.jsxs)("div", {
                children: [(0, bU.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: sx(`${Ia}batTitle`)
                }), cx && (0, bU.jsxs)("p", {
                  className: fP()("Baf2RxSubtitle", {
                    good: ox && "charging" === Bx,
                    warn: ox && "draining" === Bx
                  }),
                  children: [Yx, "\xd7", qx, "\xd7", hx, " \xb7 ", sx(ox ? `${Ia}batState_${Bx}` : `${Ia}rxSubPlanShort`)]
                })]
              })]
            }), (0, bU.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [cx && !vx && (0, bU.jsx)(Vs, {
                kind: "battery",
                cap: ox ? nx : void 0,
                busy: null === wx || void 0 === wx ? void 0 : wx.busy.has("apart"),
                apart: () => {
                  zx.tap("apart", (() => {
                    dx("apart")
                  }))
                }
              }), (0, bU.jsx)(Zb.m, {
                onClick: kx
              })]
            })]
          }), wx && cx && (0, bU.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, bU.jsxs)("div", {
              className: fP()("Baf2RxFlow Baf2BatFlow", {
                Plan: !ox
              }),
              children: [(0, bU.jsx)(os, {
                kind: "Power",
                label: sx(`${Ia}batMade`),
                number: ox ? `\u26a1 ${Uf(yx)}/s` : "\u2014",
                note: sx(`${Ia}batMadeNote`),
                share: ox ? yx / tx : void 0,
                onExplain: () => {
                  Ix(`${Ia}batWhy_made`)
                }
              }), (0, bU.jsx)(Ls, {
                kind: "Power",
                step: ox ? ga(yx, tx) : 0,
                planned: !ox
              }), (0, bU.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Ix(`${Ia}batWhy_store`)
                },
                children: [(0, bU.jsx)(Ts, {
                  max: 100,
                  bands: [{
                    upTo: ox ? Cx : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, bU.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, bU.jsx)("b", {
                    className: "Baf2BatStored",
                    children: ox ? sx(`${Ia}batStoredOf`, {
                      amount: Uf(Lx),
                      cap: Uf(cx.baf2BatIslandCap)
                    }) : sx(`${Ia}batWillHold`, {
                      cap: nx
                    })
                  }), (0, bU.jsx)("span", {
                    children: sx(`${Ia}batAdds`, {
                      cap: nx
                    })
                  }), ox && (0, bU.jsx)("small", {
                    children: sx(`${Ia}batBreakNote`, {
                      cap: nx
                    })
                  })]
                })]
              }), (0, bU.jsx)(Ls, {
                kind: "Power",
                step: ox ? ga(Dx, tx) : 0,
                planned: !ox
              }), (0, bU.jsx)(os, {
                kind: "Power",
                label: sx(`${Ia}batUsed`),
                number: ox ? `\u26a1 ${Uf(Dx)}/s` : "\u2014",
                note: sx(`${Ia}batUsedNote`),
                share: ox ? Dx / tx : void 0,
                onExplain: () => {
                  Ix(`${Ia}batWhy_used`)
                }
              })]
            }), (0, bU.jsx)(Hs, {
              text: sx(Jx, Qx),
              tone: Kx,
              explained: Nx
            }), vx ? (0, bU.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: sx(`${Ia}rxNotYours`)
            }) : !ox && (0, bU.jsxs)(bU.Fragment, {
              children: [(0, bU.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, bU.jsx)(Ss, {
                  kind: "battery",
                  dims: wx.dims,
                  cap: cx.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: xx => {
                    zx.resize(xx)
                  }
                }), (0, bU.jsx)(us, {
                  on: wx.guide,
                  label: sx(`${Ia}rxGuide`),
                  toggle: () => {
                    zx.toggleGuide()
                  }
                }), cx.baf2BatCanFill && (0, bU.jsx)(Zb.p, {
                  disabled: !RF("battery", cx.baf2BatNeed) || wx.busy.has("fill"),
                  onClick: () => {
                    zx.tap("fill", (() => {
                      dx("fill")
                    }))
                  },
                  children: sx(`${Ia}rxFill`)
                })]
              }), (0, bU.jsx)(la, {
                need: cx.baf2BatNeed,
                kind: "battery",
                explain: Ix
              })]
            })]
          })]
        })
      })
    }
    const va = "buildAFactory2Game:",
      da = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Ya(xx, px) {
      return xx === BF ? null : px ? "#4a4440" : xx < XF ? da[xx - eF] : xx === XF ? "#3fd0f0" : xx === yF ? "#2c3e4c" : "#55585e"
    }

    function qa(xx) {
      let {
        inner: px,
        looks: gx,
        layer: Zx,
        setLayer: Px,
        glow: Ux,
        melted: bx,
        explain: Fx
      } = xx;
      const {
        t: fx
      } = (0, aP.D)(), [zx, kx, sx] = px, ax = Math.max(0, Math.min(kx - 1, Zx)), wx = [];
      for (let lx = 0; lx < sx; lx++)
        for (let xx = 0; xx < zx; xx++) {
          var Nx;
          const px = null !== (Nx = gx[(ax * sx + lx) * zx + xx]) && void 0 !== Nx ? Nx : BF,
            Zx = Ya(px, bx),
            Px = px >= eF && px < XF;
          wx.push(null === Zx ? (0, bU.jsx)("circle", {
            cx: xx + .5,
            cy: lx + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${xx},${lx}`) : (0, bU.jsx)("rect", {
            x: xx + .06,
            y: lx + .06,
            width: .88,
            height: .88,
            fill: Zx,
            opacity: Px && !bx ? .5 + .5 * Ux : 1,
            onClick: xx => {
              xx.stopPropagation();
              const gx = fa(px);
              Fx(gx.key, gx.params)
            }
          }, `${xx},${lx}`))
        }
      return (0, bU.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, bU.jsx)("svg", {
          className: fP()("Baf2RxMapGrid", {
            Melted: bx
          }),
          viewBox: `0 0 ${Math.max(1,zx)} ${Math.max(1,sx)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": fx(`${va}rxWhy_core`),
          onClick: () => {
            Fx(`${va}rxWhy_core`, {})
          },
          children: wx
        }), kx > 1 && (0, bU.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, bU.jsx)("button", {
            type: "button",
            "aria-label": fx(`${va}rxLayerDown`),
            disabled: ax <= 0,
            onClick: () => {
              Px(ax - 1)
            },
            children: "\u25bc"
          }), (0, bU.jsxs)("span", {
            children: [(0, bU.jsx)("span", {
              className: "HideNarrow",
              children: fx(`${va}rxLayer`, {
                n: String(ax + 1),
                of: String(kx)
              })
            }), (0, bU.jsx)("span", {
              className: "ShowNarrow",
              children: fx(`${va}rxLayerShort`, {
                n: String(ax + 1),
                of: String(kx)
              })
            })]
          }), (0, bU.jsx)("button", {
            type: "button",
            "aria-label": fx(`${va}rxLayerUp`),
            disabled: ax >= kx - 1,
            onClick: () => {
              Px(ax + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ha = "buildAFactory2Game:",
      na = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: YF,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: uF,
        kind: "red"
      }],
      oa = [50, YF, 100];

    function La(xx) {
      let {
        stats: px,
        t: gx,
        explain: Zx
      } = xx;
      const Px = QF(px),
        Ux = Math.max(1, px.fuelHeat, px.cooling, px.size),
        bx = [
          ["fuel", `${ha}rxBarRods`, px.fuelHeat],
          ["cooling", `${ha}rxBarCooling`, px.cooling],
          ["size", `${ha}rxBarSize`, px.size]
        ];
      return (0, bU.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Zx(`${ha}rxWhy_bars`)
        },
        children: [(0, bU.jsx)("span", {
          className: "Baf2RxMostLine",
          children: gx(`${ha}rxMost`, {
            amount: Uf(Math.min(px.fuelHeat, px.cooling, px.size))
          })
        }), (0, bU.jsx)("span", {
          className: "Baf2RxMostBars",
          children: bx.map((xx => {
            let [px, Zx, bx] = xx;
            return (0, bU.jsxs)("span", {
              className: fP()("Baf2RxMostBar", px, {
                Low: px === Px
              }),
              children: [(0, bU.jsx)("small", {
                children: gx(Zx)
              }), (0, bU.jsx)("i", {
                children: (0, bU.jsx)("b", {
                  style: {
                    width: 100 * bx / Ux + "%"
                  }
                })
              })]
            }, px)
          }))
        })]
      })
    }

    function Ta(xx) {
      var px;
      let {
        view: gx,
        heat: Px,
        settle: Ux,
        settleLine: bx,
        settleBad: Fx,
        explain: fx
      } = xx;
      const {
        t: zx
      } = (0, aP.D)(), {
        status: kx
      } = gx, sx = kx.baf2RxAt.join(","), [ax, wx] = (0, Zx.useState)((() => Fa(gx.inner)));
      (0, Zx.useEffect)((() => {
        wx(Fa(gx.inner))
      }), [sx, gx.inner[1]]);
      const Nx = null !== (px = gx.plan) && void 0 !== px ? px : rF(kx),
        lx = gx.plan ? gx.plan.powerPerUnit : kx.baf2RxStats[8],
        Ix = null === Px ? null : "alarm" === (cx = SF(kx)) ? "red" : "hot" === cx ? "hot" : "warm" === cx ? "warm" : "cold";
      var cx;
      const vx = !kx.baf2RxFormed && function(xx, px) {
          return 0 !== (xx.baf2RxFlags & px)
        }(kx, Jx),
        dx = kx.baf2RxDamage,
        Yx = kx.baf2RxDamageTrend;
      return (0, bU.jsxs)("div", {
        className: fP()("Baf2RxCore", null !== Ix && void 0 !== Ix ? Ix : "plan"),
        children: [(0, bU.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, bU.jsx)(qa, {
            inner: gx.inner,
            looks: gx.looks,
            layer: ax,
            setLayer: wx,
            glow: kx.baf2RxFormed ? kx.baf2RxThrottle / 100 : 1,
            melted: vx,
            explain: fx
          }), (0, bU.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              fx(`${ha}rxWhy_heat`)
            },
            children: [null !== Px ? (0, bU.jsxs)(bU.Fragment, {
              children: [(0, bU.jsx)("b", {
                children: zx(`${ha}rxHeatPct`, {
                  pct: String(Px)
                })
              }), (0, bU.jsx)("span", {
                className: fP()("Baf2RxBand", Ix),
                children: zx(`${ha}rxBand_${Ix}`)
              })]
            }) : (0, bU.jsx)("b", {
              children: zx(`${ha}rxHeat`)
            }), null !== bx && (0, bU.jsx)("span", {
              className: fP()("Baf2RxSettle", {
                Bad: Fx
              }),
              children: bx
            }), dx >= 1 && (0, bU.jsxs)("span", {
              className: fP()("Baf2RxDamage", Yx),
              children: [zx(`${ha}rxDamageLine`, {
                pct: String(dx)
              }), " \xb7 ", zx(`${ha}rxDamage_${Yx}`), (0, bU.jsx)("i", {
                children: (0, bU.jsx)("b", {
                  style: {
                    width: `${Math.min(100,dx)}%`
                  }
                })
              })]
            })]
          }), (0, bU.jsx)(Ts, {
            max: uF,
            bands: na,
            ticks: oa,
            now: Px,
            settle: Ux,
            settleTone: Fx ? "bad" : null,
            onExplain: () => {
              fx(`${ha}rxWhy_heat`)
            }
          })]
        }), (0, bU.jsx)(La, {
          stats: Nx,
          t: zx,
          explain: fx
        }), lx > 0 && (0, bU.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            fx(`${ha}rxWhy_perPellet`)
          },
          children: zx(`${ha}rxPerPellet`, {
            amount: Uf(lx)
          })
        })]
      })
    }

    function Ca(xx, px) {
      var gx;
      if (!xx.baf2RxStore) return {
        note: px(`${ha}rxUpTo`, {
          amount: Uf(xx.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Zx, Px] = xx.baf2RxStore, Ux = Px > 0 ? Zx / Px : 0, bx = String(Math.floor(100 * Ux)), Fx = null !== (gx = xx.baf2RxStoreNetPerS) && void 0 !== gx ? gx : 0, fx = function(xx) {
        var px, gx;
        const [Zx, Px] = null !== (px = xx.baf2RxStore) && void 0 !== px ? px : [0, 0], Ux = null !== (gx = xx.baf2RxStoreNetPerS) && void 0 !== gx ? gx : 0;
        return Px > 0 && Zx >= Px - 1 ? "running" === xx.baf2RxState ? `${is}rxStoreFull` : `${is}rxStoreFullOnly` : Ux > .05 ? `${is}rxStoreLine` : Ux < -.05 ? "running" === xx.baf2RxState ? `${is}rxStoreUsesMore` : `${is}rxStoreDraining` : `${is}rxStorePct`
      }(xx);
      return {
        note: px(fx, fx === `${ha}rxStoreLine` ? {
          pct: bx,
          time: PU(px, (Px - Zx) / Fx)
        } : {
          pct: bx
        }),
        share: Ux
      }
    }

    function Ha(xx) {
      let {
        view: px,
        explain: gx,
        preview: Zx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), {
        status: Ux
      } = px, bx = LF(CF(...px.dims)), Fx = pa(Ux), fx = Math.min(Math.round(Ux.baf2RxFuel), bx.fuel), zx = "running" === Ux.baf2RxState, kx = zx ? ga(Ux.baf2RxOut, Ux.baf2RxMaxNow) : 0, sx = function(xx, px, gx) {
        const Zx = Rs(xx),
          Px = "cryo" === Zx.Jw,
          Ux = gx ? gx.coolantSecs : Zx.pct >= 100 && xx.baf2RxOut >= 1 ? xa(xx, xx.baf2RxThrottle).coolantSecs : null;
        let bx, Fx = !1;
        if (Zx.pct < 100) {
          const gx = 1 === Zx.makersShort,
            Ux = !Px && xx.baf2RxCryoOpen ? "OrCryo" : "";
          bx = Zx.makersShort > 0 ? px(Px ? `${ha}rxCryoAddMixer${gx?"":"s"}` : `${ha}rxWaterAddCondenser${gx?"":"s"}${Ux}`, {
            count: String(Zx.makersShort)
          }) : px(`${ha}rxWaterNeeds`, {
            rate: Gs(Zx.needPerS)
          })
        } else if (null !== Ux) bx = px(`${ha}rxWaterRunsOut`, {
          time: PU(px, Ux)
        });
        else if (Zx.waterBeside > 0) bx = px(`${ha}rxCryoPlusWater`, {
          rate: Gs(Zx.waterBeside)
        });
        else {
          const xx = function(xx) {
            return xx.inPerS <= 0 ? "rxWaterNoSupply" : xx.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Zx);
          Fx = "rxWaterNoSupply" === xx, bx = px(`${ha}${xx}`, {
            amount: Uf(Zx.stored)
          })
        }
        return {
          kind: Px ? "Cryo" : "Water",
          label: px(Px ? `${ha}rxCryo` : `${ha}rxWater`),
          number: `${Gs(Zx.usePerS)}/s`,
          preview: gx ? `${Gs(gx.coolPerS)}/s` : null,
          note: bx,
          tone: "noWater" === xx.baf2RxState ? "danger" : Fx ? "warn" : (fx = Zx.pct, zx = Ux, fx < 100 ? "danger" : null === zx ? null : zx < 300 ? "danger" : "warn"),
          share: Zx.pct / 100,
          why: Px ? `${ha}rxWhy_cryo` : `${ha}rxWhy_water`,
          short: Zx.pct < 100
        };
        var fx, zx
      }(Ux, Px, Zx), ax = AF(Ux, bx.waste, Fx), wx = Ca(Ux, Px), Nx = xa(Ux, Ux.baf2RxTarget), lx = zx && Math.abs(Nx.settle - Ux.baf2RxHeat) >= 3, Ix = Zx ? Zx.pelletsPerMin / 60 : null;
      return (0, bU.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, bU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, bU.jsx)(os, {
            kind: "Fuel",
            label: Px(`${ha}rxFuel`),
            number: String(fx),
            preview: null !== Ix && Ix > 0 && Ux.baf2RxFuel > 0 ? PU(Px, Ux.baf2RxFuel / Ix) : null,
            note: Ux.baf2RxFuel <= 0 ? Px(`${ha}rxFuelEmpty`) : Fx > 0 ? Px(`${ha}rxFuelLeft`, {
              time: PU(Px, Ux.baf2RxFuel / Fx)
            }) : Px(1 === fx ? `${ha}rxFuelPellet` : `${ha}rxFuelPellets`),
            tone: "noFuel" === Ux.baf2RxState ? "danger" : Ux.baf2RxFuel < 2 ? "warn" : null,
            share: Ux.baf2RxFuel / bx.fuel,
            onExplain: () => {
              gx(`${ha}rxWhy_fuel`)
            }
          }), (0, bU.jsx)(os, {
            kind: sx.kind,
            label: sx.label,
            number: sx.number,
            preview: sx.preview,
            note: sx.note,
            tone: sx.tone,
            share: sx.share,
            onExplain: () => {
              gx(sx.why)
            }
          })]
        }), (0, bU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, bU.jsx)(Ls, {
            kind: "Fuel",
            step: kx,
            short: "noFuel" === Ux.baf2RxState
          }), (0, bU.jsx)(Ls, {
            kind: sx.kind,
            step: kx,
            short: sx.short || "noWater" === Ux.baf2RxState
          })]
        }), (0, bU.jsx)(Ta, {
          view: px,
          heat: Ux.baf2RxHeat,
          settle: Math.min(uF, Nx.settle),
          settleLine: lx ? Px(`${ha}rxHeatSettles`, {
            pct: String(Math.round(Nx.settle)),
            time: PU(Px, Nx.settleS)
          }) : null,
          settleBad: Nx.settle > 100,
          explain: gx
        }), (0, bU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, bU.jsx)(Ls, {
            kind: "Power",
            step: kx
          }), (0, bU.jsx)(Ls, {
            kind: "Waste",
            step: zx && Ux.baf2RxFuel - Ux.baf2RxPu > 0 ? kx : 0,
            short: ax.full
          })]
        }), (0, bU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, bU.jsx)(os, {
            kind: "Power",
            label: Px(`${ha}rxPowerOut`),
            number: `\u26a1 ${Uf(Ux.baf2RxOut)}/s`,
            preview: Zx ? Uf(Zx.out) : null,
            note: wx.note,
            share: wx.share,
            onExplain: () => {
              gx(`${ha}rxWhy_power`)
            }
          }), (0, bU.jsx)(os, {
            kind: "Waste",
            label: Px(`${ha}rxWaste`),
            number: `${Math.floor(Ux.baf2RxWaste)}/${bx.waste}`,
            note: ax.full ? Px(`${ha}rxWasteFull`) : null !== ax.fullInS ? Px(`${ha}rxWasteFullIn`, {
              time: PU(Px, ax.fullInS)
            }) : Px(`${ha}rxWasteSpent`),
            tone: "wasteFull" === Ux.baf2RxState ? "danger" : ax.full ? "warn" : null,
            share: Ux.baf2RxWaste / bx.waste,
            onExplain: () => {
              gx(`${ha}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Ba(xx) {
      let {
        view: px,
        explain: gx
      } = xx;
      const {
        t: Zx
      } = (0, aP.D)(), Px = px.plan;
      if (!Px) return null;
      const Ux = Px.fuelHeat <= 0 ? null : Px.cooling > 0 ? Math.min(uF, 100 * Px.fuelHeat / Px.cooling) : uF,
        bx = Zx(`${ha}rxPlanAtFull`);
      return (0, bU.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, bU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, bU.jsx)(os, {
            kind: "Fuel",
            label: Zx(`${ha}rxFuel`),
            number: Zx(`${ha}rxPlanPerMin`, {
              amount: bf(Px.pelletsPerMin)
            }),
            note: Zx(`${ha}rxPlanPellets`),
            onExplain: () => {
              gx(`${ha}rxWhy_fuel`)
            }
          }), (0, bU.jsx)(os, {
            kind: "Water",
            label: Zx(`${ha}rxWater`),
            number: `${Gs(Px.waterPerS)}/s`,
            note: px.status.baf2RxCryoOpen && Px.waterPerS > 0 ? Zx(`${ha}rxPlanOrCryo`, {
              rate: Gs(VF(Px, Up.g) * Up.n)
            }) : bx,
            onExplain: () => {
              gx(`${ha}rxWhy_water`)
            }
          })]
        }), (0, bU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, bU.jsx)(Ls, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, bU.jsx)(Ls, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, bU.jsx)(Ta, {
          view: px,
          heat: null,
          settle: Ux,
          settleLine: null === Ux ? null : Zx(`${ha}rxPlanHeat`, {
            pct: String(Math.round(Ux))
          }),
          settleBad: null !== Ux && Ux > 100,
          explain: gx
        }), (0, bU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, bU.jsx)(Ls, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, bU.jsx)(Ls, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, bU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, bU.jsx)(os, {
            kind: "Power",
            label: Zx(`${ha}rxPowerOut`),
            number: `\u26a1 ${Uf(Px.max)}/s`,
            note: bx,
            onExplain: () => {
              gx(`${ha}rxWhy_power`)
            }
          }), (0, bU.jsx)(os, {
            kind: "Waste",
            label: Zx(`${ha}rxWaste`),
            number: Zx(`${ha}rxPlanPerMin`, {
              amount: bf(Px.pelletsPerMin)
            }),
            note: Zx(`${ha}rxWasteSpent`),
            onExplain: () => {
              gx(`${ha}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const ea = "buildAFactory2Game:";

    function Xa(xx, px) {
      return 0 !== (xx.baf2RxFlags & px)
    }

    function ya(xx) {
      var px, gx;
      let {
        store: Px,
        close: Ux
      } = xx;
      const {
        t: bx
      } = (0, aP.D)(), Fx = Os(Px), {
        explained: fx,
        hinting: zx,
        explain: kx,
        explainOnce: sx
      } = Cs("baf2RxExplained"), ax = (0, Zx.useCallback)(((xx, px) => {
        kx(bx(xx, px))
      }), [kx, bx]), wx = (0, Zx.useCallback)(((xx, px) => {
        sx(xx, bx(xx, px))
      }), [sx, bx]), [Nx, lx] = (0, Zx.useState)(!1), [Ix, cx] = (0, Zx.useState)(!1), vx = null === Fx || void 0 === Fx ? void 0 : Fx.status, dx = null === vx || void 0 === vx ? void 0 : vx.baf2RxAt.join(","), Yx = !0 === (null === vx || void 0 === vx ? void 0 : vx.baf2RxFormed);
      (0, Zx.useEffect)((() => {
        cx(!1), lx(!1)
      }), [dx, Yx]), (0, Zx.useEffect)((() => () => {
        Px.closed()
      }), [Px]);
      const qx = void 0 !== vx && Xa(vx, Wx),
        hx = vx ? Yx ? SF(vx) : null !== Fx && void 0 !== Fx && Fx.plan ? function(xx, px) {
          if (xx <= 0) return "off";
          if (px <= 0) return "alarm";
          const gx = 100 * xx / px;
          return gx < 50 ? "calm" : gx < KF ? "warm" : gx <= 100 ? "hot" : "alarm"
        }(Fx.plan.fuelHeat, Fx.plan.cooling) : "off" : "off",
        nx = vx ? iF(vx) : null,
        ox = Fx ? Yx ? Ua(Fx.status) : function(xx) {
          var px, gx;
          const {
            status: Zx
          } = xx;
          return ba({
            left: Zx.baf2RxNeed.reduce(((xx, px) => {
              let [, gx] = px;
              return xx + gx
            }), 0),
            bad: Zx.baf2RxBad,
            rods: null !== (px = null === (gx = xx.plan) || void 0 === gx ? void 0 : gx.rods) && void 0 !== px ? px : 0,
            canFill: Xa(Zx, Qx),
            melted: Xa(Zx, Jx),
            idle: xx.looks.reduce(((xx, px) => xx + (px === yF ? 1 : 0)), 0)
          })
        }(Fx) : null,
        Lx = zx && null !== ox && ("ok" === ox.tone || "info" === ox.tone),
        Tx = vx ? function(xx) {
          const px = 0 !== (xx.baf2RxFlags & yx),
            gx = xx.baf2RxHeat < hF;
          return 0 !== (xx.baf2RxFlags & Jx) || gx && (px || !xx.baf2RxFormed) ? null : xx.baf2RxFormed && !px ? {
            key: `${GF}rxApartScram`,
            params: {}
          } : {
            key: `${GF}rxApartCooling`,
            params: {
              pct: String(hF)
            }
          }
        }(vx) : null,
        [Cx, Hx, Bx] = null !== (px = null === Fx || void 0 === Fx ? void 0 : Fx.dims) && void 0 !== px ? px : [0, 0, 0],
        ex = `${Cx}\xd7${Hx}\xd7${Bx}`;
      return (0, bU.jsx)(gb.b, {
        close: Ux,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, bU.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, bU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, bU.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, bU.jsx)(Ms, {
                mood: hx
              }), (0, bU.jsxs)("div", {
                children: [(0, bU.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: bx(`${ea}rxTitle`)
                }), Fx && (0, bU.jsxs)("p", {
                  className: fP()("Baf2RxSubtitle", Yx && (null === nx || void 0 === nx ? void 0 : nx.tone)),
                  children: [Yx && !qx ? (0, bU.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": bx(`${ea}rxChangeSize`),
                    onClick: () => {
                      if (!vx) return;
                      const xx = Xa(vx, yx);
                      var px;
                      (px = {
                        scram: xx,
                        heat: vx.baf2RxHeat
                      }).scram && px.heat < hF ? lx(!0) : ax(xx ? `${ea}rxResizeCooling` : `${ea}rxResizeHot`, {
                        pct: String(hF)
                      })
                    },
                    children: [ex, " \u270e"]
                  }) : ex, " \xb7 ", bx(Yx ? null !== (gx = null === nx || void 0 === nx ? void 0 : nx.label) && void 0 !== gx ? gx : `${ea}rxState_running` : `${ea}rxSubPlanShort`)]
                })]
              })]
            }), (0, bU.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Fx && !qx && (0, bU.jsx)(Vs, {
                kind: "reactor",
                busy: Fx.busy.has("apart"),
                whyNot: Tx ? () => {
                  ax(Tx.key, Tx.params)
                } : null,
                apart: () => {
                  Px.tap("apart", (() => {
                    Px.send("apart")
                  }))
                }
              }), (0, bU.jsx)(Zb.m, {
                onClick: Ux
              })]
            })]
          }), Fx && ox && (0, bU.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Yx ? (0, bU.jsx)(Ha, {
              view: Fx,
              explain: ax,
              preview: As(Fx.status)
            }) : (0, bU.jsx)(Ba, {
              view: Fx,
              explain: ax
            }), (0, bU.jsx)(Hs, {
              text: Lx ? `${Za(bx,ox)} ${bx(`${ea}rxTapHint`)}` : Za(bx, ox),
              tone: ox.tone,
              explained: fx
            }), qx ? (0, bU.jsxs)(bU.Fragment, {
              children: [(0, bU.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: bx(`${ea}rxNotYours`)
              }), (0, bU.jsx)(Qs, {
                status: Fx.status,
                store: Px,
                readOnly: !0
              })]
            }) : Yx && !Ix ? (0, bU.jsxs)(bU.Fragment, {
              children: [(0, bU.jsx)(wa, {
                view: Fx,
                store: Px,
                explain: ax,
                explainOnce: wx
              }), void 0 !== Fx.status.baf2RxLayout && Xs(Fx.status) && (0, bU.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, bU.jsx)(Qs, {
                  status: Fx.status,
                  store: Px,
                  readOnly: !1,
                  bare: !0
                }), (0, bU.jsx)(Ds, {
                  status: Fx.status,
                  store: Px,
                  busy: Fx.busy.has("fill")
                })]
              })]
            }) : (0, bU.jsxs)(bU.Fragment, {
              children: [(0, bU.jsx)(Na, {
                view: Fx,
                store: Px,
                keepSize: Yx ? () => {
                  cx(!1)
                } : void 0
              }), EF(Fx.dims, Fx.status.baf2RxDims) && (0, bU.jsx)(la, {
                need: Fx.status.baf2RxNeed,
                explain: ax
              }), (0, bU.jsx)(Qs, {
                status: Fx.status,
                store: Px,
                readOnly: !1
              })]
            }), Nx && (0, bU.jsx)(ts, {
              id: "baf2ResizeTitle",
              title: `${ea}rxResizeConfirmTitle`,
              body: `${ea}rxResizeConfirmBody`,
              yes: `${ea}rxChangeSize`,
              cancel: () => {
                lx(!1)
              },
              confirm: () => {
                lx(!1), cx(!0)
              }
            })]
          })]
        })
      })
    }
    class Da {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(xx) {
        this.view = xx;
        for (const px of this.listeners) px()
      }
      get() {
        return this.view
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function Ja(xx) {
      let {
        requests: px,
        store: gx,
        power: Px,
        water: Ux,
        reactor: bx,
        battery: Fx,
        collider: fx,
        terminal: zx,
        quests: kx,
        tutorial: sx,
        close: ax,
        leave: wx,
        askIslands: Nx,
        showCore: lx,
        openSocial: Ix
      } = xx;
      const {
        userContext: cx
      } = (0, zF.c)(), vx = fF.featureFlags.useSocialFeatures && cx.isLoggedIn(), [dx, Yx] = (0, Zx.useState)((() => gx.get()));
      (0, Zx.useEffect)((() => gx.subscribe((() => {
        Yx(gx.get())
      }))), [gx]);
      const qx = "islands" === (null === dx || void 0 === dx ? void 0 : dx.kind) ? dx.backToCore : void 0;
      return (0, bU.jsxs)(Sb, {
        requests: px,
        children: ["core" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(Sk, {
          view: dx.core,
          close: ax,
          askIslands: Nx
        }), "dropMap" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(mk, {
          message: dx.dropMap,
          quests: kx,
          close: ax,
          leave: wx
        }), "islands" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(as, {
          message: dx.islands,
          arrivedAtMs: dx.arrivedAtMs,
          close: qx ? () => {
            lx(qx)
          } : ax,
          leave: wx,
          openSocial: vx ? Ix : null
        }), "quests" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(fk, {
          store: kx,
          tutorial: sx,
          close: ax
        }), "transfer" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(Bz, {
          message: dx.transfer,
          arrivedAtMs: dx.arrivedAtMs,
          close: ax,
          leave: wx
        }), "power" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(sb, {
          store: Px,
          close: ax
        }), "water" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(Gb, {
          store: Ux,
          close: ax
        }), "reactor" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(ya, {
          store: bx,
          close: ax
        }), "battery" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(ca, {
          store: Fx,
          close: ax
        }), "collider" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(Sf, {
          store: fx,
          close: ax
        }), "terminal" === (null === dx || void 0 === dx ? void 0 : dx.kind) && (0, bU.jsx)(ns, {
          store: zx,
          close: ax,
          send: xx => {
            px.send(bp, xx)
          }
        })]
      })
    }
    var Qa = gx(42150);

    function Ka(xx, px) {
      return xx.distSq - px.distSq
    }
    class Wa {
      constructor() {
        this.list = [], this.pool = []
      }
      add(xx, px, gx, Zx) {
        let Px = this.pool[this.list.length];
        Px || (Px = {
          x: 0,
          y: 0,
          distSq: 0,
          element: px,
          liftRem: gx,
          dot: Zx
        }, this.pool.push(Px)), Px.x = xx.x, Px.y = xx.y, Px.distSq = xx.distSq, Px.element = px, Px.liftRem = gx, Px.dot = Zx, this.list.push(Px)
      }
    }
    class ta {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = xx, this.sizes = new WeakMap, this.observer = new ResizeObserver((xx => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const px of xx) {
            const xx = px.borderBoxSize[0];
            "dot" !== px.target.dataset.crowded && 0 !== xx.inlineSize && 0 !== xx.blockSize && this.sizes.set(px.target, {
              width: xx.inlineSize,
              height: xx.blockSize
            })
          }
        })), this.remPx = 16, this.gs = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.wq = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.wq)
      }
      observe(xx) {
        this.observer.observe(xx)
      }
      unobserve(xx) {
        this.observer.unobserve(xx)
      }
      run(xx) {
        const px = xx.list;
        px.sort(Ka);
        const gx = this.pxPerVw,
          Zx = this.pxPerVh;
        this.gs.length = 0, this.hud && this.gs.push(...this.hud.boxes(performance.now()));
        for (const Ux of px) {
          var Px;
          const xx = this.sizes.get(Ux.element);
          let px = "no";
          if (xx && xx.width > 0) {
            const Px = Ux.x * gx,
              bx = Ux.y * Zx - Ux.liftRem * this.remPx;
            this.fit(Px, bx, xx.width, xx.height) || (px = Ux.dot && this.fit(Px, bx, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Px = Ux.element.dataset.crowded) && void 0 !== Px ? Px : "no") !== px && ("no" === px ? delete Ux.element.dataset.crowded : Ux.element.dataset.crowded = px), "hidden" !== px && (0, Qa.c)(Ux.element, Ux.x, Ux.y)
        }
        px.length = 0
      }
      fit(xx, px, gx, Zx) {
        const Px = xx - gx / 2,
          Ux = xx + gx / 2,
          bx = px - Zx,
          Fx = this.gs;
        for (let fx = 0; fx < Fx.length; fx += 4)
          if (Px < Fx[fx + 1] - 2 && Ux > Fx[fx] + 2 && bx < Fx[fx + 3] - 2 && px > Fx[fx + 2] + 2) return !1;
        return Fx.push(Px, Ux, bx, px), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.wq)
      }
    }
    const Oa = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Va {
      constructor() {
        this.cards = Oa.map((xx => document.getElementsByClassName(xx))), this.watched = Oa.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(xx) {
        xx - this.refreshedAt > 1e3 && (this.refreshedAt = xx, this.stale = !0);
        for (let gx = 0; gx < this.cards.length; gx++) {
          var px;
          const xx = null !== (px = this.cards[gx][0]) && void 0 !== px ? px : null;
          xx !== this.watched[gx] && this.watch(gx, xx)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let xx = 0; xx < this.watched.length; xx++) this.watch(xx, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const xx = this.list;
        xx.length = 0;
        for (const px of this.watched) {
          if (!px || px.closest(".NoRoom")) continue;
          const gx = px.getBoundingClientRect();
          let Zx = gx.top,
            Px = gx.bottom;
          if (px === this.watched[0] && this.hud) {
            const xx = this.hud.getBoundingClientRect();
            Zx = Math.max(Zx, xx.top), Px = Math.min(Px, xx.bottom)
          }
          gx.width > 0 && Px > Zx && xx.push(gx.left, gx.right, Zx, Px)
        }
      }
      watch(xx, px) {
        const gx = this.watched[xx];
        var Zx, Px;
        (gx && this.sizes.unobserve(gx), this.watched[xx] = px, this.stale = !0, px && this.sizes.observe(px), 0 === xx) && (null === (Zx = this.hud) || void 0 === Zx || Zx.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Px = null === px || void 0 === px ? void 0 : px.closest(".Baf2QuestHud")) && void 0 !== Px ? Px : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Ma = gx(42157);
    class Ga {
      constructor(xx) {
        this.onElement = xx, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(xx) {
        const px = [];
        for (let gx = 0; gx + 4 < xx.length; gx += 5) {
          const Zx = [xx[gx], xx[gx + 1], xx[gx + 2]];
          px.push({
            key: Zx.join(","),
            pos: Zx,
            status: uZ[xx[gx + 3]],
            kind: cp[xx[gx + 4]]
          })
        }
        this.markers = px, this.keys = new Set(px.map((xx => {
          let {
            key: px
          } = xx;
          return px
        }))), this.notify()
      }
      covers(xx) {
        return this.keys.has(xx)
      }
      get() {
        return this.markers
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      bind(xx) {
        let px = this.refs.get(xx);
        return px || (px = px => {
          const gx = this.elements.get(xx);
          var Zx, Px;
          gx && (null === (Zx = this.onElement) || void 0 === Zx || Zx.call(this, gx, !1));
          px ? (this.elements.set(xx, px), null === (Px = this.onElement) || void 0 === Px || Px.call(this, px, !0)) : (this.elements.delete(xx), this.refs.delete(xx))
        }, this.refs.set(xx, px)), px
      }
      onAfterRender(xx, px, gx) {
        for (const Zx of this.markers) {
          const Px = this.elements.get(Zx.key);
          if (!Px) continue;
          const Ux = (0, Ma.b)(Px, xx, px, Zx.pos, 1.05, 24);
          Ux && gx.add(Ux, Px, .45, !0)
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    }
    const Sa = {
      noFuel: "Coal",
      outputFull: "Chest",
      noDeposit: "Iron Deposit",
      noPower: "Generator",
      noTree: "Maple Log",
      noSky: "Sky Tap",
      noCrops: "Wheat Seeds",
      noWater: "Fluid Tank",
      noOutlet: "Fluid Pipe"
    };
    const ua = (0, Zx.memo)((function(xx) {
        let {
          status: px,
          kind: gx,
          bindRef: Zx
        } = xx;
        const {
          t: Px
        } = (0, aP.D)(), Ux = function(xx, px) {
          var gx;
          if ("noFuel" === xx) {
            var Zx, Px;
            const xx = null === (Zx = np[px]) || void 0 === Zx || null === (Px = Zx.fuels) || void 0 === Px ? void 0 : Px.find((xx => rp.includes(xx)));
            return null !== xx && void 0 !== xx ? xx : Sa.noFuel
          }
          return void 0 !== (null === (gx = np[px]) || void 0 === gx ? void 0 : gx.cryoMade) ? "noOutlet" === xx ? "Fluid Pipe" : "noInput" === xx ? "Biomass" : Sa[xx] : Sa[xx]
        }(px, gx);
        return (0, bU.jsxs)("div", {
          className: fP()("Baf2StallMarker", px),
          ref: Zx,
          hidden: !0,
          children: [Ux && (0, bU.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, bU.jsx)(NP.d, {
              itemName: Ux,
              amount: 0
            })
          }), (0, bU.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === px ? "?" : "!"
          }), (0, bU.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Px(`buildAFactory2Game:stallTag_${px}`)
          })]
        })
      })),
      ia = (0, Zx.memo)((function(xx) {
        let {
          controller: px
        } = xx;
        const [gx, Px] = (0, Zx.useState)((() => px.get()));
        return (0, Zx.useEffect)((() => (Px(px.get()), px.subscribe((() => {
          Px(px.get())
        })))), [px]), (0, bU.jsx)("div", {
          className: "Baf2StallMarkers",
          children: gx.map((xx => (0, bU.jsx)(ua, {
            status: xx.status,
            kind: xx.kind,
            bindRef: px.bind(xx.key)
          }, xx.key)))
        })
      })),
      ra = bg.n + 150;
    class ma {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(xx, px) {
        const gx = px - xx;
        null === this.offset || gx < this.offset ? this.offset = gx : this.offset = Math.min(gx, this.offset + .02 * (px - this.sampledAt)), this.sampledAt = px
      }
      toLocal(xx) {
        var px;
        return xx + (null !== (px = this.offset) && void 0 !== px ? px : 0) + ra
      }
    }
    var Ea = gx(42160);
    const ja = 15 * Math.PI / 180,
      Ra = Math.SQRT2,
      Aa = [4, 2];

    function xw(xx, px) {
      const gx = [1 / 0, 1 / 0, 1 / 0],
        Zx = [-1 / 0, -1 / 0, -1 / 0];
      for (const fx of xx)
        for (let xx = 0; xx < 3; xx++) gx[xx] = Math.min(gx[xx], fx[xx]), Zx[xx] = Math.max(Zx[xx], fx[xx]);
      const Px = (gx[0] + Zx[0]) / 2,
        Ux = (gx[1] + Zx[1]) / 2,
        bx = (gx[2] + Zx[2]) / 2;
      let Fx = 0;
      for (const fx of xx) Fx = Math.max(Fx, Math.hypot(fx[0] - Px, fx[1] - Ux, fx[2] - bx));
      return {
        x: Px,
        y: Ux,
        z: bx,
        r: Fx + px
      }
    }

    function pw(xx, px, gx) {
      const Zx = px.x - xx.x,
        Px = px.y - xx.y,
        Ux = px.z - xx.z,
        bx = Math.sqrt(Zx * Zx + Px * Px + Ux * Ux);
      if (bx <= px.r + 8) return 1;
      const Fx = px.r / bx,
        fx = Math.sqrt(1 - Fx * Fx),
        zx = fx < -xx.cosHalf,
        kx = (Zx * xx.dx + Px * xx.dy + Ux * xx.dz) / bx;
      if (!zx && kx < xx.cosHalf * fx - xx.sinHalf * Fx) return 0;
      const sx = gx * Ra * xx.frameMs * xx.pxPerBlock / (bx - px.r);
      for (let ax = 0; ax < Aa.length; ax++)
        if (sx * Aa[ax] <= 1) return Aa[ax];
      return 1
    }

    function gw(xx, px) {
      return {
        name: xx,
        at: px,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Zw = [0, 0, 0];

    function Pw(xx, px, gx) {
      let [, Zx, Px, Ux, bx, Fx] = px;
      const fx = bg.g * (null !== bx && void 0 !== bx ? bx : 1),
        zx = [];
      for (let wx = 0; wx < Zx.length; wx += 3) zx.push([Zx[wx] + .5, Zx[wx + 1] + .65, Zx[wx + 2] + .5]);
      const kx = [];
      for (let wx = 0; wx < zx.length - 1; wx++) {
        const [xx, px] = [zx[wx], zx[wx + 1]];
        kx.push([(xx[0] + px[0]) / 2, (xx[1] + px[1]) / 2, (xx[2] + px[2]) / 2])
      }
      const sx = zx.slice(1, -1),
        ax = new Uint8Array(sx.length);
      for (const wx of null !== Fx && void 0 !== Fx ? Fx : []) ax[wx >> 1] |= 1 & wx ? 2 : 1;
      return {
        island: xx,
        length: sx.length,
        loop: Ux,
        cellsPerMs: fx,
        edges: kx,
        NI: sx,
        bounds: xw([...kx, ...sx], .3),
        changed: !0,
        culled: !1,
        hide: ax,
        items: Px.map((xx => {
          let [px, Zx] = xx;
          return gw(px, (0, bg.H)(px, Zx, gx, fx).at)
        }))
      }
    }

    function Uw(xx, px) {
      const {
        items: gx
      } = xx;
      if (0 === gx.length) return;
      const Zx = xx.length / xx.cellsPerMs,
        Px = Math.floor((px - gx[0].at) / Zx) - 1;
      if (Px > 0)
        for (const Ux of gx) Ux.at += Px * Zx
    }

    function bw(xx, px) {
      const gx = Math.min(Math.floor(px), xx.length - 1),
        Zx = xx.hide[gx];
      return 0 !== Zx && 0 !== (Zx & (px - gx < .5 ? 1 : 2))
    }

    function Fw(xx, px) {
      const gx = Math.min(Math.floor(px), xx.length - 1),
        Zx = px - gx,
        Px = Zx < .5,
        Ux = Px ? xx.edges[gx] : xx.NI[gx],
        bx = Px ? xx.NI[gx] : xx.edges[gx + 1],
        Fx = Px ? 2 * Zx : 2 * Zx - 1;
      Zw[0] = Ux[0] + (bx[0] - Ux[0]) * Fx, Zw[1] = Ux[1] + (bx[1] - Ux[1]) * Fx, Zw[2] = Ux[2] + (bx[2] - Ux[2]) * Fx
    }
    const fw = Math.PI / 4;
    class zw {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new ma, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
          x: 0,
          y: 0,
          z: 0,
          dx: 0,
          dy: 0,
          dz: 1,
          cosHalf: -1,
          sinHalf: 0,
          pxPerBlock: 0,
          frameMs: 0
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.wq = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(xx) {
        const px = performance.now();
        this.clock.sample(xx.baf2BeltLinesAt, px), this.queue(xx.baf2BeltLinesAt, xx, 0, null, null, 0), this.applyDue(px)
      }
      onMoves(xx) {
        const px = performance.now(),
          gx = xx.baf2BeltMovesAt;
        this.clock.sample(gx, px);
        for (const [Zx, Px, Ux, bx] of xx.baf2BeltMoveList) null === Px ? this.queue(gx - Ux, null, Zx, null, null, null !== bx && void 0 !== bx ? bx : 0) : this.queue(gx - Ux, null, Zx, Px, null !== bx && void 0 !== bx ? bx : null, 0);
        this.applyDue(px)
      }
      start(xx) {
        this.pool = new Ea.c(xx, {
          scale: .3,
          yaw: fw
        }, 64), this.wq(), window.addEventListener("resize", this.wq)
      }
      onAfterRender(xx) {
        const {
          pool: px
        } = this;
        if (!px) return;
        const gx = performance.now(),
          Zx = gx - this.lastRenderAt;
        this.lastRenderAt = gx, Zx < 100 && (this.frameMs += .1 * (Zx - this.frameMs));
        const Px = gx + this.frameMs;
        this.applyDue(Px);
        const Ux = xx.cameraPosition,
          bx = px.follow(Ux);
        this.setView(xx, Ux);
        const Fx = this.frame++;
        for (let fx = 0; fx < this.shown.length; fx++) {
          const xx = this.shown[fx],
            gx = pw(this.view, xx.bounds, xx.cellsPerMs),
            Zx = xx.culled && 0 !== gx;
          if (xx.culled = 0 === gx, !bx && !xx.changed && !Zx && (0 === gx || (Fx + fx) % gx !== 0)) continue;
          xx.changed = !1, xx.loop && (Uw(xx, Px), (0, bg.E)(xx.items, xx.length, Px, xx.cellsPerMs));
          let Ux = xx.length;
          for (let Fx = 0; Fx < xx.items.length; Fx++) {
            const gx = xx.items[Fx],
              Zx = (0, bg.J)(gx.at, Ux, Px, xx.cellsPerMs);
            if (Ux = Zx - bg.v, bw(xx, Zx)) {
              null === gx.kind || gx.hidden || (gx.kind.hide(gx.slot), gx.hidden = !0);
              continue
            }
            let fx = gx.kind;
            if (null === fx) {
              if (fx = px.kindOf(gx.name), null === fx) continue;
              gx.kind = fx, gx.slot = fx.take(), gx.hidden = !0, gx.drawn = NaN
            } else if (Zx === gx.drawn && !gx.hidden && !bx) continue;
            Fw(xx, Zx), fx.write(gx.slot, Zw[0], Zw[1], Zw[2]), gx.hidden = !1, gx.drawn = Zx
          }
        }
        px.commit()
      }
      dispose() {
        var xx;
        window.removeEventListener("resize", this.wq), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (xx = this.pool) || void 0 === xx || xx.dispose(), this.pool = null
      }
      setView(xx, px) {
        const {
          cameraDir: gx,
          lastDir: Zx
        } = this, Px = xx.cameraDirection;
        for (let kx = 0; kx < 3; kx++) Zx[kx] = gx[kx], gx[kx] = Px[kx];
        const Ux = gx[0] * Zx[0] + gx[1] * Zx[1] + gx[2] * Zx[2],
          bx = Number.isNaN(Ux) ? 0 : Math.acos(Math.min(1, Math.max(-1, Ux))),
          {
            width: Fx,
            height: fx
          } = this,
          zx = xx.tanHalfFovX;
        ! function(xx, px, gx, Zx, Px, Ux, bx) {
          let Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          xx.x = px[0], xx.y = px[1], xx.z = px[2], xx.dx = gx[0], xx.dy = gx[1], xx.dz = gx[2];
          const fx = Math.min(Math.PI, Math.atan(Math.sqrt(Zx * Zx + Px * Px)) + ja + Fx);
          xx.cosHalf = Math.cos(fx), xx.sinHalf = Math.sin(fx), xx.pxPerBlock = Ux / (2 * Px), xx.frameMs = bx
        }(this.view, px, gx, zx, zx * fx / Fx, fx * window.devicePixelRatio, this.frameMs, bx)
      }
      queue(xx, px, gx, Zx, Px, Ux) {
        const bx = Math.max(this.clock.toLocal(xx), this.lastPendingAt);
        this.lastPendingAt = bx, this.pending.push({
          at: bx,
          lines: px,
          line: gx,
          name: Zx,
          pos: Px,
          idx: Ux
        })
      }
      applyDue(xx) {
        const {
          pending: px
        } = this;
        for (; this.pendingHead < px.length && px[this.pendingHead].at <= xx;) {
          const xx = px[this.pendingHead++];
          if (xx.lines) this.applyLines(xx.lines, xx.at), xx.lines = null;
          else {
            const px = this.lines.get(xx.line);
            px && this.applyMove(px, xx, xx.at)
          }
        }
        this.pendingHead === px.length ? (px.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > px.length && (px.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(xx, px) {
        this.clearIsland(xx.baf2BeltIsland);
        for (const gx of xx.baf2BeltLineList) this.lines.set(gx[0], Pw(xx.baf2BeltIsland, gx, px));
        this.shown = [...this.lines.values()]
      }
      applyMove(xx, px, gx) {
        let {
          name: Zx,
          pos: Px,
          idx: Ux
        } = px;
        xx.changed = !0, xx.loop && (Uw(xx, gx), (0, bg.E)(xx.items, xx.length, gx, xx.cellsPerMs)), null !== Zx && null !== Px ? (0, bg.G)(xx.items, xx.length, gw(Zx, gx), Px, gx, xx.cellsPerMs) : null !== Zx ? xx.items.push(gw(Zx, gx)) : xx.items.length > Ux && this.release((0, bg.K)(xx.items, xx.length, gx, xx.cellsPerMs, Ux))
      }
      clearIsland(xx) {
        for (const [px, gx] of this.lines)
          if (gx.island === xx) {
            for (const xx of gx.items) this.release(xx);
            this.lines.delete(px)
          }
      }
      release(xx) {
        null !== xx.kind && (xx.kind.release(xx.slot), xx.kind = null, xx.slot = -1, xx.hidden = !0, xx.drawn = NaN)
      }
    }
    var kw = gx(40193),
      sw = gx(42171);

    function aw(xx) {
      let {
        depth: px,
        store: gx,
        t: Px
      } = xx;
      const Ux = function(xx) {
        const [px, gx] = (0, Zx.useState)(xx.lastPlayerY());
        return (0, ez.g)(hP, gx), (0, Zx.useEffect)((() => {
          gx(xx.lastPlayerY())
        }), [xx]), px
      }(gx);
      if (null === Ux) return null;
      const [bx, Fx] = px, fx = Ux > bx ? bx : null !== Fx && Ux < Fx ? Fx : null, zx = {
        y: ZU(Ux),
        target: null === fx ? "" : ZU(fx)
      };
      return (0, bU.jsx)("span", {
        className: fP()("Baf2QuestDepth", {
          Reached: null === fx
        }),
        children: Px(`${Jz}${null===fx?"questDepthReached":"questDepth"}`, zx)
      })
    }

    function ww(xx) {
      let {
        also: px,
        view: gx,
        t: Zx
      } = xx;
      return (0, bU.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, bU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, bU.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, bU.jsx)("strong", {
            children: Zx(`${Jz}questAlsoDownHere`)
          }), (0, bU.jsx)("span", {
            className: "Baf2QuestChips",
            children: px.map((xx => {
              let [px, Px, Ux, bx] = xx;
              return (0, bU.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Zx(`${Jz}questAlsoItem`, {
                  item: Kz(Zx, gx.itemNames[px], px),
                  have: String(Px),
                  need: String(Ux)
                }),
                children: [(0, bU.jsx)(Oz, {
                  item: px
                }), (0, bU.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Px}/${Ux}`
                }), null !== bx && (0, bU.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Zx(`${Jz}questAlsoDepth`, {
                    y: ZU(bx)
                  })
                })]
              }, px)
            }))
          })]
        })]
      })
    }
    var Nw = gx(5451);

    function lw(xx) {
      let {
        expanded: px,
        inventoryOpen: gx,
        children: Px
      } = xx;
      const Ux = (0, Zx.useRef)(null);
      return (0, Zx.useEffect)((() => {
        const xx = Ux.current,
          px = null === xx || void 0 === xx ? void 0 : xx.closest(".RightElements"),
          Zx = null === xx || void 0 === xx ? void 0 : xx.firstElementChild;
        if (!xx || !px || !Zx) return;
        return (0, sw.d)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [px, Zx], (() => {
          const Px = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === Px.length) return;
          const Ux = Math.max(...Px.map((xx => xx.getBoundingClientRect().bottom))),
            bx = px.getBoundingClientRect(),
            Fx = gx ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Fx) {
            const px = parseFloat(getComputedStyle(Zx).marginLeft) + parseFloat(getComputedStyle(Zx).marginRight),
              gx = bx.right - Fx.getBoundingClientRect().right - 8 - px;
            xx.style.setProperty("--baf2-quest-room", `${gx}px`), xx.classList.toggle("NoRoom", gx < 150)
          } else xx.style.removeProperty("--baf2-quest-room"), xx.classList.remove("NoRoom");
          const fx = Ux - bx.top + 8,
            zx = function(xx, px, gx) {
              const Zx = px.getBoundingClientRect(),
                Px = xx.getBoundingClientRect(),
                Ux = (0, Nw.l)(Px.left, Px.right, Zx.top + gx);
              if (null !== Ux && Ux < Zx.bottom) return Ux - Zx.top;
              return Zx.height - (parseFloat(getComputedStyle(px).paddingBottom) || 0)
            }(xx, px, fx) - 8,
            kx = window.innerHeight / 2 - bx.top,
            {
              top: sx,
              maxHeight: ax
            } = function(xx, px, gx, Zx, Px) {
              const Ux = Math.min(gx, Math.max(0, px - xx)),
                bx = Px ? xx : Math.max(xx, Math.min(Zx - Ux / 2, px - Ux));
              return {
                top: bx,
                maxHeight: Math.max(0, px - bx)
              }
            }(fx, zx, function(xx) {
              const px = xx.firstElementChild,
                gx = px ? px.scrollHeight - px.clientHeight : 0;
              return xx.getBoundingClientRect().height + Math.max(0, gx)
            }(Zx), kx, (0, UU.b)());
          xx.style.top = `${sx}px`, xx.style.maxHeight = `${ax}px`
        }))
      }), [gx]), (0, bU.jsx)("div", {
        ref: Ux,
        className: fP()("Baf2QuestHud", {
          Expanded: px
        }),
        children: Px
      })
    }

    function Iw(xx) {
      let {
        amount: px,
        t: gx
      } = xx;
      return (0, bU.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, bU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, bU.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: gx(`${Jz}questStepsDone`, {
            amount: String(px)
          })
        })]
      })
    }

    function vw(xx) {
      let {
        pulse: px
      } = xx;
      return 0 === px ? null : (0, bU.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, px)
    }

    function dw(xx) {
      var px;
      let {
        store: gx
      } = xx;
      const Px = (0, ez.h)(qP, gx.get()),
        [Ux, bx] = (0, Zx.useState)(!1),
        {
          t: Fx
        } = (0, aP.D)(),
        fx = (0, UU.c)(),
        {
          openInGameMenuName: zx,
          openEverythingMenuName: kx
        } = (0, UP.p)(["openInGameMenuName", "openEverythingMenuName"]),
        sx = "inventory" === zx && null === kx,
        ax = null !== zx && !sx || null !== kx;
      if (! function(xx) {
          return null !== xx.name || null !== xx.side
        }(Px) || ax || "off" === Px.tutorial) return null;
      const wx = HP(Px.rows),
        Nx = wx.filter((xx => xx.done)).length,
        lx = function(xx, px) {
          const gx = XP(xx);
          let Zx = 0;
          return xx.filter(((xx, Px) => !!xx.justFinished || !(xx.done || Px < gx || Zx > px) && (Zx++, !0)))
        }(Px.rows, fx ? 0 : 2),
        Ix = fx ? lx : function(xx, px) {
          const gx = px.filter((xx => !xx.justFinished));
          if (gx.length < 2) return [...px];
          const Zx = xx.indexOf(gx[0]),
            Px = xx.indexOf(gx[gx.length - 1]),
            Ux = new Set(HP(xx));
          return xx.filter(((xx, gx) => px.includes(xx) || xx.done && Ux.has(xx) && gx > Zx && gx < Px))
        }(Px.rows, lx),
        cx = Ux ? Px.rows : Ix,
        vx = Ux || fx ? [] : function(xx, px) {
          const gx = new Array(px.length + 1).fill(0),
            Zx = new Set(HP(xx));
          let Px = 0;
          for (const Ux of xx) Px < px.length && Ux === px[Px] ? Px++ : Ux.done && Zx.has(Ux) && gx[Px]++;
          return gx
        }(Px.rows, Ix),
        dx = Ux || Ix.length < Px.rows.length || null !== Px.reward,
        Yx = CP(Px),
        qx = Yx ? Fx(`${Jz}questLineComplete`) : Px.tier ? Gz(Fx, Px.tier) : Fx(`${Jz}currentQuest`),
        hx = function(xx) {
          var px, gx;
          if (CP(xx)) return null;
          const Zx = null === (px = xx.chapters) || void 0 === px ? void 0 : px.find((px => {
            let [gx] = px;
            return gx === xx.tier
          }));
          if (!Zx) return null;
          const Px = Zx[1].filter((xx => !xx[4]));
          if (0 === Px.length) return null;
          const Ux = null === (gx = xx.name) || void 0 === gx ? void 0 : gx[0],
            bx = xx => Px.findIndex((px => px[0] === Ux && (!xx || !px[3]))),
            Fx = bx(!0),
            fx = Fx >= 0 ? Fx : bx(!1);
          if (fx >= 0) return [fx + 1, Px.length];
          const zx = Px.filter((xx => xx[3])).length;
          return [Math.min(zx + 1, Px.length), Px.length]
        }(Px);
      return (0, bU.jsx)(kw.g, {
        placement: "topRight",
        children: (0, bU.jsx)(lw, {
          expanded: Ux,
          inventoryOpen: sx,
          children: (0, bU.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Qz,
            children: [null !== Px.name && (0, bU.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, bU.jsx)(vw, {
                pulse: Px.pulse
              }), (0, bU.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, bU.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [qx, hx && (0, bU.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Fx(`${Jz}questPlaceLabel`, {
                      n: String(hx[0]),
                      total: String(hx[1])
                    }),
                    children: Fx(`${Jz}questPlace`, {
                      n: String(hx[0]),
                      total: String(hx[1])
                    })
                  }), Px.tier && Px.core && !Yx && (0, bU.jsx)(Sz, {
                    core: Px.core,
                    t: Fx
                  })]
                })
              }), (0, bU.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Fx(`${Jz}${Px.name[0]}`, Wz(Px.name[1]))
              }), (wx.length > 1 || dx) && (0, bU.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [wx.length > 1 && (0, bU.jsx)(uz, {
                  rows: wx,
                  t: Fx
                }), dx && (0, bU.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Ux,
                  onClick: () => {
                    bx(!Ux)
                  },
                  children: [(0, bU.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Fx(`${Jz}questStepsToggle`, {
                      done: String(Nx),
                      total: String(wx.length)
                    })
                  }), (0, bU.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Ux ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, bU.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [cx.map(((xx, px) => {
                  var Ux;
                  const bx = xx.current && Px.depth;
                  return (0, bU.jsxs)(Zx.Fragment, {
                    children: [(null !== (Ux = vx[px]) && void 0 !== Ux ? Ux : 0) > 0 && (0, bU.jsx)(Iw, {
                      amount: vx[px],
                      t: Fx
                    }), (0, bU.jsx)(iz, {
                      row: xx,
                      view: Px,
                      t: Fx,
                      extra: bx && (0, bU.jsx)(aw, {
                        depth: bx,
                        store: gx,
                        t: Fx
                      })
                    })]
                  }, xx.id)
                })), (null !== (px = vx[cx.length]) && void 0 !== px ? px : 0) > 0 && (0, bU.jsx)(Iw, {
                  amount: vx[cx.length],
                  t: Fx
                }), Px.also.length > 0 && (0, bU.jsx)(ww, {
                  also: Px.also,
                  view: Px,
                  t: Fx
                })]
              }), Ux && Px.reward && (0, bU.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Fx(`${Jz}questReward`), (0, bU.jsx)(Oz, {
                  item: Px.reward
                }), Kz(Fx, Px.itemNames[Px.reward], Px.reward)]
              })]
            }), Px.side && (0, bU.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [LP(Px, Date.now()) && (0, bU.jsx)(vw, {
                pulse: Px.sideCameUpAt
              }), (0, bU.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Fx(`${Jz}questSide`)
              }), (0, bU.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Fx(`${Jz}${Px.side.name[0]}`, Wz(Px.side.name[1]))
              }), (0, bU.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, bU.jsx)(iz, {
                  row: Px.side.row,
                  view: Px,
                  t: Fx
                })
              })]
            })]
          })
        })
      })
    }
    const Yw = "baf2ToastView";
    class qw {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = xx, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: xx,
          holdMs: px
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const xx = this.dropCovered();
          xx && this.show(xx.message, xx.holdMs)
        }), 250));
        const gx = this.dropCovered();
        null !== gx && (gx.holdMs > 0 || "baf2ToastCelebrate" === gx.message.baf2ToastStyle) && "baf2ToastCelebrate" !== xx.baf2ToastStyle && this.show(gx.message, gx.holdMs);
        const Zx = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== xx.baf2ToastStyle && Zx > 0) return this.pending = {
          message: xx,
          holdMs: px
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const xx = this.pending;
          this.pending = null, xx && this.present(xx.message, xx.holdMs)
        }), Zx));
        this.present(xx, px)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(xx, px) {
        this.clearTimers(), this.pending = null;
        const gx = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: xx.baf2ToastText,
          style: xx.baf2ToastStyle,
          swapped: gx,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === xx.baf2ToastStyle ? 1500 : px), this.Ak();
        const Zx = Math.min(8e3, Math.max(1e3, xx.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Zx)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Ak(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Ak()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const xx = this.covering;
        return this.covering = null, xx
      }
      Ak() {
        vP.m.Ak(Yw, this.view, !0)
      }
    }
    var hw = gx(92);
    const nw = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function ow(xx) {
      let {
        store: px
      } = xx;
      const gx = (0, ez.h)(Yw, px.get()),
        {
          openInGameMenuName: Zx,
          openEverythingMenuName: Px
        } = (0, UP.p)(["openInGameMenuName", "openEverythingMenuName"]),
        Ux = gx && (0, bU.jsxs)("div", {
          className: fP()("Baf2Toast", nw[gx.style], {
            Swapped: gx.swapped,
            Leaving: gx.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === gx.style && (0, bU.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, bU.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, bU.jsx)(lP.e, {
              text: gx.text
            })
          })]
        }, gx.id);
      return null !== Zx && null === Px ? (0, hw.createPortal)((0, bU.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Ux
      }), document.body) : (0, bU.jsx)(kw.g, {
        children: Ux
      })
    }
    const Lw = "baf2AreaView";
    class Tw {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.vk = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.vk = null
      }
      arrive(xx, px) {
        px && function(xx) {
          return "home" === xx.baf2AreaPlace && void 0 !== xx.baf2AreaNameText
        }(xx) ? this.vk = xx : this.show(xx)
      }
      release() {
        const xx = this.vk;
        null !== xx && this.show(xx)
      }
      show(xx) {
        this.clearTimer(), this.vk = null;
        const px = void 0 === xx.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: xx,
          ms: px
        }, this.Ak(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Ak()
        }), px)
      }
      dispose() {
        this.clearTimer(), this.vk = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Ak() {
        vP.m.Ak(Lw, this.view, !0)
      }
    }

    function Cw(xx) {
      var px;
      let {
        store: gx
      } = xx;
      const {
        t: Zx
      } = (0, aP.D)(), Px = (0, ez.h)(Lw, gx.get());
      if (!Px) return null;
      const {
        area: Ux
      } = Px, bx = Ux.baf2AreaResetMinutes;
      return (0, bU.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Ux.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Px.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, bU.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Ux.baf2AreaHeading && (0, bU.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Zx(Ux.baf2AreaHeading)
        }), (0, bU.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (px = Ux.baf2AreaNameText) && void 0 !== px ? px : Zx(Ux.baf2AreaName)
        }), Ux.baf2AreaNote && (0, bU.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Zx(Ux.baf2AreaNote)
        }), void 0 !== bx && (0, bU.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Zx("buildAFactory2Game:areaWildsReset", {
            time: PU(Zx, 60 * bx)
          })
        })]
      }, Px.id)
    }
    const Hw = "baf2GearGauge";
    class Bw {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      RI(xx) {
        var px;
        if (this.clearLinger(), null === xx.gearPowerKind) return void this.set(null);
        const gx = "jetpack" === xx.gearPowerKind && (Zx = xx.gearChargeState, Px = xx.gearCharge, "flying" === Zx || "charging" === Zx || "outOfCharge" === Zx || "ceiling" === Zx || "offPlot" === Zx || "noPower" === Zx && Px <= 0);
        var Zx, Px;
        const Ux = !0 === (null === (px = this.view) || void 0 === px ? void 0 : px.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          bx = gx || "jetpack" === xx.gearPowerKind && Ux;
        this.set({
          gauge: xx,
          jetShown: bx
        }), bx && !gx && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(xx) {
        this.view = xx, vP.m.Ak(Hw, xx, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const ew = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Xw(xx) {
      let {
        store: px
      } = xx;
      const gx = (0, ez.h)(Hw, px.get());
      return gx ? "jetpack" === gx.gauge.gearPowerKind ? (0, bU.jsx)(yw, {
        view: gx
      }) : (0, bU.jsx)(Dw, {
        gauge: gx.gauge
      }) : null
    }

    function yw(xx) {
      let {
        view: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)(), {
        gauge: Zx
      } = px, Px = Zx.gearChargeMax > 0 ? Math.max(0, Math.min(1, Zx.gearCharge / Zx.gearChargeMax)) : 0, Ux = ew[Zx.gearChargeState], bx = Ux ? gx(Ux) : null;
      return (0, bU.jsxs)("div", {
        className: fP()("Baf2JetArc", {
          Shown: px.jetShown,
          Low: Px < .2,
          Warm: Px >= .2 && Px < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Px)
        },
        "aria-hidden": !px.jetShown,
        children: [(0, bU.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, bU.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Jw,
            pathLength: 100
          }), (0, bU.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Jw,
            pathLength: 100
          })]
        }), (0, bU.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Px), "%"]
        }), bx && (0, bU.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: bx
        })]
      })
    }

    function Dw(xx) {
      let {
        gauge: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)(), Zx = function(xx, px) {
        switch (px.gearPowerKind) {
          case "skyPack":
            return xx("buildAFactory2Game:gearSkyPack", {
              charge: px.gearCharge,
              max: px.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return xx("buildAFactory2Game:gearIslandDraw", {
              power: Pp(px.gearIslandPower),
              cost: Pp(px.gearCostPerUse)
            });
          case "barrier":
            return xx("buildAFactory2Game:gearBarrier", {
              shield: Math.round(px.gearCharge),
              max: px.gearChargeMax,
              power: Pp(px.gearIslandPower)
            });
          default:
            return null
        }
      }(gx, px);
      return null === Zx ? null : (0, bU.jsx)(kw.g, {
        children: (0, bU.jsx)("div", {
          className: fP()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === px.gearChargeState || "outOfCharge" === px.gearChargeState
          }),
          role: "status",
          children: Zx
        })
      })
    }
    const Jw = (() => {
      const xx = xx => {
        const px = xx * Math.PI / 180;
        return `${(40*Math.cos(px)).toFixed(2)} ${(40*Math.sin(px)).toFixed(2)}`
      };
      return `M ${xx(160)} A 40 40 0 1 1 ${xx(380)}`
    })();
    class Qw {
      constructor(xx) {
        this.onElement = xx, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      RI(xx) {
        let px = xx.baf2LabelsReset || xx.baf2LabelsIsland !== this.island;
        px && (this.labels.clear(), this.island = xx.baf2LabelsIsland);
        for (const [gx, Zx, Px, Ux, bx] of xx.baf2LabelsList) {
          const xx = `${gx},${Zx},${Px}`,
            Fx = this.labels.get(xx);
          null === Ux ? px = this.labels.delete(xx) || px : Fx && Fx.item === Ux && (Fx.count === bx || Fx.count >= 0 && bx >= 0) ? Fx.count !== bx && (Fx.count = bx, this.writeCount(xx, bx)) : (this.labels.set(xx, {
            key: xx,
            pos: [gx, Zx, Px],
            item: Ux,
            count: bx
          }), this.writeCount(xx, bx), px = !0)
        }
        if (this.changes++, px) {
          this.snapshot = [...this.labels.values()];
          for (const xx of this.listeners) xx()
        }
      }
      bindCount(xx) {
        const px = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${xx}`;
        let gx = this.countRefs.get(px);
        return gx || (gx = gx => {
          var Zx, Px;
          gx ? (this.countElements.set(px, gx), this.writeCount(xx, null !== (Zx = null === (Px = this.labels.get(xx)) || void 0 === Px ? void 0 : Px.count) && void 0 !== Zx ? Zx : -1)) : (this.countElements.delete(px), this.countRefs.delete(px))
        }, this.countRefs.set(px, gx)), gx
      }
      setCountWords(xx) {
        this.countWords = xx;
        for (const [px, gx] of this.labels) this.writePart(`words|${px}`, xx(gx.count), gx.count)
      }
      writeCount(xx, px) {
        this.writePart(`bare|${xx}`, gU(px), px), this.countElements.has(`words|${xx}`) && this.writePart(`words|${xx}`, this.countWords(px), px)
      }
      writePart(xx, px, gx) {
        const Zx = this.countElements.get(xx);
        if (!Zx || gx < 0) return;
        const Px = Zx.firstChild;
        Px && 3 === Px.nodeType && !Px.nextSibling ? Px.nodeValue !== px && (Px.nodeValue = px) : Zx.textContent !== px && (Zx.textContent = px)
      }
      list() {
        return this.snapshot
      }
      at(xx) {
        return this.labels.get(`${xx[0]},${xx[1]},${xx[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      bind(xx) {
        let px = this.refs.get(xx);
        return px || (px = px => {
          const gx = this.elements.get(xx);
          var Zx, Px;
          gx && (null === (Zx = this.onElement) || void 0 === Zx || Zx.call(this, gx, !1));
          px ? (this.elements.set(xx, px), null === (Px = this.onElement) || void 0 === Px || Px.call(this, px, !0)) : (this.elements.delete(xx), this.refs.delete(xx))
        }, this.refs.set(xx, px)), px
      }
      onAfterRender(xx, px, gx, Zx) {
        for (const Px of this.snapshot) {
          const Ux = this.elements.get(Px.key);
          if (!Ux) continue;
          if (Zx(Px.key)) {
            (0, Qa.g)(Ux, !0);
            continue
          }
          const bx = (0, Ma.b)(Ux, xx, px, Px.pos, 1.1, 24);
          bx && gx.add(bx, Ux, 0, !1)
        }
      }
    }
    const Kw = (0, Zx.memo)((function(xx) {
        let {
          item: px
        } = xx;
        return (0, bU.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, bU.jsx)(NP.d, {
            itemName: px,
            amount: 0
          })
        })
      })),
      Ww = (0, Zx.memo)((function(xx) {
        let {
          label: px,
          bindRef: gx,
          countRef: Zx,
          wordsRef: Px
        } = xx;
        return (0, bU.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: gx,
          hidden: !0,
          children: [(0, bU.jsx)(Kw, {
            item: px.item
          }), px.count >= 0 && (0, bU.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, bU.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Px
            }), (0, bU.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Zx
            })]
          })]
        })
      })),
      tw = (0, Zx.memo)((function(xx) {
        let {
          store: px
        } = xx;
        const {
          t: gx
        } = (0, aP.D)(), [Px, Ux] = (0, Zx.useState)((() => px.list()));
        return (0, Zx.useEffect)((() => (Ux(px.list()), px.subscribe((() => {
          Ux(px.list())
        })))), [px]), (0, Zx.useEffect)((() => {
          px.setCountWords((xx => gx("buildAFactory2Game:labelSiloCount", {
            count: gU(xx)
          })))
        }), [px, gx]), (0, bU.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Px.map((xx => -2 === xx.count ? null : (0, bU.jsx)(Ww, {
            label: xx,
            bindRef: px.bind(xx.key),
            countRef: px.bindCount(xx.key),
            wordsRef: px.bindCount(xx.key, "words")
          }, xx.key)))
        })
      })),
      Ow = {
        read: () => !0,
        write: () => {}
      };

    function Vw(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }

    function Mw(xx) {
      let [px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax] = xx;
      const wx = void 0 === sx || void 0 === ax ? function(xx) {
        return [Math.floor((xx - 1) / 2), 0]
      }(Ux) : [sx, ax];
      return {
        kind: 0 === fx ? "reactor" : "battery",
        box: yg([px, gx, Zx], Px, Ux, bx, Fx, wx),
        formed: 1 === zx,
        level: kx
      }
    }
    class Gw {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ow;
        this.guideSetting = xx, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = xx.read()
      }
      RI(xx) {
        var px;
        const gx = new Map;
        for (const Zx of xx.baf2RxPlanList) {
          const xx = Mw(Zx);
          gx.set(Vw(xx.box.ctrl), xx)
        }
        this.plans = gx, this.layouts = new Map((null !== (px = xx.baf2RxLayouts) && void 0 !== px ? px : []).map((xx => {
          let [px, gx, Zx, Px] = xx;
          return [Vw([px, gx, Zx]), Px]
        }))), this.predicted.clear(), xx.baf2RxFormedAt && (this.formed = {
          ctrl: xx.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Zx of [...this.startersOff]) {
          const xx = gx.get(Zx);
          xx && !xx.formed || this.startersOff.delete(Zx)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((xx => this.planByKey(xx)))
      }
      planAt(xx) {
        return this.planByKey(Vw(xx))
      }
      predictSize(xx, px) {
        this.predicted.set(Vw(xx), px), this.changed()
      }
      unpredict(xx) {
        this.predicted.delete(Vw(xx)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(xx) {
        var px;
        const gx = Vw(xx);
        return this.predicted.has(gx) ? null : null !== (px = this.layouts.get(gx)) && void 0 !== px ? px : null
      }
      showsStarter(xx) {
        return !this.startersOff.has(Vw(xx))
      }
      setStarter(xx, px) {
        const gx = Vw(xx);
        px ? this.startersOff.delete(gx) : this.startersOff.add(gx), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(xx) {
        this.guide = xx, this.guideSetting.write(xx), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(xx) {
        const px = this.plans.get(xx);
        if (!px) return null;
        const gx = this.predicted.get(xx);
        return gx ? {
          ...px,
          box: Jg(px.box, px.kind, gx[0], gx[1], gx[2])
        } : px
      }
      changed() {
        this.version++;
        for (const xx of this.listeners) xx()
      }
    }
    var Sw = gx(909),
      uw = gx(42174);

    function iw(xx, px) {
      const gx = xx.w - 2,
        Zx = xx.d - 2;
      return 1 === function(xx, px, gx, Zx) {
        const [Px, Ux, bx] = xx;
        if (Number(Px <= 2) + Number(Ux <= 2) + Number(bx <= 2) >= 2) return function(xx, px, gx) {
          return (xx + px + gx) % 2 === 0 ? 1 : 3
        }(px, gx, Zx);
        const [Fx, fx] = Px >= Ux && Px >= bx ? [gx, Zx] : Ux >= bx ? [px, Zx] : [px, gx];
        return Fx % 2 === 0 && fx % 2 === 0 ? 1 : 3
      }([gx, xx.h - 2, Zx], px % gx, Math.floor(px / (gx * Zx)), Math.floor(px / gx) % Zx) ? "rod" : "channel"
    }

    function rw(xx, px, gx) {
      if ("reactor" !== xx.kind || xx.formed || !px) return !1;
      const Zx = Wg(xx.box);
      for (let Px = 0; Px < Zx; Px++) {
        const xx = gx(Px);
        if (null !== xx && Yg(xx)) return !1
      }
      return !0
    }

    function mw(xx, px, gx, Zx, Px) {
      var Ux;
      let bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Fx = Sg(xx.box, px),
        fx = mg(xx.kind, Fx, gx);
      if ("wrong" === fx || "blocked" === fx) return "wrong";
      if (!Px) return null;
      if ("inside" === Fx && "reactor" === xx.kind && "Air" === qg(gx)) {
        if (null !== bx) {
          var zx;
          const gx = Bs[es(bx, ug(xx.box, px))];
          return gx && null !== (zx = pf(gx)) && void 0 !== zx ? zx : null
        }
        if (Zx) return iw(xx.box, ug(xx.box, px))
      }
      if ("missing" !== fx) return null;
      const kx = Eg(xx.kind, Fx);
      return null === kx ? null : null !== (Ux = pf(kx)) && void 0 !== Ux ? Ux : null
    }
    const Ew = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function jw(xx, px, gx) {
      const Zx = gx => {
        const Zx = px(Mg(xx.box, gx));
        return null !== Zx && function(xx, px) {
          return "reactor" !== xx.kind || px !== Og(xx.box) && "inside" !== Sg(xx.box, px)
        }(xx, gx) && "ok" !== mg(xx.kind, Sg(xx.box, gx), Zx)
      };
      if (gx) {
        const Ux = Gg(xx.box, [Math.floor(gx[0]), Math.floor(gx[1]), Math.floor(gx[2])]);
        if (Ux >= 0 && (Zx(Ux) || (Px = Ux, "reactor" === xx.kind && "inside" === Sg(xx.box, Px) && "Air" === px(Mg(xx.box, Px))))) return Ux
      }
      var Px;
      const Ux = Wg(xx.box);
      for (let bx = 0; bx < Ux; bx++)
        if (Zx(bx)) return bx;
      return -1
    }

    function Rw(xx, px) {
      return Math.floor(px / (xx.w * xx.d))
    }

    function Aw(xx, px, gx) {
      return gx >= 0 && Rw(xx, px) > Rw(xx, gx)
    }

    function xN(xx, px) {
      return px >= 0 && xx.h >= 3 && Rw(xx, px) === xx.h - 1
    }

    function pN(xx) {
      const px = qg(xx);
      return px === zg || "Collider" === px || "Laser" === px || px.startsWith("_Collider ")
    }

    function gN(xx, px, gx, Zx) {
      if (Zx(xx)) return null;
      if (!Ew.every((px => {
          let [Zx, Px, Ux] = px;
          const bx = gx([xx[0] + Zx, xx[1] + Px, xx[2] + Ux]);
          return null !== bx && !Hg("reactor", bx) && "reactor" !== hg(bx)
        }))) return null;
      const Px = Bg("reactor").min,
        Ux = yg([xx[0], xx[1], xx[2]], function(xx, px) {
          const gx = px[0] - (xx[0] + .5),
            Zx = px[2] - (xx[2] + .5);
          return Math.abs(gx) >= Math.abs(Zx) ? gx >= 0 ? 2 : 4 : Zx >= 0 ? 1 : 3
        }(xx, px), Px, Px, Px, Dg("reactor", Px)),
        bx = Og(Ux);
      let Fx = !0;
      for (let fx = 0; fx < Wg(Ux) && Fx; fx++) {
        if (fx === bx) continue;
        const xx = Mg(Ux, fx),
          px = gx(xx);
        Fx = !Zx(xx) && (null === px || !pN(px))
      }
      return {
        box: Ux,
        fits: Fx
      }
    }
    const ZN = xf,
      PN = "baf2Goal",
      UN = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      bN = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      FN = .4;

    function fN(xx, px) {
      let [gx, Zx, Px] = xx;
      const Ux = (0, uw.v)([gx - .02, Zx - .02, Px - .02], [gx + 1.02, Zx + 1.02, Px + 1.02], .07);
      return px && (Ux.push([
        [gx + .5, Zx + 1 + .7, Px + .5],
        [.08, 1.4, .08]
      ]), Ux.push([
        [gx + .5, Zx + 1 + 1.4 + .2, Px + .5],
        [FN, FN, FN]
      ])), Ux
    }

    function zN(xx, px) {
      let [gx, Zx, Px] = px;
      return xx.isBlockInLoadedChunk(gx, Zx, Px) ? xx.blockIdToBlockName(xx.getBlockId(gx, Zx, Px)) : null
    }
    let kN = null;
    const sN = new Set;
    let aN = null;

    function wN(xx) {
      kN = xx;
      for (const px of sN) px(xx)
    }
    class NN {
      constructor(xx) {
        var px;
        this.plans = xx, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (px = xx => {
          var px, gx;
          this.setGoal(null !== (px = null === xx || void 0 === xx ? void 0 : xx.goal) && void 0 !== px ? px : null, null !== (gx = null === xx || void 0 === xx ? void 0 : xx.startsBattery) && void 0 !== gx && gx)
        }, aN ??= [vP.m.subscribe("setDirectionArrow", (xx => {
          let {
            id: px,
            position: gx,
            text: Zx
          } = xx;
          px === PN && wN({
            goal: [Math.floor(gx[0]), Math.floor(gx[1]), Math.floor(gx[2])],
            startsBattery: JSON.stringify(null !== Zx && void 0 !== Zx ? Zx : null).includes("arrowStartBattery")
          })
        })), vP.m.subscribe("clearDirectionArrow", (xx => {
          let {
            id: px
          } = xx;
          null !== px && px !== PN || wN(null)
        }))], sN.add(px), px(kN), () => {
          sN.delete(px)
        })
      }
      onAfterRender(xx, px) {
        const gx = performance.now();
        if (this.cues.length > 0) {
          const px = .55 + .45 * Math.sin(gx / 1100 * Math.PI * 2);
          for (const gx of this.cues) xx.setGameMesh(gx, {
            visibility: px
          })
        }
        if (gx - this.lastCheckMs < 150) return;
        this.lastCheckMs = gx;
        const Zx = this.plans.all().filter((xx => {
            const [gx, Zx, Px] = xx.box.ctrl;
            return (!xx.formed || null !== this.plans.layoutOf(xx.box.ctrl)) && (gx - px[0]) ** 2 + (Zx - px[1]) ** 2 + (Px - px[2]) ** 2 <= 2304
          })),
          Px = function(xx, px) {
            const gx = Sw.f.Is,
              Zx = new Map;
            for (const Ux of px) {
              const px = Mg(Ux.box, 0),
                bx = Mg(Ux.box, Wg(Ux.box) - 1),
                Fx = [Math.min(px[0], bx[0]), Math.min(px[1], bx[1]), Math.min(px[2], bx[2])].map((xx => Math.floor(xx / gx))),
                fx = [Math.max(px[0], bx[0]), Math.max(px[1], bx[1]), Math.max(px[2], bx[2])].map((xx => Math.floor(xx / gx)));
              for (let gx = Fx[0]; gx <= fx[0]; gx++)
                for (let px = Fx[1]; px <= fx[1]; px++)
                  for (let Ux = Fx[2]; Ux <= fx[2]; Ux++) {
                    var Px;
                    Zx.set(`${gx},${px},${Ux}`, null !== (Px = xx.getChunkVersion(gx, px, Ux)) && void 0 !== Px ? Px : -1)
                  }
            }
            return Zx
          }(xx, Zx);
        this.plans.getVersion() === this.storeVersion && (function(xx, px) {
          if (xx.size !== px.size) return !1;
          for (const [gx, Zx] of xx)
            if (px.get(gx) !== Zx) return !1;
          return !0
        }(Px, this.chunkVersions) || gx - this.lastRescanMs < 600) || (this.lastRescanMs = gx, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Px, this.redraw(xx, Zx))
      }
      dispose(xx) {
        this.unwatch(), kN = null, this.clearMeshes(xx), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(xx, px) {
        var gx;
        (null === xx || void 0 === xx ? void 0 : xx.join()) === (null === (gx = this.goal) || void 0 === gx ? void 0 : gx.join()) && px === this.startsBattery || (this.goal = xx, this.startsBattery = px, this.storeVersion = -1)
      }
      redraw(xx, px) {
        const gx = px => zN(xx, px),
          Zx = new Map,
          Px = [],
          Ux = this.plans.guideOn();
        for (const zx of px) {
          const xx = Ux && rw(zx, this.plans.showsStarter(zx.box.ctrl), (xx => gx(Mg(zx.box, xx)))),
            px = "reactor" === zx.kind ? this.plans.layoutOf(zx.box.ctrl) : null,
            bx = Ux && !zx.formed ? jw(zx, gx, this.goal) : -1;
          bx >= 0 && Px.push([Mg(zx.box, bx), xN(zx.box, bx)]);
          const Fx = Wg(zx.box);
          for (let Px = 0; Px < Fx; Px++) {
            const Fx = Mg(zx.box, Px),
              fx = gx(Fx),
              kx = null === fx ? null : mw(zx, Px, fx, xx, Ux, px);
            if (null !== kx) {
              const xx = "wrong" !== kx && Aw(zx.box, Px, bx),
                px = xx ? `${kx}Dim` : kx;
              let gx = Zx.get(px);
              gx || (gx = {
                draw: {
                  ghost: kx,
                  dim: xx
                },
                list: []
              }, Zx.set(px, gx)), gx.list.push(Fx)
            }
          }
        }
        if (Ux && this.startsBattery && this.goal) {
          const [xx, px, Px] = this.goal, Ux = [];
          for (const [Zx, bx, Fx] of UN) {
            const fx = [xx + Zx, px + bx, Px + Fx];
            "Air" === gx(fx) && Ux.push(fx)
          }
          if (Ux.length > 0) {
            var bx;
            const xx = null !== (bx = Zx.get("cell")) && void 0 !== bx ? bx : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            xx.list.push(...Ux), Zx.set("cell", xx)
          }
        }
        const Fx = [...Zx.keys()].sort(),
          fx = [...Fx.map((xx => `${xx}:${Zx.get(xx).list.join(";")}`)), `cue:${Px.join(";")}`].join("|");
        if (fx !== this.shownKey) {
          this.shownKey = fx, this.clearMeshes(xx);
          for (const px of Fx) {
            const {
              draw: gx,
              list: Px
            } = Zx.get(px);
            this.meshes.push(this.build(xx, gx, Px))
          }
          for (const [px, gx] of Px) this.cues.push((0, uw.o)(xx, fN(px, gx), bN))
        }
      }
      build(xx, px, gx) {
        let {
          ghost: Zx,
          dim: Px
        } = px;
        const {
          size: Ux,
          colour: bx,
          alpha: Fx
        } = ZN[Zx], fx = gx[0], zx = [], kx = [];
        for (const [sx, ax, wx] of gx)(0, uw.i)(zx, kx, [sx - fx[0] + .5, ax - fx[1] + .5, wx - fx[2] + .5], [Ux, Ux, Ux]);
        return xx.createGameMesh({
          positions: zx,
          indices: kx
        }, {
          rgb: bx,
          alpha: Fx * (Px ? .3 : 1)
        }, fx)
      }
      clearMeshes(xx) {
        for (const px of [...this.meshes, ...this.cues]) xx.disposeGameMesh(px);
        this.meshes = [], this.cues = []
      }
    }
    const lN = [.56, .83, 1],
      IN = [1, .3, .25];
    class cN {
      constructor(xx) {
        this.plans = xx, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(xx, px, gx) {
        var Zx;
        const Px = performance.now();
        if (Px - this.lastCheckMs < 150) return;
        this.lastCheckMs = Px;
        const Ux = px => zN(xx, px),
          bx = null === (Zx = xx.GPx(px)) || void 0 === Zx ? void 0 : Zx.name,
          Fx = bx && "Reactor Frame" === qg(bx) ? xx.getTargetedBlock() : null,
          fx = Fx ? [Fx.qI[0], Fx.qI[1], Fx.qI[2]] : null,
          zx = null !== fx && "Air" === Ux(fx) && fx.every(((xx, px) => Math.abs(xx + .5 - gx[px]) <= 8)) ? gN(fx, gx, Ux, (xx => this.inPlan(xx))) : null,
          kx = zx ? `${zx.box.ctrl.join()}|${zx.box.rot}|${zx.fits}` : "";
        kx !== this.shownKey && this.show(xx, kx, zx)
      }
      dispose(xx) {
        this.clear(xx), this.shownKey = ""
      }
      inPlan(xx) {
        return this.plans.all().some((px => Gg(px.box, xx) >= 0))
      }
      show(xx, px, gx) {
        if (this.clear(xx), this.shownKey = px, !gx) return;
        const {
          box: Zx,
          fits: Px
        } = gx, Ux = Px ? lN : IN, {
          lo: bx,
          hi: Fx
        } = Ff(Zx);
        this.meshes.push((0, uw.o)(xx, (0, uw.v)(bx, Fx, .05), {
          rgb: Ux,
          alpha: 1
        }));
        const fx = [],
          zx = Mg(Zx, 0)[1];
        for (let kx = 0; kx < Zx.w * Zx.d; kx++) {
          const [xx, , px] = Mg(Zx, kx);
          fx.push([
            [xx + .5, zx + .02 + .01, px + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, uw.o)(xx, fx, {
          rgb: Ux,
          alpha: .25
        }))
      }
      clear(xx) {
        for (const px of this.meshes) xx.disposeGameMesh(px);
        this.meshes = []
      }
    }
    const vN = "buildAFactory2Game:";

    function dN(xx, px, gx) {
      const Zx = xx => {
          const [gx, Zx, Px] = xx.box.ctrl;
          return gx === px[0] && Zx === px[1] && Px === px[2]
        },
        Px = xx.find((xx => Zx(xx) || Gg(xx.box, px) >= 0));
      if (!Px) return null;
      const Ux = function(xx, px, gx) {
        const {
          w: Zx,
          h: Px,
          d: Ux
        } = xx.box, bx = "reactor" === xx.kind ? `${vN}rxTitle` : `${vN}batTitle`;
        if (xx.formed) return {
          key: `${vN}lookPlanFormed`,
          kindKey: bx,
          w: Zx,
          h: Px,
          d: Ux,
          count: 0
        };
        let Fx = 0,
          fx = 0;
        for (let kx = 0; kx < Wg(xx.box); kx++) {
          const px = gx(Mg(xx.box, kx)),
            Zx = null === px ? "ok" : mg(xx.kind, Sg(xx.box, kx), px);
          Fx += "missing" === Zx ? 1 : 0, fx += "wrong" === Zx || "blocked" === Zx ? 1 : 0
        }
        const zx = function(xx, px, gx) {
          if (px < 0 || null === gx) return;
          const Zx = Sg(xx.box, px),
            Px = mg(xx.kind, Zx, gx);
          return "blocked" === Px ? `${vN}lookWhy_blocked` : "wrong" === Px ? "ctrl" === Zx ? `${vN}lookWhy_ctrl` : `${vN}lookWhy_reactor_${Zx}` : void 0
        }(xx, Gg(xx.box, px), gx([px[0], px[1], px[2]]));
        if (Fx > 0) return {
          key: `${vN}lookPlanToBuild`,
          kindKey: bx,
          w: Zx,
          h: Px,
          d: Ux,
          count: Fx,
          why: zx
        };
        if (fx > 0) return {
          key: `${vN}lookPlanTakeOut`,
          kindKey: bx,
          w: Zx,
          h: Px,
          d: Ux,
          count: fx,
          why: zx
        };
        return {
          key: "reactor" === xx.kind ? `${vN}lookPlanNoRods` : `${vN}lookPlanDone`,
          kindKey: bx,
          w: Zx,
          h: Px,
          d: Ux,
          count: 0
        }
      }(Px, px, gx);
      return "reactor" === Px.kind && Zx(Px) ? {
        ...Ux,
        ctrl: !0
      } : Ux
    }

    function YN(xx, px) {
      return xx === px || null !== xx && null !== px && xx.key === px.key && xx.kindKey === px.kindKey && xx.w === px.w && xx.h === px.h && xx.d === px.d && xx.count === px.count && xx.why === px.why && xx.ctrl === px.ctrl
    }

    function qN() {
      return performance.now()
    }
    class hN {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qN;
        this.now = xx, this.sentAt = void 0, this.sentAt = xx()
      }
      answered() {
        return this.age() > YP.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class nN {
      constructor() {
        this.echoes = []
      }
      add(xx) {
        this.echoes = this.echoes.filter((xx => !xx.answered())), this.echoes.push(xx)
      }
      answered() {
        var xx, px;
        return null === (xx = null === (px = this.echoes.at(-1)) || void 0 === px ? void 0 : px.answered()) || void 0 === xx || xx
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((xx => xx.answered()))
      }
      age() {
        var xx, px;
        return null !== (xx = null === (px = this.echoes.at(-1)) || void 0 === px ? void 0 : px.age()) && void 0 !== xx ? xx : null
      }
      clear() {
        this.echoes = []
      }
    }
    class oN {
      constructor(xx) {
        this.send = xx, this.value = null, this.sent = null, this.echoes = new nN, this.down = !1, this.timer = null
      }
      shown(xx) {
        return null === this.value ? xx : this.down || this.value !== this.sent ? this.value : xx === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), xx) : this.value
      }
      pendingFor(xx) {
        return null !== this.value && this.value === this.sent && xx !== this.value ? this.echoes.age() : null
      }
      assume(xx, px) {
        this.disarm(), this.down = !1, this.value = xx, this.sent = xx, this.echoes.clear(), this.echoes.add(px)
      }
      press() {
        this.down = !0
      }
      drag(xx) {
        this.value = xx, this.arm(this.down ? 1e3 : 400)
      }
      release() {
        this.down = !1, this.flush()
      }
      flush() {
        this.disarm(), null !== this.value && this.value !== this.sent && (this.sent = this.value, this.echoes.add(this.send(this.value)))
      }
      clear() {
        this.disarm(), this.value = null, this.sent = null, this.echoes.clear(), this.down = !1
      }
      arm(xx) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), xx)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class LN {
      constructor() {
        this.pending = new Map
      }
      set(xx, px, gx) {
        var Zx;
        const Px = null !== (Zx = this.pending.get(xx)) && void 0 !== Zx ? Zx : {
          on: px,
          echoes: new nN
        };
        Px.on = px, Px.echoes.add(gx), this.pending.set(xx, Px)
      }
      shown(xx) {
        let px = xx;
        for (const [gx, {
            on: Zx,
            echoes: Px
          }] of this.pending) 0 !== (xx & gx) === Zx && Px.agreeCounts() || Px.answered() ? this.pending.delete(gx) : px = Zx ? px | gx : px & ~gx;
        return px
      }
      pendingMask() {
        let xx = 0;
        for (const px of this.pending.keys()) xx |= px;
        return xx
      }
      pendingFor(xx) {
        let px = null;
        for (const [Zx, {
            on: Px,
            echoes: Ux
          }] of this.pending) {
          if (void 0 !== xx && 0 !== (xx & Zx) === Px) continue;
          const bx = Ux.age();
          var gx;
          if (null !== bx) px = Math.max(null !== (gx = px) && void 0 !== gx ? gx : 0, bx)
        }
        return px
      }
      clear() {
        this.pending.clear()
      }
    }
    class TN {
      constructor() {
        this.dims = null, this.echoes = new nN, this.unmet = null
      }
      shown(xx) {
        var px;
        return this.dims && (CN(this.dims, xx) && this.echoes.agreeCounts() || this.echoes.answered()) && (CN(this.dims, xx) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (px = this.dims) && void 0 !== px ? px : xx
      }
      takeUnmet() {
        const xx = this.unmet;
        return this.unmet = null, xx
      }
      set(xx, px) {
        this.dims = xx, this.echoes.add(px)
      }
      pendingFor(xx) {
        return null === this.dims || xx && CN(this.dims, xx) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function CN(xx, px) {
      return xx[0] === px[0] && xx[1] === px[1] && xx[2] === px[2]
    }
    class HN {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qN;
        this.now = xx, this.taps = new Map
      }
      tap(xx, px, gx) {
        return !this.busy(xx) && (this.taps.set(xx, {
          at: this.now(),
          done: px
        }), gx(), !0)
      }
      settle(xx) {
        for (const [px, gx] of [...this.taps]) gx.done(xx) && this.taps.delete(px)
      }
      busy(xx) {
        const px = this.taps.get(xx);
        return !!px && (!(this.now() - px.at >= YP.b) || (this.taps.delete(xx), !1))
      }
      busyIds() {
        const xx = new Set;
        for (const px of [...this.taps.keys()]) this.busy(px) && xx.add(px);
        return xx
      }
      clear() {
        this.taps.clear()
      }
    }

    function BN() {
      return performance.now()
    }

    function eN(xx) {
      const px = xx.baf2RxNeed.map((xx => {
        let [px, gx] = xx;
        return [px, gx]
      }));
      return JSON.stringify([xx.baf2RxFormed, px, xx.baf2RxBad, xx.baf2RxCells])
    }

    function XN(xx, px) {
      const gx = 0 !== (px & yx),
        Zx = 0 !== (xx.baf2RxFlags & yx);
      return !gx || Zx || "running" !== xx.baf2RxState && "idle" !== xx.baf2RxState ? !gx && Zx && "scram" === xx.baf2RxState && xx.baf2RxFuel > 0 ? "idle" : xx.baf2RxState : "scram"
    }

    function yN(xx) {
      return JSON.stringify([xx.baf2BatFormed, xx.baf2BatNeed, xx.baf2BatBad])
    }

    function DN(xx) {
      return xx.join(",")
    }
    class JN {
      constructor() {
        this.listeners = new Set
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class QN {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(xx, px) {
        this.lastAt = xx, this.lastUntil = xx + px
      }
      answered(xx) {
        return this.lastAt >= xx || xx < this.lastUntil
      }
    }
    class KN {
      constructor(xx, px) {
        this.send = xx, this.now = px, this.hold = new TN, this.picked = null, this.notTaken = null
      }
      shown(xx) {
        const px = this.hold.shown(xx);
        if (this.hold.takeUnmet() && this.picked) {
          var gx;
          const {
            plans: px,
            ctrl: Zx,
            at: Px
          } = this.picked;
          this.picked = null, px.unpredict(Zx), null === (gx = this.notTaken) || void 0 === gx || gx.call(this, xx, Px)
        }
        return px
      }
      pendingFor(xx) {
        return this.hold.pendingFor(xx)
      }
      Cw(xx, px, gx) {
        xx.predictSize(px, gx), this.picked = {
          plans: xx,
          ctrl: px,
          at: this.now()
        }, this.send(Xx(px, "plan", ...gx)), this.hold.set(gx, new hN(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class WN {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : BN;
        this.plans = xx, this.readInterior = px, this.sendRequest = gx, this.now = Zx, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new LN, this.throttle = void 0, this.oneShots = void 0, this.listeners = new JN, this.redraw = null, this.size = new KN(gx, Zx), this.oneShots = new HN(Zx), this.throttle = new oN((xx => this.sendEchoed("throttle", xx)))
      }
      set(xx) {
        !xx.baf2RxOpen && this.raw && DN(this.raw.baf2RxAt) === DN(xx.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(xx), this.Ak(xx)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(xx) {
        this.size.notTaken = xx
      }
      resize(xx) {
        this.raw && (this.size.Cw(this.plans, this.raw.baf2RxAt, xx), this.Ak(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const xx = this.raw.baf2RxAt;
        this.plans.setStarter(xx, !this.plans.showsStarter(xx)), this.Ak(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Ak(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Ak(this.raw)
      }
      send(xx) {
        if (this.raw) {
          for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
          this.sendRequest(Xx(this.raw.baf2RxAt, xx, ...gx))
        }
      }
      tap(xx, px) {
        this.raw && this.oneShots.tap(xx, function(xx, px) {
          if ("start" === xx) return xx => 0 === (xx.baf2RxFlags & yx);
          if ("odConfirm" === xx) return xx => 0 !== (xx.baf2RxFlags & Dx);
          const gx = eN(px);
          return xx => eN(xx) !== gx
        }(xx, this.raw), px) && ("start" === xx && (this.startedAt = this.now()), this.Ak(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(yx, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(xx, px) {
        if (!this.raw) return;
        const gx = xx === yx ? this.sendEchoed(px ? "scram" : "start") : this.sendEchoed("od", px ? 1 : 0);
        this.flags.set(xx, px, gx), px && xx === yx && this.throttle.assume(0, gx), this.Ak(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(xx) {
        this.throttle.drag(xx), this.raw && this.Ak(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Ak(this.raw)
      }
      subscribe(xx) {
        return this.listeners.subscribe(xx)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(xx) {
        for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
        return this.sendRequest(Xx(this.raw.baf2RxAt, xx, ...gx)), new hN(this.now)
      }
      Ak(xx) {
        var px;
        this.raw = xx;
        const gx = this.flags.shown(xx.baf2RxFlags),
          Zx = {
            ...xx,
            baf2RxFlags: gx,
            baf2RxTarget: this.throttle.shown(xx.baf2RxTarget),
            baf2RxState: XN(xx, gx)
          },
          Px = this.size.shown(Zx.baf2RxDims),
          Ux = this.throttle.pendingFor(),
          bx = [this.throttle.pendingFor(xx.baf2RxTarget), this.flags.pendingFor(xx.baf2RxFlags), this.size.pendingFor(xx.baf2RxDims)].some((xx => null !== xx)),
          Fx = this.oneShots.busyIds(),
          fx = Zx.baf2RxAt;
        let zx, kx, sx = null,
          ax = [Math.max(0, Px[0] - 2), Math.max(0, Px[1] - 2), Math.max(0, Px[2] - 2)];
        if (Zx.baf2RxFormed) {
          const [xx, px, gx] = Zx.baf2RxDims;
          ax = [Math.max(0, xx - 2), Math.max(0, px - 2), Math.max(0, gx - 2)], zx = Array.from(Zx.baf2RxCells, Number), kx = `${ax.join(",")}:${Zx.baf2RxCells}`
        } else {
          var wx;
          const xx = null === (wx = this.plans.planAt(fx)) || void 0 === wx ? void 0 : wx.box,
            px = xx ? Jg(xx, "reactor", ...Px) : yg(fx, 1, ...Px, Dg("reactor", Px[0])),
            gx = this.readInterior(px);
          sx = HF(ax, gx), zx = gx, kx = `${ax.join(",")}:${gx.join("")}`
        }(null === (px = this.looksOf) || void 0 === px ? void 0 : px.key) !== kx && (this.looksOf = {
          key: kx,
          looks: JF(ax, zx)
        }), this.view = {
          status: Zx,
          dims: Px,
          plan: sx,
          inner: ax,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(fx),
          odConfirmed: this.odConfirmed || 0 !== (Zx.baf2RxFlags & Ox),
          guide: this.plans.guideOn(),
          throttlePending: null !== Ux,
          pendingFlags: this.flags.pendingMask(),
          busy: Fx,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (bx || Fx.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Ak(this.raw)
        }), 250))
      }
    }
    class tN {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BN;
        this.plans = xx, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new JN, this.redraw = null, this.size = new KN(px, gx), this.oneShots = new HN(gx)
      }
      set(xx) {
        !xx.baf2BatOpen && this.view && DN(this.view.status.baf2BatAt) === DN(xx.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(xx), this.Ak(xx)
      }
      tap(xx, px) {
        if (!this.view) return;
        const gx = yN(this.view.status);
        this.oneShots.tap(xx, (xx => yN(xx) !== gx), px) && this.Ak(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(xx) {
        this.size.notTaken = xx
      }
      resize(xx) {
        this.view && (this.size.Cw(this.plans, this.view.status.baf2BatAt, xx), this.Ak(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Ak(this.view.status)
      }
      subscribe(xx) {
        return this.listeners.subscribe(xx)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Ak(xx) {
        const px = this.size.shown(xx.baf2BatDims),
          gx = this.oneShots.busyIds();
        this.view = {
          status: xx,
          dims: px,
          capacity: EF(px, xx.baf2BatDims) ? xx.baf2BatCapacity : WF(...px),
          guide: this.plans.guideOn(),
          busy: gx
        }, this.listeners.notify(), gx.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Ak(this.view.status)
        }), 250))
      }
    }
    const ON = "buildAFactory2Game:";

    function VN() {
      var xx;
      const px = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!px) return null;
      const gx = px.querySelector(".ExitButton");
      return function(xx, px) {
        const gx = px ? px.left - 8 : xx.right;
        return {
          left: xx.left,
          top: xx.top,
          width: Math.max(0, gx - xx.left),
          height: xx.height
        }
      }(px.getBoundingClientRect(), null !== (xx = null === gx || void 0 === gx ? void 0 : gx.getBoundingClientRect()) && void 0 !== xx ? xx : null)
    }
    const MN = (0, Zx.memo)((function(xx) {
      let {
        store: px
      } = xx;
      const {
        t: gx
      } = (0, aP.D)(), [Px, Ux] = (0, Zx.useState)((() => px.get())), [bx, Fx] = (0, Zx.useState)((() => performance.now()));
      (0, Zx.useEffect)((() => (Ux(px.get()), px.subscribe((() => {
        Ux(px.get()), Fx(performance.now())
      })))), [px]);
      const {
        alarm: fx,
        boomAt: zx
      } = Px, kx = null !== fx && null !== fx.secs, [sx, ax] = (0, Zx.useState)(null);
      (0, Zx.useEffect)((() => {
        if (!kx) return;
        ax(VN());
        const xx = setInterval((() => {
          Fx(performance.now()), ax(VN())
        }), 250);
        return () => {
          clearInterval(xx)
        }
      }), [kx]);
      const [wx, Nx] = (0, Zx.useState)(!1);
      return (0, Zx.useEffect)((() => {
        if (zx === -1 / 0) return;
        Nx(!0);
        const xx = setTimeout((() => {
          Nx(!1)
        }), 1300);
        return () => {
          clearTimeout(xx)
        }
      }), [zx]), (0, bU.jsxs)(bU.Fragment, {
        children: [null !== fx && (0, bU.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: gx(fx.hot ? `${ON}rxAlarmSiren` : `${ON}rxAlarmDamaged`, {
            amount: String(fx.damage)
          })
        }), null !== fx && null !== fx.secs && (0, bU.jsx)("div", {
          className: sx ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== sx && void 0 !== sx ? sx : void 0,
          "aria-live": "assertive",
          children: gx(`${ON}rxAlarmCountdown`, {
            amount: String((lx = fx.secs, Ix = bx - fx.receivedAt, Math.max(1, Math.ceil(lx - Ix / 1e3))))
          })
        }), wx && (0, bU.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var lx, Ix
    }));
    class GN {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      RI(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const gx = xx.baf2RxAlarmAt.join(",");
        let Zx = this.snapshot.boomAt;
        if (xx.baf2RxAlarmBoom) this.byReactor.delete(gx), Zx = px;
        else if (xx.baf2RxAlarmDamage <= 0) this.byReactor.delete(gx);
        else {
          var Px;
          this.byReactor.set(gx, {
            damage: xx.baf2RxAlarmDamage,
            secs: null !== (Px = xx.baf2RxAlarmSecs) && void 0 !== Px ? Px : null,
            hot: !0 === xx.baf2RxAlarmHot,
            receivedAt: px
          })
        }
        this.Ak(Zx)
      }
      retain(xx) {
        let px = !1;
        for (const gx of [...this.byReactor.keys()]) xx.has(gx) || (this.byReactor.delete(gx), px = !0);
        px && this.Ak(this.snapshot.boomAt)
      }
      has(xx) {
        return this.byReactor.has(xx)
      }
      get() {
        return this.snapshot
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Ak(xx) {
        let px = null;
        for (const gx of this.byReactor.values())(!px || gx.damage > px.damage) && (px = gx);
        this.snapshot = {
          alarm: px,
          boomAt: xx
        };
        for (const gx of this.listeners) gx()
      }
    }
    const SN = {
      formed: {
        colour: [1, 1, .85],
        ms: 1200,
        thick: .18
      },
      on: {
        colour: [.45, 1, .35],
        ms: 900,
        thick: .14
      }
    };

    function uN(xx) {
      return [xx[0], xx[1], xx[2]]
    }

    function iN(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }
    class rN {
      constructor(xx) {
        if (this.plans = xx, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var xx;
            return {
              active: this.glows.flatMap((xx => {
                let {
                  record: px
                } = xx;
                return px ? [px] : []
              })),
              log: [...null !== (xx = this.devLog) && void 0 !== xx ? xx : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var xx;
        return null !== (xx = this.devLog) && void 0 !== xx ? xx : []
      }
      check(xx, px, gx) {
        const Zx = new Set(px.map((xx => iN(xx.box.ctrl))));
        for (const bx of function(xx, px) {
            const gx = [],
              Zx = new Map(xx);
            xx.clear();
            for (const Px of px) {
              const px = Vw(Px.box.ctrl),
                Ux = Px.formed ? Px.level : 0;
              xx.set(px, Ux), Ux > 0 && 0 === Zx.get(px) && gx.push(Px)
            }
            return gx
          }(this.levels, this.plans.all())) Zx.has(iN(bx.box.ctrl)) && this.show(xx, bx, "on", gx);
        const Px = this.plans.lastFormed();
        if (null === Px || Px.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Px.receivedAt;
        const Ux = function(xx, px) {
          var gx;
          const Zx = Vw(xx);
          return null !== (gx = px.find((xx => Vw(xx.box.ctrl) === Zx))) && void 0 !== gx ? gx : null
        }(Px.ctrl, px);
        return Ux && this.show(xx, Ux, "formed", gx), Ux
      }
      fade(xx, px) {
        0 !== this.glows.length && (this.glows = this.glows.filter((gx => {
          let {
            mesh: Zx,
            glow: Px,
            startMs: Ux,
            record: bx
          } = gx;
          const Fx = (px - Ux) / SN[Px].ms;
          return Fx >= 1 ? (xx.disposeGameMesh(Zx), bx && (bx.endMs = px), !1) : (xx.setGameMesh(Zx, {
            visibility: "formed" === Px ? 1 - Fx : Math.sin(Math.PI * Fx)
          }), !0)
        })))
      }
      dispose(xx) {
        for (const {
            mesh: gx
          }
          of this.glows) xx.disposeGameMesh(gx);
        this.glows = [], this.levels.clear();
        const px = "undefined" !== typeof window ? window : null;
        (null === px || void 0 === px ? void 0 : px.baf2Glows) === this.devAccessor && delete px.baf2Glows
      }
      show(xx, px, gx, Zx) {
        const {
          lo: Px,
          hi: Ux
        } = Ff(px.box);
        let bx = null;
        this.devLog && (bx = {
          glow: gx,
          ctrl: uN(px.box.ctrl),
          lo: uN(Px),
          hi: uN(Ux),
          startMs: Zx,
          endMs: null
        }, this.devLog.push(bx), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(xx, gx, (0, uw.v)(Px, Ux, SN[gx].thick)),
          glow: gx,
          startMs: Zx,
          record: bx
        })
      }
      build(xx, px, gx) {
        const Zx = (0, uw.o)(xx, gx, {
          rgb: SN[px].colour,
          alpha: 1
        });
        return xx.setGameMesh(Zx, {
          visibility: 0
        }), Zx
      }
    }
    const mN = 1 / .6,
      EN = {
        colours: [
          [150, 150, 156],
          [104, 104, 110]
        ],
        alpha: .55,
        size: [.16, .3],
        life: [1.2, 2],
        power: [.3, .6],
        lift: .15,
        spread: .15,
        count: 1,
        blendMode: kF.g.Standard,
        soft: !0
      },
      jN = {
        ...EN,
        size: [.25, .4],
        count: 2
      };

    function RN(xx) {
      return {
        colours: [xx, xx],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: kF.g.Add,
        soft: !1
      }
    }
    const AN = RN([150, 225, 255]),
      xl = RN([185, 145, 255]),
      pl = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function gl(xx) {
      const px = np[xx];
      return null === px.fuelSlot || mp(px) ? pl.includes(xx) ? xl : AN : EN
    }
    const Zl = {
        kind: "smokePuff"
      },
      Pl = [.2, .025, .2];

    function Ul(xx, px) {
      const [
        [gx, Zx, Px],
        [Ux, bx, Fx]
      ] = xx.colours;
      return {
        texture: xx.soft ? Zl : "square_particle",
        capacity: px,
        minLifeTime: xx.life[0] / mN,
        maxLifeTime: xx.life[1] / mN,
        minEmitPower: xx.power[0] * mN,
        maxEmitPower: xx.power[1] * mN,
        minSize: xx.size[0],
        maxSize: xx.size[1],
        emitRate: 0,
        gravity: [0, xx.lift * mN * mN, 0],
        dir1: [-xx.spread, 1, -xx.spread],
        dir2: [xx.spread, 1, xx.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [gx, Zx, Px, xx.alpha],
          maxColor: [Ux, bx, Fx, xx.alpha]
        }, {
          timeFraction: 1,
          minColor: [gx, Zx, Px, 0],
          maxColor: [Ux, bx, Fx, 0]
        }],
        blendMode: xx.blendMode
      }
    }
    class bl {
      constructor(xx) {
        this.fixed = xx, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(xx, px, gx) {
        var Zx;
        if (gx === this.lastFrame) return !1;
        this.lastFrame = gx;
        const Px = this.at;
        Px[0] = px[0] + .5, Px[1] = px[1] + 1.025, Px[2] = px[2] + .5;
        const Ux = null !== (Zx = this.fixed) && void 0 !== Zx ? Zx : Fx() ? jN : EN;
        let bx = this.particles.get(Ux);
        return bx || (bx = xx.createParticles(function(xx) {
          return Ul(xx, Math.ceil(12 * xx.count * xx.life[1]) + xx.count)
        }(Ux), {
          pos: Px,
          half: Pl
        }), this.particles.set(Ux, bx)), bx.moveTo(Px), bx.emit(Ux.count), !0
      }
      dispose() {
        for (const xx of this.particles.values()) xx.stop();
        this.particles.clear()
      }
    }
    class Fl {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(xx) {
        this.indexed = !0;
        for (const px of cp) {
          const gx = gl(px);
          for (let Zx = 1; Zx <= 4; Zx++) {
            const Px = xx.blockNameToBlockId(`${px}|meta|rot${Zx}|Running`, !0);
            if (null === Px) continue;
            let Ux = this.pufferIndexByStyle.get(gx);
            void 0 === Ux && (Ux = this.pufferList.push(new bl(gx === EN ? null : gx)) - 1, this.pufferIndexByStyle.set(gx, Ux)), this.pufferIndexById[Px] = Ux + 1
          }
        }
      }
      onAfterRender(xx, px) {
        this.indexed || this.index(xx);
        const gx = performance.now(),
          Zx = 0 === this.lastMs ? 0 : Math.min(gx - this.lastMs, 250) / 1e3;
        this.lastMs = gx, this.frame++, xx.particlesEnabled() ? (this.scan(xx, px), this.puff(xx, Zx)) : this.sources = []
      }
      dispose() {
        for (const xx of this.pufferList) xx.dispose();
        this.sources = [], this.found = []
      }
      scan(xx, px) {
        0 === this.scanRow && (this.origin = [Math.floor(px[0]) - 12, Math.floor(px[1]) - 6, Math.floor(px[2]) - 12]);
        const gx = Math.min(this.scanRow + 16, 325),
          [Zx, Px, Ux] = this.origin,
          bx = this.hits;
        bx.length = 0;
        for (let Fx = this.scanRow; Fx < gx; Fx++) {
          const px = Zx + Fx % 25,
            gx = Px + Math.floor(Fx / 25);
          xx.scanBlocks(px, gx, Ux, px + 1, gx + 1, Ux + 25, this.pufferIndexById, bx)
        }
        for (let Fx = 0; Fx < bx.length; Fx += 4) {
          const xx = bx[Fx + 3];
          this.found.push({
            pos: [bx[Fx], bx[Fx + 1], bx[Fx + 2]],
            Fk: xx,
            puffer: this.pufferList[this.pufferIndexById[xx] - 1]
          })
        }
        this.scanRow = gx, 325 === gx && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(xx, px) {
        const gx = this.sources.length;
        if (0 !== gx) {
          this.budget = Math.min(this.budget + Math.min(gx / 1.2, 12) * px, 2);
          for (let px = 0; px < gx && this.budget >= 1; px++) {
            const px = this.sources[this.cursor % gx];
            this.cursor = (this.cursor + 1) % gx, xx.getBlockId(px.pos[0], px.pos[1], px.pos[2]) === px.Fk && (px.puffer.puff(xx, px.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const fl = {
        ...RN([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      zl = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function kl(xx) {
      return 0 === xx.spots.length ? 0 : Math.min(1 * xx.level, 4)
    }

    function sl(xx) {
      return 0 === xx.glass.length ? 0 : Math.min(.75 * xx.level, 3)
    }

    function al(xx) {
      return `${xx.ctrl.join(",")}:${xx.rot}:${xx.cu},${xx.cv}:${xx.w},${xx.h},${xx.d}`
    }

    function wl(xx, px) {
      const gx = px.w - 2,
        Zx = px.h - 2,
        Px = px.d - 2,
        Ux = [];
      for (let bx = 0; bx < gx * Zx * Px; bx++) {
        const Fx = bx % gx,
          fx = Math.floor(bx / gx) % Px,
          zx = Math.floor(bx / (gx * Px));
        if (Fx > 0 && Fx < gx - 1 && fx > 0 && fx < Px - 1 && zx > 0 && zx < Zx - 1) continue;
        const kx = Mg(px, ig(px, bx)),
          sx = zN(xx, kx);
        if (null !== sx && "Fuel Rod" === qg(sx))
          for (const px of zl) {
            const gx = [kx[0] + px[0], kx[1] + px[1], kx[2] + px[2]];
            ll(xx, gx) && Ux.push(Il(gx, px))
          }
      }
      return Ux
    }

    function Nl(xx, px) {
      const {
        lo: gx,
        hi: Zx
      } = Ff(px), Px = [];
      for (let Ux = gx[0]; Ux < Zx[0]; Ux++)
        for (let px = gx[1]; px < Zx[1]; px++) {
          const bx = Ux === gx[0] || Ux === Zx[0] - 1 || px === gx[1] || px === Zx[1] - 1 ? 1 : Math.max(1, Zx[2] - 1 - gx[2]);
          for (let Fx = gx[2]; Fx < Zx[2]; Fx += bx) {
            const bx = [Ux, px, Fx];
            if (!ll(xx, bx)) continue;
            const fx = Ux === gx[0] ? zl[1] : Ux === Zx[0] - 1 ? zl[0] : Fx === gx[2] ? zl[5] : Fx === Zx[2] - 1 ? zl[4] : px === gx[1] ? zl[3] : zl[2];
            Px.push(Il(bx, fx))
          }
        }
      return Px
    }

    function ll(xx, px) {
      const gx = zN(xx, px);
      return null !== gx && "Reactor Glass" === qg(gx)
    }

    function Il(xx, px) {
      return [
        [xx[0] + .5 + .55 * px[0], xx[1] + .5 + .55 * px[1], xx[2] + .5 + .55 * px[2]],
        [0 === px[0] ? .4 : .02, 0 === px[1] ? .4 : .02, 0 === px[2] ? .4 : .02]
      ]
    }
    class cl {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(xx, px, gx, Zx) {
        const Px = [],
          Ux = new Set;
        for (const zx of px) {
          var bx, Fx, fx;
          const {
            box: px
          } = zx;
          if ("reactor" !== zx.kind || zx.level <= 0 || (px.ctrl[0] - gx[0]) ** 2 + (px.ctrl[1] - gx[1]) ** 2 + (px.ctrl[2] - gx[2]) ** 2 > 576) continue;
          const kx = al(px);
          Ux.add(kx);
          let sx = this.spots.get(kx);
          if ((!sx || Zx - sx.at > 3e3) && (sx = {
              at: Zx,
              spots: wl(xx, px),
              glass: Nl(xx, px)
            }, this.spots.set(kx, sx)), 0 === sx.spots.length && 0 === sx.glass.length) continue;
          const ax = this.sparking.find((xx => xx.key === kx));
          Px.push({
            key: kx,
            level: zx.level,
            spots: sx.spots,
            glass: sx.glass,
            budget: null !== (bx = null === ax || void 0 === ax ? void 0 : ax.budget) && void 0 !== bx ? bx : 0,
            cursor: null !== (Fx = null === ax || void 0 === ax ? void 0 : ax.cursor) && void 0 !== Fx ? Fx : 0,
            glassBudget: null !== (fx = null === ax || void 0 === ax ? void 0 : ax.glassBudget) && void 0 !== fx ? fx : 0
          })
        }
        for (const zx of this.spots.keys()) Ux.has(zx) || this.spots.delete(zx);
        this.sparking = Px
      }
      emit(xx, px, gx) {
        var Zx;
        if (0 === this.sparking.length || !xx.particlesEnabled() || gx === this.lastFrame) return;
        this.lastFrame = gx;
        let Px = 0,
          Ux = 0;
        for (const Nx of this.sparking) Px += kl(Nx), Ux += sl(Nx);
        const bx = Px > 8 ? 8 / Px : 1,
          Fx = Ux > 6 ? 6 / Ux : 1;
        let fx, zx = null,
          kx = null;
        for (const Nx of this.sparking) Nx.budget = Math.min(Nx.budget + kl(Nx) * bx * px, 2), Nx.budget >= 1 && (!zx || Nx.budget > zx.budget) && (zx = Nx), Nx.glassBudget = Math.min(Nx.glassBudget + sl(Nx) * Fx * px, 2), Nx.glassBudget >= 1 && (!kx || Nx.glassBudget > kx.glassBudget) && (kx = Nx);
        if (zx) zx.budget--, fx = zx.spots[zx.cursor++ % zx.spots.length];
        else {
          if (!kx) return;
          kx.glassBudget--, fx = kx.glass[Math.floor(Math.random() * kx.glass.length)]
        }
        const [sx, ax] = fx, wx = null !== (Zx = this.emitter) && void 0 !== Zx ? Zx : this.create(xx, sx, ax);
        wx.moveTo(sx, ax), wx.emit(fl.count)
      }
      dispose() {
        var xx;
        null === (xx = this.emitter) || void 0 === xx || xx.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(xx, px, gx) {
        const Zx = Math.ceil(14 * fl.count * fl.life[1]) + fl.count;
        return this.emitter = xx.createParticles(Ul(fl, Zx), {
          pos: px,
          half: gx
        }), this.emitter
      }
    }
    const vl = [2, 3.2],
      dl = 1 / 3,
      Yl = 1 / .6,
      ql = {
        texture: Zl,
        capacity: Math.ceil(18 * vl[1]) + 4,
        minLifeTime: vl[0] / Yl,
        maxLifeTime: vl[1] / Yl,
        minEmitPower: 1,
        maxEmitPower: 1.8333333333333335,
        minSize: .5,
        maxSize: .9,
        emitRate: 0,
        gravity: [0, .6944444444444445, 0],
        dir1: [-.2, 1, -.2],
        dir2: [.2, 1, .2],
        colorGradients: [{
          timeFraction: 0,
          minColor: [235, 245, 240, .55],
          maxColor: [215, 232, 226, .5]
        }, {
          timeFraction: 1,
          minColor: [235, 245, 240, 0],
          maxColor: [215, 232, 226, 0]
        }],
        blendMode: kF.g.Standard
      };
    class hl {
      constructor(xx) {
        this.plans = xx, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new cl, this.frame = 0, this.outline = new rN(xx)
      }
      onAfterRender(xx, px, gx) {
        const Zx = performance.now(),
          Px = 0 === this.lastMs ? 0 : Math.min(Zx - this.lastMs, 250) / 1e3;
        if (this.lastMs = Zx, this.outline.fade(xx, Zx), this.puff(xx, Px, gx), this.sparks.emit(xx, Px, this.frame++), Zx - this.lastCheckMs < 150) return;
        this.lastCheckMs = Zx;
        const Ux = this.plans.all().filter((xx => xx.formed && nl(xx.box.ctrl, gx) <= 4096));
        this.plumes = Ux.filter((xx => "reactor" === xx.kind && xx.level > 0)).map((xx => ({
          box: xx.box,
          level: xx.level
        }))), this.updateHums(xx, px, Ux, gx), this.sparks.update(xx, Ux, gx, Zx), this.chimeFormed(xx, px, Ux, Zx)
      }
      dispose(xx) {
        var px;
        this.outline.dispose(xx), null === (px = this.steam) || void 0 === px || px.dispose(), this.steam = null, this.sparks.dispose();
        for (const gx of this.hums.values()) gx.stop();
        this.hums.clear()
      }
      chimeFormed(xx, px, gx, Zx) {
        const Px = this.outline.check(xx, gx, Zx);
        Px && xx.playSound(px, "exp_levelup", .6, 1, {
          Jx: [Px.box.ctrl[0] + .5, Px.box.ctrl[1], Px.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(xx, px, gx) {
        const Zx = this.plumes;
        if (0 === Zx.length || !xx.particlesEnabled()) return void(this.plumeBudget = 0);
        const Px = Zx.reduce(((xx, px) => xx + 3 * px.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Px * px, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Ux = this.plumeCursor % (Px / 3);
        this.plumeCursor++;
        let bx = Zx[0];
        for (const sx of Zx) {
          if (Ux < sx.level) {
            bx = sx;
            break
          }
          Ux -= sx.level
        }
        const {
          lo: Fx,
          hi: fx
        } = Ff(bx.box);
        if (function(xx, px, gx) {
            const Zx = Math.max(xx[0] - gx[0], 0, gx[0] - px[0]),
              Px = Math.max(xx[2] - gx[2], 0, gx[2] - px[2]);
            return Math.hypot(Zx, gx[1] - px[1], Px)
          }(Fx, fx, gx) < 6 && Math.random() > dl) return;
        const zx = [(Fx[0] + fx[0]) / 2, fx[1] + .05, (Fx[2] + fx[2]) / 2],
          kx = [(fx[0] - Fx[0]) / 2 - .5, .05, (fx[2] - Fx[2]) / 2 - .5];
        this.steam ??= xx.createParticles(ql, {
          pos: zx,
          half: kx
        }), this.steam.moveTo(zx, kx), this.steam.emit(1)
      }
      updateHums(xx, px, gx, Zx) {
        const Px = new Map;
        for (const bx of gx) "reactor" === bx.kind && bx.level > 0 && nl(bx.box.ctrl, Zx) <= 576 && Px.set(`${Ux=bx.box.ctrl,`${Ux[0]},${Ux[1]},${Ux[2]}`}:${bx.level}`, bx);
        var Ux;
        for (const [bx, Fx] of this.hums) Px.has(bx) || (Fx.stop(), this.hums.delete(bx));
        for (const [bx, Fx] of Px) {
          if (this.hums.has(bx)) continue;
          const {
            lo: gx,
            hi: Zx
          } = Ff(Fx.box), Px = [(gx[0] + Zx[0]) / 2, gx[1], (gx[2] + Zx[2]) / 2], Ux = xx.playSound(px, "rocketEngineLoop", .08 + .06 * Fx.level, .55, {
            Jx: Px,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Ux && this.hums.set(bx, Ux)
        }
      }
    }

    function nl(xx, px) {
      return (xx[0] - px[0]) ** 2 + (xx[1] - px[1]) ** 2 + (xx[2] - px[2]) ** 2
    }
    class ol {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      RI(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Zx = [xx.baf2BombAt[0], xx.baf2BombAt[1], xx.baf2BombAt[2]],
          Px = xx.baf2BombR;
        if (xx.baf2BombBoom) {
          const xx = Math.hypot(px[0] - Zx[0], px[1] - Zx[1], px[2] - Zx[2]);
          this.Ak({
            fuse: null,
            blast: {
              at: Zx,
              r: Px,
              receivedAt: gx,
              distance: xx,
              flash: xx <= 3 * Px
            }
          })
        } else this.Ak({
          ...this.snapshot,
          fuse: xx.baf2BombMs > 0 ? {
            at: Zx,
            r: Px,
            endsAt: gx + xx.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Ak(xx) {
        this.snapshot = xx;
        for (const px of this.listeners) px()
      }
    }
    const Ll = (0, Zx.memo)((function(xx) {
      var px;
      let {
        store: gx
      } = xx;
      const {
        t: Px
      } = (0, aP.D)(), [Ux, bx] = (0, Zx.useState)((() => gx.get())), [Fx, fx] = (0, Zx.useState)((() => performance.now()));
      (0, Zx.useEffect)((() => (bx(gx.get()), gx.subscribe((() => {
        bx(gx.get()), fx(performance.now())
      })))), [gx]);
      const {
        fuse: zx,
        blast: kx
      } = Ux;
      (0, Zx.useEffect)((() => {
        if (!zx) return;
        const xx = setInterval((() => {
          fx(performance.now())
        }), 250);
        return () => {
          clearInterval(xx)
        }
      }), [zx]);
      const [sx, ax] = (0, Zx.useState)(!1);
      (0, Zx.useEffect)((() => {
        if (null === kx || void 0 === kx || !kx.flash) return;
        ax(!0);
        const xx = setTimeout((() => {
          ax(!1)
        }), 2500);
        return () => {
          clearTimeout(xx)
        }
      }), [kx]);
      const wx = zx ? function(xx, px) {
        return xx.endsAt <= px ? 0 : Math.ceil((xx.endsAt - px) / 1e3)
      }(zx, Fx) : 0;
      return (0, bU.jsxs)(bU.Fragment, {
        children: [wx > 0 && (0, bU.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Px("buildAFactory2Game:bombCountdown", {
            amount: String(wx),
            radius: String(null !== (px = null === zx || void 0 === zx ? void 0 : zx.r) && void 0 !== px ? px : 0)
          })
        }), sx && (0, bU.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Tl(xx) {
      const px = Math.min(4, Math.max(1, xx / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * xx / 4)),
        capSpread: Math.min(5 * xx / 8, 24 * px),
        capThick: 6 * px,
        stemHalfWidth: 3 * px,
        puffScale: px
      }
    }
    class Cl {
      constructor() {
        this.vk = !1
      }
      hold(xx) {
        xx.getCameraFar() < 1e3 && (xx.setCameraFar(1e3), this.vk = !0)
      }
      release(xx) {
        this.vk && (this.vk = !1, xx.setCameraFar(null))
      }
    }
    const Hl = 1 / .6,
      Bl = [.2, .1, .2],
      el = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Xl = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: kF.g.Standard,
        from: [
          [255, 170, 60, .95],
          [255, 120, 40, .9]
        ],
        to: [
          [90, 85, 80, 0],
          [70, 66, 62, 0]
        ],
        gravity: 0
      },
      yl = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: kF.g.Standard,
        from: [
          [255, 190, 110, .9],
          [200, 150, 110, .85]
        ],
        to: [
          [80, 76, 72, 0],
          [60, 58, 56, 0]
        ],
        gravity: .08
      },
      Dl = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: kF.g.Standard,
        from: [
          [220, 200, 160, .85],
          [200, 180, 140, .8]
        ],
        to: [
          [170, 150, 120, 0],
          [150, 130, 110, 0]
        ],
        gravity: 0
      },
      Jl = {
        texture: Zl,
        capacity: Math.ceil(120) + 4,
        minLifeTime: 1.62,
        maxLifeTime: 1.7999999999999998,
        minEmitPower: 33.333333333333336,
        maxEmitPower: 33.333333333333336,
        minSize: .6,
        maxSize: 1,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [140, 255, 100, .95],
          maxColor: [90, 255, 120, .9]
        }, {
          timeFraction: 1,
          minColor: [60, 200, 80, 0],
          maxColor: [40, 160, 60, 0]
        }],
        blendMode: kF.g.Add
      };
    class Ql {
      constructor(xx) {
        this.store = xx, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Cl, this.timers = []
      }
      onAfterRender(xx, px) {
        const gx = performance.now(),
          Zx = 0 === this.lastMs ? 0 : Math.min(gx - this.lastMs, 250) / 1e3;
        this.lastMs = gx;
        const {
          fuse: Px,
          blast: Ux
        } = this.store.get();
        null !== Ux && Ux !== this.shownBlast && (this.shownBlast = Ux, this.startBlast(xx, px, Ux, gx));
        const bx = xx.particlesEnabled();
        null !== Px && Px.endsAt > gx && bx ? this.emitBeacon(xx, Px, Zx, gx) : this.beaconBudget = 0, null !== this.cloud && (gx - this.cloud.startMs > 33e3 ? this.disposeCloud(xx) : (this.far.hold(xx), bx && this.emitCloud(xx, Zx, gx)))
      }
      dispose(xx) {
        var px;
        null === (px = this.beacon) || void 0 === px || px.dispose(), this.beacon = null, this.disposeCloud(xx);
        for (const gx of this.timers) clearTimeout(gx);
        this.timers.length = 0
      }
      emitBeacon(xx, px, gx, Zx) {
        const Px = px.endsAt - Zx < 5e3 ? 350 : 1e3,
          Ux = .5 + .5 * Math.sin(2 * Math.PI * Zx / Px);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Ux * gx, 4), this.beaconBudget < 1) return;
        const bx = Math.floor(this.beaconBudget);
        this.beaconBudget -= bx;
        const [Fx, fx, zx] = px.at, kx = [Fx + .5, fx + 1.1, zx + .5];
        this.beacon ??= xx.createParticles(Jl, {
          pos: kx,
          half: Bl
        }), this.beacon.moveTo(kx), this.beacon.emit(bx)
      }
      startBlast(xx, px, gx, Zx) {
        var Px;
        null === (Px = this.beacon) || void 0 === Px || Px.dispose(), this.beacon = null, this.disposeCloud(xx);
        const Ux = (0, fF.isMobile)() ? .5 : 1;
        this.streams = [Xl, yl, Dl].map((xx => {
          const px = Math.round(xx.count * Ux);
          return {
            spec: xx,
            particles: null,
            rate: px / ((xx.toMs - xx.fromMs) / 1e3),
            budget: 0,
            left: px
          }
        })), this.cloud = {
          blast: gx,
          startMs: Zx
        };
        const bx = Math.max(.25, 1 - gx.distance / (6 * gx.r)),
          Fx = gx.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [gx, Zx, Px] of el) Wl(xx, px, gx, bx * Zx, Px)
        }), Fx))
      }
      emitCloud(xx, px, gx) {
        const {
          blast: Zx,
          startMs: Px
        } = this.cloud, Ux = gx - Px, [bx, Fx, fx] = Zx.at, zx = Tl(Zx.r);
        for (const kx of this.streams) {
          const {
            spec: gx
          } = kx;
          if (kx.left <= 0 || Ux < gx.fromMs) continue;
          kx.budget += kx.rate * px;
          const Px = Math.min(Math.floor(kx.budget), kx.left);
          if (Px < 1) continue;
          kx.budget -= Px, kx.left -= Px;
          const sx = kx.particles ??= this.createStream(xx, gx, Zx);
          if (gx === Xl) {
            const xx = zx.stemHalfWidth;
            sx.moveTo([bx, Fx + 1, fx], [xx, 1, xx])
          } else if (gx === yl) {
            const xx = zx.capSpread * Math.min(1, (Ux - gx.fromMs) / 3e3),
              px = Math.sqrt(Math.random()),
              Zx = 2 * Math.random() * Math.PI,
              Px = Math.cos(Zx) * px,
              kx = Math.sin(Zx) * px,
              ax = bx + Px * xx,
              wx = fx + kx * xx,
              Nx = zx.capThick,
              lx = Fx + zx.capHeight + Nx * (1 - px * px) * 2;
            sx.setDirections([.7 * Px, .05, .7 * kx], [Px, .2, kx]), sx.moveTo([ax, lx, wx], [Nx, Nx, Nx])
          } else {
            this.ringAngle += 2.39996;
            const xx = Math.cos(this.ringAngle),
              px = Math.sin(this.ringAngle);
            sx.setDirections([xx, .05, px], [xx, .1, px]), sx.moveTo([bx + 2 * xx, Fx + .5, fx + 2 * px], [0, .5, 0])
          }
          sx.emit(Px)
        }
      }
      createStream(xx, px, gx) {
        const {
          r: Zx
        } = gx, Px = Math.max(px.life[0], Zx / 25), Ux = px === Dl ? [.9 * Px, Px] : px.life, bx = Tl(Zx), Fx = px === Dl ? 1 : bx.puffScale, fx = {
          texture: Zl,
          capacity: px.count + 4,
          minLifeTime: Ux[0] / Hl,
          maxLifeTime: Ux[1] / Hl,
          minSize: px.size[0] * Fx,
          maxSize: px.size[1] * Fx,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, px.gravity * Hl * Hl, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: px.from[0],
            maxColor: px.from[1]
          }, {
            timeFraction: .6,
            minColor: Kl(px.from[0], px.to[0]),
            maxColor: Kl(px.from[1], px.to[1])
          }, {
            timeFraction: 1,
            minColor: px.to[0],
            maxColor: px.to[1]
          }],
          blendMode: px.blend
        };
        if (px === Xl) {
          const xx = bx.capHeight / ((Ux[0] + Ux[1]) / 2);
          fx.minEmitPower = .9 * xx * Hl, fx.maxEmitPower = 1.05 * xx * Hl, fx.dir1 = [-.1, 1, -.1], fx.dir2 = [.1, 1, .1]
        } else px === yl ? (fx.minEmitPower = 1.2, fx.maxEmitPower = 2, fx.dir1 = [-1, .05, -1], fx.dir2 = [1, .2, 1]) : (fx.minEmitPower = 39.583333333333336, fx.maxEmitPower = 41.66666666666667, fx.dir1 = [1, 0, 0], fx.dir2 = [1, 0, 0]);
        return xx.createParticles(fx, {
          pos: gx.at
        })
      }
      disposeCloud(xx) {
        for (const gx of this.streams) {
          var px;
          null === (px = gx.particles) || void 0 === px || px.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(xx)
      }
    }

    function Kl(xx, px) {
      return [(xx[0] + px[0]) / 2, (xx[1] + px[1]) / 2, (xx[2] + px[2]) / 2, .75 * xx[3]]
    }

    function Wl(xx, px, gx, Zx, Px) {
      try {
        xx.playSound(px, gx, Zx, Px)
      } catch (Ux) {
        console.error(Ux)
      }
    }
    const tl = {
        capacity: 720,
        perS: 100
      },
      Ol = {
        capacity: 320,
        perS: 44
      };
    class Vl {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(xx, px) {
        this.zone = {
          centre: [...xx.centre],
          r: xx.r,
          band: xx.band ? [xx.band[0], xx.band[1]] : void 0
        }, this.endsAt = px
      }
      stop() {
        this.zone = null
      }
      RI(xx, px) {
        const {
          baf2FalloutMs: gx,
          baf2FalloutAt: Zx,
          baf2FalloutR: Px,
          baf2FalloutY: Ux
        } = xx;
        gx > 0 && Zx && void 0 !== Px ? this.start({
          centre: Zx,
          r: Px,
          band: Ux
        }, px + gx) : this.stop()
      }
      perS(xx, px, gx) {
        const Zx = this.zone;
        if (!Zx) return 0;
        const Px = this.endsAt - xx;
        return Px <= 0 ? (this.zone = null, 0) : Zx.band && (px[1] < Zx.band[0] || px[1] > Zx.band[1]) || Math.hypot(px[0] - Zx.centre[0], px[2] - Zx.centre[2]) > Zx.r ? 0 : gx.perS * Math.min(1, Px / 5e3)
      }
    }
    const Ml = [5, 7],
      Gl = [24, 8, 24],
      Sl = .5,
      ul = 1 / .6,
      il = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class rl {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fF.isMobile)();
        this.state = new Vl, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(xx) {
          return xx ? Ol : tl
        }(xx)
      }
      startFallout(xx, px) {
        this.state.start(xx, px)
      }
      stopFallout() {
        this.state.stop()
      }
      RI(xx) {
        this.state.RI(xx, performance.now())
      }
      onAfterRender(xx, px) {
        var gx;
        const Zx = performance.now(),
          Px = 0 === this.lastMs ? 0 : Math.min(Zx - this.lastMs, 250) / 1e3;
        this.lastMs = Zx;
        const Ux = this.state.perS(Zx, px, this.tier);
        if (Ux <= 0 || !xx.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Ux * Px, Ux / 4);
        const bx = Math.floor(this.budget);
        if (bx < 1) return;
        this.budget -= bx;
        const Fx = this.at;
        Fx[0] = px[0], Fx[1] = px[1] + 12, Fx[2] = px[2];
        const fx = null !== (gx = this.systems) && void 0 !== gx ? gx : this.create(xx, Fx),
          zx = this.amounts;
        zx[0] = 0, zx[1] = 0;
        for (let kx = 0; kx < bx; kx++) zx[Math.random() < .3 ? 1 : 0]++;
        for (let kx = 0; kx < fx.length; kx++) zx[kx] > 0 && (fx[kx].moveTo(Fx, Gl), fx[kx].emit(zx[kx]))
      }
      dispose() {
        for (const px of null !== (xx = this.systems) && void 0 !== xx ? xx : []) {
          var xx;
          px.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(xx, px) {
        return this.systems = il.map((gx => {
          let {
            rgba: [Zx, Px, Ux, bx],
            share: Fx
          } = gx;
          const fx = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Fx),
            minLifeTime: Ml[0] / ul,
            maxLifeTime: Ml[1] / ul,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Sl, -1, Sl],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Zx, Px, Ux, 0]
            }, {
              timeFraction: .15,
              minColor: [Zx, Px, Ux, bx]
            }, {
              timeFraction: .8,
              minColor: [Zx, Px, Ux, bx]
            }, {
              timeFraction: 1,
              minColor: [Zx, Px, Ux, 0]
            }],
            blendMode: kF.g.Standard
          };
          return xx.createParticles(fx, {
            pos: px,
            half: Gl
          })
        })), this.systems
      }
    }
    const ml = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function El(xx) {
      const px = /\|rot(\d)/.exec(xx);
      return ml[px ? Number(px[1]) : 1]
    }
    var jl = gx(748),
      Rl = gx(42111);
    const Al = new Set(jl.m);

    function xI(xx) {
      if (-2 !== xx.count) return null;
      const px = jx(xx.item);
      return null !== px && Al.has(px) ? px : null
    }

    function pI(xx) {
      const {
        width: px,
        height: gx
      } = (0, Rl.g)(xx).hitBoxDimensions;
      return .55 / Math.max(px, gx)
    }

    function gI(xx, px, gx) {
      if (!gx) return !1;
      const Zx = xx[0] + .5 - px[0],
        Px = xx[1] + .5 - px[1],
        Ux = xx[2] + .5 - px[2];
      return Zx * Zx + Px * Px + Ux * Ux <= 576
    }

    function ZI(xx, px) {
      return Math.atan2(xx[0], xx[2]) + Math.PI + px
    }

    function PI(xx, px) {
      const gx = 2 * Math.PI;
      return (xx + gx * px / 1e4) % gx
    }
    class UI {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = xx, this.now = px, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = xx.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(xx, px) {
        if (0 === this.farms.size) return;
        const gx = this.now(),
          Zx = Number.isNaN(this.frameMs) ? 0 : Math.min(gx - this.frameMs, 100);
        this.frameMs = gx, gx - this.checkedMs >= 1e3 && (this.checkedMs = gx, this.check(xx, px));
        for (const Px of this.farms.values()) Px.shown && Px.running && null !== Px.model && Zx > 0 && (Px.spin = PI(Px.spin, Zx), Px.model.setPose(Px.feet, ZI(Px.front, Px.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const xx of this.farms.values()) this.drop(xx);
        this.farms.clear()
      }
      sync() {
        const xx = new Set;
        for (const px of this.labels.list()) {
          const gx = xI(px);
          if (null === gx) continue;
          xx.add(px.key);
          const Zx = this.farms.get(px.key);
          if ((null === Zx || void 0 === Zx ? void 0 : Zx.mob) === gx) continue;
          Zx && this.drop(Zx);
          const [Px, Ux, bx] = px.pos;
          this.farms.set(px.key, {
            pos: px.pos,
            feet: [Px + .5, Ux + 1, bx + .5],
            mob: gx,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [px, gx] of this.farms) xx.has(px) || (this.drop(gx), this.farms.delete(px));
        this.checkedMs = -1 / 0
      }
      check(xx, px) {
        for (const gx of this.farms.values()) {
          const [Zx, Px, Ux] = gx.pos, bx = zN(xx, gx.pos);
          null !== bx && qg(bx) === Gx && gI(gx.pos, px, "Air" === zN(xx, [Zx, Px + 1, Ux])) ? (gx.running = bx.endsWith("|Running"), gx.front = El(bx), null === gx.model && (gx.model = xx.createMobModel(gx.mob, pI(gx.mob)), null === gx.model) || (gx.model.setPose(gx.feet, ZI(gx.front, gx.spin)), gx.shown || (gx.model.setVisible(!0), gx.shown = !0))) : (gx.shown && null !== gx.model && gx.model.setVisible(!1), gx.shown = !1)
        }
      }
      drop(xx) {
        var px;
        null === (px = xx.model) || void 0 === px || px.dispose(), xx.model = null, xx.shown = !1
      }
    }
    class bI {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(xx) {
        var px;
        this.island = xx.baf2ColIsland, this.islandSite = (px = xx.baf2ColSite) && 8 === px.length ? {
          spawnXZ: [px[0], px[1]],
          coreXZ: [px[2], px[3]],
          minXZ: [px[4], px[5]],
          maxXZ: [px[6], px[7]]
        } : null, this.views = xx.baf2ColList.map((xx => ({
          entry: kp(xx)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(xx) {
        this.status = xx, this.emit()
      }
      onOpen(xx) {
        this.openHeld = xx
      }
      heldAtOpen() {
        return this.openHeld
      }
      site() {
        return this.islandSite
      }
      colliders() {
        return this.views
      }
      entries() {
        return this.views.map((xx => xx.entry))
      }
      entryAtRoot(xx) {
        var px;
        return null === (px = this.views.find((px => {
          let {
            entry: gx
          } = px;
          return gx.focus[0] === xx[0] && gx.focus[1] === xx[1] + 1 && gx.focus[2] === xx[2]
        }))) || void 0 === px ? void 0 : px.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(xx, px) {
        return af(this.entries(), xx, px)
      }
      lookSource() {
        return {
          handles: xx => ZZ(xx) >= 0 || PZ(xx),
          line: (xx, px) => this.lookLine(xx, px),
          version: () => this.beamsVersion
        }
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const xx of this.listeners) xx()
      }
    }
    const FI = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((xx => xx / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((xx => [xx, xx + 1, xx + 2, xx, xx + 2, xx + 3]))
    };

    function fI(xx, px, gx, Zx, Px, Ux, bx) {
      let Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const fx = Math.cos(Fx),
        zx = Math.sin(Fx),
        kx = xx.positions.length / 3,
        {
          positions: sx,
          indices: ax
        } = FI;
      for (let wx = 0; wx < sx.length; wx += 3) {
        const Fx = sx[wx] * Px,
          kx = sx[wx + 2] * bx;
        xx.positions.push(px + Fx * fx + kx * zx, gx + sx[wx + 1] * Ux, Zx - Fx * zx + kx * fx)
      }
      for (const wx of ax) xx.indices.push(kx + wx)
    }

    function zI(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return px < 1 ? {
        rgb: xx,
        alpha: px
      } : {
        rgb: xx,
        alpha: 1,
        opaque: !0
      }
    }
    class kI {
      constructor(xx, px) {
        this.style = xx, this.perSource = px, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(xx) {
        this.sources = xx, 0 === xx.length && (this.budget = 0)
      }
      Hs(xx, px, gx) {
        const Zx = this.sources.length;
        if (0 !== Zx) {
          var Px, Ux;
          this.budget = Math.min(this.budget + (Px = Zx, Ux = this.perSource, Math.min(Px * Ux, Cf) * px), 2);
          for (let px = 0; px < Zx && this.budget >= 1; px++) {
            const px = this.sources[this.cursor % Zx];
            this.cursor = (this.cursor + 1) % Zx;
            if (!(Math.max(Math.abs(px.x - gx[0]), Math.abs(px.y - gx[1]), Math.abs(px.z - gx[2])) > 32)) return this.puff(xx, px), void this.budget--
          }
        }
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.dispose(), this.particles = null, this.sources = []
      }
      puff(xx, px) {
        let {
          x: gx,
          y: Zx,
          z: Px,
          h: Ux,
          faces: bx
        } = px;
        const Fx = function(xx, px, gx, Zx, Px) {
            const [Ux, bx, Fx] = Px[Math.floor(Math.random() * Px.length)], fx = .04, zx = (xx, px, gx) => xx > 0 ? px + gx + fx : xx < 0 ? px - fx : px + .1, kx = (xx, px, gx) => xx > 0 ? px + gx + fx : xx < 0 ? px - fx : px + gx - .1, sx = [zx(Ux, xx, 1), zx(bx, px, Zx), zx(Fx, gx, 1)], ax = [kx(Ux, xx, 1), kx(bx, px, Zx), kx(Fx, gx, 1)];
            return {
              pos: [(sx[0] + ax[0]) / 2, (sx[1] + ax[1]) / 2, (sx[2] + ax[2]) / 2],
              half: [(ax[0] - sx[0]) / 2, (ax[1] - sx[1]) / 2, (ax[2] - sx[2]) / 2],
              out: [Ux, bx, Fx]
            }
          }(gx, Zx, Px, Ux, bx),
          {
            style: fx
          } = this,
          zx = this.particles ??= xx.createParticles(Ul(fx, Math.ceil(fx.count * Cf * fx.life[1]) + 4), Fx);
        zx.moveTo(Fx.pos, Fx.half);
        const [kx, sx, ax] = Fx.out, wx = fx.spread;
        zx.setDirections([kx - wx, .6 + sx, ax - wx], [kx + wx, 1 + sx, ax + wx]), zx.emit(fx.count)
      }
    }
    const sI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class aI {
      constructor() {
        this.green = new kI(Bf.green, Lf), this.pink = new kI(Bf.pink, Tf), this.colliders = [], this.lastMs = 0
      }
      setSources(xx) {
        this.colliders = xx;
        const px = [],
          gx = [];
        for (const Zx of xx) {
          const [xx, Px, Ux] = Zx.focus;
          px.push({
            x: xx,
            y: Px - 1,
            z: Ux,
            h: 2,
            faces: sI
          });
          for (let px = 0; px < 4; px++) {
            if (!Zx.live[px]) continue;
            const [xx, Px, Ux] = FZ(Zx.focus, px, jg.LASER_D), [bx, , Fx] = bZ[px], fx = sI.filter((xx => xx[0] !== bx || xx[2] !== Fx || 0 !== xx[1]));
            gx.push({
              x: xx,
              y: Px,
              z: Ux,
              h: 1,
              faces: fx
            })
          }
        }
        this.green.setSources(px), this.pink.setSources(gx)
      }
      onAfterRender(xx) {
        const px = performance.now(),
          gx = 0 === this.lastMs ? 0 : Math.min(px - this.lastMs, 250) / 1e3;
        if (this.lastMs = px, 0 === this.colliders.length || !xx.particlesEnabled()) return;
        const Zx = xx.getCameraPosition();
        this.green.Hs(xx, gx, Zx), this.pink.Hs(xx, gx, Zx)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const wI = 1.04,
      NI = zI([1, 120 / 255, 220 / 255]),
      lI = zI([1, .25, .25], .35);
    class II {
      constructor(xx) {
        this.store = xx, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new aI
      }
      onAfterRender(xx) {
        this.store.version() !== this.builtVersion && this.rebuild(xx);
        const px = performance.now();
        for (const gx of this.beams) {
          const Zx = 1 + .35 * Math.sin(px / 700 * Math.PI * 2 + gx.phase);
          xx.setGameMesh(gx.mesh, {
            scale: [gx.alongX ? 1 : Zx, Zx, gx.alongX ? Zx : 1]
          })
        }
        this.glow.onAfterRender(xx)
      }
      dispose(xx) {
        this.clear(xx), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(xx) {
        this.clear(xx), this.builtVersion = this.store.version();
        const px = [];
        for (const {
            entry: gx
          }
          of this.store.colliders()) gx.on && gx.live.some(Boolean) && (this.addBeams(xx, gx), px.push(gx)), gx.blockers.length > 0 && this.addMarkers(xx, gx);
        this.glow.setSources(px)
      }
      addBeams(xx, px) {
        const [gx, Zx, Px] = px.focus, Ux = of - .25, bx = (.25 + of) / 2;
        for (let Fx = 0; Fx < 4; Fx++) {
          if (!px.live[Fx]) continue;
          const [fx, , zx] = bZ[Fx], kx = 0 !== fx, sx = {
            positions: [],
            indices: []
          };
          fI(sx, 0, 0, 0, kx ? Ux : .2, .2, kx ? .2 : Ux);
          const ax = [gx + .5 + fx * bx, Zx + .5, Px + .5 + zx * bx],
            wx = xx.createGameMesh(sx, NI, ax);
          this.meshes.push(wx), this.beams.push({
            mesh: wx,
            alongX: kx,
            phase: Fx * Math.PI / 2
          })
        }
      }
      addMarkers(xx, px) {
        const gx = px.blockers[0],
          Zx = {
            positions: [],
            indices: []
          };
        for (const [Px, Ux, bx] of px.blockers) fI(Zx, Px - gx[0] + .5, Ux - gx[1] + .5, bx - gx[2] + .5, wI, wI, wI);
        this.meshes.push(xx.createGameMesh(Zx, lI, gx))
      }
      clear(xx) {
        for (const px of this.meshes) xx.disposeGameMesh(px);
        this.meshes = [], this.beams = []
      }
    }
    const cI = [.56, .83, 1],
      vI = [1, .73, .08],
      dI = [1, .25, .25],
      YI = [.85, .85, .85],
      qI = [.3, .45, .6];

    function hI(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const bx = Px / 2,
        Fx = Px + Ux;
      for (const fx of [-bx, bx])
        for (const Px of [-bx, bx]) fI(xx, px, gx + fx, Zx + Px, Fx, Ux, Ux), fI(xx, px + fx, gx, Zx + Px, Ux, Fx, Ux), fI(xx, px + fx, gx + Px, Zx, Ux, Ux, Fx)
    }

    function nI(xx) {
      return px => xx.isBlockInLoadedChunk(px[0], px[1], px[2]) && 0 === xx.getBlockId(px[0], px[1], px[2])
    }

    function oI(xx) {
      return xx.map((xx => {
        let {
          free: px,
          blocked: gx,
          gaps: Zx,
          supports: Px
        } = xx;
        return `${px.join(";")}|${gx.join(";")}|${Zx.join(";")}|${Px.join(";")}`
      })).join("/")
    }

    function LI(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Ux = px[0],
        bx = {
          positions: [],
          indices: []
        };
      for (const [Fx, fx, zx] of px) hI(bx, Fx - Ux[0] + .5, fx - Ux[1] + .5, zx - Ux[2] + .5, Zx, Px);
      return xx.createGameMesh(bx, gx, Ux)
    }
    class TI {
      constructor(xx) {
        this.store = xx, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(xx, px, gx) {
        var Zx;
        const Px = null === (Zx = xx.GPx(px)) || void 0 === Zx ? void 0 : Zx.name;
        if (Px !== Ag && Px !== Rg) return void("" !== this.shownKey && this.show(xx, "", []));
        const Ux = performance.now();
        if (Ux - this.lastCheckMs >= 200 && (this.lastCheckMs = Ux, Px === Ag ? this.check(xx, gx) : this.preview(xx, gx)), this.pulses.length > 0) {
          const px = 1 + .12 * Math.sin(Ux / 1e3 * 1.25 * Math.PI * 2),
            gx = [px, px, px];
          for (const Zx of this.pulses) xx.setGameMesh(Zx, {
            scale: gx
          })
        }
      }
      dispose(xx) {
        this.clear(xx), this.shownKey = ""
      }
      check(xx, px) {
        const gx = nI(xx),
          Zx = [];
        for (const {
            entry: Ux
          }
          of this.store.colliders()) {
          Ux.focus.every(((xx, gx) => Math.abs(xx + .5 - px[gx]) <= jg.GHOST_REACH)) && Zx.push(nf(Ux, gx))
        }
        const Px = oI(Zx);
        Px !== this.shownKey && this.show(xx, Px, Zx)
      }
      preview(xx, px) {
        const gx = xx.getTargetedBlock(),
          Zx = gx ? [gx.qI[0], gx.qI[1], gx.qI[2]] : null,
          Px = null !== Zx && Zx.every(((xx, gx) => Math.abs(xx + .5 - px[gx]) <= 8)),
          Ux = this.store.site(),
          bx = Px && Ux ? function(xx, px, gx) {
            const Zx = UZ(xx);
            if (!Zx.every(px)) return null;
            const Px = kZ(xx, gx);
            return {
              column: Zx,
              spots: nf({
                focus: Zx[1],
                lasers: [!1, !1, !1, !1],
                open: Px,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, px),
              fits: Px.filter(Boolean).length >= jg.MIN_SPOTS
            }
          }(Zx, nI(xx), Ux) : null,
          Fx = bx ? [bx.spots] : [],
          fx = bx ? `preview ${Zx.join(",")}|${bx.fits}|${oI(Fx)}` : "";
        var zx, kx;
        fx !== this.shownKey && this.show(xx, fx, Fx, null !== (zx = null === bx || void 0 === bx ? void 0 : bx.column) && void 0 !== zx ? zx : [], null === (kx = null === bx || void 0 === bx ? void 0 : bx.fits) || void 0 === kx || kx)
      }
      show(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(xx), this.shownKey = px, Zx.length > 0 && this.meshes.push(LI(xx, Zx, zI(Px ? YI : dI)));
        for (const {
            free: Ux,
            blocked: bx,
            gaps: Fx,
            supports: fx
          }
          of gx) {
          for (const [px, gx, Zx] of Ux) {
            const Px = {
              positions: [],
              indices: []
            };
            hI(Px, 0, 0, 0);
            const Ux = xx.createGameMesh(Px, zI(cI), [px + .5, gx + .5, Zx + .5]);
            this.meshes.push(Ux), this.pulses.push(Ux)
          }
          bx.length > 0 && this.meshes.push(LI(xx, bx, zI(vI))), Fx.length > 0 && this.meshes.push(LI(xx, Fx, zI(dI), 1.06, .07)), fx.length > 0 && this.meshes.push(LI(xx, fx, zI(qI)))
        }
      }
      clear(xx) {
        for (const px of this.meshes) xx.disposeGameMesh(px);
        this.meshes = [], this.pulses = []
      }
    }
    class CI {
      constructor() {
        this.stored = new Map, this.vk = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(xx) {
        if (!xx.baf2TermOpen) return !1;
        xx.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [px, gx] of xx.baf2TermItems) gx > 0 ? this.stored.set(px, gx) : this.stored.delete(px);
        if (xx.baf2TermHeld && (this.vk = new Map(xx.baf2TermHeld)), this.pending = this.pending.filter((px => px.seq > xx.baf2TermAcked)), this.silos = xx.baf2TermSilos, this.readOnly = xx.baf2TermReadOnly, this.pocket = !0 === xx.baf2TermPocket, xx.baf2TermReset) this.resort();
        else {
          const xx = new Set(this.order);
          for (const px of this.stored.keys()) xx.has(px) || this.order.push(px)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((xx, px) => this.amount(px) - this.amount(xx) || xx.localeCompare(px))), this.changed()
      }
      take(xx, px) {
        const gx = Fp(xx, this.amount(px));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: px,
          amount: gx,
          put: !1
        }), this.recents = [px, ...this.recents.filter((xx => xx !== px))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: xx,
          baf2TerminalItem: px
        }
      }
      put(xx, px) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: px,
          amount: Fp(xx, this.heldAmount(px)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: xx,
          baf2TerminalItem: px
        }
      }
      putAll() {
        this.seq++;
        for (const xx of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: xx,
          amount: this.heldAmount(xx),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(xx) {
        var px;
        let gx = null !== (px = this.stored.get(xx)) && void 0 !== px ? px : 0;
        for (const Zx of this.pending) Zx.item === xx && (gx += Zx.put ? Zx.amount : -Zx.amount);
        return Math.max(0, gx)
      }
      heldAmount(xx) {
        var px;
        let gx = null !== (px = this.vk.get(xx)) && void 0 !== px ? px : 0;
        for (const Zx of this.pending) Zx.put && Zx.item === xx && (gx -= Zx.amount);
        return Math.max(0, gx)
      }
      heldItems() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((px => px === xx || this.heldAmount(px) > 0))
      }
      items() {
        return this.order.filter((xx => this.amount(xx) > 0))
      }
      recent() {
        return this.recents.filter((xx => this.amount(xx) > 0))
      }
      siloCount() {
        return this.silos
      }
      isReadOnly() {
        return this.readOnly
      }
      isPocket() {
        return this.pocket
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      changed() {
        this.version++;
        for (const xx of this.listeners) xx()
      }
    }
    var HI = gx(42062);
    const BI = {
      isBlock: xx => void 0 !== Cx.i[xx],
      harvestType: xx => {
        var px;
        return null === (px = Cx.i[xx]) || void 0 === px ? void 0 : px.harvestType
      },
      harvestLevel: xx => {
        var px;
        return null === (px = Cx.i[xx]) || void 0 === px ? void 0 : px.harvestLevel
      },
      dropsNothing: xx => {
        var px;
        return null === (null === (px = Cx.i[xx]) || void 0 === px ? void 0 : px.drops)
      },
      displayName: xx => {
        var px;
        return null === (px = Tb.j[xx]) || void 0 === px ? void 0 : px.displayName
      },
      description: xx => {
        var px;
        return null === (px = Tb.j[xx]) || void 0 === px ? void 0 : px.description
      },
      harvests: xx => {
        var px;
        return null === (px = Tb.j[xx]) || void 0 === px ? void 0 : px.harvests
      },
      level: xx => {
        var px;
        return null === (px = Tb.j[xx]) || void 0 === px ? void 0 : px.level
      }
    };

    function eI(xx, px, gx) {
      return function(xx, px, gx, Zx) {
        var Px, Ux;
        const bx = px.split("|")[0],
          Fx = xx.isBlock(px) ? px : xx.isBlock(bx) ? bx : null;
        if (null === Fx || "rock" !== xx.harvestType(Fx) || xx.dropsNothing(Fx) && !TZ.has(bx)) return null;
        const fx = gx && "rock" === xx.harvests(gx) ? null !== (Px = xx.level(gx)) && void 0 !== Px ? Px : 0 : null,
          zx = null !== (Ux = null !== Zx && void 0 !== Zx ? Zx : xx.harvestLevel(Fx)) && void 0 !== Ux ? Ux : 0;
        return (null !== fx ? zx <= fx : 0 === xx.harvestLevel(Fx)) ? null : cZ(xx, zx)
      }(BI, xx, px, gx)
    }

    function XI(xx, px) {
      return function(xx, px, gx) {
        if (px === IZ[0]) return [(0, Mx.oe)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Mx.I.whiteUiText)];
        const Zx = gx.split("|")[0],
          Px = xx.isBlock(Zx) ? xx.displayName(Zx) : void 0,
          Ux = "string" === typeof Px ? Px : Px && "translationKey" in Px ? `$t(${Px.translationKey})` : Zx;
        return [(0, Mx.oe)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Ux
          }
        }, Mx.I.whiteUiText), (0, Mx.oe)({
          translationKey: `item:${(0,Mx.Ke)(px)}`
        }, Mx.I.yellowUiText)]
      }(BI, xx, px)
    }
    const yI = "buildAFactory2Game:";
    const DI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function JI(xx) {
      return xx.endsWith(" Ore")
    }
    const QI = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      KI = [],
      WI = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: QI,
        plan: null,
        atomic: KI
      },
      tI = "buildAFactory2Game:",
      OI = new Set(["Splitter", "Sorting Gate"]),
      VI = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class MI {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = xx, this.planAt = px, this.tierOf = gx, this.Fk = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.vk = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = WI, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(xx, px, gx) {
        var Zx, Px, Ux;
        let bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Fx = null !== (Zx = null === (Px = xx.GPx(px)) || void 0 === Px ? void 0 : Px.name) && void 0 !== Zx ? Zx : null,
          fx = xx.isPlayerCrouching(px),
          zx = 0 === gx ? null : this.resolve(xx, gx),
          kx = null !== zx && null !== bx && OI.has(zx.rootName) && function(xx, px) {
            return VI.some((gx => {
              let [Zx, Px] = gx;
              const Ux = xx.getBlockId(px[0] + Zx, px[1], px[2] + Px);
              return 0 !== Ux && "Express Belt" === xx.getMetaInfo(Ux).rootName
            }))
          }(xx, bx),
          sx = this.updatePlan(0 === gx ? null : bx),
          ax = this.tierOf(),
          wx = null === bx ? null : (0, HI.f)(gx),
          Nx = null !== wx && null !== bx && (0, HI.j)(function(xx) {
            return (px, gx, Zx) => xx.getBlockId(px, gx, Zx)
          }(xx), bx[0], bx[1], bx[2], wx),
          lx = this.readAfloat(xx, gx, bx);
        if (gx === this.Fk && Nx === this.missesMaker && lx === this.afloat && Fx === this.vk && fx === this.crouching && kx === this.express && ax === this.tier && !sx && (!this.targetsLive || !this.liveMoved(bx))) return;
        this.Fk = gx, this.missesMaker = Nx, this.afloat = lx, this.vk = Fx, this.crouching = fx, this.express = kx;
        const Ix = kx && zx ? function(xx) {
          if (null === xx.info) return null;
          return xx.express ??= {
            ...xx.info,
            detail: `${tI}lookKeepsUpExpress`,
            detailItem: null
          }, xx.express
        }(zx) : null !== zx && Nx && null !== wx ? this.besideMaker(zx, gx, wx) : null !== zx && lx ? this.hanging(zx) : null !== (Ux = null === zx || void 0 === zx ? void 0 : zx.info) && void 0 !== Ux ? Ux : null;
        this.tier = ax;
        const cx = zx && Ix ? function(xx, px) {
          var gx, Zx;
          const Px = Cx.i[xx];
          if (!xx.endsWith(" Ore") || "rock" !== (null === Px || void 0 === Px ? void 0 : Px.harvestType) || 0 === Px.harvestLevel) return null;
          const Ux = null !== (gx = Px.harvestLevel) && void 0 !== gx ? gx : 0,
            bx = px ? Tb.j[px] : void 0;
          if ("rock" === (null === bx || void 0 === bx ? void 0 : bx.harvests) && (null !== (Zx = bx.level) && void 0 !== Zx ? Zx : 0) >= Ux) return null;
          const Fx = (fx = Ux, cZ(BI, fx));
          var fx;
          if (null === Fx) return null;
          const zx = (0, OP.e)(Fx),
            kx = /^[AEIOU]/.test(Fx) ? "An" : "";
          if ("rock" === (null === bx || void 0 === bx ? void 0 : bx.harvests) && px) return {
            key: `${tI}lookToolTooWeak${kx}`,
            vk: (0, OP.e)(px),
            needed: zx
          };
          return {
            key: Fx === IZ[0] ? `${tI}lookNeedAnyPickaxe` : `${tI}lookNeedPickaxe${kx}`,
            vk: null,
            needed: zx
          }
        }(zx.rootName, Fx) : null;
        this.targetsLive = !0 === (null === zx || void 0 === zx ? void 0 : zx.live) && null !== bx;
        let vx = null;
        this.targetsLive && zx && bx && this.live && (this.livePos[0] = bx[0], this.livePos[1] = bx[1], this.livePos[2] = bx[2], this.liveVersion = this.live.version(), vx = this.live.line(zx.rootName, bx));
        const dx = null === Ix ? QI : function(xx, px, gx) {
            const Zx = function(xx, px, gx) {
              const Zx = ng(xx);
              if (null === Zx) return null;
              const Px = `${yI}lookPortMode_${Zx}`,
                Ux = BZ(px);
              if (Ux && gx) return {
                mode: null,
                detail: Px,
                next: `${yI}lookWrenchPickUp`,
                nextState: null
              };
              const bx = og(xx),
                Fx = null === bx ? null : ng(bx);
              return null === Fx ? {
                mode: null,
                detail: Px,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Px,
                next: Ux ? `${yI}lookWrenchNext` : `${yI}lookPortWrench`,
                nextState: `${yI}lookPortState_${Fx}`
              }
            }(xx, px, gx);
            if (null !== Zx) return Zx;
            const Px = SZ(xx, px, gx);
            return null === Px.mode && null === Px.next ? QI : Px
          }(xx.blockIdToBlockName(gx), Fx, fx),
          Yx = this.plan,
          qx = zx && Ix ? this.rowsOf(zx.rootName, ax) : KI,
          hx = this.snapshot;
        if (!(null === Ix ? !hx.visible : hx.visible && Ix === hx.info && (nx = cx, ox = hx.tool, nx === ox || null !== nx && null !== ox && nx.key === ox.key && nx.vk === ox.vk && nx.needed === ox.needed) && function(xx, px) {
            return xx === px || null !== xx && null !== px && xx.key === px.key && JSON.stringify([xx.params, xx.keys]) === JSON.stringify([px.params, px.keys])
          }(vx, hx.live) && function(xx, px) {
            return xx.mode === px.mode && xx.detail === px.detail && xx.next === px.next && xx.nextState === px.nextState
          }(dx, hx.wrench) && YN(Yx, hx.plan) && qx === hx.atomic)) {
          var nx, ox;
          this.snapshot = null === Ix ? {
            ...hx,
            visible: !1
          } : {
            info: Ix,
            visible: !0,
            tool: cx,
            live: vx,
            wrench: dx,
            plan: Yx,
            atomic: qx
          };
          for (const xx of this.listeners) xx()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = WI, this.Fk = 0, this.vk = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(xx, px, gx) {
        if (null === gx || 0 === px || !Fx() || !JI(this.resolve(xx, px).rootName)) return !1;
        const Zx = `${gx[0]},${gx[1]},${gx[2]},${px}`,
          Px = performance.now();
        return Zx === this.afloatKey && Px - this.afloatAt < GI ? this.afloat : (this.afloatKey = Zx, this.afloatAt = Px, function(xx, px) {
          for (const [gx, Zx, Px] of DI) {
            const Ux = px(xx[0] + gx, xx[1] + Zx, xx[2] + Px);
            if (void 0 === Ux || null !== Ux && !JI(Ux)) return !1
          }
          return !0
        }(gx, ((px, gx, Zx) => function(xx, px, gx, Zx) {
          if (!xx.isBlockInLoadedChunk(px, gx, Zx)) return;
          const Px = xx.getBlockId(px, gx, Zx);
          return 0 === Px ? null : xx.getMetaInfo(Px).rootName
        }(xx, px, gx, Zx))))
      }
      liveMoved(xx) {
        var px;
        const {
          livePos: gx
        } = this;
        return null === xx || xx[0] !== gx[0] || xx[1] !== gx[1] || xx[2] !== gx[2] || (null === (px = this.live) || void 0 === px ? void 0 : px.version()) !== this.liveVersion
      }
      updatePlan(xx) {
        const px = null === xx ? "" : xx.join(","),
          gx = performance.now();
        if (px === this.planPos && gx - this.planMs < 250) return !1;
        this.planPos = px, this.planMs = gx;
        const Zx = null === xx ? null : this.planAt([xx[0], xx[1], xx[2]]),
          Px = !YN(Zx, this.plan);
        return this.plan = Zx, Px
      }
      besideMaker(xx, px, gx) {
        let {
          info: Zx
        } = xx;
        if (null === Zx) return null;
        let Px = this.besideMakerById.get(px);
        if (void 0 === Px) {
          const xx = "cryo" === gx ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Px = {
            ...Zx,
            detail: `${tI}${xx}`,
            detailItem: null
          }, this.besideMakerById.set(px, Px)
        }
        return Px
      }
      hanging(xx) {
        let {
          info: px,
          rootName: gx
        } = xx;
        if (null === px) return null;
        let Zx = this.afloatByRoot.get(gx);
        return void 0 === Zx && (Zx = {
          ...px,
          detail: `${tI}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(gx, Zx)), Zx
      }
      rowsOf(xx, px) {
        if (null === px) return KI;
        const gx = `${xx}|${px}`;
        let Zx = this.rowsByKey.get(gx);
        if (void 0 === Zx) {
          const Px = function(xx, px) {
            var gx;
            if (!(xx in np)) return [];
            const Zx = null !== (gx = op[xx]) && void 0 !== gx ? gx : [],
              Px = new Map;
            for (const bx of hU(xx, px))
              if ((Zx.includes(bx) || qU(bx.output) && dU(bx.output) > Zp(xx)) && dU(bx.output) <= px) {
                var Ux;
                const xx = null !== (Ux = Px.get(bx.output)) && void 0 !== Ux ? Ux : [];
                xx.push(bx.input), Px.set(bx.output, xx)
              } return oU([...Px], (xx => {
              let [px] = xx;
              return -dU(px)
            })).map((xx => {
              let [px, gx] = xx;
              return {
                output: px,
                inputs: gx
              }
            }))
          }(xx, px);
          Zx = Px.length > 0 ? Px : KI, this.rowsByKey.set(gx, Zx)
        }
        return Zx
      }
      resolve(xx, px) {
        const {
          rootId: gx,
          rootName: Zx
        } = xx.getMetaInfo(px), Px = (0, Ug.k)(Zx) ? px : gx;
        let Ux = this.byRootId.get(Px);
        const bx = Fx();
        if (void 0 === Ux || Ux.nuclear !== bx) {
          var fx;
          const gx = function(xx) {
            return oZ(BI, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx)
          }(Zx, xx.blockIdToBlockName(px));
          Ux = {
            info: gx,
            rootName: Zx,
            live: null !== gx && !0 === (null === (fx = this.live) || void 0 === fx ? void 0 : fx.handles(Zx)),
            nuclear: bx
          }, this.byRootId.set(Px, Ux)
        }
        return Ux
      }
    }
    const GI = 500;
    const SI = (0, Zx.memo)((function(xx) {
        var px, gx;
        let {
          store: Px
        } = xx;
        const {
          t: Ux
        } = (0, aP.D)(), [bx, Fx] = (0, Zx.useState)((() => Px.get()));
        (0, Zx.useEffect)((() => (Fx(Px.get()), Px.subscribe((() => {
          Fx(Px.get())
        })))), [Px]);
        const {
          openInGameMenuName: fx,
          openEverythingMenuName: zx,
          isTouchScreen: kx
        } = (0, UP.p)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: sx,
          tool: ax,
          live: wx,
          wrench: Nx,
          atomic: lx
        } = bx, Ix = bx.visible && null === fx && null === zx;
        if (null === sx) return null;
        const cx = null !== Nx.detail ? Ux(Nx.detail) : null !== (px = bx.plan) && void 0 !== px && px.ctrl ? Ux("buildAFactory2Game:lookPlanCtrl") : null !== sx.detail ? Ux(sx.detail, null === sx.detailItem ? void 0 : {
          item: Ux(sx.detailItem)
        }) : null;
        return (0, bU.jsxs)("div", {
          className: fP()("Baf2LookTarget", {
            Visible: Ix
          }),
          "aria-hidden": !Ix,
          children: [(0, bU.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Ux(sx.name)
          }), null !== bx.plan && (0, bU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ux(bx.plan.key, {
              kind: Ux(bx.plan.kindKey),
              w: String(bx.plan.w),
              h: String(bx.plan.h),
              d: String(bx.plan.d),
              count: String(bx.plan.count)
            })
          }), void 0 !== (null === (gx = bx.plan) || void 0 === gx ? void 0 : gx.why) && (0, bU.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Ux(bx.plan.why)
          }), null !== Nx.mode && (0, bU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ux(Nx.mode)
          }), null !== ax ? (0, bU.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Ux(ax.key, {
              item: Ux(ax.needed),
              vk: null === ax.vk ? "" : Ux(ax.vk)
            })
          }) : null !== wx ? (0, bU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ux(wx.key, ef(Ux, wx))
          }) : null !== cx && (0, bU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cx
          }), lx.length > 0 && (0, bU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ux("buildAFactory2Game:lookAtomicRecipes", {
              list: lx.map((xx => {
                let {
                  output: px,
                  inputs: gx
                } = xx;
                const Zx = gx.length > 1 ? ` ${Ux("buildAFactory2Game:recipeMore",{count:String(gx.length-1)})}` : "";
                return `${Ux((0,OP.e)(gx[0]))}${Zx} \u2192 ${Ux((0,OP.e)(px))}`
              })).join(", ")
            })
          }), null !== Nx.next && (0, bU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ux(Nx.next, {
              state: null === Nx.nextState ? "" : Ux(Nx.nextState),
              use: Ux(kx ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      uI = [],
      iI = [
        [0, -1, 0]
      ];

    function rI(xx) {
      const px = [xx];
      for (let gx = 1; gx <= 4; gx++) gx > 1 && px.push(`${xx}|meta|rot${gx}`), px.push(`${xx}|meta|rot${gx}|Running`);
      return px
    }

    function mI(xx, px) {
      return [Math.floor(xx[0] / px), Math.floor(xx[1] / px), Math.floor(xx[2] / px)]
    }

    function EI(xx, px, gx) {
      return `${xx},${px},${gx}`
    }

    function jI(xx) {
      const px = xx.split("|")[0];
      if (!xg(px)) return uI;
      const gx = np[px];
      if (Sp(gx)) return iI;
      const Zx = El(xx);
      return ip(gx) ? [
        [-Zx[0], -Zx[1], -Zx[2]]
      ] : zP(gx) ? function(xx, px) {
        const gx = xx[0] - 2 * px[0],
          Zx = xx[2] - 2 * px[2],
          Px = [];
        for (let Ux = -1; Ux <= 1; Ux++)
          for (let px = -1; px <= 1; px++) Px.push([gx + Ux, xx[1], Zx + px]);
        return Px
      }([0, 0, 0], Zx) : uI
    }
    const RI = [.5, .5, .5],
      AI = [.2, .8, .3],
      xc = [.45, 1, .5];
    class pc {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(xx) {
        this.indexed = !0;
        for (const px of cp)
          for (const gx of rI(px)) {
            const px = xx.blockNameToBlockId(gx, !0),
              Zx = jI(gx);
            null !== px && Zx.length > 0 && (this.offsetsList.push(Zx), this.offsetsIndexById[px] = this.offsetsList.length)
          }
      }
      onAfterRender(xx, px) {
        this.indexed || this.index(xx);
        const gx = performance.now();
        if (gx - this.lastCheckMs < 100) return;
        this.lastCheckMs = gx, this.checks++;
        const Zx = Sw.f.Is,
          [Px, Ux, bx] = mI(px, Zx);
        let Fx = !1;
        const fx = [];
        let zx = 0;
        for (let kx = Px - 2; kx <= Px + 2; kx++)
          for (let px = Ux - 1; px <= Ux + 1; px++)
            for (let Px = bx - 2; Px <= bx + 2; Px++) {
              const Ux = zx++,
                bx = EI(kx, px, Px),
                sx = xx.getChunkVersion(kx, px, Px);
              let ax = this.chunks.get(bx);
              null !== sx ? (ax || (ax = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(bx, ax)), ax.seenAt = this.checks, ax.checkedVersion !== sx && (ax.checkedVersion = sx, Fx = !0), ax.scannedVersion !== sx && gx - ax.scannedAt >= 500 && fx.push({
                slot: Ux,
                entry: ax,
                origin: [kx * Zx, px * Zx, Px * Zx]
              })) : (Fx ||= void 0 !== ax, this.chunks.delete(bx))
            }
        this.scanDue(xx, fx) && (Fx = !0);
        for (const [kx, sx] of this.chunks) sx.seenAt !== this.checks && (Fx ||= sx.machines.length > 0, this.chunks.delete(kx));
        for (const kx of this.chunks.values())
          for (const [px, gx, Zx] of kx.cellChunks)(Math.abs(px - Px) > 2 || Math.abs(gx - Ux) > 1 || Math.abs(Zx - bx) > 2) && this.watchCellChunk(xx, px, gx, Zx) && (Fx = !0);
        for (const [kx, sx] of this.cellChunks) sx.seenAt !== this.checks && this.cellChunks.delete(kx);
        Fx && this.refresh(xx)
      }
      dispose(xx) {
        this.clearMeshes(xx), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(xx, px) {
        const gx = Math.max(px.findIndex((xx => {
          let {
            slot: px
          } = xx;
          return px >= this.scanFrom
        })), 0);
        let Zx = 96;
        for (let Px = 0; Px < px.length; Px++) {
          const {
            slot: Ux,
            entry: bx,
            origin: Fx
          } = px[(gx + Px) % px.length];
          if (Zx -= this.scan(xx, bx, Fx), Zx <= 0) {
            this.scanFrom = Ux + 1;
            break
          }
        }
        return px.length > 0
      }
      scan(xx, px, gx) {
        let [Zx, Px, Ux] = gx;
        const bx = Sw.f.Is,
          Fx = this.hits;
        Fx.length = 0;
        const fx = xx.scanBlocks(Zx, Px, Ux, Zx + bx, Px + bx, Ux + bx, this.offsetsIndexById, Fx),
          zx = [];
        for (let kx = 0; kx < Fx.length; kx += 4) zx.push({
          pos: [Fx[kx], Fx[kx + 1], Fx[kx + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Fx[kx + 3]] - 1]
        });
        return px.machines = zx, px.cellChunks = function(xx, px) {
          const gx = new Set,
            Zx = [];
          for (const {
              pos: Px,
              offsets: Ux
            }
            of xx)
            for (const [xx, bx, Fx] of Ux) {
              const Ux = mI([Px[0] + xx, Px[1] + bx, Px[2] + Fx], px),
                fx = EI(...Ux);
              gx.has(fx) || (gx.add(fx), Zx.push(Ux))
            }
          return Zx
        }(zx, bx), px.scannedVersion = px.checkedVersion, px.scannedAt = performance.now(), Math.max(fx, 1)
      }
      watchCellChunk(xx, px, gx, Zx) {
        const Px = EI(px, gx, Zx),
          Ux = xx.getChunkVersion(px, gx, Zx),
          bx = this.cellChunks.get(Px);
        return null === Ux ? this.cellChunks.delete(Px) : (null === bx || void 0 === bx ? void 0 : bx.version) === Ux ? (bx.seenAt = this.checks, !1) : (this.cellChunks.set(Px, {
          version: Ux,
          seenAt: this.checks
        }), !0)
      }
      refresh(xx) {
        const px = function(xx, px) {
            const gx = new Set,
              Zx = [];
            for (const {
                pos: Px,
                offsets: Ux
              }
              of xx)
              for (const [xx, bx, Fx] of Ux) {
                const Ux = Px[0] + xx,
                  fx = Px[1] + bx,
                  zx = Px[2] + Fx,
                  kx = `${Ux},${fx},${zx}`;
                gx.has(kx) || (gx.add(kx), px(Ux, fx, zx) && Zx.push([Ux, fx, zx]))
              }
            return Zx
          }([...this.chunks.values()].flatMap((xx => xx.machines)), ((px, gx, Zx) => xx.isBlockInLoadedChunk(px, gx, Zx) && 0 === xx.getBlockId(px, gx, Zx))),
          gx = px.join(";");
        gx !== this.shownKey && (this.shownKey = gx, this.clearMeshes(xx), px.length > 0 && (this.meshes = [this.build(xx, px, !1), this.build(xx, px, !0)]))
      }
      build(xx, px, gx) {
        const Zx = px[0],
          Px = [],
          Ux = [];
        for (const [bx, Fx, fx] of px)(0, uw.f)(Px, Ux, [bx - Zx[0] + .5, Fx - Zx[1] + .5, fx - Zx[2] + .5], RI, gx);
        return xx.createGameMesh({
          positions: Px,
          indices: Ux
        }, {
          rgb: gx ? xc : AI,
          alpha: .4
        }, Zx)
      }
      clearMeshes(xx) {
        for (const px of this.meshes) xx.disposeGameMesh(px);
        this.meshes = []
      }
    }
    const gc = 1 / .6,
      Zc = 200,
      Pc = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Uc = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      bc = 2 * Math.PI / 3;
    class Fc {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pc;
        this.style = xx, this.particles = null, this.points = new Float32Array(800), this.budget = Zc, this.lastMs = 0
      }
      static blade() {
        return new Fc(Uc)
      }
      RI(xx, px) {
        const gx = Math.min(px.arcStruck, px.arcPoints.length);
        this.draw(xx, [px.arcFrom, ...px.arcPoints], px.arcPoints.slice(0, gx))
      }
      onBlade(xx, px) {
        const [gx, Zx, Px] = px.bladeCentre, [Ux, bx] = px.bladeFacing, Fx = gx - 1.5 * Ux, fx = Px - 1.5 * bx, zx = Math.atan2(bx, Ux), kx = [];
        for (let sx = 0; sx <= 8; sx++) {
          const xx = zx - bc / 2 + bc * sx / 8;
          kx.push([Fx + 2.5 * Math.cos(xx), Zx, fx + 2.5 * Math.sin(xx)])
        }
        this.draw(xx, kx, px.bladeStruck)
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null
      }
      draw(xx, px, gx) {
        if (!xx.particlesEnabled() || px.length < 2) return;
        const Zx = performance.now();
        this.budget = Math.min(Zc, this.budget + (Zx - this.lastMs) / 1e3 * Zc), this.lastMs = Zx;
        const Px = [];
        let Ux = 0,
          bx = px[0];
        for (const cx of px.slice(1)) {
          const xx = Math.min(48, Math.round(Math.hypot(cx[0] - bx[0], cx[1] - bx[1], cx[2] - bx[2]) * this.style.perBlock));
          Px.push([bx, cx, xx]), Ux += xx, bx = cx
        }
        const Fx = gx.length;
        Ux += 10 * Fx;
        const fx = Ux > this.budget ? this.budget / Ux : 1;
        if (0 === Ux || fx * Ux < 1) return;
        const zx = px[0],
          [kx, sx, ax] = zx,
          wx = this.points;
        let Nx = 0;
        const lx = (xx, px, gx, Zx) => {
          const Px = 4 * Nx;
          wx[Px] = xx - kx, wx[Px + 1] = px - sx, wx[Px + 2] = gx - ax, wx[Px + 3] = Zx, Nx++
        };
        Px.forEach(((xx, px) => {
          let [gx, Zx, Px] = xx;
          const Ux = Math.min(Math.floor(Px * fx), Zc - Nx),
            bx = Math.hypot(Zx[0] - gx[0], Zx[1] - gx[1], Zx[2] - gx[2]),
            Fx = 0 === px && bx > 0 ? Math.min(.5, .1 * bx) / bx : 0;
          for (let fx = 0; fx < Ux; fx++) {
            const xx = Fx + (fx + .5) / Ux * (1 - Fx);
            lx(gx[0] + (Zx[0] - gx[0]) * xx, gx[1] + (Zx[1] - gx[1]) * xx, gx[2] + (Zx[2] - gx[2]) * xx, .15)
          }
        }));
        const Ix = Math.floor(10 * fx);
        for (let cx = 0; cx < Fx; cx++) {
          const [xx, px, Zx] = gx[cx];
          for (let gx = 0; gx < Ix && Nx < Zc; gx++) lx(xx, px, Zx, 2.5)
        }
        this.budget -= Nx, this.particles ??= xx.createParticles(function(xx) {
          const [px, gx] = xx.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: xx.life[0] / gc,
            maxLifeTime: xx.life[1] / gc,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [px[0], px[1], px[2], 1],
              maxColor: [gx[0], gx[1], gx[2], 1]
            }, {
              timeFraction: 1,
              minColor: [px[0], px[1], px[2], 0],
              maxColor: [gx[0], gx[1], gx[2], 0]
            }],
            blendMode: kF.g.Add
          }
        }(this.style), {
          pos: zx
        }), this.particles.emitPoints(zx, wx, Nx)
      }
    }
    const fc = new Set(["Sky Spring"]);

    function zc(xx, px, gx) {
      const Zx = xx.split("|")[0];
      return "Air" !== px || gx || ! function(xx) {
        const px = xx.split("|")[0];
        return void 0 !== jp[px] || fc.has(px)
      }(Zx) ? null : xx
    }
    class kc {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(xx) {
        const px = xx - this.lastTapAt >= 300;
        return this.lastTapAt = xx, px
      }
    }
    class sc {
      constructor() {
        this.presses = new kc, this.predicted = null
      }
      tap(xx, px) {
        const gx = this.presses.isNewPress(px);
        return gx && (this.predicted = {
          station: xx,
          at: px
        }), gx
      }
      consumeServerOpen(xx, px) {
        const gx = this.predicted;
        return !(null === gx || gx.station !== xx || px - gx.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class ac {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(xx, px) {
        return xx && (this.thrustAt = px), px - this.thrustAt < 200
      }
    }
    const wc = [.1, .05, .1],
      Nc = {
        texture: "effect_5",
        capacity: Math.ceil(48),
        minLifeTime: .35,
        maxLifeTime: .8,
        minEmitPower: 1,
        maxEmitPower: 2,
        minSize: .2,
        maxSize: .45,
        emitRate: 0,
        gravity: [0, -2, 0],
        dir1: [-.15, -1, -.15],
        dir2: [.15, -1, .15],
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 217, 77, 1],
          maxColor: [255, 242, 128, 1]
        }, {
          timeFraction: 1,
          minColor: [120, 30, 0, 1],
          maxColor: [150, 45, 5, 1]
        }],
        blendMode: kF.g.OneOne
      };
    class lc {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new ac, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      RI(xx, px) {
        for (const [gx, Zx] of px.baf2JetFlames) xx.isLocalPlayer(gx) || (Zx ? this.lit.add(gx) : this.lit.delete(gx))
      }
      onAfterRender(xx, px) {
        const gx = performance.now(),
          Zx = this.hold.lit(this.selfThrusting(xx, px), gx);
        for (const [Px, Ux] of this.flames)(Px === px ? Zx : this.lit.has(Px)) || this.setEmitting(Ux, !1), Px === px || xx.getPositionView(Px) ? !Ux.emitting && gx - Ux.offAt >= 1300 && (Ux.particles.stop(), this.flames.delete(Px)) : (Ux.particles.dispose(), this.flames.delete(Px), this.lit.delete(Px));
        Zx && this.draw(xx, px, px);
        for (const Px of this.lit) this.draw(xx, px, Px)
      }
      dispose() {
        for (const xx of this.flames.values()) xx.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(xx, px) {
        var gx;
        const Zx = xx.getLocalPlayerMovement();
        return !!Zx && (null !== (Px = {
          option: null !== (gx = xx.getClientOption(px, "jumpHoldThrust")) && void 0 !== gx ? gx : null,
          jumping: Zx.jumpHeld,
          onGround: Zx.onGround,
          alive: xx.isAlive(px)
        }).option && Px.option.maxUpSpeed >= 0 && Px.jumping && !Px.onGround && Px.alive);
        var Px
      }
      draw(xx, px, gx) {
        var Zx, Px;
        const Ux = this.pos;
        if (!xx.readDrawnPosition(gx, Ux)) return;
        const bx = xx.readDrawnPosition(px, this.camera) ? this.camera : Ux;
        if (!((Ux[0] - bx[0]) ** 2 + (Ux[1] - bx[1]) ** 2 + (Ux[2] - bx[2]) ** 2 < 1600) || !xx.particlesEnabled()) {
          const xx = this.flames.get(gx);
          return void(xx && this.setEmitting(xx, !1))
        }
        const Fx = null !== (Zx = this.flames.get(gx)) && void 0 !== Zx ? Zx : this.create(xx, gx, Ux),
          fx = null !== (Px = xx.getDrawnHeading(gx)) && void 0 !== Px ? Px : 0,
          zx = this.at;
        zx[0] = Ux[0] - .35 * Math.sin(fx), zx[1] = Ux[1] + 1.05, zx[2] = Ux[2] - .35 * Math.cos(fx), Fx.particles.moveTo(zx), this.setEmitting(Fx, !0)
      }
      setEmitting(xx, px) {
        xx.emitting !== px && (xx.emitting = px, px || (xx.offAt = performance.now()), xx.particles.setEmitRate(px ? 60 : 0))
      }
      create(xx, px, gx) {
        const Zx = {
          particles: xx.createParticles(Nc, {
            pos: gx,
            half: wc
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(px, Zx), Zx
      }
    }

    function Ic(xx) {
      return "Reactor Frame" === rg("reactor", xx)
    }

    function cc(xx) {
      return Hg("reactor", xx) && !Ic(xx) && (xx.startsWith("Reactor Glass") || xx.startsWith("Reactor Port"))
    }
    const vc = "baf2Goal";
    class dc {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [vP.m.subscribe("setDirectionArrow", (xx => {
          let {
            id: px,
            position: gx
          } = xx;
          px === vc && (this.goal = gx, this.checkedAt = -1 / 0)
        })), vP.m.subscribe("clearDirectionArrow", (xx => {
          let {
            id: px
          } = xx;
          null !== px && px !== vc || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const xx of this.subs) vP.m.unsubscribe(xx)
      }
      sideOf(xx, px, gx, Zx) {
        const Px = this.goal;
        if (!Px) return 0;
        gx - this.checkedAt > 1e3 && (this.checkedAt = gx, this.open = function(xx, px) {
          const [gx, Zx, Px] = xx.map(Math.floor);
          if (!cc(px(gx, Zx, Px))) return null;
          for (const [Ux, bx] of [
              [1, 0],
              [0, 1]
            ]) {
            const xx = px(gx + Ux, Zx, Px + bx),
              Fx = px(gx - Ux, Zx, Px - bx);
            if (Ic(Fx) && cc(xx)) return [Ux, 0, bx];
            if (Ic(xx) && cc(Fx)) return [0 - Ux, 0, 0 - bx]
          }
          return null
        }(Px, ((px, gx, Zx) => xx.blockIdToBlockName(xx.getBlockId(px, gx, Zx)))));
        const Ux = this.open;
        if (!Ux) return 0;
        const bx = Zx(Px);
        if (Math.abs(bx.x - px.x) > .05 || Math.abs(bx.y - px.y) > .05) return 0;
        const Fx = Zx([Px[0] + Ux[0], Px[1], Px[2] + Ux[2]]).x - bx.x;
        return Math.abs(Fx) < .3 ? 0 : Fx > 0 ? 1 : -1
      }
    }
    class Yc {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new dc, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.DN = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.wq = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((xx => {
          for (const px of xx) px.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(px.target, px.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.DN || this.clear()
        }, window.addEventListener("resize", this.wq)
      }
      onAfterRender(xx, px) {
        var gx;
        this.api = xx, this.project = null !== (gx = null === px || void 0 === px ? void 0 : px.projectWorldPosToScreenPos) && void 0 !== gx ? gx : null, this.queued || this.DN || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.DN = !0;
        for (const xx of this.moved.keys()) xx.style.transform = "";
        this.moved.clear();
        for (const xx of this.sideLabels.keys()) xx.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.wq)
      }
      clear() {
        for (const Ux of this.moved.keys()) Ux.isConnected || this.moved.delete(Ux);
        for (const Ux of this.sideLabels.keys()) Ux.isConnected || this.sideLabels.delete(Ux);
        if (0 === this.arrows.length) return;
        const xx = performance.now(),
          px = xx - this.refreshedAt > 1e3;
        px && (this.refreshedAt = xx, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const gx = this.trackerBox(),
          Zx = this.barsBox(),
          Px = this.toastBox(px);
        (gx || Zx || Px) && px && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Ux = 0; Ux < this.arrows.length; Ux++) {
          const px = this.arrows[Ux];
          this.labelOffsets.set(px, this.runLabelAside(px, xx));
          const bx = (gx ? this.shiftLeftOf(px, gx) : 0) || this.shiftOnScreen(px),
            Fx = Math.min(Zx ? this.liftAbove(px, Zx, bx) : 0, Px ? this.liftAbove(px, Px, bx) : 0),
            fx = this.moved.get(px);
          if (0 !== bx || 0 !== Fx) {
            const xx = 0 === Fx ? `translateX(${bx}px)` : `translate(${bx}px, ${Fx}px)`;
            fx !== xx && (px.style.transform = xx, this.moved.set(px, xx))
          } else void 0 !== fx && (px.style.transform = "", this.moved.delete(px))
        }
      }
      trackerBox() {
        var xx, px;
        const gx = null !== (xx = this.tracker) && void 0 !== xx && xx.isConnected ? this.tracker : null !== (px = this.trackers[0]) && void 0 !== px ? px : null;
        if (gx !== this.tracker && this.watch(gx), this.boxStale && gx) {
          var Zx, Px, Ux;
          this.boxStale = !1;
          const xx = gx.closest(".NoRoom") ? null : gx.getBoundingClientRect(),
            px = xx && xx.width > 0 ? null === (Zx = this.hud) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect() : void 0,
            bx = xx && px ? Math.max(xx.top, px.top) : null !== (Px = null === xx || void 0 === xx ? void 0 : xx.top) && void 0 !== Px ? Px : 0,
            Fx = xx && px ? Math.min(xx.bottom, px.bottom) : null !== (Ux = null === xx || void 0 === xx ? void 0 : xx.bottom) && void 0 !== Ux ? Ux : 0;
          this.box = xx && xx.width > 0 && Fx > bx ? {
            left: xx.left,
            top: bx,
            right: xx.right,
            bottom: Fx
          } : null
        }
        return gx ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var xx;
          this.barsStale = !1;
          const px = null === (xx = this.statBars[0]) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
          this.bars = px && px.width > 0 && px.height > 0 ? {
            left: px.left,
            top: px.top,
            right: px.right,
            bottom: px.bottom
          } : null
        }
        return this.bars
      }
      toastBox(xx) {
        var px;
        const gx = null !== (px = this.toasts[0]) && void 0 !== px ? px : null;
        if (gx !== this.toastEl || xx && gx) {
          this.toastEl = gx;
          const xx = null === gx || void 0 === gx ? void 0 : gx.getBoundingClientRect();
          this.toast = xx && xx.width > 0 && xx.height > 0 ? {
            left: xx.left,
            top: xx.top,
            right: xx.right,
            bottom: xx.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(xx, px, gx) {
        var Zx;
        const Px = this.anchorOf(xx);
        if (!Px) return 0;
        const Ux = Px.x + gx + (null !== (Zx = this.labelOffsets.get(xx)) && void 0 !== Zx ? Zx : 0),
          {
            halfWidth: bx,
            labelled: Fx
          } = this.extentOf(xx),
          fx = Px.y + this.em * (Fx ? 6.2 : 3);
        return fx < px.top - 6 || Ux + bx < px.left - 6 || Ux - bx > px.right + 6 ? 0 : px.top - 6 - fx
      }
      watch(xx) {
        var px, gx;
        this.tracker && this.sizes.unobserve(this.tracker), null === (px = this.hud) || void 0 === px || px.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = xx, this.hud = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.closest(".Baf2QuestHud")) && void 0 !== gx ? gx : null, this.box = null, this.boxStale = !0, xx && this.sizes.observe(xx), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(xx, px) {
        var gx;
        const Zx = this.anchorOf(xx);
        if (!Zx) return 0;
        const {
          y: Px
        } = Zx, Ux = Zx.x + (null !== (gx = this.labelOffsets.get(xx)) && void 0 !== gx ? gx : 0), bx = this.em, {
          halfWidth: Fx,
          labelled: fx
        } = this.extentOf(xx), zx = Px - bx, kx = Ux + Fx;
        return Px + bx * (fx ? 6.2 : 3) < px.top || zx > px.bottom || kx < px.left - 6 || Ux - Fx > px.right ? 0 : Math.max(px.left - 6 - kx, 6 - (Ux - Fx))
      }
      shiftOnScreen(xx) {
        var px;
        const gx = this.anchorOf(xx);
        if (!gx) return 0;
        const {
          halfWidth: Zx
        } = this.extentOf(xx), Px = gx.x + (null !== (px = this.labelOffsets.get(xx)) && void 0 !== px ? px : 0), Ux = Px + Zx - (this.innerWidth - 6);
        return Ux > 0 ? -Ux : Math.max(0, 6 - (Px - Zx))
      }
      runLabelAside(xx, px) {
        var gx;
        let Zx = null;
        for (let bx = 0; bx < xx.children.length; bx++) xx.children[bx].classList.contains("DirectionArrowLabel") && (Zx = xx.children[bx]);
        if (!Zx) return 0;
        const Px = xx.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(xx) : null,
          Ux = (Px && this.api ? this.side.sideOf(this.api, {
            x: Px.x / this.innerWidth * 100,
            y: Px.y / this.innerHeight * 100
          }, px, this.project) : 0) * this.halfWidthOf(Zx);
        return Ux !== (null !== (gx = this.sideLabels.get(Zx)) && void 0 !== gx ? gx : 0) && (Zx.style.transform = 0 === Ux ? "" : `translateX(-50%) translateX(${Ux}px)`, 0 === Ux ? this.sideLabels.delete(Zx) : this.sideLabels.set(Zx, Ux)), Ux
      }
      extentOf(xx) {
        let px = this.em,
          gx = !1;
        for (let Zx = 0; Zx < xx.children.length; Zx++) {
          const Px = xx.children[Zx],
            Ux = Px.classList.contains("DirectionArrowLabel");
          gx ||= Ux, (Ux || Px.classList.contains("DirectionArrowDistance")) && (px = Math.max(px, this.halfWidthOf(Px)))
        }
        return {
          halfWidth: px,
          labelled: gx
        }
      }
      halfWidthOf(xx) {
        let px = this.halfWidths.get(xx);
        return void 0 === px && (px = xx.offsetWidth / 2, this.halfWidths.set(xx, px), this.sizes.observe(xx), this.labels.add(xx)), px
      }
      forgetGoneLabels() {
        for (const xx of this.labels) xx.isConnected || (this.sizes.unobserve(xx), this.halfWidths.delete(xx), this.labels.delete(xx))
      }
      anchorOf(xx) {
        const px = xx.style.translate,
          gx = this.anchors.get(xx);
        if (gx && gx.translate === px && gx.innerWidth === this.innerWidth && gx.innerHeight === this.innerHeight) return gx;
        const Zx = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(px);
        if (!Zx) return null;
        const Px = {
          translate: px,
          x: parseFloat(Zx[1]) / 100 * this.innerWidth,
          y: parseFloat(Zx[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(xx, Px), Px
      }
    }
    const qc = "Baf2ArrowText";

    function hc(xx, px) {
      const gx = xx.rows.find((xx => xx.current));
      return Bx(xx.tutorial) && null !== gx && void 0 !== gx && gx.item && BP(gx) && Lx(gx.item).includes(px) ? gx.item : null
    }
    const nc = new class {
      constructor(xx) {
        this.select = xx, this.picks = new Map
      }
      open(xx, px, gx) {
        const Zx = hc(px, xx);
        null !== Zx && this.Cw(xx, Zx, gx)
      }
      follow(xx, px) {
        if (Fx())
          for (const [gx, {
              item: Zx,
              had: Px
            }] of this.picks) {
            const Ux = hc(xx, gx);
            Ux !== Zx && (null !== Ux && px(Zx) > Px ? this.Cw(gx, Ux, px) : this.picks.delete(gx))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Cw(xx, px, gx) {
        this.picks.set(xx, {
          item: px,
          had: gx(px)
        }), this.select(xx, px)
      }
    }(dP.o);

    function oc(xx) {
      return px => {
        let gx = 0;
        for (const Zx of xx.getInventoryItems())(null === Zx || void 0 === Zx ? void 0 : Zx.name) === px && (gx += null === Zx.amount ? 1 : Math.max(Zx.amount, 0));
        return gx
      }
    }

    function Lc(xx, px, gx, Zx) {
      xx.getClientOption(px, "canCraft") && "inventory" !== UP.e.get("openInGameMenuName") && (nc.open(gx, Zx.get(), oc(xx)), vP.m.Ak("toggleMenu", `inventory|${gx}`))
    }
    let Tc = null,
      Cc = !1;

    function Hc(xx) {
      const px = (0, UU.b)();
      xx === Tc && px === Cc || (Tc = xx, Cc = px, (0, dP.r)(function(xx, px) {
        const gx = new Map;
        for (let Zx = xx + 1; Zx <= Px.length; Zx++) {
          const Px = LU(Zx, xx, px);
          if (Px)
            for (const px of cx(Zx).unlocks) gx.set(px, {
              ...Px,
              stepsAway: Zx - xx
            })
        }
        return gx
      }(xx, px)))
    }

    function Bc() {
      return (0, dP.w)(oU(Object.keys(ox), dU)), () => {
        (0, dP.w)([])
      }
    }

    function ec(xx, px, gx) {
      var Zx, Px;
      const Ux = xx.getTargetedBlock();
      if (!Ux || ! function(xx, px, gx) {
          if ("Chest" !== px) return !1;
          const Zx = xx.split("|")[0];
          if (!xg(Zx) || 0 === np[Zx].outputSlots.length) return !1;
          const Px = El(xx);
          return gx[0] === Px[0] && gx[1] === Px[1] && gx[2] === Px[2]
        }(gx, null === (Zx = xx.GPx(px)) || void 0 === Zx ? void 0 : Zx.name, Ux.normal)) return !1;
      const [bx, Fx, fx] = Ux.qI, zx = xx.getBlockId(bx, Fx, fx);
      return 0 === zx || !0 === (null === (Px = Cx.i[zx]) || void 0 === Px ? void 0 : Px.canBePlacedOver)
    }
    var Xc = gx(39782);
    const yc = new Set(bg.e);
    class Dc {
      constructor(xx) {
        this.toasts = xx, this.lastAt = -1 / 0
      }
      onAltAction(xx, px, gx) {
        const Zx = xx.getTargetedBlock();
        if (!Zx || function(xx) {
            const px = xx.split("|")[0];
            return xg(px) || null !== NZ(px) || hx(px) || bg.e.includes(px)
          }(gx) && !yc.has(gx.split("|")[0])) return;
        const Px = xx.GPx(px);
        if (!Px || !yc.has(Px.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Ux = Px.typeObj.id,
          [bx, Fx, fx] = Zx.qI,
          zx = xx.getBlockId(bx, Fx, fx),
          kx = Cx.i[zx];
        (0 === zx || null !== kx && void 0 !== kx && kx.Jw || null !== kx && void 0 !== kx && kx.canBePlacedOver) && xx.isSolidToPlayerBlockId(Ux) && xx.canModifyBlockAt(bx, Fx, fx) && xx.sPx(bx, Fx, fx, Ux) && !xx.sPx(bx, Fx, fx, Ux, px) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Mx.oe)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Mx.I.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Jc {
      constructor(xx) {
        this.show = xx, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(xx, px, gx) {
        var Zx;
        if (!px) return this.started = null, void this.gatedThisHold.clear();
        if (!xx) return void(this.started = null);
        const Px = `${xx.x},${xx.y},${xx.z},${xx.vk}`;
        if (Px === this.started) return;
        this.started = Px;
        const Ux = LZ(xx.y) ? eI(xx.block, xx.vk, xx.level) : null;
        if (null === Ux || this.gatedThisHold.has(Px)) return;
        this.gatedThisHold.add(Px);
        const bx = xx.block.split("|")[0];
        gx - (null !== (Zx = this.hintedAt.get(bx)) && void 0 !== Zx ? Zx : -1 / 0) < 5e3 || (this.hintedAt.set(bx, gx), this.show({
          baf2ToastText: XI(Ux, xx.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Qc = gx(47);

    function Kc(xx, px) {
      const gx = [...xx.baf2CoreBankPaused];
      for (const [Px] of xx.baf2CoreBanked) gx.push(Px);
      for (const bx of Px) {
        for (const {
            item: xx
          }
          of bx.cost) gx.push(xx);
        for (const xx of bx.newDeposits) gx.push(xx.block);
        for (const xx of bx.unlocks) gx.push(xx, Tx(xx));
        bx.reward && gx.push(bx.reward);
        for (const {
            item: xx
          }
          of null !== (Zx = null === (Ux = bx.charge) || void 0 === Ux ? void 0 : Ux.items) && void 0 !== Zx ? Zx : []) {
          var Zx, Ux;
          gx.push(xx)
        }
      }
      return {
        message: xx,
        itemNames: px([...new Set(gx)])
      }
    }
    const Wc = "baf2MultiblockGuide";
    const tc = new Map;
    const Oc = function(xx, px, gx, Px) {
      let {
        localPlayerId: Ux
      } = Px;
      const bx = new ub,
        Fx = new Da,
        zx = new Va,
        kx = new ta(zx),
        sx = (xx, px) => {
          px ? kx.observe(xx) : kx.unobserve(xx)
        },
        ax = new Wa,
        wx = new Ga(sx),
        Nx = xx => wx.covers(xx),
        lx = new zw;
      let Ix;
      const cx = new wb(((xx, px) => {
          Ix.sendMessageToServer(xx, px)
        })),
        vx = () => {
          cx.send("baf2QuestBookRequest", null)
        },
        Yx = xx => {
          cx.send(ex, xx)
        },
        qx = xx => function(xx, px, gx) {
          const Zx = {};
          for (const Px of gx) {
            let gx = tc.get(Px);
            void 0 === gx && (gx = xx.getItemStat(px, Px, "displayName"), tc.set(Px, gx)), Zx[Px] = gx
          }
          return Zx
        }(Ix, Ux, xx),
        nx = new oP(vx),
        ox = new qw((() => UP.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Lx = new xk(cx, nx, ox),
        Tx = new Tw,
        Hx = new Dc(ox),
        Bx = new Jc((xx => {
          ox.show(xx, xx.baf2ToastMs)
        })),
        yx = new Qw(sx),
        Dx = new UI(yx),
        Jx = new Ub,
        Qx = new CI,
        Kx = new Bb,
        Wx = new Gw({
          read: () => !1 !== Qc.e.getItem(Wc),
          write: xx => {
            Qc.e.setItem(Wc, xx)
          }
        }),
        tx = new NN(Wx),
        Ox = new cN(Wx),
        Vx = new WN(Wx, (xx => function(xx, px) {
          const gx = CF(px.w, px.h, px.d),
            Zx = new Uint8Array(gx);
          for (let Px = 0; Px < gx; Px++) {
            const gx = zN(xx, Mg(px, ig(px, Px)));
            Zx[Px] = null === gx ? 0 : nF(gx)
          }
          return Zx
        }(Ix, xx)), Yx),
        Sx = new tN(Wx, Yx),
        ux = new QN,
        ix = (xx, px) => {
          let [gx, Zx, Px] = xx;
          ux.answered(px) || ox.show({
            baf2ToastText: [(0, Mx.oe)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: gx,
                h: Zx,
                d: Px
              }
            }, Mx.I.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Vx.onSizeNotTaken(ix), Sx.onSizeNotTaken(ix);
      const rx = new GN,
        mx = new hl(Wx),
        Rx = new ol,
        Ax = new Ql(Rx),
        xp = new rl,
        gp = new bI,
        Zp = new II(gp),
        Pp = new TI(gp),
        Fp = gp.lookSource(),
        fp = new MI({
          handles: xx => Fp.handles(xx) || xx === Gx,
          line: (xx, px) => xx === Gx ? function(xx, px, gx) {
            var Zx;
            const Px = jx(null === (Zx = px.at(gx)) || void 0 === Zx ? void 0 : Zx.item);
            return null === Px ? {
              key: `${tI}lookFarmEmpty`
            } : {
              key: xx.blockIdToBlockName(xx.getBlockId(gx[0], gx[1], gx[2])).endsWith("|Running") ? `${tI}lookFarmRunning` : `${tI}lookFarmWaiting`,
              keys: {
                mob: Ex(Px)
              }
            }
          }(Ix, yx, px) : Fp.line(xx, px),
          version: () => Fp.version() + yx.version()
        }, (xx => dN(Wx.all(), xx, (xx => zN(Ix, xx)))), (() => nx.get().tier)),
        zp = new Fl,
        kp = new pc,
        ap = new Fc,
        wp = Fc.blade(),
        Np = new lc,
        lp = new Bw,
        Ip = new Yc,
        vp = new sc,
        dp = new kc;
      let Yp = -1 / 0,
        qp = -1 / 0,
        hp = -1 / 0;
      const op = () => {
          cx.send(pp, {
            baf2IslandsAction: "close"
          }), hp = Date.now()
        },
        Lp = [];

      function Tp(xx) {
        var px, gx, Zx, Px, Ux, bx, fx;
        "core" === (null === (px = Fx.get()) || void 0 === px ? void 0 : px.kind) && "core" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && cx.send(dx, {
          baf2CoreAction: "close"
        }), "power" === (null === (gx = Fx.get()) || void 0 === gx ? void 0 : gx.kind) && "power" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && cx.send("baf2PowerClose", null), "water" === (null === (Zx = Fx.get()) || void 0 === Zx ? void 0 : Zx.kind) && "water" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && cx.send(Up.A, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Px = Fx.get()) || void 0 === Px ? void 0 : Px.kind) && "terminal" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && cx.send(bp, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Ux = Fx.get()) || void 0 === Ux ? void 0 : Ux.kind) && "islands" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && op();
        const zx = gp.getStatus();
        "collider" === (null === (bx = Fx.get()) || void 0 === bx ? void 0 : bx.kind) && "collider" !== (null === xx || void 0 === xx ? void 0 : xx.kind) && zx && cx.send(sp, {
          baf2ColAt: zx.baf2ColAt,
          baf2ColAction: "close"
        });
        const kx = xx => "reactor" === xx || "battery" === xx;
        if (kx(null === (fx = Fx.get()) || void 0 === fx ? void 0 : fx.kind) && !kx(null === xx || void 0 === xx ? void 0 : xx.kind)) {
          var sx, ax, wx;
          const xx = "reactor" === (null === (sx = Fx.get()) || void 0 === sx ? void 0 : sx.kind) ? null === (ax = Vx.get()) || void 0 === ax ? void 0 : ax.status.baf2RxAt : null === (wx = Sx.get()) || void 0 === wx ? void 0 : wx.status.baf2BatAt;
          xx && Yx(Xx(xx, "close"))
        }
        "quests" === (null === xx || void 0 === xx ? void 0 : xx.kind) && vx(), Fx.set(xx), null === xx && Tx.release()
      }

      function Cp() {
        (0, PP.p)(), Tp(null)
      }
      let Hp = new Set,
        Bp = !1;
      const ep = {
        onCreate: xx => {
          Ix = xx, Ix.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const px of cp) {
            const xx = np[px].inputSlots ? FF(bx) : PF(px, bx, Jx, cx);
            Lp.push((0, gP.g)(px, xx))
          }
          Lp.push((0, PP.W)((0, Zx.createElement)(Zx.Fragment, null, (0, Zx.createElement)(ia, {
            controller: wx
          }), (0, Zx.createElement)(tw, {
            store: yx
          }), (0, Zx.createElement)(SI, {
            store: fp
          }), (0, Zx.createElement)(dw, {
            store: nx
          }), (0, Zx.createElement)(ow, {
            store: ox
          }), (0, Zx.createElement)(Cw, {
            store: Tx
          }), (0, Zx.createElement)(Xw, {
            store: lp
          }), (0, Zx.createElement)(MN, {
            store: rx
          }), (0, Zx.createElement)(Ll, {
            store: Rx
          })), {
            content: (0, Zx.createElement)(Ja, {
              requests: cx,
              store: Fx,
              power: Jx,
              water: Kx,
              reactor: Vx,
              battery: Sx,
              collider: gp,
              terminal: Qx,
              quests: nx,
              tutorial: Lx,
              close: PP.t,
              leave: () => {
                Tx.dropHeld(), (0, PP.p)()
              },
              askIslands: () => {
                hp = -1 / 0, Yp = Date.now(), cx.send(pp, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, PP.p)(), UP.e.set({
                  openEverythingMenuName: gg.k.SOCIAL
                })
              },
              showCore: xx => {
                Tp({
                  kind: "core",
                  core: xx
                }), cx.send(dx, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Tp(null)
            }
          })), Lp.push((0, ZP.q)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Tp({
                kind: "quests"
              }), (0, PP.G)()
            }
          })), Lp.push(function(xx, px) {
            let gx = null,
              Zx = () => {};
            const Px = px => {
              var Px;
              let {
                tutorial: Ux,
                tutorialKnown: bx
              } = px;
              (null === (Px = gx) || void 0 === Px ? void 0 : Px.tutorial) === Ux && gx.tutorialKnown === bx || (gx = {
                tutorial: Ux,
                tutorialKnown: bx
              }, Zx = (0, ZP.q)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Rz[Ux],
                icon: {
                  kind: "icon",
                  name: jz[Ux]
                },
                iconOnly: !0,
                disabled: !bx,
                className: "Baf2TutorialButton",
                onClick: () => {
                  xx.next()
                }
              }))
            };
            Px(px.get());
            const Ux = vP.m.subscribe(qP, Px);
            return () => {
              vP.m.unsubscribe(Ux), Zx()
            }
          }(Lx, nx)), Bp = !1, Lp.push((0, UU.e)((() => {
            null !== Tc && Hc(Tc)
          }))), Lp.push(Bc()), Lp.push(function() {
            const xx = vP.m.subscribe(qP, WP),
              px = () => {
                if (KP) {
                  const xx = KP;
                  KP = null, (0, dP.u)(xx)
                }
              },
              gx = vP.m.subscribe("toggleMenu", (xx => {
                "inventory" === (null === xx || void 0 === xx ? void 0 : xx.split("|")[0]) && px()
              })),
              Zx = vP.m.subscribe("appManagerUpdated|openInGameMenuName", (xx => {
                "inventory" === xx && px()
              }));
            return () => {
              vP.m.unsubscribe(xx), vP.m.unsubscribe(gx), vP.m.unsubscribe(Zx)
            }
          }()), Lp.push(function(xx) {
            const px = oc(xx),
              gx = vP.m.subscribe(qP, (xx => {
                nc.follow(xx, px)
              }));
            return () => {
              vP.m.unsubscribe(gx), nc.clear()
            }
          }(Ix)), Lp.push(function() {
            const xx = document.documentElement,
              px = (0, sw.d)(".InvenBodyRight", [], (() => {
                const px = document.querySelector(".InvenBodyRight");
                px && xx.style.setProperty("--baf2-backpack-width", `${px.offsetWidth}px`)
              }));
            return () => {
              px(), xx.style.removeProperty("--baf2-backpack-width")
            }
          }()), Lp.push(function() {
            const xx = document.documentElement;
            return xx.classList.add(qc), () => {
              xx.classList.remove(qc)
            }
          }()), Lp.push((() => {
            kx.dispose(), zx.dispose()
          })), lx.start(Ix), Lp.push((() => {
            lx.dispose(), Np.dispose(), Dx.dispose()
          }))
        },
        onClose: () => {
          (0, dP.u)([]), KP = null, QP = new Set, Tc = null, (0, dP.r)(new Map), tc.clear();
          for (const xx of Lp) xx();
          nx.dispose(), fp.dispose(), ox.dispose(), Tx.dispose(), zp.dispose(), kp.dispose(Ix), tx.dispose(Ix), Ox.dispose(Ix), mx.dispose(Ix), Ax.dispose(Ix), Rx.dispose(), xp.dispose(), Wx.dispose(), Vx.dispose(), Sx.dispose(), rx.dispose(), ap.dispose(), wp.dispose(), lp.dispose(), Zp.dispose(Ix), Pp.dispose(Ix), gp.dispose(), Ip.dispose()
        },
        onAfterRender: (xx, px) => {
          var gx, Zx, Px;
          try {
            lx.onAfterRender(px)
          } catch (zx) {
            console.error("Error drawing BAF2 belt items", zx)
          }
          try {
            Np.onAfterRender(Ix, Ux)
          } catch (zx) {
            console.error("Error drawing BAF2 jet flames", zx)
          }
          Bp || (Bp = !0, cx.send("baf2ClientReady", null));
          const bx = Ix.getPositionView(Ux);
          wx.onAfterRender(px, bx, ax), yx.onAfterRender(px, bx, ax, Nx), kx.run(ax), zp.onAfterRender(Ix, bx), kp.onAfterRender(Ix, bx), Dx.onAfterRender(Ix, bx), tx.onAfterRender(Ix, bx), Ox.onAfterRender(Ix, Ux, bx), mx.onAfterRender(Ix, Ux, bx), Ax.onAfterRender(Ix, Ux), xp.onAfterRender(Ix, bx), nx.onPlayerY(bx[1]), Zp.onAfterRender(Ix), Pp.onAfterRender(Ix, Ux, bx);
          const fx = Ix.getTargetedBlock();
          fp.onAfterRender(Ix, Ux, null !== (gx = null === fx || void 0 === fx ? void 0 : fx.hpx) && void 0 !== gx ? gx : 0, null !== (Zx = null === fx || void 0 === fx ? void 0 : fx.position) && void 0 !== Zx ? Zx : null), Ip.onAfterRender(Ix, px), Bx.onMining(function(xx, px) {
            var gx, Zx;
            const Px = xx.getMiningBlock();
            if (!Px) return null;
            const Ux = (0, Cx.h)(xx.getBlockId(Px[0], Px[1], Px[2])),
              bx = null !== (gx = null === (Zx = xx.GPx(px)) || void 0 === Zx ? void 0 : Zx.name) && void 0 !== gx ? gx : null,
              Fx = xx.getItemStat(px, Ux.split("|")[0], "harvestLevel");
            return {
              block: Ux,
              x: Px[0],
              y: Px[1],
              z: Px[2],
              vk: bx,
              level: Fx
            }
          }(Ix, Ux), Ix.isMining(), performance.now()), "dropMap" === (null === (Px = Fx.get()) || void 0 === Px ? void 0 : Px.kind) && LZ(bx[1]) && Cp()
        },
        onPlayerChangeBlock: (xx, px, gx, Zx, Px, bx) => {
          xx === Ux && function(xx, px, gx, Zx, Px, Ux, bx) {
            const Fx = zc(Ux, bx, xx.isPlayerCrouching(px));
            if (null === Fx) return;
            if (xx.Zc(gx, Zx, Px, Fx), !xx.getClientOption(px, "canPickUpItems")) return;
            const fx = jp[Fx.split("|")[0]];
            var zx, kx, sx;
            void 0 !== fx && (zx = xx.getInventoryItems(), kx = fx, sx = Sw.f.maxItemStackSize, xx.getInventoryFreeSlotCount(px) > 0 || zx.some((xx => null !== xx && xx.name === kx && null !== xx.amount && xx.amount < sx))) && xx.playSound(px, (0, Xc.g)("pickUp"), .5, 1)
          }(Ix, xx, px, gx, Zx, Px, bx)
        },
        onPlayerAltAction: (xx, px, gx, Zx, Px) => {
          var bx, Fx;
          if (!Ix.getClientOption(Ux, "canPickUpItems")) return;
          const fx = null !== (bx = null === (Fx = Ix.GPx(Ux)) || void 0 === Fx ? void 0 : Fx.name) && void 0 !== bx ? bx : null,
            zx = function(xx, px) {
              const gx = xx.split("|")[0];
              return hx(gx) && px !== iZ && "Sky Pack" !== px ? gx : null
            }(Px, fx);
          if (null !== zx) return void(vp.tap(zx, performance.now()) && Lc(Ix, Ux, zx, nx));
          if (!BZ(fx)) return;
          const kx = dp.isNewPress(performance.now()),
            sx = function(xx, px, gx) {
              return !BZ(px) || gx ? null : tZ(xx)
            }(Px, fx, Ix.isPlayerCrouching(Ux));
          null !== sx && kx && Ix.Zc(px, gx, Zx, sx)
        },
        onPlayerAttemptAltAction: (xx, px, gx, Zx, Px) => {
          if (function(xx, px, gx, Zx, Px) {
              "Workbench" === Zx.split("|")[0] && xx.getClientOption(gx, "canCraft") && (nc.open("Workbench", Px.get(), oc(xx)), px.send("baf2WorkbenchOpened", null))
            }(Ix, cx, Ux, Px, nx), ec(Ix, Ux, Px)) return "preventAction";
          Hx.onAltAction(Ix, Ux, Px)
        },
        onReceivedMessageFromServer: (xx, px) => {
          if ("baf2MachineStatus" === xx) {
            var gx, Zx, Px, zx, kx, sx, ax, Nx, vx, dx, Yx, hx, Lx, Cx, Hx, Bx;
            const xx = px,
              Ux = xx.baf2MachineTaught;
            bx.set(xx.baf2MachinePos, {
              status: xx.baf2MachineStatus,
              power: null !== (gx = xx.baf2MachinePower) && void 0 !== gx ? gx : null,
              opLeftMs: null !== (Zx = xx.baf2MachineOpLeftMs) && void 0 !== Zx ? Zx : null,
              dug: xx.baf2MachineYield ? {
                item: xx.baf2MachineYield,
                name: qx([xx.baf2MachineYield])[xx.baf2MachineYield]
              } : null,
              powerCap: null !== (Px = xx.baf2MachinePowerCap) && void 0 !== Px ? Px : null,
              powerRates: null !== (zx = xx.baf2MachinePowerRates) && void 0 !== zx ? zx : null,
              coupled: !0 === xx.baf2MachineCoupled,
              couplerLevel: null !== (kx = xx.baf2MachineCoupler) && void 0 !== kx ? kx : 1,
              taught: Ux,
              taughtName: Ux ? qx([Ux])[Ux] : null,
              tier: null !== (sx = xx.baf2MachineTier) && void 0 !== sx ? sx : null,
              input: null !== (ax = xx.baf2MachineInput) && void 0 !== ax ? ax : null,
              inertCoupler: null !== (Nx = xx.baf2MachineInertCoupler) && void 0 !== Nx ? Nx : null,
              inputShort: null !== (vx = xx.baf2MachineInputShort) && void 0 !== vx ? vx : null,
              field: null !== (dx = xx.baf2MachineField) && void 0 !== dx ? dx : null,
              noSeeds: !0 === xx.baf2MachineNoSeeds,
              fuelFed: !0 === xx.baf2MachineFuelFed,
              fuelFeeds: !0 === xx.baf2MachineFuelFeeds,
              coreFull: !0 === xx.baf2MachineCoreFull,
              waterUnpowered: !0 === xx.baf2MachineWaterUnpowered,
              powerShort: !0 === xx.baf2MachinePowerShort,
              powerWait: !0 === xx.baf2MachinePowerWait,
              reactorPowered: !0 === xx.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Yx = xx.baf2MachineFuelLeftMs) && void 0 !== Yx ? Yx : null,
              burning: null !== (hx = xx.baf2MachineBurning) && void 0 !== hx ? hx : null,
              fuelKeep: null !== (Lx = xx.baf2MachineFuelKeep) && void 0 !== Lx ? Lx : null,
              water: null !== (Cx = xx.baf2MachineWater) && void 0 !== Cx ? Cx : null,
              farm: null !== (Hx = xx.baf2MachineFarm) && void 0 !== Hx ? Hx : null,
              cryo: null !== (Bx = xx.baf2MachineCryo) && void 0 !== Bx ? Bx : null
            })
          } else if ("baf2StationOpen" === xx) {
            const xx = px.baf2Station;
            vp.consumeServerOpen(xx, performance.now()) || Lc(Ix, Ux, xx, nx)
          } else if ("baf2Power" === xx) {
            const xx = px;
            Jx.set(xx), xx.baf2PowerOpen && (Tp({
              kind: "power"
            }), (0, PP.G)())
          } else if (xx === Up.x) {
            const xx = px;
            Kx.set(xx), xx.baf2WaterOpen && (Tp({
              kind: "water"
            }), (0, PP.G)())
          } else if ("baf2RxPlans" === xx) {
            var ex, Xx, Dx;
            const xx = px;
            Wx.RI(xx);
            const gx = new Set(xx.baf2RxPlanList.map((xx => {
              let [px, gx, Zx] = xx;
              return `${px},${gx},${Zx}`
            })));
            rx.retain(gx);
            const Zx = null === (ex = Fx.get()) || void 0 === ex ? void 0 : ex.kind,
              Px = "reactor" === Zx ? null === (Xx = Vx.get()) || void 0 === Xx ? void 0 : Xx.status.baf2RxAt : "battery" === Zx ? null === (Dx = Sx.get()) || void 0 === Dx ? void 0 : Dx.status.baf2BatAt : void 0;
            Px && Hp.has(Px.join(",")) && !gx.has(Px.join(",")) && Cp(), Hp = gx
          } else if ("baf2RxStatus" === xx) {
            const xx = px;
            Vx.set(xx), xx.baf2RxOpen && (Tp({
              kind: "reactor"
            }), (0, PP.G)())
          } else if ("baf2BatStatus" === xx) {
            const xx = px;
            Sx.set(xx), xx.baf2BatOpen && (Tp({
              kind: "battery"
            }), (0, PP.G)())
          } else if ("baf2RxAlarm" === xx) rx.RI(px);
          else if ("baf2Bomb" === xx) Rx.RI(px, Ix.getPositionView(Ux));
          else if ("baf2Fallout" === xx) xp.RI(px);
          else if ("baf2ColBeams" === xx) gp.onBeams(px);
          else if ("baf2ColStatus" === xx) {
            const xx = px;
            var tx, Ox;
            if (gp.onStatus(xx), xx.baf2ColOpen) gp.onOpen(null !== (tx = null === (Ox = Ix.GPx(Ux)) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== tx ? tx : null), Tp({
              kind: "collider"
            }), (0, PP.G)()
          } else if ("baf2Terminal" === xx) {
            const xx = px;
            var Mx;
            if (Qx.apply(xx)) xx.baf2TermReset && (Tp({
              kind: "terminal"
            }), (0, PP.G)());
            else "terminal" === (null === (Mx = Fx.get()) || void 0 === Mx ? void 0 : Mx.kind) && (Fx.set(null), (0, PP.p)())
          } else if ("baf2Core" === xx) {
            var Gx;
            const xx = px;
            if (fx(!0 === xx.baf2CoreNuclear), function(xx, px) {
                return "core" === (null === xx || void 0 === xx ? void 0 : xx.kind) && px.baf2CoreTier > xx.core.message.baf2CoreTier
              }(Fx.get(), xx)) return void(0, PP.p)();
            if (xx.baf2CoreRefresh && "core" !== (null === (Gx = Fx.get()) || void 0 === Gx ? void 0 : Gx.kind)) return;
            Tp({
              kind: "core",
              core: Kc(xx, qx)
            }), xx.baf2CoreRefresh || (0, PP.G)()
          } else if ("baf2WrenchUndo" === xx) {
            const {
              baf2WrenchPos: xx,
              baf2WrenchBlock: gx
            } = px;
            Ix.Zc(xx[0], xx[1], xx[2], gx)
          } else if ("baf2Toast" === xx) {
            const xx = px;
            ux.heard(performance.now(), xx.baf2ToastMs), ox.show(xx)
          } else if ("baf2Area" === xx) Tx.arrive(px, null !== Fx.get());
          else if ("baf2Quest" === xx) {
            const xx = px;
            fx(!0 === xx.baf2QuestNuclear), nx.set(xx, function(xx, px) {
              var gx, Zx, Px, Ux, bx;
              const Fx = [];
              for (const [, , kx, , , , , , sx, ax] of xx.baf2QuestSteps) null !== kx && Fx.push(kx), Fx.push(...null !== sx && void 0 !== sx ? sx : [], ...null !== ax && void 0 !== ax ? ax : []);
              xx.baf2QuestReward && Fx.push(xx.baf2QuestReward);
              const fx = null === (gx = xx.baf2QuestSide) || void 0 === gx ? void 0 : gx[2][2];
              fx && Fx.push(fx), Fx.push(...null !== (Zx = null === (Px = xx.baf2QuestSide) || void 0 === Px ? void 0 : Px[2][8]) && void 0 !== Zx ? Zx : [], ...null !== (Ux = null === (bx = xx.baf2QuestSide) || void 0 === bx ? void 0 : bx[2][9]) && void 0 !== Ux ? Ux : []);
              for (const [kx] of null !== (zx = xx.baf2QuestAlso) && void 0 !== zx ? zx : []) {
                var zx;
                Fx.push(kx)
              }
              return px(Fx)
            }(xx, qx)), Hc(xx.baf2QuestTier)
          } else if ("baf2Route" === xx) ! function(xx, px) {
            let {
              baf2RouteCells: gx,
              baf2RouteInto: Zx
            } = px;
            0 !== gx.length && Zx ? xx.setRouteChevrons({
              cells: gx.map(((xx, px) => {
                const [Px, , Ux] = function(xx, px, gx) {
                  const Zx = gx + 1 < xx.length ? xx[gx + 1] : px;
                  return [Zx[0] - xx[gx][0], 0, Zx[2] - xx[gx][2]]
                }(gx, Zx, px);
                return {
                  pos: xx,
                  way: [Px, Ux]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : xx.setRouteChevrons(null)
          }(Ix, px);
          else if ("baf2QuestBook" === xx) nx.setBook(px);
          else if ("baf2Stalls" === xx) wx.set(px.baf2StallCells);
          else if (xx === bg.r) lx.onMoves(px);
          else if (xx === bg.k) lx.onLines(px);
          else if ("baf2Labels" === xx) yx.RI(px);
          else if ("baf2DropMap" === xx) Tp({
            kind: "dropMap",
            dropMap: px
          }), (0, PP.G)();
          else if ("baf2Islands" === xx) {
            var ix, mx;
            const xx = px;
            if (cx.syncIslandEdits(xx.baf2IslandsAnswered), !xx.baf2IslandsOpen && "islands" !== (null === (ix = Fx.get()) || void 0 === ix ? void 0 : ix.kind)) return;
            if (xx.baf2IslandsOpen) {
              var Ex, jx;
              const px = UP.e.get("openEverythingMenuName"),
                gx = "other" !== (fp = {
                  askedAtMs: Yp,
                  reaskedAtMs: qp,
                  nowMs: Date.now(),
                  panel: null !== (Ex = null === (jx = Fx.get()) || void 0 === jx ? void 0 : jx.kind) && void 0 !== Ex ? Ex : null,
                  inGameMenu: UP.e.get("openInGameMenuName"),
                  everythingMenu: null === px ? null : px === gg.k.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== xx.baf2IslandsFocusInvite
                }).everythingMenu && (!!fp.focusInvite || "islands" === fp.panel && "clientGame" === fp.inGameMenu || !(fp.nowMs - fp.reaskedAtMs < YP.b) && (fp.nowMs - fp.askedAtMs < YP.b ? "core" === fp.panel && "clientGame" === fp.inGameMenu && null === fp.everythingMenu : "shop" === fp.everythingMenu || null === fp.inGameMenu));
              if (Yp = -1 / 0, qp = -1 / 0, !gx) return void op()
            }
            const gx = (Zp = xx.baf2IslandsOpen, Pp = "islands" === (null === (mx = Fx.get()) || void 0 === mx ? void 0 : mx.kind), bp = hp, Fp = Date.now(), Zp && !Pp && Fp - bp < YP.b);
            Tp({
              kind: "islands",
              islands: xx,
              arrivedAtMs: Date.now(),
              backToCore: Fz(Fx.get())
            }), gx && (hp = -1 / 0, qp = Date.now(), cx.send(pp, {
              baf2IslandsAction: "open"
            })), xx.baf2IslandsOpen && ("clientGame" !== UP.e.get("openInGameMenuName") && (0, bP.g)(), (0, PP.G)())
          } else if ("baf2CoopTransfer" === xx) {
            var Ax;
            const xx = px;
            xx.baf2TransferOn ? (Tp({
              kind: "transfer",
              transfer: xx,
              arrivedAtMs: Date.now()
            }), (0, PP.G)()) : "transfer" === (null === (Ax = Fx.get()) || void 0 === Ax ? void 0 : Ax.kind) && (0, PP.p)()
          } else "baf2IslandLeft" === xx ? (Tx.dropHeld(), null !== Fx.get() && Cp(), "inventory" === UP.e.get("openInGameMenuName") && (0, bP.g)()) : "baf2Arc" === xx ? ap.RI(Ix, px) : "baf2Blade" === xx ? wp.onBlade(Ix, px) : "baf2JetFlame" === xx ? Np.RI(Ix, px) : "baf2GearPower" === xx && lp.RI(px);
          var Zp, Pp, bp, Fp, fp
        }
      };
      return ep
    }
  },
  42138: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      f: () => Fx
    });
    var Zx = gx(488),
      Px = gx(36951),
      Ux = gx(5328);

    function bx(xx) {
      const px = (0, Ux.d)(xx);
      return (0, Zx.cc)(xx, void 0 === px ? void 0 : (0, Px.displayNameOf)(px))
    }

    function Fx(xx, px) {
      return xx(bx(px))
    }
  },
  42171: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      const Zx = new Set,
        Px = new ResizeObserver(gx),
        Ux = () => {
          const px = new Set(document.querySelectorAll(xx));
          let Ux = !1;
          for (const xx of Zx) px.has(xx) || (Px.unobserve(xx), Zx.delete(xx), Ux = !0);
          for (const xx of px) Zx.has(xx) || (Px.observe(xx), bx.observe(xx, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Zx.add(xx));
          Ux && gx()
        },
        bx = new MutationObserver((px => {
          px.some((xx => "attributes" === xx.type)) && gx(), px.some((px => function(xx, px, gx) {
            if ("childList" !== xx.type) return !1;
            for (const Zx of xx.addedNodes)
              if (Zx instanceof Element && (Zx.matches(px) || Zx.querySelector(px))) return !0;
            for (const Zx of xx.removedNodes)
              if (Zx instanceof Element)
                for (const xx of gx)
                  if (Zx.contains(xx)) return !0;
            return !1
          }(px, xx, Zx))) && Ux()
        }));
      bx.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Fx of px) Px.observe(Fx);
      return window.addEventListener("resize", gx), Ux(), gx(), () => {
        Px.disconnect(), bx.disconnect(), window.removeEventListener("resize", gx)
      }
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  42157: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx
    });
    var Zx = gx(42150);
    const Px = 5,
      Ux = [0, 0, 0],
      bx = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Fx(xx, px, gx, Fx, fx, zx) {
      let [kx, sx, ax] = Fx;
      const wx = (kx + .5 - gx[0]) ** 2 + (sx - gx[1]) ** 2 + (ax + .5 - gx[2]) ** 2;
      let Nx = null;
      wx <= zx ** 2 && (Ux[0] = kx + .5, Ux[1] = sx + fx, Ux[2] = ax + .5, Nx = px.projectWorldPosToViewport(Ux));
      const lx = null !== Nx && Nx.x > -Px && Nx.x < 100 + Px && Nx.y > -Px && Nx.y < 100 + Px;
      return (0, Zx.g)(xx, !lx), lx ? (bx.x = Nx.x, bx.y = Nx.y, bx.distSq = wx, bx) : null
    }
  },
  42143: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      c: () => Fx,
      e: () => bx
    });
    var Zx = gx(1247);
    const Px = "(max-height: 420px), (max-width: 650px)";

    function Ux() {
      return (0, Zx.b)(Px)
    }

    function bx(xx) {
      return (0, Zx.e)(Px, xx)
    }

    function Fx() {
      return (0, Zx.d)(Px)
    }
  },
  42150: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx) {
      let px = Zx.get(xx);
      return px || (px = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Zx.set(xx, px)), px
    }

    function Ux(xx, px) {
      const gx = Px(xx);
      gx.hidden !== px && (gx.hidden = px, xx.hidden = px)
    }

    function bx(xx, px, gx) {
      const Zx = Px(xx);
      Zx.x === px && Zx.y === gx || (Zx.x = px, Zx.y = gx, xx.style.translate = `${px}vw ${gx}vh`)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);