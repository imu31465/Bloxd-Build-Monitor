export const id = 319;
export const ids = [319];
export const modules = {
  43346: (FF, jF, pF) => {
    pF.d(jF, {
      $e: () => fp,
      Ae: () => vH,
      Af: () => Mp,
      Ag: () => Jp,
      Cf: () => mp,
      D: () => GF,
      Db: () => nF,
      Dc: () => Cj,
      Dd: () => vp,
      Dg: () => Gp,
      Ec: () => zF,
      Ee: () => Np,
      Ef: () => Qp,
      Eg: () => gp,
      F: () => wj,
      Fe: () => yp,
      Fg: () => lp,
      G: () => gF,
      Gf: () => WH,
      Hb: () => pp,
      Hd: () => Wp,
      Hf: () => jH,
      Ic: () => Gj,
      Id: () => bF,
      Ie: () => hp,
      J: () => oj,
      Jb: () => jp,
      Kd: () => fF,
      Ke: () => ep,
      Kf: () => HH,
      Lc: () => AF,
      Mb: () => ij,
      Mf: () => FH,
      N: () => mF,
      Nc: () => SF,
      Od: () => xF,
      Oe: () => ip,
      Pc: () => cj,
      Pe: () => cp,
      Qb: () => tj,
      Qc: () => Hj,
      Qd: () => VF,
      Qe: () => Sp,
      Qf: () => pH,
      R: () => MF,
      Sd: () => aF,
      Sf: () => oH,
      Td: () => lj,
      U: () => IF,
      Ub: () => oF,
      Uc: () => qj,
      Ue: () => xp,
      Uf: () => rp,
      Vd: () => KF,
      Vf: () => bp,
      Wc: () => QF,
      Wd: () => CF,
      Wf: () => Zp,
      X: () => Uj,
      Xb: () => yF,
      Xe: () => ap,
      Yd: () => Zj,
      Yf: () => kp,
      _: () => iF,
      _b: () => Jj,
      _c: () => zj,
      _d: () => Sj,
      ac: () => rF,
      ad: () => Kj,
      af: () => Pp,
      ag: () => Ep,
      bb: () => eF,
      bc: () => Fp,
      bd: () => pj,
      be: () => BF,
      bg: () => dp,
      cc: () => TF,
      cd: () => XF,
      d: () => vF,
      eb: () => KH,
      ef: () => Lp,
      eg: () => Rp,
      f: () => WF,
      fc: () => PF,
      fe: () => gj,
      gb: () => Nj,
      gd: () => DF,
      ge: () => uj,
      gf: () => np,
      hb: () => uF,
      hg: () => sp,
      ic: () => kF,
      if: () => Tp,
      j: () => OF,
      kc: () => jj,
      kd: () => HF,
      ke: () => Bj,
      lb: () => kj,
      lc: () => sj,
      le: () => Fj,
      lf: () => Up,
      lg: () => Vp,
      n: () => EF,
      nb: () => Pj,
      nd: () => YF,
      ne: () => NF,
      o: () => zp,
      oc: () => wF,
      of: () => Ap,
      pe: () => UF,
      pg: () => Op,
      q: () => tp,
      r: () => tF,
      rb: () => cF,
      rd: () => Wj,
      rf: () => Bp,
      sc: () => LF,
      sd: () => ZF,
      se: () => hF,
      sf: () => tH,
      tb: () => rj,
      tg: () => Dp,
      v: () => Aj,
      vc: () => vj,
      vd: () => sF,
      vf: () => Yp,
      we: () => qF,
      xb: () => dF,
      xc: () => JF,
      xe: () => Kp,
      xf: () => Ip,
      xg: () => wp,
      yb: () => Hp,
      z: () => ej,
      zb: () => op,
      zc: () => RF,
      zd: () => lF,
      zf: () => Xp
    });
    const HF = -2147483648,
      oF = 12,
      vF = 12,
      WF = 4095,
      tF = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      KF = {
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
      zF = {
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
      CF = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      qF = {
        Alive: 16
      },
      gF = 32,
      iF = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      lF = {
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
      sF = 4294967295,
      ZF = 0,
      yF = 4294967295,
      JF = 4,
      RF = 123,
      DF = -2147483648,
      hF = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      bF = 51,
      OF = 5,
      YF = 4294967295,
      XF = 4294967295,
      QF = 128,
      mF = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      IF = 16,
      MF = 255,
      TF = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      LF = {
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
      xF = {
        Hotbar: 256,
        Drop: 257
      },
      fF = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      aF = {
        Rate: 0,
        Gyro: 1
      },
      VF = {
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
      EF = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      dF = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      nF = {
        LookPointed: 1,
        Held: 2
      },
      BF = 3,
      AF = {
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
      UF = {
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
      eF = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      GF = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      SF = {
        Stackable: 1
      },
      wF = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      cF = {
        Detail: 1,
        RoomForOne: 2
      },
      uF = {
        HaveIngredients: 1,
        Listed: 2
      },
      rF = {
        HasOpts: 1
      },
      kF = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      PF = {
        Up: 1,
        Down: 2
      },
      NF = {
        TwoD: 1,
        Loop: 2
      },
      Fj = {
        StopAfter: 1
      },
      jj = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      pj = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      Hj = 255,
      oj = 65535,
      vj = 255,
      Wj = 65535,
      tj = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      Kj = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      zj = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      Cj = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      qj = 4294967295,
      gj = 4294967295,
      ij = 255,
      lj = {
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
      sj = {
        critical: 123
      },
      Zj = 4294967295,
      yj = {
        BYTES: 4,
        Mq: (FF, jF) => FF.getUint32(jF + 0, !0)
      },
      Jj = {
        BYTES: 12,
        serverId: (FF, jF) => FF.getInt32(jF + 0, !0),
        index: (FF, jF) => FF.getUint32(jF + 4, !0),
        kind: (FF, jF) => FF.getUint16(jF + 8, !0)
      },
      Rj = {
        BYTES: 20,
        pos: (FF, jF, pF) => FF.getInt32(jF + 0 + 4 * pF, !0),
        actual: (FF, jF) => FF.getUint32(jF + 12, !0),
        dataLen: (FF, jF) => FF.getUint32(jF + 16, !0)
      },
      Dj = {
        BYTES: 20,
        what: (FF, jF) => FF.getUint8(jF + 0),
        value: (FF, jF) => FF.getInt16(jF + 2, !0),
        pos: (FF, jF, pF) => FF.getInt32(jF + 4 + 4 * pF, !0),
        block: (FF, jF) => FF.getUint32(jF + 16, !0)
      },
      hj = {
        BYTES: 4,
        item: (FF, jF) => FF.getUint16(jF + 0, !0),
        slot: (FF, jF) => FF.getUint8(jF + 2)
      },
      bj = {
        BYTES: 16,
        target: (FF, jF) => FF.getInt32(jF + 0, !0),
        damage: (FF, jF) => FF.getFloat32(jF + 4, !0),
        distance: (FF, jF) => FF.getFloat32(jF + 8, !0),
        crit: (FF, jF) => FF.getUint8(jF + 12)
      },
      Oj = {
        BYTES: 4,
        slot: (FF, jF) => FF.getUint16(jF + 0, !0)
      },
      Yj = {
        BYTES: 20,
        what: (FF, jF) => FF.getUint8(jF + 0),
        value: (FF, jF) => FF.getInt16(jF + 2, !0),
        pos: (FF, jF, pF) => FF.getInt32(jF + 4 + 4 * pF, !0),
        block: (FF, jF) => FF.getUint32(jF + 16, !0)
      },
      Xj = {
        BYTES: 12,
        serverId: (FF, jF) => FF.getInt32(jF + 0, !0),
        index: (FF, jF) => FF.getUint32(jF + 4, !0),
        what: (FF, jF) => FF.getUint16(jF + 8, !0)
      },
      Qj = {
        BYTES: 24,
        cx: (FF, jF) => FF.getInt32(jF + 0, !0),
        cy: (FF, jF) => FF.getInt32(jF + 4, !0),
        cz: (FF, jF) => FF.getInt32(jF + 8, !0),
        slot: (FF, jF) => FF.getUint32(jF + 12, !0),
        generation: (FF, jF) => FF.getUint32(jF + 16, !0),
        flags: (FF, jF) => FF.getUint32(jF + 20, !0)
      },
      mj = {
        BYTES: 44,
        pos: (FF, jF, pF) => FF.getFloat64(jF + 0 + 8 * pF, !0),
        sound: (FF, jF) => FF.getUint16(jF + 24, !0),
        flags: (FF, jF) => FF.getUint16(jF + 26, !0),
        handle: (FF, jF) => FF.getUint32(jF + 28, !0),
        volume: (FF, jF) => FF.getFloat32(jF + 32, !0),
        rate: (FF, jF) => FF.getFloat32(jF + 36, !0),
        refDist: (FF, jF) => FF.getFloat32(jF + 40, !0)
      },
      Ij = {
        BYTES: 28,
        pos: (FF, jF, pF) => FF.getFloat64(jF + 0 + 8 * pF, !0),
        handle: (FF, jF) => FF.getUint32(jF + 24, !0)
      },
      Mj = {
        BYTES: 16,
        handle: (FF, jF) => FF.getUint32(jF + 0, !0),
        volume: (FF, jF) => FF.getFloat32(jF + 4, !0),
        rate: (FF, jF) => FF.getFloat32(jF + 8, !0),
        refDist: (FF, jF) => FF.getFloat32(jF + 12, !0)
      },
      Tj = {
        BYTES: 12,
        handle: (FF, jF) => FF.getUint32(jF + 0, !0),
        to: (FF, jF) => FF.getFloat32(jF + 4, !0),
        ms: (FF, jF) => FF.getUint16(jF + 8, !0),
        flags: (FF, jF) => FF.getUint16(jF + 10, !0)
      },
      Lj = {
        BYTES: 4,
        handle: (FF, jF) => FF.getUint32(jF + 0, !0)
      },
      xj = {
        BYTES: 8,
        reason: (FF, jF) => FF.getUint8(jF + 0),
        code: (FF, jF) => FF.getUint8(jF + 1),
        version: (FF, jF) => FF.getUint32(jF + 4, !0)
      },
      fj = {
        BYTES: 4,
        key: (FF, jF) => FF.getUint8(jF + 0),
        tag: (FF, jF) => FF.getUint8(jF + 1)
      },
      aj = {
        BYTES: 16,
        save: (FF, jF) => FF.getUint32(jF + 0, !0),
        index: (FF, jF) => FF.getUint32(jF + 4, !0),
        ptr: (FF, jF) => FF.getUint32(jF + 8, !0),
        len: (FF, jF) => FF.getUint32(jF + 12, !0)
      },
      Vj = {
        BYTES: 16,
        save: (FF, jF) => FF.getUint32(jF + 0, !0),
        kind: (FF, jF) => FF.getUint8(jF + 4),
        parts: (FF, jF) => FF.getUint32(jF + 8, !0),
        bytes: (FF, jF) => FF.getUint32(jF + 12, !0)
      },
      Ej = {
        BYTES: 4,
        totalTicks: (FF, jF) => FF.getUint32(jF + 0, !0)
      },
      dj = {
        BYTES: 24,
        what: (FF, jF) => FF.getUint8(jF + 0),
        int: (FF, jF) => FF.getInt32(jF + 4, !0),
        x: (FF, jF) => FF.getFloat64(jF + 8, !0),
        y: (FF, jF) => FF.getFloat64(jF + 16, !0)
      },
      nj = {
        BYTES: 8,
        what: (FF, jF) => FF.getUint8(jF + 0),
        kind: (FF, jF) => FF.getUint8(jF + 1),
        save: (FF, jF) => FF.getUint32(jF + 4, !0)
      },
      Bj = {
        BYTES: 4,
        fW: (FF, jF) => FF.getUint16(jF + 0, !0)
      },
      Aj = {
        BYTES: 360,
        eye: (FF, jF, pF) => FF.getFloat64(jF + 0 + 8 * pF, !0),
        localPos: (FF, jF, pF) => FF.getFloat64(jF + 24 + 8 * pF, !0),
        epF: (FF, jF, pF) => FF.getFloat64(jF + 48 + 8 * pF, !0),
        viewProj: (FF, jF, pF) => FF.getFloat32(jF + 72 + 4 * pF, !0),
        origin: (FF, jF, pF) => FF.getInt32(jF + 136 + 4 * pF, !0),
        heading: (FF, jF) => FF.getFloat32(jF + 148, !0),
        pitch: (FF, jF) => FF.getFloat32(jF + 152, !0),
        tanHalfFovX: (FF, jF) => FF.getFloat32(jF + 156, !0),
        tanHalfFovY: (FF, jF) => FF.getFloat32(jF + 160, !0),
        viewportCss: (FF, jF, pF) => FF.getFloat32(jF + 164 + 4 * pF, !0),
        localVel: (FF, jF, pF) => FF.getFloat32(jF + 172 + 4 * pF, !0),
        actionDir: (FF, jF, pF) => FF.getFloat32(jF + 184 + 4 * pF, !0),
        localId: (FF, jF) => FF.getInt32(jF + 196, !0),
        playerFlags: (FF, jF) => FF.getUint32(jF + 200, !0),
        targetBlock: (FF, jF, pF) => FF.getInt32(jF + 204 + 4 * pF, !0),
        targetAdjacent: (FF, jF, pF) => FF.getInt32(jF + 216 + 4 * pF, !0),
        targetBlockId: (FF, jF) => FF.getUint32(jF + 228, !0),
        targetNormal: (FF, jF, pF) => FF.getInt8(jF + 232 + 1 * pF),
        targetFlags: (FF, jF) => FF.getUint8(jF + 235),
        pickedEntity: (FF, jF) => FF.getInt32(jF + 236, !0),
        breakingPos: (FF, jF, pF) => FF.getInt32(jF + 240 + 4 * pF, !0),
        breakingProgress: (FF, jF) => FF.getFloat32(jF + 252, !0),
        nD: (FF, jF) => FF.getUint16(jF + 256, !0),
        selectedSlot: (FF, jF) => FF.getUint8(jF + 258),
        heldFlags: (FF, jF) => FF.getUint8(jF + 259),
        heldAttrVersion: (FF, jF) => FF.getUint32(jF + 260, !0),
        inventoryVersion: (FF, jF) => FF.getUint32(jF + 264, !0),
        effectsVersion: (FF, jF) => FF.getUint32(jF + 268, !0),
        entitiesVersion: (FF, jF) => FF.getUint32(jF + 272, !0),
        entRenderPtr: (FF, jF) => FF.getUint32(jF + 276, !0),
        entCapacity: (FF, jF) => FF.getUint32(jF + 280, !0),
        frameMs: (FF, jF) => FF.getFloat32(jF + 284, !0),
        fps: (FF, jF) => FF.getFloat32(jF + 288, !0),
        entVisPtr: (FF, jF) => FF.getUint32(jF + 292, !0),
        momentumFrac: (FF, jF) => FF.getFloat32(jF + 296, !0),
        chunkSlotsPtr: (FF, jF) => FF.getUint32(jF + 300, !0),
        chunkSlotsLen: (FF, jF) => FF.getUint32(jF + 304, !0),
        walkThroughPtr: (FF, jF) => FF.getUint32(jF + 308, !0),
        walkThroughLen: (FF, jF) => FF.getUint32(jF + 312, !0),
        audioViewPtr: (FF, jF) => FF.getUint32(jF + 316, !0),
        inventoryViewPtr: (FF, jF) => FF.getUint32(jF + 320, !0),
        eventOverflowGen: (FF, jF) => FF.getUint32(jF + 324, !0),
        eventOverflowMask: (FF, jF) => FF.getUint32(jF + 328, !0),
        promptEntity: (FF, jF) => FF.getInt32(jF + 332, !0),
        replayViewPtr: (FF, jF) => FF.getUint32(jF + 336, !0),
        slotIcon: (FF, jF) => FF.getUint32(jF + 340, !0),
        localDeaths: (FF, jF) => FF.getUint32(jF + 344, !0),
        cameraFar: (FF, jF) => FF.getFloat32(jF + 348, !0),
        gliderBoostFuel: (FF, jF) => FF.getUint32(jF + 352, !0),
        interactLabel: (FF, jF) => FF.getUint16(jF + 356, !0),
        interactIcon: (FF, jF) => FF.getUint16(jF + 358, !0)
      },
      Uj = {
        BYTES: 16,
        voxelsPtr: (FF, jF) => FF.getUint32(jF + 0, !0),
        version: (FF, jF) => FF.getUint32(jF + 4, !0),
        generation: (FF, jF) => FF.getUint32(jF + 8, !0),
        dz: (FF, jF) => FF.getUint32(jF + 12, !0)
      },
      ej = {
        BYTES: 64,
        listener: (FF, jF, pF) => FF.getFloat64(jF + 0 + 8 * pF, !0),
        forward: (FF, jF, pF) => FF.getFloat32(jF + 24 + 4 * pF, !0),
        up: (FF, jF, pF) => FF.getFloat32(jF + 36 + 4 * pF, !0),
        dropped: (FF, jF) => FF.getUint32(jF + 48, !0),
        unfollowed: (FF, jF) => FF.getUint32(jF + 52, !0),
        underwater: (FF, jF) => FF.getUint32(jF + 56, !0),
        waterNear: (FF, jF) => FF.getUint32(jF + 60, !0)
      },
      Gj = {
        BYTES: 8,
        item: (FF, jF) => FF.getUint16(jF + 0, !0),
        amount: (FF, jF) => FF.getUint16(jF + 2, !0),
        attrVersion: (FF, jF) => FF.getUint32(jF + 4, !0)
      },
      Sj = {
        BYTES: 76,
        version: (FF, jF) => FF.getUint32(jF + 0, !0),
        state: (FF, jF) => FF.getUint8(jF + 4),
        cameraMode: (FF, jF) => FF.getUint8(jF + 5),
        Mq: (FF, jF) => FF.getUint32(jF + 8, !0),
        totalTicks: (FF, jF) => FF.getUint32(jF + 12, !0),
        speed: (FF, jF) => FF.getFloat32(jF + 16, !0),
        markIn: (FF, jF) => FF.getUint32(jF + 20, !0),
        markOut: (FF, jF) => FF.getUint32(jF + 24, !0),
        editVersion: (FF, jF) => FF.getUint32(jF + 28, !0),
        drops: (FF, jF, pF) => FF.getUint32(jF + 32 + 4 * pF, !0)
      },
      wj = {
        BYTES: 6,
        flags: (FF, jF) => FF.getUint8(jF + 0),
        harvestType: (FF, jF) => FF.getUint8(jF + 1),
        harvestLevel: (FF, jF) => FF.getUint8(jF + 2),
        attachedTop: (FF, jF) => FF.getUint16(jF + 4, !0)
      },
      cj = {
        BYTES: 3,
        flags: (FF, jF) => FF.getUint8(jF + 0),
        harvests: (FF, jF) => FF.getUint8(jF + 1),
        level: (FF, jF) => FF.getUint8(jF + 2)
      },
      uj = {
        BYTES: 12,
        item: (FF, jF) => FF.getUint32(jF + 0, !0),
        amount: (FF, jF) => FF.getFloat64(jF + 4, !0)
      },
      rj = {
        BYTES: 16,
        recipes: (FF, jF) => FF.getUint32(jF + 0, !0),
        ingredients: (FF, jF) => FF.getUint32(jF + 4, !0),
        craftAllTimes: (FF, jF) => FF.getUint32(jF + 8, !0),
        flags: (FF, jF) => FF.getUint32(jF + 12, !0)
      },
      kj = {
        BYTES: 10,
        item: (FF, jF) => FF.getUint16(jF + 0, !0),
        recipe: (FF, jF) => FF.getUint16(jF + 2, !0),
        produces: (FF, jF) => FF.getUint16(jF + 4, !0),
        requires: (FF, jF) => FF.getUint16(jF + 6, !0),
        flags: (FF, jF) => FF.getUint8(jF + 8)
      },
      Pj = {
        BYTES: 4,
        amount: (FF, jF) => FF.getUint16(jF + 0, !0),
        items: (FF, jF) => FF.getUint16(jF + 2, !0)
      },
      Nj = {
        BYTES: 8,
        amount: (FF, jF) => FF.getUint32(jF + 0, !0),
        item: (FF, jF) => FF.getUint16(jF + 4, !0),
        from: (FF, jF) => FF.getUint16(jF + 6, !0)
      },
      Fp = {
        BYTES: 16,
        serverId: (FF, jF) => FF.getInt32(jF + 0, !0),
        len: (FF, jF) => FF.getUint32(jF + 4, !0),
        kind: (FF, jF) => FF.getUint16(jF + 8, !0),
        variation: (FF, jF) => FF.getUint16(jF + 10, !0),
        pose: (FF, jF) => FF.getUint8(jF + 12),
        meta: (FF, jF) => FF.getUint8(jF + 13),
        mesh: (FF, jF) => FF.getUint8(jF + 14),
        flags: (FF, jF) => FF.getUint8(jF + 15)
      },
      jp = {
        BYTES: 104,
        terrainOpaque: (FF, jF) => FF.getUint32(jF + 0, !0),
        terrainTransparent: (FF, jF) => FF.getUint32(jF + 4, !0),
        terrainPack: (FF, jF) => FF.getUint32(jF + 8, !0),
        earthSky: (FF, jF) => FF.getUint32(jF + 12, !0),
        skyMeshes: (FF, jF) => FF.getUint32(jF + 16, !0),
        regular: (FF, jF) => FF.getUint32(jF + 20, !0),
        thin: (FF, jF) => FF.getUint32(jF + 24, !0),
        line: (FF, jF) => FF.getUint32(jF + 28, !0),
        text: (FF, jF) => FF.getUint32(jF + 32, !0),
        particles: (FF, jF) => FF.getUint32(jF + 36, !0),
        terrainParts: (FF, jF) => FF.getUint32(jF + 40, !0),
        terrainCompiling: (FF, jF) => FF.getUint32(jF + 44, !0),
        ringCopiesMax: (FF, jF) => FF.getUint32(jF + 48, !0),
        ringBusyWrites: (FF, jF) => FF.getUint32(jF + 52, !0),
        glCalls: (FF, jF) => FF.getUint32(jF + 56, !0),
        glDraws: (FF, jF) => FF.getUint32(jF + 60, !0),
        glBufferBinds: (FF, jF) => FF.getUint32(jF + 64, !0),
        glRangeBinds: (FF, jF) => FF.getUint32(jF + 68, !0),
        glAttributes: (FF, jF) => FF.getUint32(jF + 72, !0),
        glUniforms: (FF, jF) => FF.getUint32(jF + 76, !0),
        glBufferWrites: (FF, jF) => FF.getUint32(jF + 80, !0),
        glBufferBytes: (FF, jF) => FF.getUint32(jF + 84, !0),
        glTextureUploads: (FF, jF) => FF.getUint32(jF + 88, !0),
        glTextureBytes: (FF, jF) => FF.getUint32(jF + 92, !0),
        glPrograms: (FF, jF) => FF.getUint32(jF + 96, !0),
        glTextureBinds: (FF, jF) => FF.getUint32(jF + 100, !0)
      },
      pp = {
        BYTES: 16,
        fov: (FF, jF) => FF.getFloat32(jF + 0, !0),
        baseFov: (FF, jF) => FF.getFloat32(jF + 4, !0),
        aspect: (FF, jF) => FF.getFloat32(jF + 8, !0),
        bodyHeading: (FF, jF) => FF.getFloat32(jF + 12, !0)
      },
      Hp = {
        BYTES: 32,
        eye: (FF, jF, pF) => FF.getFloat64(jF + 0 + 8 * pF, !0),
        heading: (FF, jF) => FF.getFloat32(jF + 24, !0),
        pitch: (FF, jF) => FF.getFloat32(jF + 28, !0)
      },
      op = {
        BYTES: 48,
        feet: (FF, jF, pF) => FF.getFloat64(jF + 0 + 8 * pF, !0),
        eyeHeight: (FF, jF) => FF.getFloat32(jF + 24, !0),
        heading: (FF, jF) => FF.getFloat32(jF + 28, !0),
        headingIsDrawn: (FF, jF) => FF.getUint32(jF + 32, !0),
        pitch: (FF, jF) => FF.getFloat32(jF + 36, !0),
        lookHeading: (FF, jF) => FF.getFloat32(jF + 40, !0),
        armourWorn: (FF, jF) => FF.getUint32(jF + 44, !0)
      },
      vp = 32,
      Wp = 63,
      tp = {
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

    function Kp(FF, jF, pF, HF, oF) {
      var vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF;
      switch (FF) {
        case 32:
          return 4 === HF && (null === (vF = oF.tickEnd) || void 0 === vF || vF.call(oF, yj.Mq(jF, pF)), !0);
        case 33:
          return 12 === HF && (null === (WF = oF.entitySpawned) || void 0 === WF || WF.call(oF, Jj.serverId(jF, pF), Jj.index(jF, pF), Jj.kind(jF, pF)), !0);
        case 34:
          return 12 === HF && (null === (tF = oF.entityDespawned) || void 0 === tF || tF.call(oF, Jj.serverId(jF, pF), Jj.index(jF, pF), Jj.kind(jF, pF)), !0);
        case 39:
          return !(HF < 20) && (null === (KF = oF.changeBlockFail) || void 0 === KF || KF.call(oF, Rj.pos(jF, pF, 0), Rj.pos(jF, pF, 1), Rj.pos(jF, pF, 2), Rj.actual(jF, pF), Rj.dataLen(jF, pF), pF + 20, HF - 20), !0);
        case 46:
          return 0 === HF && (null === (zF = oF.changeBlockFailEnd) || void 0 === zF || zF.call(oF), !0);
        case 48:
          return 20 === HF && (null === (CF = oF.inventoryEvent) || void 0 === CF || CF.call(oF, Dj.what(jF, pF), Dj.value(jF, pF), Dj.pos(jF, pF, 0), Dj.pos(jF, pF, 1), Dj.pos(jF, pF, 2), Dj.block(jF, pF)), !0);
        case 49:
          return 4 === HF && (null === (qF = oF.heldItemChanged) || void 0 === qF || qF.call(oF, hj.item(jF, pF), hj.slot(jF, pF)), !0);
        case 50:
          return 16 === HF && (null === (gF = oF.shotDamage) || void 0 === gF || gF.call(oF, bj.target(jF, pF), bj.damage(jF, pF), bj.distance(jF, pF), bj.crit(jF, pF)), !0);
        case 51:
          return !(HF < 4) && (null === (iF = oF.enchantOffer) || void 0 === iF || iF.call(oF, Oj.slot(jF, pF), pF + 4, HF - 4), !0);
        case 52:
          return !(HF < 20) && (null === (lF = oF.uiEvent) || void 0 === lF || lF.call(oF, Yj.what(jF, pF), Yj.value(jF, pF), Yj.pos(jF, pF, 0), Yj.pos(jF, pF, 1), Yj.pos(jF, pF, 2), Yj.block(jF, pF), pF + 20, HF - 20), !0);
        case 53:
          return 12 === HF && (null === (sF = oF.entityInfoChanged) || void 0 === sF || sF.call(oF, Xj.serverId(jF, pF), Xj.index(jF, pF), Xj.what(jF, pF)), !0);
        case 55:
          return 24 === HF && (null === (ZF = oF.chunkSlot) || void 0 === ZF || ZF.call(oF, Qj.cx(jF, pF), Qj.cy(jF, pF), Qj.cz(jF, pF), Qj.slot(jF, pF), Qj.generation(jF, pF), Qj.flags(jF, pF)), !0);
        case 40:
          return 44 === HF && (null === (yF = oF.playSound) || void 0 === yF || yF.call(oF, mj.pos(jF, pF, 0), mj.pos(jF, pF, 1), mj.pos(jF, pF, 2), mj.sound(jF, pF), mj.flags(jF, pF), mj.handle(jF, pF), mj.volume(jF, pF), mj.rate(jF, pF), mj.refDist(jF, pF)), !0);
        case 41:
          return 28 === HF && (null === (JF = oF.soundPos) || void 0 === JF || JF.call(oF, Ij.pos(jF, pF, 0), Ij.pos(jF, pF, 1), Ij.pos(jF, pF, 2), Ij.handle(jF, pF)), !0);
        case 42:
          return 16 === HF && (null === (RF = oF.soundSet) || void 0 === RF || RF.call(oF, Mj.handle(jF, pF), Mj.volume(jF, pF), Mj.rate(jF, pF), Mj.refDist(jF, pF)), !0);
        case 43:
          return 12 === HF && (null === (DF = oF.soundFade) || void 0 === DF || DF.call(oF, Tj.handle(jF, pF), Tj.to(jF, pF), Tj.ms(jF, pF), Tj.flags(jF, pF)), !0);
        case 44:
          return 4 === HF && (null === (hF = oF.soundStop) || void 0 === hF || hF.call(oF, Lj.handle(jF, pF)), !0);
        case 45:
          return 0 === HF && (null === (bF = oF.soundReset) || void 0 === bF || bF.call(oF), !0);
        case 56:
          return 8 === HF && (null === (OF = oF.replayFailed) || void 0 === OF || OF.call(oF, xj.reason(jF, pF), xj.code(jF, pF), xj.version(jF, pF)), !0);
        case 57:
          return !(HF < 4) && (null === (YF = oF.replayOption) || void 0 === YF || YF.call(oF, fj.key(jF, pF), fj.tag(jF, pF), pF + 4, HF - 4), !0);
        case 58:
          return 16 === HF && (null === (XF = oF.replayFilePart) || void 0 === XF || XF.call(oF, aj.save(jF, pF), aj.index(jF, pF), aj.ptr(jF, pF), aj.len(jF, pF)), !0);
        case 59:
          return 16 === HF && (null === (QF = oF.replayFileReady) || void 0 === QF || QF.call(oF, Vj.save(jF, pF), Vj.kind(jF, pF), Vj.parts(jF, pF), Vj.bytes(jF, pF)), !0);
        case 60:
          return !(HF < 4) && (null === (mF = oF.replayOpened) || void 0 === mF || mF.call(oF, Ej.totalTicks(jF, pF), pF + 4, HF - 4), !0);
        case 61:
          return !(HF < 24) && (null === (IF = oF.replayUiEvent) || void 0 === IF || IF.call(oF, dj.what(jF, pF), dj.int(jF, pF), dj.x(jF, pF), dj.y(jF, pF), pF + 24, HF - 24), !0);
        case 62:
          return 8 === HF && (null === (MF = oF.recorderEvent) || void 0 === MF || MF.call(oF, nj.what(jF, pF), nj.kind(jF, pF), nj.save(jF, pF)), !0);
        default:
          return !1
      }
    }
    const zp = {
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
    let Cp = new Uint8Array(0);

    function qp(FF) {
      return Cp.buffer !== FF.buffer && (Cp = new Uint8Array(FF.buffer)), Cp
    }

    function gp(FF, jF, pF) {
      const HF = FF.Dq(66, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint8(HF + 0, pF), !0
    }

    function ip(FF, jF, pF) {
      const HF = FF.Dq(67, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint32(HF + 0, pF, !0), !0
    }

    function lp(FF, jF, pF) {
      const HF = FF.Dq(68, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint8(HF + 0, pF), !0
    }

    function sp(FF, jF, pF, HF) {
      const oF = FF.Dq(69, jF, 4 + HF.length);
      if (oF < 0) return !1;
      const vF = FF.view;
      return vF.setUint8(oF + 0, pF), qp(vF).set(HF, vF.byteOffset + oF + 4), !0
    }

    function Zp(FF, jF, pF, HF, oF) {
      const vF = FF.Dq(128, jF, 4 + oF.length);
      if (vF < 0) return !1;
      const WF = FF.view;
      return WF.setUint8(vF + 0, pF), WF.setUint16(vF + 2, HF, !0), qp(WF).set(oF, WF.byteOffset + vF + 4), !0
    }

    function yp(FF, jF, pF) {
      const HF = FF.Dq(131, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setInt32(HF + 0, pF, !0), !0
    }

    function Jp(FF, jF, pF) {
      const HF = FF.Dq(132, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint32(HF + 0, pF, !0), !0
    }

    function Rp(FF, jF, pF) {
      const HF = FF.Dq(133, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint32(HF + 0, pF, !0), !0
    }

    function Dp(FF, jF, pF) {
      const HF = FF.Dq(144, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint8(HF + 0, pF), !0
    }

    function hp(FF, jF, pF, HF, oF) {
      const vF = FF.Dq(145, jF, 12);
      if (vF < 0) return !1;
      const WF = FF.view;
      return WF.setInt32(vF + 0, pF, !0), WF.setInt32(vF + 4, HF, !0), WF.setInt32(vF + 8, oF, !0), !0
    }

    function bp(FF, jF, pF, HF) {
      const oF = FF.Dq(256, jF, 4 + HF.length);
      if (oF < 0) return !1;
      const vF = FF.view;
      return vF.setUint16(oF + 0, pF, !0), qp(vF).set(HF, vF.byteOffset + oF + 4), !0
    }

    function Op(FF, jF, pF) {
      const HF = FF.Dq(258, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint8(HF + 0, pF), !0
    }

    function Yp(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
      const zF = FF.Dq(320, jF, 48 + KF.length);
      if (zF < 0) return !1;
      const CF = FF.view;
      CF.setUint32(zF + 0, pF, !0), CF.setUint16(zF + 4, HF, !0), CF.setUint16(zF + 6, oF, !0), CF.setUint32(zF + 8, vF, !0);
      for (let qF = 0; qF < 3; qF++) CF.setFloat64(zF + 12 + 8 * qF, WF[qF], !0);
      for (let qF = 0; qF < 3; qF++) CF.setFloat32(zF + 36 + 4 * qF, tF[qF], !0);
      return qp(CF).set(KF, CF.byteOffset + zF + 48), !0
    }

    function Xp(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
      const zF = FF.Dq(321, jF, 48 + KF.length);
      if (zF < 0) return !1;
      const CF = FF.view;
      CF.setUint32(zF + 0, pF, !0), CF.setInt32(zF + 4, HF, !0), CF.setUint16(zF + 8, oF, !0), CF.setUint16(zF + 10, vF, !0);
      for (let qF = 0; qF < 3; qF++) CF.setFloat64(zF + 12 + 8 * qF, WF[qF], !0);
      for (let qF = 0; qF < 3; qF++) CF.setFloat32(zF + 36 + 4 * qF, tF[qF], !0);
      return qp(CF).set(KF, CF.byteOffset + zF + 48), !0
    }

    function Qp(FF, jF, pF, HF, oF, vF, WF) {
      const tF = FF.Dq(322, jF, 44 + WF.length);
      if (tF < 0) return !1;
      const KF = FF.view;
      KF.setUint32(tF + 0, pF, !0), KF.setUint32(tF + 4, HF, !0);
      for (let zF = 0; zF < 3; zF++) KF.setFloat64(tF + 8 + 8 * zF, oF[zF], !0);
      for (let zF = 0; zF < 3; zF++) KF.setFloat32(tF + 32 + 4 * zF, vF[zF], !0);
      return qp(KF).set(WF, KF.byteOffset + tF + 44), !0
    }

    function mp(FF, jF, pF) {
      const HF = FF.Dq(323, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint32(HF + 0, pF, !0), !0
    }

    function Ip(FF, jF, pF, HF, oF, vF) {
      const WF = FF.Dq(324, jF, 32 + vF.length);
      if (WF < 0) return !1;
      const tF = FF.view;
      tF.setUint32(WF + 0, pF, !0), tF.setUint32(WF + 4, HF, !0);
      for (let KF = 0; KF < 3; KF++) tF.setFloat64(WF + 8 + 8 * KF, oF[KF], !0);
      return qp(tF).set(vF, tF.byteOffset + WF + 32), !0
    }

    function Mp(FF, jF) {
      return !(FF.Dq(325, jF, 0) < 0)
    }

    function Tp(FF, jF, pF, HF, oF, vF) {
      const WF = FF.Dq(384, jF, 16);
      if (WF < 0) return !1;
      const tF = FF.view;
      return tF.setUint32(WF + 0, pF, !0), tF.setUint32(WF + 4, HF, !0), tF.setFloat32(WF + 8, oF, !0), tF.setFloat32(WF + 12, vF, !0), !0
    }

    function Lp(FF, jF, pF, HF, oF, vF, WF) {
      const tF = FF.Dq(385, jF, 36 + WF.length);
      if (tF < 0) return !1;
      const KF = FF.view;
      KF.setUint32(tF + 0, pF, !0), KF.setUint32(tF + 4, HF, !0);
      for (let zF = 0; zF < 3; zF++) KF.setFloat64(tF + 8 + 8 * zF, oF[zF], !0);
      return KF.setUint32(tF + 32, vF, !0), qp(KF).set(WF, KF.byteOffset + tF + 36), !0
    }

    function xp(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
      const zF = FF.Dq(386, jF, 56 + KF.length);
      if (zF < 0) return !1;
      const CF = FF.view;
      CF.setUint32(zF + 0, pF, !0), CF.setUint8(zF + 4, HF);
      for (let qF = 0; qF < 4; qF++) CF.setFloat32(zF + 8 + 4 * qF, oF[qF], !0);
      for (let qF = 0; qF < 3; qF++) CF.setFloat64(zF + 24 + 8 * qF, vF[qF], !0);
      return CF.setUint32(zF + 48, WF, !0), CF.setUint32(zF + 52, tF, !0), qp(CF).set(KF, CF.byteOffset + zF + 56), !0
    }

    function fp(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
      const zF = FF.Dq(387, jF, 56);
      if (zF < 0) return !1;
      const CF = FF.view;
      CF.setUint32(zF + 0, pF, !0), CF.setUint16(zF + 4, HF, !0), CF.setUint8(zF + 6, oF);
      for (let qF = 0; qF < 3; qF++) CF.setFloat64(zF + 8 + 8 * qF, vF[qF], !0);
      for (let qF = 0; qF < 2; qF++) CF.setFloat32(zF + 32 + 4 * qF, WF[qF], !0);
      CF.setFloat32(zF + 40, tF, !0);
      for (let qF = 0; qF < 3; qF++) CF.setFloat32(zF + 44 + 4 * qF, KF[qF], !0);
      return !0
    }

    function ap(FF, jF, pF) {
      const HF = FF.Dq(388, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint32(HF + 0, pF, !0), !0
    }

    function Vp(FF, jF, pF, HF) {
      const oF = FF.Dq(389, jF, 8);
      if (oF < 0) return !1;
      const vF = FF.view;
      return vF.setInt32(oF + 0, pF, !0), vF.setFloat32(oF + 4, HF, !0), !0
    }

    function Ep(FF, jF, pF, HF) {
      const oF = FF.Dq(390, jF, 8);
      if (oF < 0) return !1;
      const vF = FF.view;
      return vF.setInt32(oF + 0, pF, !0), vF.setFloat32(oF + 4, HF, !0), !0
    }

    function dp(FF, jF, pF, HF, oF, vF) {
      const WF = FF.Dq(391, jF, 12);
      if (WF < 0) return !1;
      const tF = FF.view;
      return tF.setFloat32(WF + 0, pF, !0), tF.setFloat32(WF + 4, HF, !0), tF.setUint8(WF + 8, oF), tF.setUint8(WF + 9, vF), !0
    }

    function np(FF, jF, pF) {
      const HF = FF.Dq(392, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint32(HF + 0, pF, !0), !0
    }

    function Bp(FF, jF, pF, HF, oF) {
      const vF = FF.Dq(393, jF, 12);
      if (vF < 0) return !1;
      const WF = FF.view;
      return WF.setUint32(vF + 0, pF, !0), WF.setUint16(vF + 4, HF, !0), WF.setFloat32(vF + 8, oF, !0), !0
    }

    function Ap(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF) {
      const gF = FF.Dq(394, jF, 56 + qF.length);
      if (gF < 0) return !1;
      const iF = FF.view;
      iF.setUint32(gF + 0, pF, !0), iF.setUint16(gF + 4, HF, !0), iF.setUint8(gF + 6, oF), iF.setUint8(gF + 7, vF);
      for (let lF = 0; lF < 3; lF++) iF.setFloat64(gF + 8 + 8 * lF, WF[lF], !0);
      iF.setFloat32(gF + 32, tF, !0), iF.setInt32(gF + 36, KF, !0);
      for (let lF = 0; lF < 3; lF++) iF.setFloat32(gF + 40 + 4 * lF, zF[lF], !0);
      return iF.setFloat32(gF + 52, CF, !0), qp(iF).set(qF, iF.byteOffset + gF + 56), !0
    }

    function Up(FF, jF, pF) {
      const HF = FF.Dq(398, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setUint32(HF + 0, pF, !0), !0
    }

    function ep(FF, jF, pF, HF, oF) {
      const vF = FF.Dq(399, jF, 12);
      if (vF < 0) return !1;
      const WF = FF.view;
      return WF.setUint32(vF + 0, pF, !0), WF.setUint32(vF + 4, HF, !0), WF.setFloat32(vF + 8, oF, !0), !0
    }

    function Gp(FF, jF, pF) {
      const HF = FF.Dq(448, jF, 4);
      if (HF < 0) return !1;
      return FF.view.setFloat32(HF + 0, pF, !0), !0
    }

    function Sp(FF, jF, pF, HF) {
      const oF = FF.Dq(450, jF, 12);
      if (oF < 0) return !1;
      const vF = FF.view;
      for (let WF = 0; WF < 2; WF++) vF.setFloat32(oF + 0 + 4 * WF, pF[WF], !0);
      return vF.setUint8(oF + 8, HF), !0
    }

    function wp(FF, jF, pF, HF) {
      const oF = FF.Dq(452, jF, 8);
      if (oF < 0) return !1;
      const vF = FF.view;
      return vF.setFloat32(oF + 0, pF, !0), vF.setUint8(oF + 4, HF), !0
    }

    function cp(FF, jF, pF, HF, oF) {
      const vF = FF.Dq(454, jF, 4);
      if (vF < 0) return !1;
      const WF = FF.view;
      return WF.setUint8(vF + 0, pF), WF.setUint8(vF + 1, HF), WF.setUint8(vF + 2, oF), !0
    }

    function rp(FF, jF, pF, HF) {
      const oF = FF.Dq(455, jF, 40);
      if (oF < 0) return !1;
      const vF = FF.view;
      for (let WF = 0; WF < 9; WF++) vF.setInt32(oF + 0 + 4 * WF, pF[WF], !0);
      return vF.setUint32(oF + 36, HF, !0), !0
    }

    function kp(FF, jF, pF, HF) {
      const oF = FF.Dq(456, jF, 8);
      if (oF < 0) return !1;
      const vF = FF.view;
      return vF.setFloat32(oF + 0, pF, !0), vF.setUint8(oF + 4, HF), !0
    }

    function Pp(FF, jF, pF, HF, oF) {
      const vF = FF.Dq(457, jF, 16);
      if (vF < 0) return !1;
      const WF = FF.view;
      for (let tF = 0; tF < 3; tF++) WF.setInt32(vF + 0 + 4 * tF, pF[tF], !0);
      for (let tF = 0; tF < 3; tF++) WF.setInt8(vF + 12 + 1 * tF, HF[tF]);
      return WF.setUint8(vF + 15, oF), !0
    }

    function Np(FF, jF, pF, HF) {
      const oF = FF.Dq(458, jF, 16);
      if (oF < 0) return !1;
      const vF = FF.view;
      for (let WF = 0; WF < 3; WF++) vF.setFloat32(oF + 0 + 4 * WF, pF[WF], !0);
      return vF.setFloat32(oF + 12, HF, !0), !0
    }

    function FH(FF, jF, pF, HF) {
      const oF = FF.Dq(530, jF, 4 + HF.length);
      if (oF < 0) return !1;
      const vF = FF.view;
      return vF.setUint8(oF + 0, pF), qp(vF).set(HF, vF.byteOffset + oF + 4), !0
    }

    function jH(FF, jF, pF, HF, oF, vF) {
      const WF = FF.Dq(531, jF, 12 + vF.length);
      if (WF < 0) return !1;
      const tF = FF.view;
      return tF.setFloat32(WF + 0, pF, !0), tF.setFloat32(WF + 4, HF, !0), tF.setUint32(WF + 8, oF, !0), qp(tF).set(vF, tF.byteOffset + WF + 12), !0
    }

    function pH(FF, jF, pF, HF, oF, vF) {
      const WF = FF.Dq(532, jF, 12 + vF.length);
      if (WF < 0) return !1;
      const tF = FF.view;
      return tF.setInt32(WF + 0, pF, !0), tF.setInt32(WF + 4, HF, !0), tF.setUint32(WF + 8, oF, !0), qp(tF).set(vF, tF.byteOffset + WF + 12), !0
    }

    function HH(FF, jF, pF, HF, oF) {
      const vF = FF.Dq(533, jF, 8 + oF.length);
      if (vF < 0) return !1;
      const WF = FF.view;
      return WF.setInt32(vF + 0, pF, !0), WF.setInt32(vF + 4, HF, !0), qp(WF).set(oF, WF.byteOffset + vF + 8), !0
    }

    function oH(FF, jF) {
      return !(FF.Dq(576, jF, 0) < 0)
    }

    function vH(FF, jF, pF, HF, oF, vF) {
      const WF = FF.Dq(577, jF, 36 + vF.length);
      if (WF < 0) return !1;
      const tF = FF.view;
      tF.setUint8(WF + 0, pF);
      for (let KF = 0; KF < 16; KF++) tF.setUint8(WF + 4 + 1 * KF, HF[KF]);
      for (let KF = 0; KF < 16; KF++) tF.setUint8(WF + 20 + 1 * KF, oF[KF]);
      return qp(tF).set(vF, tF.byteOffset + WF + 36), !0
    }

    function WH(FF, jF, pF, HF) {
      const oF = FF.Dq(578, jF, 4 + HF.length);
      if (oF < 0) return !1;
      const vF = FF.view;
      return vF.setUint8(oF + 0, pF), qp(vF).set(HF, vF.byteOffset + oF + 4), !0
    }

    function tH(FF, jF, pF, HF, oF, vF, WF, tF) {
      const KF = FF.Dq(579, jF, 36);
      if (KF < 0) return !1;
      const zF = FF.view;
      return zF.setFloat64(KF + 0, pF, !0), zF.setFloat64(KF + 8, HF, !0), zF.setFloat64(KF + 16, oF, !0), zF.setFloat64(KF + 24, vF, !0), zF.setUint16(KF + 32, WF, !0), zF.setUint8(KF + 34, tF), !0
    }
    class KH {
      constructor(FF, jF) {
        this.core = FF, this.afterCall = jF
      }
      canModify(FF, jF, pF) {
        const HF = this.core.EvF(FF, jF, pF);
        return this.afterCall(), HF
      }
      terrainBlocked(FF, jF, pF, HF, oF) {
        const vF = this.core.HtF(FF, jF, pF, HF, oF);
        return this.afterCall(), vF
      }
      PZ(FF, jF, pF, HF) {
        const oF = this.core.Qi(FF, jF, pF, HF);
        return this.afterCall(), oF
      }
      blockData(FF, jF, pF) {
        const HF = this.core.fvF(FF, jF, pF);
        return this.afterCall(), HF
      }
      cameraSweep(FF, jF, pF, HF, oF, vF, WF) {
        const tF = this.core.VvF(FF, jF, pF, HF, oF, vF, WF);
        return this.afterCall(), tF
      }
      hasServerTarget(FF) {
        const jF = this.core.vWF(FF);
        return this.afterCall(), jF
      }
      entityInteractable(FF) {
        const jF = this.core.NvF(FF);
        return this.afterCall(), jF
      }
      entityCrouching(FF) {
        const jF = this.core.rvF(FF);
        return this.afterCall(), jF
      }
      entityDrawn(FF) {
        const jF = this.core.kvF(FF);
        return this.afterCall(), jF
      }
      predictServerPosition(FF, jF, pF, HF) {
        const oF = this.core.bWF(FF, jF, pF, HF);
        return this.afterCall(), oF
      }
      setOtherEntitySetting(FF, jF, pF) {
        const HF = this.core.GWF(FF, jF, pF);
        return this.afterCall(), HF
      }
      entityInfoBatch(FF) {
        const jF = this.core.PvF(FF);
        return this.afterCall(), jF
      }
      entityName(FF) {
        const jF = this.core.FWF(FF);
        return this.afterCall(), jF
      }
      hasEffect(FF, jF) {
        const pF = this.core.oWF(FF, jF);
        return this.afterCall(), pF
      }
      scratchPtr() {
        const FF = this.core.VWF();
        return this.afterCall(), FF
      }
      invSwap(FF, jF) {
        const pF = this.core.qWF(FF, jF);
        return this.afterCall(), pF
      }
      invMove(FF, jF, pF) {
        const HF = this.core.KWF(FF, jF, pF);
        return this.afterCall(), HF
      }
      invQuickMove(FF, jF, pF, HF) {
        const oF = this.core.zWF(FF, jF, pF, HF);
        return this.afterCall(), oF
      }
      invRemove(FF, jF, pF) {
        const HF = this.core.CWF(FF, jF, pF);
        return this.afterCall(), HF
      }
      invEnchant(FF, jF, pF, HF, oF) {
        const vF = this.core.tWF(FF, jF, pF, HF, oF);
        return this.afterCall(), vF
      }
      craft(FF, jF, pF) {
        const HF = this.core.craft(FF, jF, pF);
        return this.afterCall(), HF
      }
      salvage(FF, jF, pF) {
        const HF = this.core.salvage(FF, jF, pF);
        return this.afterCall(), HF
      }
      selectSlot(FF) {
        const jF = this.core.EWF(FF);
        return this.afterCall(), jF
      }
      closeChest() {
        const FF = this.core.nvF();
        return this.afterCall(), FF
      }
      itemAttributesBatch(FF) {
        const jF = this.core.gWF(FF);
        return this.afterCall(), jF
      }
      itemNames() {
        const FF = this.core.lL();
        return this.afterCall(), FF
      }
      blockProps() {
        const FF = this.core.avF();
        return this.afterCall(), FF
      }
      itemProps() {
        const FF = this.core.iWF();
        return this.afterCall(), FF
      }
      salvageRecipe(FF) {
        const jF = this.core.aWF(FF);
        return this.afterCall(), jF
      }
      craftingView(FF, jF, pF) {
        const HF = this.core.evF(FF, jF, pF);
        return this.afterCall(), HF
      }
      directorView() {
        const FF = this.core.cvF();
        return this.afterCall(), FF
      }
      directorDefaultPose() {
        const FF = this.core.GvF();
        return this.afterCall(), FF
      }
      directorEntity(FF) {
        const jF = this.core.SvF(FF);
        return this.afterCall(), jF
      }
      directorPose(FF, jF, pF, HF, oF, vF) {
        const WF = this.core.wvF(FF, jF, pF, HF, oF, vF);
        return this.afterCall(), WF
      }
      passTimings(FF) {
        const jF = this.core.yWF(FF);
        return this.afterCall(), jF
      }
      drawCensus() {
        const FF = this.core.uvF();
        return this.afterCall(), FF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);