export const id = 333;
export const ids = [333];
export const modules = {
  44137: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => JC,
      Ac: () => eC,
      Af: () => tk,
      B: () => Qs,
      Bb: () => kt,
      Bc: () => EC,
      Bd: () => ps,
      Be: () => Ut,
      C: () => dC,
      D: () => Ds,
      Db: () => HC,
      Dd: () => wC,
      Df: () => Ek,
      Eb: () => hC,
      Ef: () => Ok,
      Fc: () => qC,
      Fd: () => YC,
      Fe: () => gt,
      Gc: () => Vs,
      Gd: () => Ws,
      H: () => PC,
      Hc: () => xC,
      He: () => sk,
      Hf: () => mt,
      Ib: () => os,
      Ic: () => pC,
      K: () => Gs,
      Kd: () => fC,
      Ke: () => Rt,
      L: () => Fs,
      Lc: () => oC,
      Lf: () => vt,
      Mb: () => Ms,
      Mf: () => wt,
      Nf: () => jt,
      Oc: () => ls,
      Od: () => NC,
      Oe: () => rt,
      P: () => as,
      Pb: () => AC,
      Pc: () => As,
      Qc: () => ks,
      Qd: () => rC,
      Qf: () => Wt,
      R: () => QC,
      Rb: () => Ns,
      Re: () => Kt,
      Sd: () => tC,
      T: () => qs,
      Tb: () => tt,
      Te: () => Jt,
      Uc: () => vs,
      Ud: () => CC,
      Uf: () => it,
      Vb: () => Bs,
      W: () => Zs,
      We: () => Qt,
      Wf: () => St,
      Xc: () => zC,
      Xd: () => rs,
      Y: () => xk,
      Yc: () => Ts,
      Yd: () => Ss,
      Z: () => Ct,
      Zb: () => sC,
      Ze: () => Zt,
      Zf: () => Mt,
      ab: () => es,
      ac: () => ms,
      ad: () => Hs,
      ae: () => xs,
      bd: () => fs,
      bf: () => pk,
      bg: () => yt,
      db: () => jC,
      dd: () => Ot,
      de: () => pt,
      e: () => Es,
      ec: () => kC,
      ed: () => zt,
      ef: () => Vt,
      f: () => Ps,
      fe: () => zk,
      fg: () => lt,
      gb: () => st,
      gc: () => MC,
      hd: () => us,
      hg: () => ut,
      ib: () => ds,
      if: () => bt,
      j: () => ns,
      jb: () => mC,
      jc: () => Ys,
      je: () => Ck,
      jg: () => et,
      kb: () => Us,
      ke: () => Xt,
      ld: () => Ks,
      lf: () => Gt,
      m: () => gs,
      mb: () => Et,
      mc: () => bs,
      mf: () => ct,
      mg: () => At,
      ne: () => nt,
      og: () => Yt,
      p: () => xt,
      pd: () => cs,
      pe: () => It,
      pf: () => Bt,
      qb: () => Pt,
      qc: () => OC,
      qe: () => Ht,
      rc: () => ws,
      s: () => ht,
      sc: () => Xs,
      sd: () => Ls,
      sg: () => ft,
      tb: () => ys,
      tf: () => Ft,
      tg: () => Tt,
      ud: () => Rs,
      ue: () => Nt,
      uf: () => hk,
      vc: () => DC,
      w: () => Os,
      wc: () => hs,
      wf: () => kk,
      xb: () => ot,
      xc: () => IC,
      yc: () => is,
      yd: () => TC,
      ye: () => dt,
      yf: () => Pk,
      z: () => ZC,
      zc: () => Is,
      zd: () => zs,
      ze: () => Lt
    });
    const ks = -2147483648,
      os = 12,
      Es = 12,
      Ps = 4095,
      Os = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      zs = {
        Alive: 1,
        Crouching: 2,
        OnGround: 4,
        InFluid: 8,
        Spectating: 16,
        AttemptingBreak: 32,
        Aiming: 64,
        FirstPerson: 128,
        Replay: 256,
        Breaking: 512,
        CursorAim: 1024,
        FreeCam: 2048,
        ZoomFirstPerson: 4096,
        JumpHeld: 8192,
        Flying: 16384,
        CanFly: 32768,
        PadSneakToggled: 65536,
        DropAhead: 131072,
        FreeCamMoves: 262144
      },
      hs = {
        None: 0,
        Entity: 1,
        Open: 2,
        Close: 3,
        Milk: 4,
        Shear: 5,
        Tame: 6,
        TameWith: 7,
        Feed: 8,
        Ride: 9
      },
      ps = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      xs = {
        Alive: 16
      },
      Ds = 32,
      qs = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      fs = {
        opacity: 0,
        zIndex: 1,
        overlayColour: 2,
        canAttack: 3,
        canSee: 4,
        interactable: 5,
        interactionPrompt: 6,
        showDamageAmounts: 7,
        lockHeadToBody: 8,
        killfeedColour: 9,
        meshScaling: 10,
        colorInLobbyLeaderboard: 11,
        lobbyLeaderboardValues: 12,
        lobbyLeaderboardTags: 13,
        nameTagInfo: 14,
        hasPriorityNametag: 15,
        alwaysInInterest: 16,
        multilineTextBox: 17,
        ranks: 18,
        nameColour: 19,
        hideNameSeed: 20,
        _leaderboardAround: 21,
        _invincible: 22,
        _isAlive: 23,
        _invisibleEffect: 24,
        _glowingEffect: 25,
        _armourReductionSum: 26,
        _protectionEnchantSum: 27,
        _receivingDamageMultiplier: 28
      },
      Hs = 4294967295,
      Ts = 0,
      Ms = 4294967295,
      ws = 4,
      Xs = 123,
      As = -2147483648,
      Ss = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      us = 51,
      ns = 5,
      vs = 4294967295,
      ls = 4294967295,
      Vs = 128,
      Gs = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      as = 16,
      Fs = 255,
      Bs = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      bs = {
        AltVeto: 1,
        AltAction: 2,
        Click: 3,
        ChangeBlock: 4,
        DropItem: 5,
        Tick: 6,
        Message: 7,
        Create: 8,
        Director: 11
      },
      cs = {
        Hotbar: 256,
        Drop: 257
      },
      Ks = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      Rs = {
        Rate: 0,
        Gyro: 1
      },
      Ls = {
        Active: 1,
        JumpHeld: 2,
        JumpPressed: 4,
        Running: 8,
        SprintHeld: 16,
        SneakHeld: 32,
        SneakHoldMode: 64,
        Peek: 128,
        EndToggle: 256
      },
      gs = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      Us = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      ys = {
        LookPointed: 1,
        Held: 2
      },
      Ws = 3,
      is = {
        Synced: 0,
        ChestOpened: 1,
        ChestClosed: 2,
        ChestRefreshed: 3,
        EnchantingTable: 4,
        HotbarRequest: 5,
        Scrolled: 6,
        NumberKey: 7,
        DropRequested: 8
      },
      rs = {
        ToggleMenu: 0,
        EditBoard: 1,
        EditCodeBlock: 2,
        ViewCodeBlock: 3,
        EditCustomLobbyBlock: 4,
        OpenIronChest: 5,
        EditNameTag: 6,
        EditBook: 7,
        CantChangeBlock: 8,
        MiddleBarStart: 9,
        MiddleBarStop: 10,
        AimingOverlay: 11,
        BottomMessage: 12,
        Hitmarker: 13,
        ShotsLeft: 14,
        Crosshair: 15,
        ChargeStage: 16,
        EmoteWheelClose: 17,
        BlockMined: 18
      },
      Zs = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      Qs = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      Is = {
        Stackable: 1
      },
      Ys = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      ds = {
        Detail: 1,
        RoomForOne: 2
      },
      es = {
        HaveIngredients: 1,
        Listed: 2
      },
      Ns = {
        HasOpts: 1
      },
      ms = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      sC = {
        Up: 1,
        Down: 2
      },
      CC = {
        TwoD: 1,
        Loop: 2
      },
      tC = {
        StopAfter: 1
      },
      kC = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      oC = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      EC = 255,
      PC = 65535,
      OC = 255,
      zC = 65535,
      hC = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      pC = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      xC = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      DC = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      qC = 4294967295,
      fC = 4294967295,
      HC = 255,
      TC = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      MC = {
        critical: 123
      },
      wC = 4294967295,
      XC = {
        BYTES: 4,
        kD: (ss, Cs) => ss.getUint32(Cs + 0, !0)
      },
      AC = {
        BYTES: 12,
        serverId: (ss, Cs) => ss.getInt32(Cs + 0, !0),
        index: (ss, Cs) => ss.getUint32(Cs + 4, !0),
        kind: (ss, Cs) => ss.getUint16(Cs + 8, !0)
      },
      SC = {
        BYTES: 20,
        pos: (ss, Cs, ts) => ss.getInt32(Cs + 0 + 4 * ts, !0),
        actual: (ss, Cs) => ss.getUint32(Cs + 12, !0),
        dataLen: (ss, Cs) => ss.getUint32(Cs + 16, !0)
      },
      uC = {
        BYTES: 20,
        what: (ss, Cs) => ss.getUint8(Cs + 0),
        value: (ss, Cs) => ss.getInt16(Cs + 2, !0),
        pos: (ss, Cs, ts) => ss.getInt32(Cs + 4 + 4 * ts, !0),
        block: (ss, Cs) => ss.getUint32(Cs + 16, !0)
      },
      nC = {
        BYTES: 4,
        item: (ss, Cs) => ss.getUint16(Cs + 0, !0),
        slot: (ss, Cs) => ss.getUint8(Cs + 2)
      },
      vC = {
        BYTES: 16,
        target: (ss, Cs) => ss.getInt32(Cs + 0, !0),
        damage: (ss, Cs) => ss.getFloat32(Cs + 4, !0),
        distance: (ss, Cs) => ss.getFloat32(Cs + 8, !0),
        crit: (ss, Cs) => ss.getUint8(Cs + 12)
      },
      lC = {
        BYTES: 4,
        slot: (ss, Cs) => ss.getUint16(Cs + 0, !0)
      },
      VC = {
        BYTES: 20,
        what: (ss, Cs) => ss.getUint8(Cs + 0),
        value: (ss, Cs) => ss.getInt16(Cs + 2, !0),
        pos: (ss, Cs, ts) => ss.getInt32(Cs + 4 + 4 * ts, !0),
        block: (ss, Cs) => ss.getUint32(Cs + 16, !0)
      },
      GC = {
        BYTES: 12,
        serverId: (ss, Cs) => ss.getInt32(Cs + 0, !0),
        index: (ss, Cs) => ss.getUint32(Cs + 4, !0),
        what: (ss, Cs) => ss.getUint16(Cs + 8, !0)
      },
      aC = {
        BYTES: 24,
        cx: (ss, Cs) => ss.getInt32(Cs + 0, !0),
        cy: (ss, Cs) => ss.getInt32(Cs + 4, !0),
        cz: (ss, Cs) => ss.getInt32(Cs + 8, !0),
        slot: (ss, Cs) => ss.getUint32(Cs + 12, !0),
        generation: (ss, Cs) => ss.getUint32(Cs + 16, !0),
        flags: (ss, Cs) => ss.getUint32(Cs + 20, !0)
      },
      FC = {
        BYTES: 44,
        pos: (ss, Cs, ts) => ss.getFloat64(Cs + 0 + 8 * ts, !0),
        sound: (ss, Cs) => ss.getUint16(Cs + 24, !0),
        flags: (ss, Cs) => ss.getUint16(Cs + 26, !0),
        handle: (ss, Cs) => ss.getUint32(Cs + 28, !0),
        volume: (ss, Cs) => ss.getFloat32(Cs + 32, !0),
        rate: (ss, Cs) => ss.getFloat32(Cs + 36, !0),
        refDist: (ss, Cs) => ss.getFloat32(Cs + 40, !0)
      },
      BC = {
        BYTES: 28,
        pos: (ss, Cs, ts) => ss.getFloat64(Cs + 0 + 8 * ts, !0),
        handle: (ss, Cs) => ss.getUint32(Cs + 24, !0)
      },
      bC = {
        BYTES: 16,
        handle: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        volume: (ss, Cs) => ss.getFloat32(Cs + 4, !0),
        rate: (ss, Cs) => ss.getFloat32(Cs + 8, !0),
        refDist: (ss, Cs) => ss.getFloat32(Cs + 12, !0)
      },
      cC = {
        BYTES: 12,
        handle: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        to: (ss, Cs) => ss.getFloat32(Cs + 4, !0),
        ms: (ss, Cs) => ss.getUint16(Cs + 8, !0),
        flags: (ss, Cs) => ss.getUint16(Cs + 10, !0)
      },
      KC = {
        BYTES: 4,
        handle: (ss, Cs) => ss.getUint32(Cs + 0, !0)
      },
      RC = {
        BYTES: 8,
        reason: (ss, Cs) => ss.getUint8(Cs + 0),
        code: (ss, Cs) => ss.getUint8(Cs + 1),
        version: (ss, Cs) => ss.getUint32(Cs + 4, !0)
      },
      LC = {
        BYTES: 4,
        key: (ss, Cs) => ss.getUint8(Cs + 0),
        tag: (ss, Cs) => ss.getUint8(Cs + 1)
      },
      gC = {
        BYTES: 16,
        save: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        index: (ss, Cs) => ss.getUint32(Cs + 4, !0),
        ptr: (ss, Cs) => ss.getUint32(Cs + 8, !0),
        len: (ss, Cs) => ss.getUint32(Cs + 12, !0)
      },
      UC = {
        BYTES: 16,
        save: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        kind: (ss, Cs) => ss.getUint8(Cs + 4),
        parts: (ss, Cs) => ss.getUint32(Cs + 8, !0),
        bytes: (ss, Cs) => ss.getUint32(Cs + 12, !0)
      },
      yC = {
        BYTES: 4,
        totalTicks: (ss, Cs) => ss.getUint32(Cs + 0, !0)
      },
      WC = {
        BYTES: 24,
        what: (ss, Cs) => ss.getUint8(Cs + 0),
        int: (ss, Cs) => ss.getInt32(Cs + 4, !0),
        x: (ss, Cs) => ss.getFloat64(Cs + 8, !0),
        y: (ss, Cs) => ss.getFloat64(Cs + 16, !0)
      },
      iC = {
        BYTES: 8,
        what: (ss, Cs) => ss.getUint8(Cs + 0),
        kind: (ss, Cs) => ss.getUint8(Cs + 1),
        save: (ss, Cs) => ss.getUint32(Cs + 4, !0)
      },
      rC = {
        BYTES: 4,
        zx: (ss, Cs) => ss.getUint16(Cs + 0, !0)
      },
      ZC = {
        BYTES: 360,
        eye: (ss, Cs, ts) => ss.getFloat64(Cs + 0 + 8 * ts, !0),
        localPos: (ss, Cs, ts) => ss.getFloat64(Cs + 24 + 8 * ts, !0),
        aos: (ss, Cs, ts) => ss.getFloat64(Cs + 48 + 8 * ts, !0),
        viewProj: (ss, Cs, ts) => ss.getFloat32(Cs + 72 + 4 * ts, !0),
        origin: (ss, Cs, ts) => ss.getInt32(Cs + 136 + 4 * ts, !0),
        heading: (ss, Cs) => ss.getFloat32(Cs + 148, !0),
        pitch: (ss, Cs) => ss.getFloat32(Cs + 152, !0),
        tanHalfFovX: (ss, Cs) => ss.getFloat32(Cs + 156, !0),
        tanHalfFovY: (ss, Cs) => ss.getFloat32(Cs + 160, !0),
        viewportCss: (ss, Cs, ts) => ss.getFloat32(Cs + 164 + 4 * ts, !0),
        localVel: (ss, Cs, ts) => ss.getFloat32(Cs + 172 + 4 * ts, !0),
        actionDir: (ss, Cs, ts) => ss.getFloat32(Cs + 184 + 4 * ts, !0),
        localId: (ss, Cs) => ss.getInt32(Cs + 196, !0),
        playerFlags: (ss, Cs) => ss.getUint32(Cs + 200, !0),
        targetBlock: (ss, Cs, ts) => ss.getInt32(Cs + 204 + 4 * ts, !0),
        targetAdjacent: (ss, Cs, ts) => ss.getInt32(Cs + 216 + 4 * ts, !0),
        targetBlockId: (ss, Cs) => ss.getUint32(Cs + 228, !0),
        targetNormal: (ss, Cs, ts) => ss.getInt8(Cs + 232 + 1 * ts),
        targetFlags: (ss, Cs) => ss.getUint8(Cs + 235),
        pickedEntity: (ss, Cs) => ss.getInt32(Cs + 236, !0),
        breakingPos: (ss, Cs, ts) => ss.getInt32(Cs + 240 + 4 * ts, !0),
        breakingProgress: (ss, Cs) => ss.getFloat32(Cs + 252, !0),
        uF: (ss, Cs) => ss.getUint16(Cs + 256, !0),
        selectedSlot: (ss, Cs) => ss.getUint8(Cs + 258),
        heldFlags: (ss, Cs) => ss.getUint8(Cs + 259),
        heldAttrVersion: (ss, Cs) => ss.getUint32(Cs + 260, !0),
        inventoryVersion: (ss, Cs) => ss.getUint32(Cs + 264, !0),
        effectsVersion: (ss, Cs) => ss.getUint32(Cs + 268, !0),
        entitiesVersion: (ss, Cs) => ss.getUint32(Cs + 272, !0),
        entRenderPtr: (ss, Cs) => ss.getUint32(Cs + 276, !0),
        entCapacity: (ss, Cs) => ss.getUint32(Cs + 280, !0),
        frameMs: (ss, Cs) => ss.getFloat32(Cs + 284, !0),
        fps: (ss, Cs) => ss.getFloat32(Cs + 288, !0),
        entVisPtr: (ss, Cs) => ss.getUint32(Cs + 292, !0),
        momentumFrac: (ss, Cs) => ss.getFloat32(Cs + 296, !0),
        chunkSlotsPtr: (ss, Cs) => ss.getUint32(Cs + 300, !0),
        chunkSlotsLen: (ss, Cs) => ss.getUint32(Cs + 304, !0),
        walkThroughPtr: (ss, Cs) => ss.getUint32(Cs + 308, !0),
        walkThroughLen: (ss, Cs) => ss.getUint32(Cs + 312, !0),
        audioViewPtr: (ss, Cs) => ss.getUint32(Cs + 316, !0),
        inventoryViewPtr: (ss, Cs) => ss.getUint32(Cs + 320, !0),
        eventOverflowGen: (ss, Cs) => ss.getUint32(Cs + 324, !0),
        eventOverflowMask: (ss, Cs) => ss.getUint32(Cs + 328, !0),
        promptEntity: (ss, Cs) => ss.getInt32(Cs + 332, !0),
        replayViewPtr: (ss, Cs) => ss.getUint32(Cs + 336, !0),
        slotIcon: (ss, Cs) => ss.getUint32(Cs + 340, !0),
        localDeaths: (ss, Cs) => ss.getUint32(Cs + 344, !0),
        cameraFar: (ss, Cs) => ss.getFloat32(Cs + 348, !0),
        gliderBoostFuel: (ss, Cs) => ss.getUint32(Cs + 352, !0),
        interactLabel: (ss, Cs) => ss.getUint16(Cs + 356, !0),
        interactIcon: (ss, Cs) => ss.getUint16(Cs + 358, !0)
      },
      QC = {
        BYTES: 16,
        voxelsPtr: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        version: (ss, Cs) => ss.getUint32(Cs + 4, !0),
        generation: (ss, Cs) => ss.getUint32(Cs + 8, !0),
        hO: (ss, Cs) => ss.getUint32(Cs + 12, !0)
      },
      JC = {
        BYTES: 64,
        listener: (ss, Cs, ts) => ss.getFloat64(Cs + 0 + 8 * ts, !0),
        forward: (ss, Cs, ts) => ss.getFloat32(Cs + 24 + 4 * ts, !0),
        up: (ss, Cs, ts) => ss.getFloat32(Cs + 36 + 4 * ts, !0),
        dropped: (ss, Cs) => ss.getUint32(Cs + 48, !0),
        unfollowed: (ss, Cs) => ss.getUint32(Cs + 52, !0),
        underwater: (ss, Cs) => ss.getUint32(Cs + 56, !0),
        waterNear: (ss, Cs) => ss.getUint32(Cs + 60, !0)
      },
      IC = {
        BYTES: 8,
        item: (ss, Cs) => ss.getUint16(Cs + 0, !0),
        amount: (ss, Cs) => ss.getUint16(Cs + 2, !0),
        attrVersion: (ss, Cs) => ss.getUint32(Cs + 4, !0)
      },
      YC = {
        BYTES: 76,
        version: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        state: (ss, Cs) => ss.getUint8(Cs + 4),
        cameraMode: (ss, Cs) => ss.getUint8(Cs + 5),
        kD: (ss, Cs) => ss.getUint32(Cs + 8, !0),
        totalTicks: (ss, Cs) => ss.getUint32(Cs + 12, !0),
        speed: (ss, Cs) => ss.getFloat32(Cs + 16, !0),
        markIn: (ss, Cs) => ss.getUint32(Cs + 20, !0),
        markOut: (ss, Cs) => ss.getUint32(Cs + 24, !0),
        editVersion: (ss, Cs) => ss.getUint32(Cs + 28, !0),
        drops: (ss, Cs, ts) => ss.getUint32(Cs + 32 + 4 * ts, !0)
      },
      dC = {
        BYTES: 6,
        flags: (ss, Cs) => ss.getUint8(Cs + 0),
        harvestType: (ss, Cs) => ss.getUint8(Cs + 1),
        harvestLevel: (ss, Cs) => ss.getUint8(Cs + 2),
        attachedTop: (ss, Cs) => ss.getUint16(Cs + 4, !0)
      },
      eC = {
        BYTES: 3,
        flags: (ss, Cs) => ss.getUint8(Cs + 0),
        harvests: (ss, Cs) => ss.getUint8(Cs + 1),
        level: (ss, Cs) => ss.getUint8(Cs + 2)
      },
      NC = {
        BYTES: 12,
        item: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        amount: (ss, Cs) => ss.getFloat64(Cs + 4, !0)
      },
      mC = {
        BYTES: 16,
        recipes: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        ingredients: (ss, Cs) => ss.getUint32(Cs + 4, !0),
        craftAllTimes: (ss, Cs) => ss.getUint32(Cs + 8, !0),
        flags: (ss, Cs) => ss.getUint32(Cs + 12, !0)
      },
      jC = {
        BYTES: 10,
        item: (ss, Cs) => ss.getUint16(Cs + 0, !0),
        recipe: (ss, Cs) => ss.getUint16(Cs + 2, !0),
        produces: (ss, Cs) => ss.getUint16(Cs + 4, !0),
        requires: (ss, Cs) => ss.getUint16(Cs + 6, !0),
        flags: (ss, Cs) => ss.getUint8(Cs + 8)
      },
      st = {
        BYTES: 4,
        amount: (ss, Cs) => ss.getUint16(Cs + 0, !0),
        items: (ss, Cs) => ss.getUint16(Cs + 2, !0)
      },
      Ct = {
        BYTES: 8,
        amount: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        item: (ss, Cs) => ss.getUint16(Cs + 4, !0),
        from: (ss, Cs) => ss.getUint16(Cs + 6, !0)
      },
      tt = {
        BYTES: 16,
        serverId: (ss, Cs) => ss.getInt32(Cs + 0, !0),
        len: (ss, Cs) => ss.getUint32(Cs + 4, !0),
        kind: (ss, Cs) => ss.getUint16(Cs + 8, !0),
        variation: (ss, Cs) => ss.getUint16(Cs + 10, !0),
        pose: (ss, Cs) => ss.getUint8(Cs + 12),
        meta: (ss, Cs) => ss.getUint8(Cs + 13),
        mesh: (ss, Cs) => ss.getUint8(Cs + 14),
        flags: (ss, Cs) => ss.getUint8(Cs + 15)
      },
      kt = {
        BYTES: 104,
        terrainOpaque: (ss, Cs) => ss.getUint32(Cs + 0, !0),
        terrainTransparent: (ss, Cs) => ss.getUint32(Cs + 4, !0),
        terrainPack: (ss, Cs) => ss.getUint32(Cs + 8, !0),
        earthSky: (ss, Cs) => ss.getUint32(Cs + 12, !0),
        skyMeshes: (ss, Cs) => ss.getUint32(Cs + 16, !0),
        regular: (ss, Cs) => ss.getUint32(Cs + 20, !0),
        thin: (ss, Cs) => ss.getUint32(Cs + 24, !0),
        line: (ss, Cs) => ss.getUint32(Cs + 28, !0),
        text: (ss, Cs) => ss.getUint32(Cs + 32, !0),
        particles: (ss, Cs) => ss.getUint32(Cs + 36, !0),
        terrainParts: (ss, Cs) => ss.getUint32(Cs + 40, !0),
        terrainCompiling: (ss, Cs) => ss.getUint32(Cs + 44, !0),
        ringCopiesMax: (ss, Cs) => ss.getUint32(Cs + 48, !0),
        ringBusyWrites: (ss, Cs) => ss.getUint32(Cs + 52, !0),
        glCalls: (ss, Cs) => ss.getUint32(Cs + 56, !0),
        glDraws: (ss, Cs) => ss.getUint32(Cs + 60, !0),
        glBufferBinds: (ss, Cs) => ss.getUint32(Cs + 64, !0),
        glRangeBinds: (ss, Cs) => ss.getUint32(Cs + 68, !0),
        glAttributes: (ss, Cs) => ss.getUint32(Cs + 72, !0),
        glUniforms: (ss, Cs) => ss.getUint32(Cs + 76, !0),
        glBufferWrites: (ss, Cs) => ss.getUint32(Cs + 80, !0),
        glBufferBytes: (ss, Cs) => ss.getUint32(Cs + 84, !0),
        glTextureUploads: (ss, Cs) => ss.getUint32(Cs + 88, !0),
        glTextureBytes: (ss, Cs) => ss.getUint32(Cs + 92, !0),
        glPrograms: (ss, Cs) => ss.getUint32(Cs + 96, !0),
        glTextureBinds: (ss, Cs) => ss.getUint32(Cs + 100, !0)
      },
      ot = {
        BYTES: 16,
        fov: (ss, Cs) => ss.getFloat32(Cs + 0, !0),
        baseFov: (ss, Cs) => ss.getFloat32(Cs + 4, !0),
        aspect: (ss, Cs) => ss.getFloat32(Cs + 8, !0),
        bodyHeading: (ss, Cs) => ss.getFloat32(Cs + 12, !0)
      },
      Et = {
        BYTES: 32,
        eye: (ss, Cs, ts) => ss.getFloat64(Cs + 0 + 8 * ts, !0),
        heading: (ss, Cs) => ss.getFloat32(Cs + 24, !0),
        pitch: (ss, Cs) => ss.getFloat32(Cs + 28, !0)
      },
      Pt = {
        BYTES: 48,
        feet: (ss, Cs, ts) => ss.getFloat64(Cs + 0 + 8 * ts, !0),
        eyeHeight: (ss, Cs) => ss.getFloat32(Cs + 24, !0),
        heading: (ss, Cs) => ss.getFloat32(Cs + 28, !0),
        headingIsDrawn: (ss, Cs) => ss.getUint32(Cs + 32, !0),
        pitch: (ss, Cs) => ss.getFloat32(Cs + 36, !0),
        lookHeading: (ss, Cs) => ss.getFloat32(Cs + 40, !0),
        armourWorn: (ss, Cs) => ss.getUint32(Cs + 44, !0)
      },
      Ot = 32,
      zt = 63,
      ht = {
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62
      };

    function pt(ss, Cs, ts, ks, os) {
      var Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs;
      switch (ss) {
        case 32:
          return 4 === ks && (null === (Es = os.tickEnd) || void 0 === Es || Es.call(os, XC.kD(Cs, ts)), !0);
        case 33:
          return 12 === ks && (null === (Ps = os.entitySpawned) || void 0 === Ps || Ps.call(os, AC.serverId(Cs, ts), AC.index(Cs, ts), AC.kind(Cs, ts)), !0);
        case 34:
          return 12 === ks && (null === (Os = os.entityDespawned) || void 0 === Os || Os.call(os, AC.serverId(Cs, ts), AC.index(Cs, ts), AC.kind(Cs, ts)), !0);
        case 39:
          return !(ks < 20) && (null === (zs = os.changeBlockFail) || void 0 === zs || zs.call(os, SC.pos(Cs, ts, 0), SC.pos(Cs, ts, 1), SC.pos(Cs, ts, 2), SC.actual(Cs, ts), SC.dataLen(Cs, ts), ts + 20, ks - 20), !0);
        case 46:
          return 0 === ks && (null === (hs = os.changeBlockFailEnd) || void 0 === hs || hs.call(os), !0);
        case 48:
          return 20 === ks && (null === (ps = os.inventoryEvent) || void 0 === ps || ps.call(os, uC.what(Cs, ts), uC.value(Cs, ts), uC.pos(Cs, ts, 0), uC.pos(Cs, ts, 1), uC.pos(Cs, ts, 2), uC.block(Cs, ts)), !0);
        case 49:
          return 4 === ks && (null === (xs = os.heldItemChanged) || void 0 === xs || xs.call(os, nC.item(Cs, ts), nC.slot(Cs, ts)), !0);
        case 50:
          return 16 === ks && (null === (Ds = os.shotDamage) || void 0 === Ds || Ds.call(os, vC.target(Cs, ts), vC.damage(Cs, ts), vC.distance(Cs, ts), vC.crit(Cs, ts)), !0);
        case 51:
          return !(ks < 4) && (null === (qs = os.enchantOffer) || void 0 === qs || qs.call(os, lC.slot(Cs, ts), ts + 4, ks - 4), !0);
        case 52:
          return !(ks < 20) && (null === (fs = os.uiEvent) || void 0 === fs || fs.call(os, VC.what(Cs, ts), VC.value(Cs, ts), VC.pos(Cs, ts, 0), VC.pos(Cs, ts, 1), VC.pos(Cs, ts, 2), VC.block(Cs, ts), ts + 20, ks - 20), !0);
        case 53:
          return 12 === ks && (null === (Hs = os.entityInfoChanged) || void 0 === Hs || Hs.call(os, GC.serverId(Cs, ts), GC.index(Cs, ts), GC.what(Cs, ts)), !0);
        case 55:
          return 24 === ks && (null === (Ts = os.chunkSlot) || void 0 === Ts || Ts.call(os, aC.cx(Cs, ts), aC.cy(Cs, ts), aC.cz(Cs, ts), aC.slot(Cs, ts), aC.generation(Cs, ts), aC.flags(Cs, ts)), !0);
        case 40:
          return 44 === ks && (null === (Ms = os.playSound) || void 0 === Ms || Ms.call(os, FC.pos(Cs, ts, 0), FC.pos(Cs, ts, 1), FC.pos(Cs, ts, 2), FC.sound(Cs, ts), FC.flags(Cs, ts), FC.handle(Cs, ts), FC.volume(Cs, ts), FC.rate(Cs, ts), FC.refDist(Cs, ts)), !0);
        case 41:
          return 28 === ks && (null === (ws = os.soundPos) || void 0 === ws || ws.call(os, BC.pos(Cs, ts, 0), BC.pos(Cs, ts, 1), BC.pos(Cs, ts, 2), BC.handle(Cs, ts)), !0);
        case 42:
          return 16 === ks && (null === (Xs = os.soundSet) || void 0 === Xs || Xs.call(os, bC.handle(Cs, ts), bC.volume(Cs, ts), bC.rate(Cs, ts), bC.refDist(Cs, ts)), !0);
        case 43:
          return 12 === ks && (null === (As = os.soundFade) || void 0 === As || As.call(os, cC.handle(Cs, ts), cC.to(Cs, ts), cC.ms(Cs, ts), cC.flags(Cs, ts)), !0);
        case 44:
          return 4 === ks && (null === (Ss = os.soundStop) || void 0 === Ss || Ss.call(os, KC.handle(Cs, ts)), !0);
        case 45:
          return 0 === ks && (null === (us = os.soundReset) || void 0 === us || us.call(os), !0);
        case 56:
          return 8 === ks && (null === (ns = os.replayFailed) || void 0 === ns || ns.call(os, RC.reason(Cs, ts), RC.code(Cs, ts), RC.version(Cs, ts)), !0);
        case 57:
          return !(ks < 4) && (null === (vs = os.replayOption) || void 0 === vs || vs.call(os, LC.key(Cs, ts), LC.tag(Cs, ts), ts + 4, ks - 4), !0);
        case 58:
          return 16 === ks && (null === (ls = os.replayFilePart) || void 0 === ls || ls.call(os, gC.save(Cs, ts), gC.index(Cs, ts), gC.ptr(Cs, ts), gC.len(Cs, ts)), !0);
        case 59:
          return 16 === ks && (null === (Vs = os.replayFileReady) || void 0 === Vs || Vs.call(os, UC.save(Cs, ts), UC.kind(Cs, ts), UC.parts(Cs, ts), UC.bytes(Cs, ts)), !0);
        case 60:
          return !(ks < 4) && (null === (Gs = os.replayOpened) || void 0 === Gs || Gs.call(os, yC.totalTicks(Cs, ts), ts + 4, ks - 4), !0);
        case 61:
          return !(ks < 24) && (null === (as = os.replayUiEvent) || void 0 === as || as.call(os, WC.what(Cs, ts), WC.int(Cs, ts), WC.x(Cs, ts), WC.y(Cs, ts), ts + 24, ks - 24), !0);
        case 62:
          return 8 === ks && (null === (Fs = os.recorderEvent) || void 0 === Fs || Fs.call(os, iC.what(Cs, ts), iC.kind(Cs, ts), iC.save(Cs, ts)), !0);
        default:
          return !1
      }
    }
    const xt = {
      SetChunkAddDistance: 2,
      WatchEntityInfo: 66,
      EventResync: 67,
      WatchPromptPick: 68,
      SetLocalDbId: 69,
      SetAltVeto: 128,
      EnchantOfferRequest: 130,
      ClearPickupDelay: 131,
      SyncOpMarker: 132,
      SetHooks: 133,
      SetPublicLobby: 144,
      ClickCodeBlock: 145,
      Send: 256,
      Leave: 257,
      SetPaused: 258,
      ParticleBurst: 320,
      ParticleStart: 321,
      ParticleUpdate: 322,
      ParticleStop: 323,
      ParticleEmitPoints: 324,
      ParticleStopAll: 325,
      InstancePool: 384,
      InstanceCommit: 385,
      GameMeshCreate: 386,
      GameMeshSet: 387,
      GameMeshDispose: 388,
      SetNametagOffset: 389,
      SetFacingTolerance: 390,
      SetGroundArrowStyle: 391,
      InstancePoolDispose: 392,
      MobModel: 393,
      MobModelSet: 394,
      MobModelDispose: 398,
      CosmeticModel: 399,
      ThirdPersonFor: 448,
      FreecamMove: 450,
      ScriptedRelease: 451,
      SetZoom: 452,
      SwapZoom: 453,
      FreecamCmd: 454,
      SecondCentres: 455,
      SetCameraFar: 456,
      HighlightCell: 457,
      CameraTurn: 458,
      RecorderOption: 530,
      RecorderFlyingText: 531,
      RecorderPlayerKilled: 532,
      RecorderKillfeed: 533,
      Respawn: 576,
      BindCustomButtonKeys: 577,
      PressCustomButton: 578,
      PadMove: 579
    };
    let Dt = new Uint8Array(0);

    function qt(ss) {
      return Dt.buffer !== ss.buffer && (Dt = new Uint8Array(ss.buffer)), Dt
    }

    function ft(ss, Cs, ts) {
      const ks = ss.Jx(66, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint8(ks + 0, ts), !0
    }

    function Ht(ss, Cs, ts) {
      const ks = ss.Jx(67, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint32(ks + 0, ts, !0), !0
    }

    function Tt(ss, Cs, ts) {
      const ks = ss.Jx(68, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint8(ks + 0, ts), !0
    }

    function Mt(ss, Cs, ts, ks) {
      const os = ss.Jx(69, Cs, 4 + ks.length);
      if (os < 0) return !1;
      const Es = ss.view;
      return Es.setUint8(os + 0, ts), qt(Es).set(ks, Es.byteOffset + os + 4), !0
    }

    function wt(ss, Cs, ts, ks, os) {
      const Es = ss.Jx(128, Cs, 4 + os.length);
      if (Es < 0) return !1;
      const Ps = ss.view;
      return Ps.setUint8(Es + 0, ts), Ps.setUint16(Es + 2, ks, !0), qt(Ps).set(os, Ps.byteOffset + Es + 4), !0
    }

    function Xt(ss, Cs, ts) {
      const ks = ss.Jx(131, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setInt32(ks + 0, ts, !0), !0
    }

    function At(ss, Cs, ts) {
      const ks = ss.Jx(132, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint32(ks + 0, ts, !0), !0
    }

    function St(ss, Cs, ts) {
      const ks = ss.Jx(133, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint32(ks + 0, ts, !0), !0
    }

    function ut(ss, Cs, ts) {
      const ks = ss.Jx(144, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint8(ks + 0, ts), !0
    }

    function nt(ss, Cs, ts, ks, os) {
      const Es = ss.Jx(145, Cs, 12);
      if (Es < 0) return !1;
      const Ps = ss.view;
      return Ps.setInt32(Es + 0, ts, !0), Ps.setInt32(Es + 4, ks, !0), Ps.setInt32(Es + 8, os, !0), !0
    }

    function vt(ss, Cs, ts, ks) {
      const os = ss.Jx(256, Cs, 4 + ks.length);
      if (os < 0) return !1;
      const Es = ss.view;
      return Es.setUint16(os + 0, ts, !0), qt(Es).set(ks, Es.byteOffset + os + 4), !0
    }

    function lt(ss, Cs, ts) {
      const ks = ss.Jx(258, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint8(ks + 0, ts), !0
    }

    function Vt(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
      const hs = ss.Jx(320, Cs, 48 + zs.length);
      if (hs < 0) return !1;
      const ps = ss.view;
      ps.setUint32(hs + 0, ts, !0), ps.setUint16(hs + 4, ks, !0), ps.setUint16(hs + 6, os, !0), ps.setUint32(hs + 8, Es, !0);
      for (let xs = 0; xs < 3; xs++) ps.setFloat64(hs + 12 + 8 * xs, Ps[xs], !0);
      for (let xs = 0; xs < 3; xs++) ps.setFloat32(hs + 36 + 4 * xs, Os[xs], !0);
      return qt(ps).set(zs, ps.byteOffset + hs + 48), !0
    }

    function Gt(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
      const hs = ss.Jx(321, Cs, 48 + zs.length);
      if (hs < 0) return !1;
      const ps = ss.view;
      ps.setUint32(hs + 0, ts, !0), ps.setInt32(hs + 4, ks, !0), ps.setUint16(hs + 8, os, !0), ps.setUint16(hs + 10, Es, !0);
      for (let xs = 0; xs < 3; xs++) ps.setFloat64(hs + 12 + 8 * xs, Ps[xs], !0);
      for (let xs = 0; xs < 3; xs++) ps.setFloat32(hs + 36 + 4 * xs, Os[xs], !0);
      return qt(ps).set(zs, ps.byteOffset + hs + 48), !0
    }

    function Ft(ss, Cs, ts, ks, os, Es, Ps) {
      const Os = ss.Jx(322, Cs, 44 + Ps.length);
      if (Os < 0) return !1;
      const zs = ss.view;
      zs.setUint32(Os + 0, ts, !0), zs.setUint32(Os + 4, ks, !0);
      for (let hs = 0; hs < 3; hs++) zs.setFloat64(Os + 8 + 8 * hs, os[hs], !0);
      for (let hs = 0; hs < 3; hs++) zs.setFloat32(Os + 32 + 4 * hs, Es[hs], !0);
      return qt(zs).set(Ps, zs.byteOffset + Os + 44), !0
    }

    function Bt(ss, Cs, ts) {
      const ks = ss.Jx(323, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint32(ks + 0, ts, !0), !0
    }

    function bt(ss, Cs, ts, ks, os, Es) {
      const Ps = ss.Jx(324, Cs, 32 + Es.length);
      if (Ps < 0) return !1;
      const Os = ss.view;
      Os.setUint32(Ps + 0, ts, !0), Os.setUint32(Ps + 4, ks, !0);
      for (let zs = 0; zs < 3; zs++) Os.setFloat64(Ps + 8 + 8 * zs, os[zs], !0);
      return qt(Os).set(Es, Os.byteOffset + Ps + 32), !0
    }

    function ct(ss, Cs) {
      return !(ss.Jx(325, Cs, 0) < 0)
    }

    function Kt(ss, Cs, ts, ks, os, Es) {
      const Ps = ss.Jx(384, Cs, 16);
      if (Ps < 0) return !1;
      const Os = ss.view;
      return Os.setUint32(Ps + 0, ts, !0), Os.setUint32(Ps + 4, ks, !0), Os.setFloat32(Ps + 8, os, !0), Os.setFloat32(Ps + 12, Es, !0), !0
    }

    function Rt(ss, Cs, ts, ks, os, Es, Ps) {
      const Os = ss.Jx(385, Cs, 36 + Ps.length);
      if (Os < 0) return !1;
      const zs = ss.view;
      zs.setUint32(Os + 0, ts, !0), zs.setUint32(Os + 4, ks, !0);
      for (let hs = 0; hs < 3; hs++) zs.setFloat64(Os + 8 + 8 * hs, os[hs], !0);
      return zs.setUint32(Os + 32, Es, !0), qt(zs).set(Ps, zs.byteOffset + Os + 36), !0
    }

    function Lt(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
      const hs = ss.Jx(386, Cs, 56 + zs.length);
      if (hs < 0) return !1;
      const ps = ss.view;
      ps.setUint32(hs + 0, ts, !0), ps.setUint8(hs + 4, ks);
      for (let xs = 0; xs < 4; xs++) ps.setFloat32(hs + 8 + 4 * xs, os[xs], !0);
      for (let xs = 0; xs < 3; xs++) ps.setFloat64(hs + 24 + 8 * xs, Es[xs], !0);
      return ps.setUint32(hs + 48, Ps, !0), ps.setUint32(hs + 52, Os, !0), qt(ps).set(zs, ps.byteOffset + hs + 56), !0
    }

    function gt(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
      const hs = ss.Jx(387, Cs, 56);
      if (hs < 0) return !1;
      const ps = ss.view;
      ps.setUint32(hs + 0, ts, !0), ps.setUint16(hs + 4, ks, !0), ps.setUint8(hs + 6, os);
      for (let xs = 0; xs < 3; xs++) ps.setFloat64(hs + 8 + 8 * xs, Es[xs], !0);
      for (let xs = 0; xs < 2; xs++) ps.setFloat32(hs + 32 + 4 * xs, Ps[xs], !0);
      ps.setFloat32(hs + 40, Os, !0);
      for (let xs = 0; xs < 3; xs++) ps.setFloat32(hs + 44 + 4 * xs, zs[xs], !0);
      return !0
    }

    function Ut(ss, Cs, ts) {
      const ks = ss.Jx(388, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint32(ks + 0, ts, !0), !0
    }

    function yt(ss, Cs, ts, ks) {
      const os = ss.Jx(389, Cs, 8);
      if (os < 0) return !1;
      const Es = ss.view;
      return Es.setInt32(os + 0, ts, !0), Es.setFloat32(os + 4, ks, !0), !0
    }

    function Wt(ss, Cs, ts, ks) {
      const os = ss.Jx(390, Cs, 8);
      if (os < 0) return !1;
      const Es = ss.view;
      return Es.setInt32(os + 0, ts, !0), Es.setFloat32(os + 4, ks, !0), !0
    }

    function it(ss, Cs, ts, ks, os, Es) {
      const Ps = ss.Jx(391, Cs, 12);
      if (Ps < 0) return !1;
      const Os = ss.view;
      return Os.setFloat32(Ps + 0, ts, !0), Os.setFloat32(Ps + 4, ks, !0), Os.setUint8(Ps + 8, os), Os.setUint8(Ps + 9, Es), !0
    }

    function rt(ss, Cs, ts) {
      const ks = ss.Jx(392, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint32(ks + 0, ts, !0), !0
    }

    function Zt(ss, Cs, ts, ks, os) {
      const Es = ss.Jx(393, Cs, 12);
      if (Es < 0) return !1;
      const Ps = ss.view;
      return Ps.setUint32(Es + 0, ts, !0), Ps.setUint16(Es + 4, ks, !0), Ps.setFloat32(Es + 8, os, !0), !0
    }

    function Qt(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs) {
      const Ds = ss.Jx(394, Cs, 56 + xs.length);
      if (Ds < 0) return !1;
      const qs = ss.view;
      qs.setUint32(Ds + 0, ts, !0), qs.setUint16(Ds + 4, ks, !0), qs.setUint8(Ds + 6, os), qs.setUint8(Ds + 7, Es);
      for (let fs = 0; fs < 3; fs++) qs.setFloat64(Ds + 8 + 8 * fs, Ps[fs], !0);
      qs.setFloat32(Ds + 32, Os, !0), qs.setInt32(Ds + 36, zs, !0);
      for (let fs = 0; fs < 3; fs++) qs.setFloat32(Ds + 40 + 4 * fs, hs[fs], !0);
      return qs.setFloat32(Ds + 52, ps, !0), qt(qs).set(xs, qs.byteOffset + Ds + 56), !0
    }

    function Jt(ss, Cs, ts) {
      const ks = ss.Jx(398, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setUint32(ks + 0, ts, !0), !0
    }

    function It(ss, Cs, ts, ks, os) {
      const Es = ss.Jx(399, Cs, 12);
      if (Es < 0) return !1;
      const Ps = ss.view;
      return Ps.setUint32(Es + 0, ts, !0), Ps.setUint32(Es + 4, ks, !0), Ps.setFloat32(Es + 8, os, !0), !0
    }

    function Yt(ss, Cs, ts) {
      const ks = ss.Jx(448, Cs, 4);
      if (ks < 0) return !1;
      return ss.view.setFloat32(ks + 0, ts, !0), !0
    }

    function dt(ss, Cs, ts, ks) {
      const os = ss.Jx(450, Cs, 12);
      if (os < 0) return !1;
      const Es = ss.view;
      for (let Ps = 0; Ps < 2; Ps++) Es.setFloat32(os + 0 + 4 * Ps, ts[Ps], !0);
      return Es.setUint8(os + 8, ks), !0
    }

    function et(ss, Cs, ts, ks) {
      const os = ss.Jx(452, Cs, 8);
      if (os < 0) return !1;
      const Es = ss.view;
      return Es.setFloat32(os + 0, ts, !0), Es.setUint8(os + 4, ks), !0
    }

    function Nt(ss, Cs, ts, ks, os) {
      const Es = ss.Jx(454, Cs, 4);
      if (Es < 0) return !1;
      const Ps = ss.view;
      return Ps.setUint8(Es + 0, ts), Ps.setUint8(Es + 1, ks), Ps.setUint8(Es + 2, os), !0
    }

    function mt(ss, Cs, ts, ks) {
      const os = ss.Jx(455, Cs, 40);
      if (os < 0) return !1;
      const Es = ss.view;
      for (let Ps = 0; Ps < 9; Ps++) Es.setInt32(os + 0 + 4 * Ps, ts[Ps], !0);
      return Es.setUint32(os + 36, ks, !0), !0
    }

    function jt(ss, Cs, ts, ks) {
      const os = ss.Jx(456, Cs, 8);
      if (os < 0) return !1;
      const Es = ss.view;
      return Es.setFloat32(os + 0, ts, !0), Es.setUint8(os + 4, ks), !0
    }

    function sk(ss, Cs, ts, ks, os) {
      const Es = ss.Jx(457, Cs, 16);
      if (Es < 0) return !1;
      const Ps = ss.view;
      for (let Os = 0; Os < 3; Os++) Ps.setInt32(Es + 0 + 4 * Os, ts[Os], !0);
      for (let Os = 0; Os < 3; Os++) Ps.setInt8(Es + 12 + 1 * Os, ks[Os]);
      return Ps.setUint8(Es + 15, os), !0
    }

    function Ck(ss, Cs, ts, ks) {
      const os = ss.Jx(458, Cs, 16);
      if (os < 0) return !1;
      const Es = ss.view;
      for (let Ps = 0; Ps < 3; Ps++) Es.setFloat32(os + 0 + 4 * Ps, ts[Ps], !0);
      return Es.setFloat32(os + 12, ks, !0), !0
    }

    function tk(ss, Cs, ts, ks) {
      const os = ss.Jx(530, Cs, 4 + ks.length);
      if (os < 0) return !1;
      const Es = ss.view;
      return Es.setUint8(os + 0, ts), qt(Es).set(ks, Es.byteOffset + os + 4), !0
    }

    function kk(ss, Cs, ts, ks, os, Es) {
      const Ps = ss.Jx(531, Cs, 12 + Es.length);
      if (Ps < 0) return !1;
      const Os = ss.view;
      return Os.setFloat32(Ps + 0, ts, !0), Os.setFloat32(Ps + 4, ks, !0), Os.setUint32(Ps + 8, os, !0), qt(Os).set(Es, Os.byteOffset + Ps + 12), !0
    }

    function Ek(ss, Cs, ts, ks, os, Es) {
      const Ps = ss.Jx(532, Cs, 12 + Es.length);
      if (Ps < 0) return !1;
      const Os = ss.view;
      return Os.setInt32(Ps + 0, ts, !0), Os.setInt32(Ps + 4, ks, !0), Os.setUint32(Ps + 8, os, !0), qt(Os).set(Es, Os.byteOffset + Ps + 12), !0
    }

    function Pk(ss, Cs, ts, ks, os) {
      const Es = ss.Jx(533, Cs, 8 + os.length);
      if (Es < 0) return !1;
      const Ps = ss.view;
      return Ps.setInt32(Es + 0, ts, !0), Ps.setInt32(Es + 4, ks, !0), qt(Ps).set(os, Ps.byteOffset + Es + 8), !0
    }

    function Ok(ss, Cs) {
      return !(ss.Jx(576, Cs, 0) < 0)
    }

    function zk(ss, Cs, ts, ks, os, Es) {
      const Ps = ss.Jx(577, Cs, 36 + Es.length);
      if (Ps < 0) return !1;
      const Os = ss.view;
      Os.setUint8(Ps + 0, ts);
      for (let zs = 0; zs < 16; zs++) Os.setUint8(Ps + 4 + 1 * zs, ks[zs]);
      for (let zs = 0; zs < 16; zs++) Os.setUint8(Ps + 20 + 1 * zs, os[zs]);
      return qt(Os).set(Es, Os.byteOffset + Ps + 36), !0
    }

    function hk(ss, Cs, ts, ks) {
      const os = ss.Jx(578, Cs, 4 + ks.length);
      if (os < 0) return !1;
      const Es = ss.view;
      return Es.setUint8(os + 0, ts), qt(Es).set(ks, Es.byteOffset + os + 4), !0
    }

    function pk(ss, Cs, ts, ks, os, Es, Ps, Os) {
      const zs = ss.Jx(579, Cs, 36);
      if (zs < 0) return !1;
      const hs = ss.view;
      return hs.setFloat64(zs + 0, ts, !0), hs.setFloat64(zs + 8, ks, !0), hs.setFloat64(zs + 16, os, !0), hs.setFloat64(zs + 24, Es, !0), hs.setUint16(zs + 32, Ps, !0), hs.setUint8(zs + 34, Os), !0
    }
    class xk {
      constructor(ss, Cs) {
        this.core = ss, this.afterCall = Cs
      }
      canModify(ss, Cs, ts) {
        const ks = this.core.FOs(ss, Cs, ts);
        return this.afterCall(), ks
      }
      terrainBlocked(ss, Cs, ts, ks, os) {
        const Es = this.core.Nzs(ss, Cs, ts, ks, os);
        return this.afterCall(), Es
      }
      OM(ss, Cs, ts, ks) {
        const os = this.core.Zq(ss, Cs, ts, ks);
        return this.afterCall(), os
      }
      blockData(ss, Cs, ts) {
        const ks = this.core.VOs(ss, Cs, ts);
        return this.afterCall(), ks
      }
      cameraSweep(ss, Cs, ts, ks, os, Es, Ps) {
        const Os = this.core.aOs(ss, Cs, ts, ks, os, Es, Ps);
        return this.afterCall(), Os
      }
      hasServerTarget(ss) {
        const Cs = this.core.mOs(ss);
        return this.afterCall(), Cs
      }
      entityInteractable(ss) {
        const Cs = this.core.QOs(ss);
        return this.afterCall(), Cs
      }
      entityCrouching(ss) {
        const Cs = this.core.iOs(ss);
        return this.afterCall(), Cs
      }
      entityDrawn(ss) {
        const Cs = this.core.rOs(ss);
        return this.afterCall(), Cs
      }
      predictServerPosition(ss, Cs, ts, ks) {
        const os = this.core.Hzs(ss, Cs, ts, ks);
        return this.afterCall(), os
      }
      setOtherEntitySetting(ss, Cs, ts) {
        const ks = this.core.Uzs(ss, Cs, ts);
        return this.afterCall(), ks
      }
      entityInfoBatch(ss) {
        const Cs = this.core.ZOs(ss);
        return this.afterCall(), Cs
      }
      entityName(ss) {
        const Cs = this.core.JOs(ss);
        return this.afterCall(), Cs
      }
      hasEffect(ss, Cs) {
        const ts = this.core.NOs(ss, Cs);
        return this.afterCall(), ts
      }
      scratchPtr() {
        const ss = this.core.Fzs();
        return this.afterCall(), ss
      }
      invSwap(ss, Cs) {
        const ts = this.core.Ezs(ss, Cs);
        return this.afterCall(), ts
      }
      invMove(ss, Cs, ts) {
        const ks = this.core.Czs(ss, Cs, ts);
        return this.afterCall(), ks
      }
      invQuickMove(ss, Cs, ts, ks) {
        const os = this.core.kzs(ss, Cs, ts, ks);
        return this.afterCall(), os
      }
      invRemove(ss, Cs, ts) {
        const ks = this.core.ozs(ss, Cs, ts);
        return this.afterCall(), ks
      }
      invEnchant(ss, Cs, ts, ks, os) {
        const Es = this.core.szs(ss, Cs, ts, ks, os);
        return this.afterCall(), Es
      }
      craft(ss, Cs, ts) {
        const ks = this.core.craft(ss, Cs, ts);
        return this.afterCall(), ks
      }
      salvage(ss, Cs, ts) {
        const ks = this.core.salvage(ss, Cs, ts);
        return this.afterCall(), ks
      }
      selectSlot(ss) {
        const Cs = this.core.Bzs(ss);
        return this.afterCall(), Cs
      }
      closeChest() {
        const ss = this.core.BOs();
        return this.afterCall(), ss
      }
      itemAttributesBatch(ss) {
        const Cs = this.core.Pzs(ss);
        return this.afterCall(), Cs
      }
      itemNames() {
        const ss = this.core.sZ();
        return this.afterCall(), ss
      }
      blockProps() {
        const ss = this.core.GOs();
        return this.afterCall(), ss
      }
      itemProps() {
        const ss = this.core.Ozs();
        return this.afterCall(), ss
      }
      salvageRecipe(ss) {
        const Cs = this.core.azs(ss);
        return this.afterCall(), Cs
      }
      craftingView(ss, Cs, ts) {
        const ks = this.core.ROs(ss, Cs, ts);
        return this.afterCall(), ks
      }
      directorView() {
        const ss = this.core.yOs();
        return this.afterCall(), ss
      }
      directorDefaultPose() {
        const ss = this.core.LOs();
        return this.afterCall(), ss
      }
      directorEntity(ss) {
        const Cs = this.core.gOs(ss);
        return this.afterCall(), Cs
      }
      directorPose(ss, Cs, ts, ks, os, Es) {
        const Ps = this.core.UOs(ss, Cs, ts, ks, os, Es);
        return this.afterCall(), Ps
      }
      passTimings(ss) {
        const Cs = this.core.xzs(ss);
        return this.afterCall(), Cs
      }
      drawCensus() {
        const ss = this.core.WOs();
        return this.afterCall(), ss
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);