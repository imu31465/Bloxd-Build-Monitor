export const id = 122;
export const ids = [122];
export const modules = {
  8610: (kk, ek, Ck) => {
    Ck.d(ek, {
      $: () => Fk,
      $e: () => Lk,
      Bb: () => dk,
      C: () => ue,
      Cc: () => Xk.Lb,
      Cd: () => ke,
      De: () => Ek,
      Ed: () => Xk.Dc,
      Fb: () => Ak,
      Fc: () => rk,
      Fd: () => Xk.Fc,
      Fe: () => vk,
      G: () => fk,
      Hc: () => Rk,
      Ib: () => Xk.mb,
      Id: () => Xk.Hc,
      K: () => pk,
      Kc: () => Ve,
      Ke: () => Wk,
      Mb: () => Xk.ob,
      Mc: () => yk,
      Md: () => Xk.Lc,
      Nd: () => Xk.Nc,
      O: () => Xk.F,
      Oe: () => Ok,
      Pe: () => mk,
      Qb: () => Ik,
      Qc: () => Je,
      R: () => Pe,
      Rd: () => Xk.Oc,
      Re: () => Ye,
      T: () => qk,
      Tb: () => Ge,
      Te: () => Ae,
      Ub: () => Yk,
      Uc: () => Sk.h,
      Ue: () => Uk,
      Vd: () => uk,
      Wb: () => Xk.sb,
      X: () => wk,
      Xc: () => ck,
      Y: () => Mk,
      Ye: () => gk,
      Zb: () => Hk,
      Zd: () => Zk,
      _: () => xe,
      _c: () => we,
      _e: () => zk,
      ad: () => Xk.Wb,
      b: () => Xk.c,
      bb: () => Xk.P,
      bc: () => Xe,
      be: () => Xk.Sc,
      bf: () => jk,
      cc: () => Bk,
      cd: () => Xk.Yb,
      cf: () => Gk,
      dd: () => Xk.ac,
      de: () => Xk.Tc,
      e: () => Xk.g,
      fb: () => Vk,
      fc: () => Xk.xb,
      ff: () => hk,
      gb: () => Xk.T,
      gc: () => Se,
      gd: () => Xk.ec,
      he: () => Ce,
      hf: () => ye,
      i: () => Xk.h,
      ib: () => ee,
      ic: () => Te,
      jd: () => Xk.fc,
      je: () => Xk.Vc,
      jf: () => Qk,
      l: () => Xk.l,
      lb: () => Xk.V,
      mc: () => Xk.Bb,
      n: () => oe,
      nc: () => Ke,
      nd: () => Xk.pc,
      ne: () => Tk,
      p: () => Pk,
      pb: () => Nk,
      pc: () => Xk.Hb,
      pd: () => ce,
      pe: () => xk,
      qc: () => Sk.c,
      rd: () => Qe,
      s: () => Xk.p,
      sb: () => Xk.cb,
      sd: () => ie,
      te: () => de,
      uc: () => nk,
      ud: () => Xk.qc,
      v: () => Xk.q,
      vb: () => Xk.fb,
      wc: () => Dk,
      xb: () => Xk.jb,
      xd: () => Xk.rc,
      xe: () => sk,
      y: () => Jk,
      yc: () => bk,
      zc: () => ak,
      zd: () => Xk.vc,
      ze: () => tk
    });
    var Xk = Ck(8612),
      Sk = Ck(4728);
    const Tk = Math.round(1e3 / Xk.Vc),
      wk = 4,
      ik = 2;

    function Gk() {
      return crypto.getRandomValues(new Uint32Array(ik))
    }
    const Vk = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Yk = 16,
      dk = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      uk = 3,
      Kk = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Qk(kk) {
      return (kk.nametagsHidden ? lk.NametagsHidden : 0) | (kk.crouchToggle ? lk.CrouchToggle : 0) | (kk.bhopDisabled ? lk.BhopDisabled : 0) | (kk.disableBobbing ? lk.DisableBobbing : 0) | (kk.ezTowering ? lk.EzTowering | lk.EzTowerJump : 0) | (kk.ezBridging ? lk.EzBridging : 0) | (kk.showChunkBorders ? lk.ShowChunkBorders : 0) | (kk.touchWalk ? lk.TouchWalk : 0) | (kk.edgeGuard ? lk.EdgeGuard : 0) | (kk.plainOthers ? lk.PlainOthers : 0)
    }
    const Jk = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Pk = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      xk = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      ck = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Ak = 5,
      yk = 4294967295;

    function Uk(kk) {
      const ek = {
        off: 0,
        lit: Kk.CellLight,
        all: Kk.CellLight | Kk.CellLightUnlit
      } [kk.cellLight];
      return (kk.showFog ? Kk.ShowFog : 0) | (kk.lighting ? Kk.Lighting : 0) | (kk.chunkFade ? Kk.ChunkFade : 0) | ek
    }
    const Rk = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      lk = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        PlainOthers: 2048,
        All: 4095
      },
      pk = {
        Release: 1,
        KeepTouches: 2
      },
      nk = {
        Point: 1,
        Stamped: 2
      },
      fk = {
        Add: 1,
        Clear: 2
      },
      Zk = 1,
      ak = 8,
      qk = 16777215,
      bk = 4,
      rk = {
        Resume: 1
      },
      Mk = {
        Held: 1
      };

    function jk(kk, ek) {
      return (kk | ek << 8) >>> 0
    }

    function Lk(kk) {
      return 255 & kk
    }

    function zk(kk) {
      return kk >>> 8
    }

    function hk(kk) {
      return kk + 3 & -4
    }
    const Dk = 16777216,
      Ek = 20;
    const sk = 8,
      Ik = 8,
      tk = 16777216,
      Wk = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Hk = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      vk = 16,
      mk = {
        Lost: 0,
        Gone: 1
      },
      Ok = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function gk(kk) {
      return kk === Ok.WorldgenSeed || kk === Ok.Generate
    }
    const Nk = 4,
      Bk = 99,
      Fk = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      ke = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      ee = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      Ce = {
        STORE_SHIFT: 24,
        ROWS: 16777215
      },
      Xe = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Se = 12,
      oe = 16,
      Te = 4,
      we = 12,
      ie = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Ge = 4,
      Ve = 8,
      Ye = 8,
      de = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      ue = {
        Crit: 1,
        HitSelf: 2
      },
      Ke = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      Qe = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Je = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Pe = 12,
      xe = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      ce = 67108864;

    function Ae(kk) {
      for (const [ek, Ck] of Object.entries(Xk.P))
        if (Ck === kk) return ek;
      return `Unknown${kk}`
    }

    function ye(kk) {
      return {
        status: kk[Xk.ob.Status],
        lastError: kk[Xk.ob.LastError],
        lastErrorDetail: kk[Xk.ob.LastErrorDetail],
        errorCount: kk[Xk.ob.ErrorCount],
        frameIndex: kk[Xk.ob.FrameIndex],
        tickIndex: kk[Xk.ob.TickIndex],
        renderPending: kk[Xk.ob.RenderPending],
        firstView: kk[Xk.ob.FirstView],
        chunksCancelled: kk[Xk.ob.ChunksCancelled]
      }
    }
  },
  8607: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      c: () => Tk,
      d: () => Sk
    });
    var Xk = Ck(8610);

    function Sk(kk) {
      return "none" !== kk
    }

    function Tk(kk, ek) {
      if (!kk) return "none";
      switch (ek) {
        case Xk.xb.Drawn:
          return "drawn";
        case Xk.xb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function wk(kk) {
      return "drawn" === kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);