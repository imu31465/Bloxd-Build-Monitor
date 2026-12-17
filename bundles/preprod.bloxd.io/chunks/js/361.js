export const id = 361;
export const ids = [361];
export const modules = {
  44901: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      d: () => kO,
      h: () => uO
    });
    var TO = MO(115);
    const SO = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let HO = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      IO = SO;
    new Map, new Map, new Map;

    function uO(OO) {
      var DO;
      return null !== (DO = (0, TO.e)(HO, OO)) && void 0 !== DO ? DO : null
    }

    function kO(OO) {
      var DO;
      return null !== (DO = (0, TO.e)(IO, OO)) && void 0 !== DO ? DO : null
    }

    function aO(OO, DO) {
      const MO = OO[DO];
      return void 0 === MO || null === ("pet" === DO ? uO(MO) : kO(MO)) ? null : MO
    }
  },
  45267: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO,
      h: () => uO
    });
    var TO = MO(9601),
      SO = MO(9579),
      HO = MO(390),
      IO = MO(6126);
    const uO = {
      "Maple Door": {
        positions: [{
          block: "Maple Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot1|open": {
        positions: [{
          block: "Maple Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|closed": {
        positions: [{
          block: "Maple Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot2|open": {
        positions: [{
          block: "Maple Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|closed": {
        positions: [{
          block: "Maple Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot3|open": {
        positions: [{
          block: "Maple Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|closed": {
        positions: [{
          block: "Maple Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Maple Door|meta|rot4|open": {
        positions: [{
          block: "Maple Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Maple Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door": {
        positions: [{
          block: "Pine Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot1|open": {
        positions: [{
          block: "Pine Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|closed": {
        positions: [{
          block: "Pine Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot2|open": {
        positions: [{
          block: "Pine Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|closed": {
        positions: [{
          block: "Pine Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot3|open": {
        positions: [{
          block: "Pine Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|closed": {
        positions: [{
          block: "Pine Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pine Door|meta|rot4|open": {
        positions: [{
          block: "Pine Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pine Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door": {
        positions: [{
          block: "Plum Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot1|open": {
        positions: [{
          block: "Plum Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|closed": {
        positions: [{
          block: "Plum Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot2|open": {
        positions: [{
          block: "Plum Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|closed": {
        positions: [{
          block: "Plum Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot3|open": {
        positions: [{
          block: "Plum Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|closed": {
        positions: [{
          block: "Plum Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Plum Door|meta|rot4|open": {
        positions: [{
          block: "Plum Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Plum Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door": {
        positions: [{
          block: "Cedar Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot1|open": {
        positions: [{
          block: "Cedar Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|closed": {
        positions: [{
          block: "Cedar Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot2|open": {
        positions: [{
          block: "Cedar Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|closed": {
        positions: [{
          block: "Cedar Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot3|open": {
        positions: [{
          block: "Cedar Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|closed": {
        positions: [{
          block: "Cedar Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cedar Door|meta|rot4|open": {
        positions: [{
          block: "Cedar Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cedar Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door": {
        positions: [{
          block: "Aspen Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot1|open": {
        positions: [{
          block: "Aspen Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|closed": {
        positions: [{
          block: "Aspen Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot2|open": {
        positions: [{
          block: "Aspen Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|closed": {
        positions: [{
          block: "Aspen Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot3|open": {
        positions: [{
          block: "Aspen Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|closed": {
        positions: [{
          block: "Aspen Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Aspen Door|meta|rot4|open": {
        positions: [{
          block: "Aspen Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Aspen Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door": {
        positions: [{
          block: "Jungle Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot1|open": {
        positions: [{
          block: "Jungle Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|closed": {
        positions: [{
          block: "Jungle Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot2|open": {
        positions: [{
          block: "Jungle Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|closed": {
        positions: [{
          block: "Jungle Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot3|open": {
        positions: [{
          block: "Jungle Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|closed": {
        positions: [{
          block: "Jungle Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Door|meta|rot4|open": {
        positions: [{
          block: "Jungle Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Jungle Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door": {
        positions: [{
          block: "Palm Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot1|open": {
        positions: [{
          block: "Palm Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|closed": {
        positions: [{
          block: "Palm Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot2|open": {
        positions: [{
          block: "Palm Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|closed": {
        positions: [{
          block: "Palm Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot3|open": {
        positions: [{
          block: "Palm Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|closed": {
        positions: [{
          block: "Palm Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Palm Door|meta|rot4|open": {
        positions: [{
          block: "Palm Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Palm Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door": {
        positions: [{
          block: "Pear Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot1|open": {
        positions: [{
          block: "Pear Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|closed": {
        positions: [{
          block: "Pear Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot2|open": {
        positions: [{
          block: "Pear Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|closed": {
        positions: [{
          block: "Pear Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot3|open": {
        positions: [{
          block: "Pear Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|closed": {
        positions: [{
          block: "Pear Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Pear Door|meta|rot4|open": {
        positions: [{
          block: "Pear Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pear Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door": {
        positions: [{
          block: "Cherry Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot1|open": {
        positions: [{
          block: "Cherry Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|closed": {
        positions: [{
          block: "Cherry Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot2|open": {
        positions: [{
          block: "Cherry Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|closed": {
        positions: [{
          block: "Cherry Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot3|open": {
        positions: [{
          block: "Cherry Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|closed": {
        positions: [{
          block: "Cherry Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Cherry Door|meta|rot4|open": {
        positions: [{
          block: "Cherry Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cherry Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door": {
        positions: [{
          block: "Spectral Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot1|open": {
        positions: [{
          block: "Spectral Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|closed": {
        positions: [{
          block: "Spectral Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot2|open": {
        positions: [{
          block: "Spectral Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|closed": {
        positions: [{
          block: "Spectral Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot3|open": {
        positions: [{
          block: "Spectral Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|closed": {
        positions: [{
          block: "Spectral Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Spectral Door|meta|rot4|open": {
        positions: [{
          block: "Spectral Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Spectral Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door": {
        positions: [{
          block: "Mango Door",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot1|open": {
        positions: [{
          block: "Mango Door|meta|rot1|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot1|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|closed": {
        positions: [{
          block: "Mango Door|meta|rot2|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot2|open": {
        positions: [{
          block: "Mango Door|meta|rot2|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot2|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|closed": {
        positions: [{
          block: "Mango Door|meta|rot3|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot3|open": {
        positions: [{
          block: "Mango Door|meta|rot3|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot3|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|closed": {
        positions: [{
          block: "Mango Door|meta|rot4|closed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|closed",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Mango Door|meta|rot4|open": {
        positions: [{
          block: "Mango Door|meta|rot4|open",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Mango Door Top|meta|rot4|open",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Bed": {
        positions: [{
          block: "White Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Bed|meta|rot2": {
        positions: [{
          block: "White Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Bed|meta|rot3": {
        positions: [{
          block: "White Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Bed|meta|rot4": {
        positions: [{
          block: "White Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed": {
        positions: [{
          block: "Orange Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Bed|meta|rot2": {
        positions: [{
          block: "Orange Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Bed|meta|rot3": {
        positions: [{
          block: "Orange Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Bed|meta|rot4": {
        positions: [{
          block: "Orange Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed": {
        positions: [{
          block: "Magenta Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Bed|meta|rot2": {
        positions: [{
          block: "Magenta Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Bed|meta|rot3": {
        positions: [{
          block: "Magenta Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Bed|meta|rot4": {
        positions: [{
          block: "Magenta Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed": {
        positions: [{
          block: "Light Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Bed|meta|rot2": {
        positions: [{
          block: "Light Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Bed|meta|rot3": {
        positions: [{
          block: "Light Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Bed|meta|rot4": {
        positions: [{
          block: "Light Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed": {
        positions: [{
          block: "Yellow Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Bed|meta|rot2": {
        positions: [{
          block: "Yellow Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Bed|meta|rot3": {
        positions: [{
          block: "Yellow Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Bed|meta|rot4": {
        positions: [{
          block: "Yellow Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed": {
        positions: [{
          block: "Lime Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Bed|meta|rot2": {
        positions: [{
          block: "Lime Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Bed|meta|rot3": {
        positions: [{
          block: "Lime Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Bed|meta|rot4": {
        positions: [{
          block: "Lime Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed": {
        positions: [{
          block: "Pink Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Bed|meta|rot2": {
        positions: [{
          block: "Pink Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Bed|meta|rot3": {
        positions: [{
          block: "Pink Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Bed|meta|rot4": {
        positions: [{
          block: "Pink Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed": {
        positions: [{
          block: "Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Bed|meta|rot2": {
        positions: [{
          block: "Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Bed|meta|rot3": {
        positions: [{
          block: "Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Bed|meta|rot4": {
        positions: [{
          block: "Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed": {
        positions: [{
          block: "Light Gray Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Bed|meta|rot2": {
        positions: [{
          block: "Light Gray Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Bed|meta|rot3": {
        positions: [{
          block: "Light Gray Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Bed|meta|rot4": {
        positions: [{
          block: "Light Gray Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed": {
        positions: [{
          block: "Cyan Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Bed|meta|rot2": {
        positions: [{
          block: "Cyan Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Bed|meta|rot3": {
        positions: [{
          block: "Cyan Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Bed|meta|rot4": {
        positions: [{
          block: "Cyan Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed": {
        positions: [{
          block: "Purple Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Bed|meta|rot2": {
        positions: [{
          block: "Purple Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Bed|meta|rot3": {
        positions: [{
          block: "Purple Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Bed|meta|rot4": {
        positions: [{
          block: "Purple Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed": {
        positions: [{
          block: "Blue Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Bed|meta|rot2": {
        positions: [{
          block: "Blue Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Bed|meta|rot3": {
        positions: [{
          block: "Blue Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Bed|meta|rot4": {
        positions: [{
          block: "Blue Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed": {
        positions: [{
          block: "Brown Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Bed|meta|rot2": {
        positions: [{
          block: "Brown Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Bed|meta|rot3": {
        positions: [{
          block: "Brown Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Bed|meta|rot4": {
        positions: [{
          block: "Brown Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed": {
        positions: [{
          block: "Green Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Bed|meta|rot2": {
        positions: [{
          block: "Green Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Bed|meta|rot3": {
        positions: [{
          block: "Green Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Bed|meta|rot4": {
        positions: [{
          block: "Green Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed": {
        positions: [{
          block: "Red Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Bed|meta|rot2": {
        positions: [{
          block: "Red Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Bed|meta|rot3": {
        positions: [{
          block: "Red Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Bed|meta|rot4": {
        positions: [{
          block: "Red Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed": {
        positions: [{
          block: "Black Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Bed|meta|rot2": {
        positions: [{
          block: "Black Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Bed|meta|rot3": {
        positions: [{
          block: "Black Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Bed|meta|rot4": {
        positions: [{
          block: "Black Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Tall Grass": {
        positions: [{
          block: "Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Jungle Tall Grass": {
        positions: [{
          block: "Jungle Tall Grass",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "Jungle Tall Grass|Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "White Strongbed": {
        positions: [{
          block: "White Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "White Strongbed|meta|rot2": {
        positions: [{
          block: "White Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "White Strongbed|meta|rot3": {
        positions: [{
          block: "White Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "White Strongbed|meta|rot4": {
        positions: [{
          block: "White Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_White Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed": {
        positions: [{
          block: "Orange Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Orange Strongbed|meta|rot2": {
        positions: [{
          block: "Orange Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Orange Strongbed|meta|rot3": {
        positions: [{
          block: "Orange Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Orange Strongbed|meta|rot4": {
        positions: [{
          block: "Orange Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Orange Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed": {
        positions: [{
          block: "Magenta Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Magenta Strongbed|meta|rot2": {
        positions: [{
          block: "Magenta Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Magenta Strongbed|meta|rot3": {
        positions: [{
          block: "Magenta Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Magenta Strongbed|meta|rot4": {
        positions: [{
          block: "Magenta Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Magenta Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed": {
        positions: [{
          block: "Light Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Light Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed": {
        positions: [{
          block: "Yellow Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Yellow Strongbed|meta|rot2": {
        positions: [{
          block: "Yellow Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Yellow Strongbed|meta|rot3": {
        positions: [{
          block: "Yellow Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Yellow Strongbed|meta|rot4": {
        positions: [{
          block: "Yellow Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Yellow Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed": {
        positions: [{
          block: "Lime Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Lime Strongbed|meta|rot2": {
        positions: [{
          block: "Lime Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Lime Strongbed|meta|rot3": {
        positions: [{
          block: "Lime Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Lime Strongbed|meta|rot4": {
        positions: [{
          block: "Lime Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Lime Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed": {
        positions: [{
          block: "Pink Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Pink Strongbed|meta|rot2": {
        positions: [{
          block: "Pink Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Pink Strongbed|meta|rot3": {
        positions: [{
          block: "Pink Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Pink Strongbed|meta|rot4": {
        positions: [{
          block: "Pink Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Pink Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed": {
        positions: [{
          block: "Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed": {
        positions: [{
          block: "Light Gray Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Light Gray Strongbed|meta|rot2": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Light Gray Strongbed|meta|rot3": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Light Gray Strongbed|meta|rot4": {
        positions: [{
          block: "Light Gray Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Light Gray Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed": {
        positions: [{
          block: "Cyan Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Cyan Strongbed|meta|rot2": {
        positions: [{
          block: "Cyan Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Cyan Strongbed|meta|rot3": {
        positions: [{
          block: "Cyan Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Cyan Strongbed|meta|rot4": {
        positions: [{
          block: "Cyan Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Cyan Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed": {
        positions: [{
          block: "Purple Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Purple Strongbed|meta|rot2": {
        positions: [{
          block: "Purple Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Purple Strongbed|meta|rot3": {
        positions: [{
          block: "Purple Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Purple Strongbed|meta|rot4": {
        positions: [{
          block: "Purple Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Purple Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed": {
        positions: [{
          block: "Blue Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Blue Strongbed|meta|rot2": {
        positions: [{
          block: "Blue Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Blue Strongbed|meta|rot3": {
        positions: [{
          block: "Blue Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Blue Strongbed|meta|rot4": {
        positions: [{
          block: "Blue Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Blue Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed": {
        positions: [{
          block: "Brown Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Brown Strongbed|meta|rot2": {
        positions: [{
          block: "Brown Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Brown Strongbed|meta|rot3": {
        positions: [{
          block: "Brown Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Brown Strongbed|meta|rot4": {
        positions: [{
          block: "Brown Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Brown Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed": {
        positions: [{
          block: "Green Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Green Strongbed|meta|rot2": {
        positions: [{
          block: "Green Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Green Strongbed|meta|rot3": {
        positions: [{
          block: "Green Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Green Strongbed|meta|rot4": {
        positions: [{
          block: "Green Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Green Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed": {
        positions: [{
          block: "Red Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Red Strongbed|meta|rot2": {
        positions: [{
          block: "Red Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Red Strongbed|meta|rot3": {
        positions: [{
          block: "Red Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Red Strongbed|meta|rot4": {
        positions: [{
          block: "Red Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Red Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed": {
        positions: [{
          block: "Black Strongbed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Black Strongbed|meta|rot2": {
        positions: [{
          block: "Black Strongbed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Black Strongbed|meta|rot3": {
        positions: [{
          block: "Black Strongbed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Black Strongbed|meta|rot4": {
        positions: [{
          block: "Black Strongbed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Black Strongbed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed": {
        positions: [{
          block: "Leaf Bed",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head",
          x: 0,
          y: 0,
          z: -1
        }]
      },
      "Leaf Bed|meta|rot2": {
        positions: [{
          block: "Leaf Bed|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }]
      },
      "Leaf Bed|meta|rot3": {
        positions: [{
          block: "Leaf Bed|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }]
      },
      "Leaf Bed|meta|rot4": {
        positions: [{
          block: "Leaf Bed|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Leaf Bed Head|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }]
      },
      "Vending Machine": {
        positions: [{
          block: "Vending Machine",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot2": {
        positions: [{
          block: "Vending Machine|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot3": {
        positions: [{
          block: "Vending Machine|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      "Vending Machine|meta|rot4": {
        positions: [{
          block: "Vending Machine|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Vending Machine Top|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }]
      },
      ...kO("White"),
      ...kO("Orange"),
      ...kO("Magenta"),
      ...kO("Light Blue"),
      ...kO("Yellow"),
      ...kO("Lime"),
      ...kO("Pink"),
      ...kO("Gray"),
      ...kO("Light Gray"),
      ...kO("Cyan"),
      ...kO("Purple"),
      ...kO("Blue"),
      ...kO("Brown"),
      ...kO("Green"),
      ...kO("Red"),
      ...kO("Black"),
      ...kO("Draugr"),
      ...kO("Skull"),
      ...kO("Rainbow"),
      ...aO("Sheep"),
      ...aO("Cow"),
      ...aO("Pig"),
      ...aO("Horse"),
      ...aO("Camel"),
      ...aO("Wolf"),
      ...aO("Deer"),
      ...aO("Wildcat"),
      ...QO("Radar"),
      ...QO("Inactive Radar"),
      ...QO("Active Radar"),
      ...LO("Magenta"),
      ...LO("Light Gray"),
      ...LO("Red"),
      ...LO("White"),
      ...LO("Orange"),
      ...LO("Light Blue"),
      ...LO("Yellow"),
      ...LO("Lime"),
      ...LO("Pink"),
      ...LO("Gray"),
      ...LO("Cyan"),
      ...LO("Purple"),
      ...LO("Blue"),
      ...LO("Brown"),
      ...LO("Green"),
      ...LO("Black"),
      "Auto Miner": {
        positions: [{
          block: "Auto Miner",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body",
          x: 0,
          y: 1,
          z: -1
        }, {
          block: "_Auto Miner Drill Front",
          x: 0,
          y: 1,
          z: -2
        }, {
          block: "_Auto Miner Drill Back",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front",
          x: 0,
          y: 0,
          z: -2
        }]
      },
      "Auto Miner|meta|rot2": {
        positions: [{
          block: "Auto Miner|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot2",
          x: -1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot2",
          x: -2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot2",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot2",
          x: -2,
          y: 0,
          z: 0
        }]
      },
      "Auto Miner|meta|rot3": {
        positions: [{
          block: "Auto Miner|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot3",
          x: 0,
          y: 1,
          z: 1
        }, {
          block: "_Auto Miner Drill Front|meta|rot3",
          x: 0,
          y: 1,
          z: 2
        }, {
          block: "_Auto Miner Drill Back|meta|rot3",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot3",
          x: 0,
          y: 0,
          z: 2
        }]
      },
      "Auto Miner|meta|rot4": {
        positions: [{
          block: "Auto Miner|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Auto Miner Body|meta|rot4",
          x: 1,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Front|meta|rot4",
          x: 2,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Drill Back|meta|rot4",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Auto Miner Foot Front|meta|rot4",
          x: 2,
          y: 0,
          z: 0
        }]
      },
      ... function() {
        const OO = "Lunite Auto Miner";
        return {
          [OO]: {
            positions: [{
              block: OO,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body",
              x: 0,
              y: 1,
              z: -1
            }, {
              block: "_Lunite Auto Miner Drill Front",
              x: 0,
              y: 1,
              z: -2
            }, {
              block: "_Lunite Auto Miner Drill Back",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front",
              x: 0,
              y: 0,
              z: -2
            }]
          },
          [`${OO}|meta|rot2`]: {
            positions: [{
              block: `${OO}|meta|rot2`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot2",
              x: -1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot2",
              x: -2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot2",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot2",
              x: -2,
              y: 0,
              z: 0
            }]
          },
          [`${OO}|meta|rot3`]: {
            positions: [{
              block: `${OO}|meta|rot3`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot3",
              x: 0,
              y: 1,
              z: 1
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot3",
              x: 0,
              y: 1,
              z: 2
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot3",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot3",
              x: 0,
              y: 0,
              z: 2
            }]
          },
          [`${OO}|meta|rot4`]: {
            positions: [{
              block: `${OO}|meta|rot4`,
              x: 0,
              y: 0,
              z: 0
            }, {
              block: "_Lunite Auto Miner Body|meta|rot4",
              x: 1,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Front|meta|rot4",
              x: 2,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Drill Back|meta|rot4",
              x: 0,
              y: 1,
              z: 0
            }, {
              block: "_Lunite Auto Miner Foot Front|meta|rot4",
              x: 2,
              y: 0,
              z: 0
            }]
          }
        }
      }(),
      ... function() {
        const OO = {
            1: OO => ({
              x: 0,
              z: OO
            }),
            2: OO => ({
              x: OO,
              z: 0
            }),
            3: OO => ({
              x: 0,
              z: -OO
            }),
            4: OO => ({
              x: -OO,
              z: 0
            })
          },
          DO = {};
        for (let MO = 1; MO <= 4; MO++) {
          const SO = 1 === MO ? "" : `|meta|rot${MO}`;
          DO[`${TO.b[0].block}${SO}`] = {
            positions: TO.b.map((DO => {
              let {
                block: TO,
                y: HO,
                z: IO
              } = DO;
              return {
                block: `${TO}${SO}`,
                y: HO,
                ...OO[MO](IO)
              }
            }))
          }
        }
        return DO
      }(),
      ... function() {
        const OO = {};
        for (let DO = 1; DO <= TO.i; DO++) {
          const MO = (0, TO.jc)(DO),
            SO = TO.m[DO - 1],
            HO = [{
              block: MO,
              x: 0,
              y: 0,
              z: 0
            }];
          for (const OO of TO.g)
            for (let DO = 1; DO <= SO; DO++) {
              if ("southwest" === OO && 1 === DO) continue;
              const {
                x: MO,
                z: SO
              } = TO.h[OO];
              HO.push({
                block: (0, TO.gc)(OO, DO),
                x: MO,
                y: DO - 1,
                z: SO
              })
            }
          OO[MO] = {
            positions: HO
          }
        }
        return OO
      }(),
      "Solar Panel": {
        positions: [{
          block: "Solar Panel",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NE",
          x: 1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot2": {
        positions: [{
          block: "Solar Panel|meta|rot2",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot2",
          x: 0,
          y: 0,
          z: -1
        }, {
          block: "_Solar Panel NW|meta|rot2",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot2",
          x: -1,
          y: 0,
          z: -1
        }]
      },
      "Solar Panel|meta|rot3": {
        positions: [{
          block: "Solar Panel|meta|rot3",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot3",
          x: -1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NW|meta|rot3",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NE|meta|rot3",
          x: -1,
          y: 0,
          z: 1
        }]
      },
      "Solar Panel|meta|rot4": {
        positions: [{
          block: "Solar Panel|meta|rot4",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel SE|meta|rot4",
          x: 0,
          y: 0,
          z: 1
        }, {
          block: "_Solar Panel NW|meta|rot4",
          x: 1,
          y: 0,
          z: 0
        }, {
          block: "_Solar Panel NE|meta|rot4",
          x: 1,
          y: 0,
          z: 1
        }]
      },
      ... function() {
        const OO = {};
        for (const DO in SO.j) {
          const {
            model: MO,
            meta: TO
          } = SO.j[DO];
          if ("door" === MO && !DO.includes("|") && !DO.startsWith("_") && DO === TO.rootName)
            for (let SO = 1; SO <= 4; SO++)
              for (const MO of [!1, !0]) {
                const TO = (0, IO.q)(DO, SO, MO);
                OO[TO] = {
                  positions: [{
                    block: TO,
                    x: 0,
                    y: 0,
                    z: 0
                  }, {
                    block: (0, IO.q)(`_${DO} Top`, SO, MO),
                    x: 0,
                    y: 1,
                    z: 0
                  }]
                }
              }
        }
        return OO
      }(),
      "Homestead Core": {
        positions: [{
          block: "Homestead Core",
          x: 0,
          y: 0,
          z: 0
        }, {
          block: "_Homestead Core Mid",
          x: 0,
          y: 1,
          z: 0
        }, {
          block: "_Homestead Core Top",
          x: 0,
          y: 2,
          z: 0
        }]
      }
    };

    function kO(OO) {
      return {
        [`${OO} Banner`]: {
          positions: [{
            block: `${OO} Banner`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot1|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot2|bot`]: {
          positions: [{
            block: `${OO} Banner|meta|rot2|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot2|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot3|bot`]: {
          positions: [{
            block: `${OO} Banner|meta|rot3|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot3|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot4|bot`]: {
          positions: [{
            block: `${OO} Banner|meta|rot4|bot`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot4|bot`,
            x: 0,
            y: 1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot1|side`]: {
          positions: [{
            block: `${OO} Banner|meta|rot1|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot1|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot2|side`]: {
          positions: [{
            block: `${OO} Banner|meta|rot2|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot2|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot3|side`]: {
          positions: [{
            block: `${OO} Banner|meta|rot3|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot3|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot4|side`]: {
          positions: [{
            block: `${OO} Banner|meta|rot4|side`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot4|side`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot1|top`]: {
          positions: [{
            block: `${OO} Banner|meta|rot1|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot2|top`]: {
          positions: [{
            block: `${OO} Banner|meta|rot2|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot2|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot3|top`]: {
          positions: [{
            block: `${OO} Banner|meta|rot3|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot3|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        },
        [`${OO} Banner|meta|rot4|top`]: {
          positions: [{
            block: `${OO} Banner|meta|rot4|top`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${OO} Banner Flag|meta|rot4|top`,
            x: 0,
            y: -1,
            z: 0
          }]
        }
      }
    }

    function aO(OO) {
      const DO = (0, HO.dc)(OO);
      return {
        [DO]: {
          positions: [{
            block: DO,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DO} Top Left`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${DO} Top Right`,
            x: -1,
            y: 1,
            z: 0
          }, {
            block: `_${DO} Bottom Right`,
            x: -1,
            y: 0,
            z: 0
          }]
        },
        [`${DO}|meta|rot2`]: {
          positions: [{
            block: `${DO}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DO} Top Left|meta|rot2`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${DO} Top Right|meta|rot2`,
            x: 0,
            y: 1,
            z: 1
          }, {
            block: `_${DO} Bottom Right|meta|rot2`,
            x: 0,
            y: 0,
            z: 1
          }]
        },
        [`${DO}|meta|rot3`]: {
          positions: [{
            block: `${DO}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DO} Top Left|meta|rot3`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${DO} Top Right|meta|rot3`,
            x: 1,
            y: 1,
            z: 0
          }, {
            block: `_${DO} Bottom Right|meta|rot3`,
            x: 1,
            y: 0,
            z: 0
          }]
        },
        [`${DO}|meta|rot4`]: {
          positions: [{
            block: `${DO}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_${DO} Top Left|meta|rot4`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_${DO} Top Right|meta|rot4`,
            x: 0,
            y: 1,
            z: -1
          }, {
            block: `_${DO} Bottom Right|meta|rot4`,
            x: 0,
            y: 0,
            z: -1
          }]
        }
      }
    }

    function QO(OO) {
      const DO = `_${OO} Back`,
        MO = `_${OO} Dish`;
      return {
        [OO]: {
          positions: [{
            block: OO,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: DO,
            x: 0,
            y: 0,
            z: -1
          }, {
            block: MO,
            x: 0,
            y: 1,
            z: -1
          }]
        },
        [`${OO}|meta|rot2`]: {
          positions: [{
            block: `${OO}|meta|rot2`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${DO}|meta|rot2`,
            x: -1,
            y: 0,
            z: 0
          }, {
            block: `${MO}|meta|rot2`,
            x: -1,
            y: 1,
            z: 0
          }]
        },
        [`${OO}|meta|rot3`]: {
          positions: [{
            block: `${OO}|meta|rot3`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${DO}|meta|rot3`,
            x: 0,
            y: 0,
            z: 1
          }, {
            block: `${MO}|meta|rot3`,
            x: 0,
            y: 1,
            z: 1
          }]
        },
        [`${OO}|meta|rot4`]: {
          positions: [{
            block: `${OO}|meta|rot4`,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `${DO}|meta|rot4`,
            x: 1,
            y: 0,
            z: 0
          }, {
            block: `${MO}|meta|rot4`,
            x: 1,
            y: 1,
            z: 0
          }]
        }
      }
    }

    function LO(OO) {
      const DO = `Small ${OO} Pod`;
      return {
        [DO]: {
          positions: [{
            block: DO,
            x: 0,
            y: 0,
            z: 0
          }, {
            block: `_Small ${OO} Pod Mid`,
            x: 0,
            y: 1,
            z: 0
          }, {
            block: `_Small ${OO} Pod Top`,
            x: 0,
            y: 2,
            z: 0
          }]
        }
      }
    }
    for (const zO in uO) {
      for (const OO of uO[zO].positions)
        if (OO.id = SO.j[OO.block].id, zO === OO.block && (0 !== OO.x || 0 !== OO.y || 0 !== OO.z)) throw new Error(`Multiblock "${zO}" has main block "${OO.block}" at non-origin position (${OO.x}, ${OO.y}, ${OO.z}) - if you need to do something like this, you'll need to rethink your approach: Banners are a good template to follow.`);
      uO[SO.j[zO].id] = uO[zO]
    }
    const gO = {};
    for (const zO in uO)
      for (const {
          block: OO,
          x: DO,
          y: MO,
          z: TO
        }
        of uO[zO].positions) {
        const HO = {
          mainMultiblock: zO,
          compX: DO,
          compY: MO,
          compZ: TO
        };
        gO[OO] = HO, gO[SO.j[OO].id] = HO
      }
  },
  45436: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      f: () => uO
    });
    var TO = MO(9579),
      SO = MO(9626),
      HO = MO(9632);
    const IO = SO.n.map((OO => {
      let {
        dx: DO,
        dz: MO
      } = OO;
      return [DO, 0, MO]
    }));

    function uO(OO) {
      const DO = TO.j[OO];
      return !!DO && OO !== TO.d && !DO.model && !DO.bL && !1 !== DO.solid && !DO.nP
    }
    class kO {
      constructor(OO) {
        this.model = OO, this.reshapeOffsets = [...IO, [0, -1, 0]]
      }
      handles(OO) {
        const DO = TO.j[OO];
        return (null === DO || void 0 === DO ? void 0 : DO.model) === this.model && void 0 !== DO.attachedTop
      }
      affects(OO) {
        return this.handles(OO) || uO(OO) || (0, HO.s)(TO.j[OO])
      }
      shape(OO, DO, MO, IO, kO) {
        let aO = this.handles(OO(DO, MO + 1, IO)) ? SO.e : 0;
        return SO.n.forEach(((kO, QO) => {
          let {
            dx: LO,
            dz: gO
          } = kO;
          const zO = OO(DO + LO, MO, IO + gO);
          (this.handles(zO) || uO(zO) || function(OO, DO) {
            const MO = TO.j[OO];
            return (0, HO.s)(MO) && (0, HO.p)(MO.meta.rot) === (0 !== SO.n[DO].dx)
          }(zO, QO)) && (aO |= 1 << QO)
        })), (0, TO.k)((0, SO.i)(TO.j[kO].meta.rootName, aO))
      }
    }
  },
  45410: (OO, DO, MO) => {
    function TO(OO, DO) {
      var MO;
      DO || (DO = {});
      const TO = null !== (MO = DO.customAttributes) && void 0 !== MO ? MO : {};
      var SO, HO, IO;
      "Gun" === (null === OO || void 0 === OO ? void 0 : OO.type) && (TO.shotsLeft = null !== (SO = null !== (HO = TO.shotsLeft) && void 0 !== HO ? HO : null === (IO = TO.gunStats) || void 0 === IO ? void 0 : IO.clipSize) && void 0 !== SO ? SO : OO.clipSize);
      if (TO.enchantmentTier && (TO.enchantmentTier = TO.enchantmentTier.toString()), TO.enchantments)
        for (const LO in TO.enchantments) {
          const OO = TO.enchantments[LO];
          if ("number" !== typeof OO) {
            const DO = parseInt(OO);
            isNaN(DO) || DO < 0 ? TO.enchantments[LO] = void 0 : TO.enchantments[LO] = DO > 1e9 ? 1e9 : DO
          }
        }
      if (TO.enchantmentData)
        for (const LO in TO.enchantmentData) {
          const OO = TO.enchantmentData[LO];
          if (!OO) continue;
          if ("object" !== typeof OO) {
            TO.enchantmentData[LO] = void 0;
            continue
          }
          const DO = OO.icon,
            MO = OO.description;
          var uO, kO, aO, QO;
          if ("string" !== typeof DO) TO.enchantmentData[LO].icon = null !== (uO = null === DO || void 0 === DO || null === (kO = DO.toString) || void 0 === kO ? void 0 : kO.call(DO)) && void 0 !== uO ? uO : void 0;
          if ("string" !== typeof MO) TO.enchantmentData[LO].description = null !== (aO = null === MO || void 0 === MO || null === (QO = MO.toString) || void 0 === QO ? void 0 : QO.call(MO)) && void 0 !== aO ? aO : void 0
        }
      return DO.customAttributes = TO, DO
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  45428: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => KO,
      f: () => kO,
      h: () => UO
    });
    var TO = MO(9579),
      SO = MO(9611),
      HO = MO(45436);
    const IO = (0, TO.k)("Noticeboard"),
      uO = (0, TO.k)("Standing Noticeboard|meta|rot4|lrud");

    function kO(OO) {
      return IO <= OO && OO <= uO
    }
    const aO = new Uint8Array(uO - IO + 1);
    for (let sO = IO; sO <= uO; sO++) aO[sO - IO] = (0, SO.s)(TO.j[sO].meta.metaStr);
    const QO = 64,
      LO = QO * QO,
      [gO, zO, EO, PO] = [0, 1, 2, 3];

    function xO(OO) {
      var DO, MO;
      return "string" === typeof(null === OO || void 0 === OO || null === (DO = OO.persisted) || void 0 === DO || null === (MO = DO.shared) || void 0 === MO ? void 0 : MO.text)
    }

    function XO(OO, DO) {
      let [MO, , TO] = DO;
      const [HO, , IO] = SO.y[OO][zO];
      return MO * HO + TO * IO
    }

    function pO(OO, DO, MO) {
      return MO[1] - DO[1] || XO(OO, DO) - XO(OO, MO)
    }

    function wO(OO, DO, MO, HO, uO) {
      var kO;
      let QO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO(DO[0], DO[1], DO[2]);
      if (!(aO[QO - IO] & 1 << MO)) return null;
      const [LO, gO, zO] = SO.y[uO][MO], EO = [DO[0] + LO, DO[1] + gO, DO[2] + zO], PO = OO(EO[0], EO[1], EO[2]), xO = null === (kO = TO.j[PO]) || void 0 === kO ? void 0 : kO.meta;
      return (null === xO || void 0 === xO ? void 0 : xO.rootId) === HO && xO.rot === uO && aO[PO - IO] & 1 << (1 ^ MO) ? EO : null
    }

    function CO(OO, DO, MO, HO) {
      const IO = OO(DO, MO, HO);
      if (!kO(IO)) return null;
      const {
        rootId: uO,
        rot: aO
      } = TO.j[IO].meta, LO = (DO, MO) => {
        let TO = DO,
          SO = 1;
        for (let HO = wO(OO, TO, MO, uO, aO); HO && SO < QO; HO = wO(OO, TO, MO, uO, aO)) TO = HO, SO++;
        return {
          end: TO,
          cells: SO
        }
      }, xO = LO(LO([DO, MO, HO], gO).end, EO).end, XO = LO(xO, zO).cells, [pO, , CO] = SO.y[aO][zO];
      let ZO = 1;
      OO: for (; ZO < QO; ZO++)
        for (let DO = 0; DO < XO; DO++)
          if (!wO(OO, [xO[0] + pO * DO, xO[1] - ZO + 1, xO[2] + CO * DO], PO, uO, aO)) break OO;
      return {
        anchor: xO,
        rootId: uO,
        rot: aO,
        width: XO,
        height: ZO
      }
    }

    function ZO(OO, DO) {
      for (const MO of function(OO) {
          let {
            anchor: DO,
            rot: MO,
            width: TO,
            height: HO
          } = OO;
          const [IO, , uO] = SO.y[MO][zO], kO = [];
          for (let SO = 0; SO < HO; SO++)
            for (let OO = 0; OO < TO; OO++) kO.push([DO[0] + IO * OO, DO[1] - SO, DO[2] + uO * OO]);
          return kO
        }(OO))
        if (xO(DO(MO[0], MO[1], MO[2]))) return MO;
      return null
    }

    function KO(OO, DO, MO, SO, HO) {
      const IO = OO(MO, SO, HO);
      if (!kO(IO)) return null;
      const {
        rootId: uO,
        rot: aO
      } = TO.j[IO].meta, QO = [
        [MO, SO, HO]
      ], gO = new Set([QO[0].join()]);
      let zO = QO[0],
        EO = null;
      for (let TO = 0; TO < QO.length; TO++) {
        const MO = QO[TO];
        if (pO(aO, MO, zO) < 0 && (zO = MO), xO(DO(MO[0], MO[1], MO[2]))) {
          const DO = CO(OO, MO[0], MO[1], MO[2]);
          (!EO || pO(aO, DO.anchor, EO.anchor) < 0) && (EO = DO)
        }
        for (let DO = 0; DO < 4 && QO.length < LO; DO++) {
          const TO = wO(OO, MO, DO, uO, aO);
          TO && !gO.has(TO.join()) && (gO.add(TO.join()), QO.push(TO))
        }
      }
      return EO ??= CO(OO, zO[0], zO[1], zO[2]), {
        cells: QO,
        topLeft: zO,
        rect: EO,
        textCell: ZO(EO, DO)
      }
    }

    function UO(OO, DO, MO, IO, uO) {
      if (null !== MO && kO(MO)) {
        const {
          rootName: OO,
          rot: DO
        } = TO.j[MO].meta;
        if (SO.y[DO].some((OO => {
            let [DO, MO, TO] = OO;
            return DO === IO[0] && MO === IO[1] && TO === IO[2]
          }))) return {
          root: OO,
          rot: DO
        }
      }
      const [aO, QO] = SO.o[uO], LO = OO(DO[0] - aO, DO[1], DO[2] - QO);
      return {
        root: (0, HO.f)(LO) ? SO.B : SO.A,
        rot: uO
      }
    }
  },
  45425: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => TO
    });
    const TO = {
      IQ: 1,
      fluidDrag: -1,
      fluidDragHorizontal: -1,
      fluidDragVertical: -1,
      gravityMultiplier: 2,
      width: .5,
      height: 1.8,
      canRun: !0,
      jumpMultiplier: 1,
      upwardImpulseOnUse: 0,
      canAutoStep: !0,
      canAutoStepByBlock: {},
      riderOffset: [0, 0, 0],
      pose: "standing",
      effect: null,
      standingFriction: 5,
      maxPushDistance: 0,
      movementForceMultiplier: 1,
      disableBaseMovement: !1,
      speedMultiplier: 1,
      landSpeedMultiplier: 1,
      fluidSpeedMultiplier: 1,
      airSpeedMultiplier: 1,
      speedMultiplierByBlock: {},
      disableFootstepSounds: !1,
      horizontalBounciness: 0,
      verticalBounciness: 0,
      minHorizontalSpeedToBounce: 0,
      minVerticalSpeedToBounce: 0,
      horizontalImpactCameraShake: null,
      verticalImpactCameraShake: null,
      steering: null,
      fixedHeading: null,
      fluidSkip: null,
      airborneMode: null,
      airborneMovement: null,
      airborneFallSpeedLimit: null
    }
  },
  45423: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => JO,
      g: () => hO,
      i: () => NO,
      l: () => vO,
      p: () => qO
    });
    var TO = MO(9426),
      SO = MO(9579),
      HO = MO(45425),
      IO = MO(390);
    const uO = {
        IQ: .25,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 2,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: 0,
        canAutoStep: !1,
        canAutoStepByBlock: Object.fromEntries(IO.Cc.map((OO => [OO, !0]))),
        pose: "sitting",
        effect: {
          name: "Boating",
          icon: "Boating"
        },
        speedMultiplier: .25,
        fluidSpeedMultiplier: 40,
        airSpeedMultiplier: 32,
        speedMultiplierByBlock: Object.fromEntries(IO.Cc.map((OO => [OO, 40]))),
        movementForceMultiplier: .03,
        maxPushDistance: 7.3,
        standingFriction: .4,
        disableFootstepSounds: !0
      },
      kO = {
        [TO.h.WOOD]: {},
        [TO.h.OBSIDIAN]: {
          effect: {
            name: "Boating",
            icon: "Obsidian Boating"
          }
        },
        [TO.h.SPEED]: {
          fluidSpeedMultiplier: 60,
          airSpeedMultiplier: 56,
          movementForceMultiplier: .07,
          steering: {
            turnRate: 1.6,
            corneringSpeedDamping: .2,
            gripStrength: 4.5,
            gripInFluid: !0
          },
          horizontalBounciness: .2,
          fluidDragVertical: 1,
          fluidSkip: {
            minSpeed: 11,
            launchSpeedFraction: .4,
            launchApproachRate: 25
          }
        }
      },
      aO = {
        turnRate: 3,
        corneringSpeedDamping: .25,
        gripStrength: 10,
        gripInFluid: !1
      },
      QO = {
        IQ: 2.5,
        fluidDrag: 1,
        fluidDragHorizontal: 1,
        fluidDragVertical: 0,
        gravityMultiplier: 3,
        width: .25,
        height: 1.1,
        canRun: !1,
        jumpMultiplier: 2.25,
        canAutoStep: !0,
        riderOffset: [0, .25, -.5],
        pose: "driving",
        effect: {
          name: "Driving",
          icon: "Red Kart"
        },
        speedMultiplier: 12,
        fluidSpeedMultiplier: .4 / 12,
        movementForceMultiplier: .5,
        maxPushDistance: 10,
        standingFriction: 2,
        disableFootstepSounds: !0,
        horizontalBounciness: .6,
        steering: aO
      },
      LO = {
        ...aO,
        gripStrength: 5,
        turnRate: 2.2
      },
      gO = {
        IQ: 3,
        gravityMultiplier: 4,
        jumpMultiplier: 3,
        speedMultiplier: 10,
        fluidSpeedMultiplier: .04,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Off Roader"
        },
        horizontalBounciness: .3,
        verticalBounciness: .4,
        steering: LO,
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .025,
          maxIntensity: .5,
          durationMs: 250
        }
      };

    function zO(OO, DO) {
      return {
        ...gO,
        speedMultiplier: DO,
        fluidSpeedMultiplier: .02,
        effect: {
          name: "Driving",
          icon: OO
        },
        horizontalBounciness: 0,
        steering: {
          ...LO,
          turnRate: 1.65
        }
      }
    }
    const EO = {
      [TO.i.KART]: {},
      [TO.i.OFF_ROADER]: gO,
      [TO.i.CAR]: {
        IQ: 2.75,
        gravityMultiplier: 3.5,
        jumpMultiplier: 2.625,
        speedMultiplier: 11,
        fluidSpeedMultiplier: .0367,
        riderOffset: [0, 0, -.25],
        effect: {
          name: "Driving",
          icon: "Light Blue Car"
        },
        horizontalBounciness: .45,
        steering: {
          ...aO,
          gripStrength: 7.5,
          turnRate: 2.6
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .0125,
          maxIntensity: .25,
          durationMs: 250
        },
        speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block", "Sand", "Red Sand", "Gravel", "Clay", "Snow", "Packed Snow"].map((OO => [OO, .6])))
      },
      [TO.i.GOLD_MINING_DRILL]: zO("Gold Mining Drill", 5),
      [TO.i.IRON_MINING_DRILL]: zO("Iron Mining Drill", 4),
      [TO.i.DIAMOND_MINING_DRILL]: zO("Diamond Mining Drill", 6),
      [TO.i.MOONSTONE_MINING_DRILL]: zO("Moonstone Mining Drill", 7),
      [TO.i.ARMORED_CAR]: {
        IQ: 4.5,
        gravityMultiplier: 4,
        jumpMultiplier: 2.5,
        speedMultiplier: 9,
        fluidSpeedMultiplier: .4 / 9,
        riderOffset: [0, .25, -.2],
        effect: {
          name: "Driving",
          icon: "Armored Car"
        },
        standingFriction: 1.6,
        horizontalBounciness: .15,
        verticalBounciness: .15,
        steering: {
          ...aO,
          gripStrength: 6,
          turnRate: 1.6,
          corneringSpeedDamping: .35
        },
        minVerticalSpeedToBounce: 2,
        verticalImpactCameraShake: {
          minSpeed: 4,
          intensityPerSpeed: .03,
          maxIntensity: .5,
          durationMs: 300
        }
      }
    };

    function PO(OO) {
      return {
        model: "cameraDirection",
        maxSpeed: OO,
        minSpeed: .5,
        pitchAcceleration: .0125,
        friction: 0,
        impulseDecayTicks: 100,
        biasMagnitude: 1.5,
        excessVelocityBleedPerTick: .5
      }
    }
    const xO = {
        gravityMultiplier: 0,
        width: .5,
        height: 1.4,
        canRun: !0,
        canAutoStep: !0,
        pose: "gliding",
        effect: {
          name: "Gliding",
          icon: "Gliding"
        },
        airborneMode: {
          activeMovementType: TO.m.GLIDING,
          durationMs: null,
          exitsVehicleOnEnd: !1
        },
        airborneMovement: PO(13)
      },
      XO = {
        [TO.j.WOOD]: {},
        [TO.j.IRON]: {
          airborneMovement: PO(17)
        },
        [TO.j.GOLD]: {
          airborneMovement: PO(21)
        },
        [TO.j.DIAMOND]: {
          airborneMovement: PO(25)
        }
      },
      pO = {
        gravityMultiplier: 0,
        upwardImpulseOnUse: 20,
        ...CO("Red"),
        airborneMode: {
          activeMovementType: TO.m.FLOATING,
          durationMs: 16e3,
          exitsVehicleOnEnd: !0
        },
        airborneMovement: {
          model: "heading"
        },
        airborneFallSpeedLimit: {
          maxFallSpeed: 3,
          slowDownSeconds: .15,
          compensateGravity: !0
        }
      },
      wO = {
        [TO.e.YELLOW]: CO("Yellow"),
        [TO.e.WHITE]: CO("White"),
        [TO.e.RED]: CO("Red"),
        [TO.e.PURPLE]: CO("Purple"),
        [TO.e.PINK]: CO("Pink"),
        [TO.e.ORANGE]: CO("Orange"),
        [TO.e.MAGENTA]: CO("Magenta"),
        [TO.e.LIME]: CO("Lime"),
        [TO.e.LIGHT_GRAY]: CO("Light Gray"),
        [TO.e.LIGHT_BLUE]: CO("Light Blue"),
        [TO.e.GREEN]: CO("Green"),
        [TO.e.GRAY]: CO("Gray"),
        [TO.e.CYAN]: CO("Cyan"),
        [TO.e.BROWN]: CO("Brown"),
        [TO.e.BLUE]: CO("Blue"),
        [TO.e.BLACK]: CO("Black")
      };

    function CO(OO) {
      return {
        effect: {
          name: "Floating",
          icon: `${OO} Balloon`,
          duration: 16e3
        }
      }
    }
    const ZO = {
      [TO.s.ROTATION_1]: {
        fixedHeading: 0
      },
      [TO.s.ROTATION_2]: {
        fixedHeading: Math.PI / 2
      },
      [TO.s.ROTATION_3]: {
        fixedHeading: Math.PI
      },
      [TO.s.ROTATION_4]: {
        fixedHeading: -Math.PI / 2
      }
    };
    var KO = function(OO) {
      return OO[OO.Unset = 0] = "Unset", OO[OO.Off = 1] = "Off", OO[OO.On = 2] = "On", OO
    }(KO || {});
    class UO {
      constructor(OO, DO) {
        this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
          ...HO.d,
          ...OO
        };
        const MO = {};
        for (const HO in DO) {
          const OO = Number(HO);
          MO[OO] = {
            ...this.baseSettings,
            ...DO[OO]
          }
        }
        this.tierSettings = {
          ...MO
        };
        const TO = {},
          SO = {};
        for (const HO in this.baseSettings) {
          const OO = this.baseSettings[HO];
          if ("number" !== typeof OO) continue;
          let DO = OO,
            MO = OO;
          for (const TO in this.tierSettings) {
            const OO = this.tierSettings[TO][HO];
            "number" === typeof OO && (OO > MO && (MO = OO), OO < DO && (DO = OO))
          }
          TO[HO] = DO, SO[HO] = MO
        }
        this.minSettings = {
          ...TO
        }, this.maxSettings = {
          ...SO
        };
        const IO = this.buildTierLookups((OO => OO.speedMultiplierByBlock), sO),
          uO = this.buildTierLookups((OO => OO.canAutoStepByBlock), AO);
        this.baseBlockLookups = {
          speedMultiplier: IO.base,
          canAutoStep: uO.base
        };
        const kO = {};
        for (const HO in this.tierSettings) {
          const OO = Number(HO);
          kO[OO] = {
            speedMultiplier: IO.tiers[OO],
            canAutoStep: uO.tiers[OO]
          }
        }
        this.tierBlockLookups = kO
      }
      getAllSettingsForTier(OO) {
        return null === OO ? this.baseSettings : this.tierSettings[OO]
      }
      getBlockLookupsForTier(OO) {
        return null === OO ? this.baseBlockLookups : this.tierBlockLookups[OO]
      }
      getMinSetting(OO) {
        return this.minSettings[OO]
      }
      getMaxSetting(OO) {
        return this.maxSettings[OO]
      }
      buildTierLookups(OO, DO) {
        const MO = OO(this.baseSettings),
          TO = DO(MO),
          SO = {};
        for (const HO in this.tierSettings) {
          const IO = Number(HO),
            uO = OO(this.tierSettings[IO]);
          SO[IO] = uO === MO ? TO : DO(uO)
        }
        return {
          base: TO,
          tiers: SO
        }
      }
    }

    function sO(OO) {
      return (0, IO.Ic)(OO) ? null : (0, IO.db)(SO.m, (DO => {
        var MO;
        return null !== (MO = OO[(0, SO.h)(DO)]) && void 0 !== MO ? MO : 1
      }), Float64Array)
    }

    function AO(OO) {
      return (0, IO.Ic)(OO) ? null : (0, IO.db)(SO.m, (DO => {
        const MO = OO[(0, SO.h)(DO)];
        return void 0 === MO ? KO.Unset : MO ? KO.On : KO.Off
      }), Uint8Array)
    }
    const RO = {
      [TO.q.DEFAULT]: new UO(HO.d, {}),
      [TO.q.BOAT]: new UO(uO, kO),
      [TO.q.GLIDER]: new UO(xO, XO),
      [TO.q.BALLOON]: new UO(pO, wO),
      [TO.q.SLEEPING]: new UO({
        canRun: !1,
        jumpMultiplier: 0,
        speedMultiplier: 0,
        pose: "sleeping",
        effect: {
          name: "Sleeping",
          icon: "Red Bed"
        },
        movementForceMultiplier: 0,
        disableBaseMovement: !0
      }, ZO),
      [TO.q.RIDING_MOB]: new UO({
        IQ: 1,
        fluidDrag: 4,
        gravityMultiplier: 6,
        canRun: !0,
        jumpMultiplier: 1,
        canAutoStep: !0,
        height: 1.5,
        pose: "riding",
        effect: {
          name: "Riding",
          icon: "Riding"
        },
        speedMultiplier: 2.25,
        movementForceMultiplier: .9
      }, {}),
      [TO.q.CAR]: new UO(QO, EO),
      [TO.q.HOVERCRAFT]: new UO({
        IQ: .5,
        fluidDrag: 2,
        fluidDragHorizontal: 0,
        fluidDragVertical: 2,
        gravityMultiplier: 3,
        width: .5,
        height: 1.2,
        canRun: !1,
        jumpMultiplier: .7,
        canAutoStep: !0,
        riderOffset: [0, .25, -.25],
        pose: "driving",
        effect: {
          name: "Hovering",
          icon: "Hovercraft"
        },
        speedMultiplier: 9,
        movementForceMultiplier: .11,
        maxPushDistance: 6,
        standingFriction: .4,
        disableFootstepSounds: !0
      }, {})
    };
    const jO = (0, SO.k)("Water"),
      eO = (0, SO.k)("Lava"),
      yO = (0, SO.k)("Air"),
      iO = (0, SO.k)("River Water"),
      YO = {
        physicsState: {
          type: TO.q.CAR,
          tier: TO.i.KART
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      WO = {
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .75, -.35]
        }]
      };

    function fO(OO, DO, MO) {
      return {
        meshItemName: `INTERNAL_MESH_${OO}`,
        physicsState: {
          type: TO.q.CAR,
          tier: DO
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }],
        settings: {
          effect: {
            name: "Driving",
            icon: OO
          },
          ...MO
        }
      }
    }
    const NO = {
      Boat: {
        meshItemName: "INTERNAL_MESH_Boat",
        physicsState: {
          type: TO.q.BOAT,
          tier: TO.h.WOOD
        },
        validBlockIds: [jO, eO],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      "Obsidian Boat": {
        meshItemName: "INTERNAL_MESH_Obsidian Boat",
        physicsState: {
          type: TO.q.BOAT,
          tier: TO.h.OBSIDIAN
        },
        validBlockIds: [jO, eO],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Speedboat: {
        meshItemName: "INTERNAL_MESH_Speedboat",
        physicsState: {
          type: TO.q.BOAT,
          tier: TO.h.SPEED
        },
        validBlockIds: [jO],
        meshSize: 1.2,
        placeSound: "splash1"
      },
      Hovercraft: {
        meshItemName: "INTERNAL_MESH_Hovercraft",
        physicsState: {
          type: TO.q.HOVERCRAFT,
          tier: null
        },
        validBlockIds: "solidBlocksOrFluid",
        meshSize: 4,
        placeSound: null
      },
      "Yellow Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Yellow Kart"
      },
      "White Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_White Kart"
      },
      "Red Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Red Kart"
      },
      "Purple Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Purple Kart"
      },
      "Pink Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Pink Kart"
      },
      "Orange Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Orange Kart"
      },
      "Magenta Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Magenta Kart"
      },
      "Lime Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Lime Kart"
      },
      "Light Gray Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Light Gray Kart"
      },
      "Light Blue Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Light Blue Kart"
      },
      "Green Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Green Kart"
      },
      "Gray Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Gray Kart"
      },
      "Cyan Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Cyan Kart"
      },
      "Brown Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Brown Kart"
      },
      "Blue Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Blue Kart"
      },
      "Black Kart": {
        ...YO,
        meshItemName: "INTERNAL_MESH_Black Kart"
      },
      "Off Roader": {
        meshItemName: "INTERNAL_MESH_Off Roader",
        physicsState: {
          type: TO.q.CAR,
          tier: TO.i.OFF_ROADER
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }, {
          role: "passenger",
          localOffset: [0, .25, -1.2]
        }]
      },
      "Gold Mining Drill": {
        ...WO,
        meshItemName: "INTERNAL_MESH_Gold Mining Drill",
        physicsState: {
          type: TO.q.CAR,
          tier: TO.i.GOLD_MINING_DRILL
        }
      },
      "Iron Mining Drill": {
        ...WO,
        meshItemName: "INTERNAL_MESH_Iron Mining Drill",
        physicsState: {
          type: TO.q.CAR,
          tier: TO.i.IRON_MINING_DRILL
        }
      },
      "Diamond Mining Drill": {
        ...WO,
        meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
        physicsState: {
          type: TO.q.CAR,
          tier: TO.i.DIAMOND_MINING_DRILL
        }
      },
      "Moonstone Mining Drill": {
        ...WO,
        meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
        physicsState: {
          type: TO.q.CAR,
          tier: TO.i.MOONSTONE_MINING_DRILL
        }
      },
      "Armored Car": {
        meshItemName: "INTERNAL_MESH_Armored Car",
        physicsState: {
          type: TO.q.CAR,
          tier: TO.i.ARMORED_CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null,
        seats: [{
          role: "driver",
          localOffset: [0, .25, -.2]
        }, {
          role: "passenger",
          localOffset: [0, .25, -1.2]
        }]
      },
      "Light Blue Car": {
        meshItemName: "INTERNAL_MESH_Car",
        physicsState: {
          type: TO.q.CAR,
          tier: TO.i.CAR
        },
        validBlockIds: "solidBlocks",
        meshSize: 4,
        placeSound: null
      },
      "City Mini": fO("City Mini", TO.i.CAR),
      "Muscle Car": fO("Muscle Car", TO.i.CAR),
      "Police Car": fO("Police Car", TO.i.CAR),
      "F1 Racer": fO("F1 Racer", TO.i.KART),
      Truck: fO("Truck", TO.i.ARMORED_CAR),
      "Monster Truck": fO("Monster Truck", TO.i.OFF_ROADER),
      "Amphibious Buggy": {
        ...fO("Amphibious Buggy", TO.i.OFF_ROADER, {
          IQ: .5,
          fluidDragVertical: 2,
          fluidDragHorizontal: .5,
          fluidSpeedMultiplier: .6,
          steering: {
            ...(lO = TO.q.CAR, dO = TO.i.OFF_ROADER, RO[lO].getAllSettingsForTier(dO)).steering,
            gripInFluid: !0
          }
        }),
        validBlockIds: "solidBlocksOrFluid",
        parkedBodySize: {
          width: .5,
          height: 1.2
        }
      },
      Motorcycle: fO("Motorcycle", TO.i.KART)
    };
    var lO, dO;
    const qO = Object.values(NO).map((OO => OO.meshItemName));

    function hO(OO, DO) {
      const MO = OO.validBlockIds;
      if (Array.isArray(MO)) return MO.includes(DO) || DO === iO && MO.includes(jO);
      if (DO === yO) return !1;
      if ("solidBlocks" === MO) return !0 !== SO.j[DO].bL;
      if ("solidBlocksOrFluid" === MO) return !0;
      throw new Error(`Unsupported validBlockIds for ${DO}: ${JSON.stringify(MO)}`)
    }
    const rO = {
        meshAttachment: {
          size: .12,
          offset: [0, 1.8, -.24],
          rotation: [0, 0, 0]
        }
      },
      cO = {
        "Yellow Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.YELLOW
          }
        },
        "White Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.WHITE
          }
        },
        "Red Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.RED
          }
        },
        "Purple Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.PURPLE
          }
        },
        "Pink Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.PINK
          }
        },
        "Orange Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.ORANGE
          }
        },
        "Magenta Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.MAGENTA
          }
        },
        "Lime Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.LIME
          }
        },
        "Light Gray Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.LIGHT_GRAY
          }
        },
        "Light Blue Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.LIGHT_BLUE
          }
        },
        "Green Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.GREEN
          }
        },
        "Gray Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.GRAY
          }
        },
        "Cyan Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.CYAN
          }
        },
        "Brown Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.BROWN
          }
        },
        "Blue Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.BLUE
          }
        },
        "Black Balloon": {
          ...rO,
          physicsState: {
            type: TO.q.BALLOON,
            tier: TO.e.BLACK
          }
        }
      };

    function JO(OO) {
      var DO;
      return null === OO || void 0 === OO ? null : null !== (DO = cO[OO]) && void 0 !== DO ? DO : null
    }
    const BO = {
        meshAttachment: {
          size: 3,
          offset: [0, .72, .3],
          rotation: [-Math.PI / 2, Math.PI, Math.PI]
        }
      },
      mO = {
        "Wood Hang Glider": {
          ...BO,
          physicsState: {
            type: TO.q.GLIDER,
            tier: TO.j.WOOD
          }
        },
        "Iron Hang Glider": {
          ...BO,
          physicsState: {
            type: TO.q.GLIDER,
            tier: TO.j.IRON
          }
        },
        "Gold Hang Glider": {
          ...BO,
          physicsState: {
            type: TO.q.GLIDER,
            tier: TO.j.GOLD
          }
        },
        "Diamond Hang Glider": {
          ...BO,
          physicsState: {
            type: TO.q.GLIDER,
            tier: TO.j.DIAMOND
          }
        }
      };
    const FO = new Set(Object.values(cO).map((OO => OO.physicsState.type))),
      tO = new Set(Object.values(mO).map((OO => OO.physicsState.type)));

    function oO(OO) {
      return OO === TO.q.DEFAULT || function(OO) {
        return FO.has(OO) || tO.has(OO)
      }(OO)
    }

    function vO(OO) {
      return !oO(OO) && OO !== TO.q.SLEEPING
    }
  },
  45441: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      g: () => IO,
      i: () => SO,
      l: () => uO
    });
    var TO = MO(395);
    const SO = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...MO(672).t.map((OO => `${OO} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "Splash Speed Potion", "Splash Speed Potion II", "Splash Defense Potion", "Splash Defense Potion II", "Splash Strength Potion", "Splash Strength Potion II", "Splash Invisibility Potion", "Splash Jump Potion", "Splash Jump Potion II", "Splash Knockback Potion", "Splash Knockback Potion II", "Splash Poison Potion", "Splash Poison Potion II", "Splash Slowness Potion", "Splash Slowness Potion II", "Splash Weakness Potion", "Splash Weakness Potion II", "Splash Milk Potion", "Splash Instant Damage Potion", "Splash Instant Damage Potion II", "Splash Regeneration Potion", "Splash Regeneration Potion II", "Splash Instant Healing Potion", "Splash Instant Healing Potion II", "Splash Haste Potion", "Splash Haste Potion II", "Splash Shield Potion", "Splash Shield Potion II", "Splash Double Jump Potion", "Splash Heat Resistance Potion", "Splash X-Ray Vision Potion", "Splash Mining Yield Potion", "Splash Mining Yield Potion II", "Splash Brain Rot Potion", "Yellow Paintball Gun", "White Paintball Gun", "Red Paintball Gun", "Purple Paintball Gun", "Pink Paintball Gun", "Orange Paintball Gun", "Magenta Paintball Gun", "Lime Paintball Gun", "Light Gray Paintball Gun", "Light Blue Paintball Gun", "Green Paintball Gun", "Gray Paintball Gun", "Cyan Paintball Gun", "Brown Paintball Gun", "Blue Paintball Gun", "Black Paintball Gun", "Yellow Heavy Paintball Gun", "White Heavy Paintball Gun", "Red Heavy Paintball Gun", "Purple Heavy Paintball Gun", "Pink Heavy Paintball Gun", "Orange Heavy Paintball Gun", "Magenta Heavy Paintball Gun", "Lime Heavy Paintball Gun", "Light Gray Heavy Paintball Gun", "Light Blue Heavy Paintball Gun", "Green Heavy Paintball Gun", "Gray Heavy Paintball Gun", "Cyan Heavy Paintball Gun", "Brown Heavy Paintball Gun", "Blue Heavy Paintball Gun", "Black Heavy Paintball Gun", "Toxin Ball", "Splash Aura XP Potion", "Splash Aura XP Potion II", "Firecracker", "Rainbow Firecracker", "White Firecracker", "Orange Firecracker", "Magenta Firecracker", "Light Blue Firecracker", "Yellow Firecracker", "Lime Firecracker", "Pink Firecracker", "Gray Firecracker", "Light Gray Firecracker", "Cyan Firecracker", "Purple Firecracker", "Blue Firecracker", "Brown Firecracker", "Green Firecracker", "Red Firecracker", "Black Firecracker", "Firecracker Pebble", "Rainbow Firecracker Pebble", "White Firecracker Pebble", "Orange Firecracker Pebble", "Magenta Firecracker Pebble", "Light Blue Firecracker Pebble", "Yellow Firecracker Pebble", "Lime Firecracker Pebble", "Pink Firecracker Pebble", "Gray Firecracker Pebble", "Light Gray Firecracker Pebble", "Cyan Firecracker Pebble", "Purple Firecracker Pebble", "Blue Firecracker Pebble", "Brown Firecracker Pebble", "Green Firecracker Pebble", "Red Firecracker Pebble", "Black Firecracker Pebble", "Blinding Pebble", "Poop", "Wood Boomerang", "Stone Boomerang", "Iron Boomerang", "Gold Boomerang", "Diamond Boomerang", "Moonstone Boomerang", ...TO.g, "67 Base Projectile", "67 Boosted Projectile", "Capitano Grenade", "Scatter Pellet", "Lucky Bomb", "Unlucky Bomb", "Swap Orb"],
      HO = ["Obby RPG"];

    function IO(OO) {
      const DO = OO.indexOf("|");
      return -1 === DO ? {
        item: OO,
        clientPredictedThrower: null
      } : {
        item: OO.slice(0, DO),
        clientPredictedThrower: OO.slice(DO + 1)
      }
    }
    const uO = [...SO, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regeneration", "Arrow of Instant Healing", "Arrow of Haste", "Arrow of Shield", "Arrow of Double Jump", "Arrow of Heat Resistance", "Arrow of X-Ray Vision", "Arrow of Mining Yield", "Arrow of Brain Rot", "Arrow of Aura XP", "Bullet"]
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);