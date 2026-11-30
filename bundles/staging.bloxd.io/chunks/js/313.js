export const id = 313;
export const ids = [313];
export const modules = {
  43104: (CC, DC, lC) => {
    lC.d(DC, {
      $c: () => yC,
      $f: () => El,
      Ab: () => aC,
      Ac: () => GD,
      B: () => fD,
      Bb: () => iC,
      C: () => hC,
      Cc: () => oD,
      Cd: () => mD,
      Ce: () => ml,
      Dc: () => cD,
      Df: () => pl,
      F: () => aD,
      Fb: () => XD,
      Fd: () => JC,
      Fe: () => dl,
      Ff: () => Do,
      Gc: () => SC,
      H: () => BC,
      Hb: () => zC,
      Hd: () => hD,
      Hf: () => ao,
      Ib: () => Cl,
      Ic: () => vD,
      If: () => gl,
      J: () => ZC,
      Jd: () => gD,
      Je: () => Il,
      L: () => sC,
      Lc: () => LD,
      Le: () => Ml,
      Mb: () => UC,
      Mc: () => lD,
      Me: () => Yl,
      Mf: () => nl,
      Nb: () => NC,
      Nd: () => JD,
      Nf: () => yl,
      Oe: () => Tl,
      Of: () => zl,
      P: () => VD,
      Pb: () => YC,
      Pe: () => Fl,
      Pf: () => ql,
      Qc: () => jC,
      Qd: () => CD,
      Qf: () => tl,
      Re: () => Ul,
      Sf: () => Rl,
      T: () => kC,
      Tb: () => DD,
      Tc: () => EC,
      Td: () => pC,
      Uc: () => oC,
      Ue: () => Vl,
      Vf: () => rl,
      Wb: () => rD,
      Wd: () => VC,
      We: () => Ol,
      X: () => HC,
      Xc: () => uC,
      Yc: () => AD,
      Yf: () => el,
      Z: () => Lo,
      Zb: () => fC,
      _d: () => xC,
      _e: () => Jl,
      _f: () => wl,
      ab: () => pD,
      ac: () => TC,
      ad: () => rC,
      ae: () => cC,
      af: () => Ko,
      bg: () => fl,
      cb: () => gC,
      cc: () => PD,
      cd: () => QC,
      cg: () => Xl,
      d: () => PC,
      dd: () => Pl,
      e: () => AC,
      eb: () => YD,
      ee: () => Ll,
      ef: () => ul,
      fb: () => ND,
      fg: () => Wl,
      gc: () => XC,
      gf: () => sl,
      hb: () => GC,
      hd: () => Al,
      he: () => Po,
      i: () => wC,
      ib: () => zD,
      ig: () => hl,
      jb: () => tC,
      jd: () => nC,
      kb: () => ol,
      kc: () => RC,
      kf: () => jl,
      l: () => qC,
      lc: () => bD,
      le: () => Nl,
      lg: () => Ql,
      md: () => MC,
      nb: () => al,
      nd: () => dC,
      o: () => vl,
      oc: () => vC,
      of: () => Zl,
      pb: () => FC,
      pd: () => eC,
      pe: () => il,
      q: () => Kl,
      qb: () => ll,
      qd: () => IC,
      qf: () => Bl,
      re: () => xl,
      sb: () => Dl,
      sc: () => WD,
      sd: () => QD,
      se: () => Hl,
      tb: () => kD,
      tc: () => OC,
      u: () => KC,
      uf: () => Sl,
      v: () => OD,
      ve: () => kl,
      wb: () => KD,
      wd: () => LC,
      wf: () => Ao,
      x: () => HD,
      xc: () => mC,
      yd: () => bC,
      yf: () => Co,
      z: () => WC,
      zd: () => yD,
      ze: () => Gl,
      zf: () => oo
    });
    const oC = -2147483648,
      aC = 12,
      PC = 12,
      AC = 4095,
      KC = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      LC = {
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
      vC = {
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
      bC = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      cC = {
        Alive: 16
      },
      hC = 32,
      kC = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      QC = {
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
      rC = 4294967295,
      yC = 0,
      iC = 4294967295,
      XC = 4,
      RC = 123,
      EC = -2147483648,
      xC = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      nC = 51,
      wC = 5,
      uC = 4294967295,
      jC = 4294967295,
      SC = 128,
      BC = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      sC = 16,
      ZC = 255,
      UC = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      TC = {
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
      dC = {
        Hotbar: 256,
        Drop: 257
      },
      MC = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      IC = {
        Rate: 0,
        Gyro: 1
      },
      eC = {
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
      qC = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      tC = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      FC = {
        LookPointed: 1,
        Held: 2
      },
      JC = 3,
      OC = {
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
      VC = {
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
      HC = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      WC = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      mC = {
        Stackable: 1
      },
      fC = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      GC = {
        Detail: 1,
        RoomForOne: 2
      },
      gC = {
        HaveIngredients: 1,
        Listed: 2
      },
      zC = {
        HasOpts: 1
      },
      YC = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      NC = {
        Up: 1,
        Down: 2
      },
      pC = {
        TwoD: 1,
        Loop: 2
      },
      CD = {
        StopAfter: 1
      },
      DD = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      lD = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      oD = 255,
      aD = 65535,
      PD = 255,
      AD = 65535,
      KD = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      LD = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      vD = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      bD = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      cD = 4294967295,
      hD = 4294967295,
      kD = 255,
      QD = {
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
      rD = {
        critical: 123
      },
      yD = 4294967295,
      iD = {
        BYTES: 4,
        jc: (CC, DC) => CC.getUint32(DC + 0, !0)
      },
      XD = {
        BYTES: 12,
        serverId: (CC, DC) => CC.getInt32(DC + 0, !0),
        index: (CC, DC) => CC.getUint32(DC + 4, !0),
        kind: (CC, DC) => CC.getUint16(DC + 8, !0)
      },
      RD = {
        BYTES: 20,
        pos: (CC, DC, lC) => CC.getInt32(DC + 0 + 4 * lC, !0),
        actual: (CC, DC) => CC.getUint32(DC + 12, !0),
        dataLen: (CC, DC) => CC.getUint32(DC + 16, !0)
      },
      ED = {
        BYTES: 20,
        what: (CC, DC) => CC.getUint8(DC + 0),
        value: (CC, DC) => CC.getInt16(DC + 2, !0),
        pos: (CC, DC, lC) => CC.getInt32(DC + 4 + 4 * lC, !0),
        block: (CC, DC) => CC.getUint32(DC + 16, !0)
      },
      xD = {
        BYTES: 4,
        item: (CC, DC) => CC.getUint16(DC + 0, !0),
        slot: (CC, DC) => CC.getUint8(DC + 2)
      },
      nD = {
        BYTES: 16,
        target: (CC, DC) => CC.getInt32(DC + 0, !0),
        damage: (CC, DC) => CC.getFloat32(DC + 4, !0),
        distance: (CC, DC) => CC.getFloat32(DC + 8, !0),
        crit: (CC, DC) => CC.getUint8(DC + 12)
      },
      wD = {
        BYTES: 4,
        slot: (CC, DC) => CC.getUint16(DC + 0, !0)
      },
      uD = {
        BYTES: 20,
        what: (CC, DC) => CC.getUint8(DC + 0),
        value: (CC, DC) => CC.getInt16(DC + 2, !0),
        pos: (CC, DC, lC) => CC.getInt32(DC + 4 + 4 * lC, !0),
        block: (CC, DC) => CC.getUint32(DC + 16, !0)
      },
      jD = {
        BYTES: 12,
        serverId: (CC, DC) => CC.getInt32(DC + 0, !0),
        index: (CC, DC) => CC.getUint32(DC + 4, !0),
        what: (CC, DC) => CC.getUint16(DC + 8, !0)
      },
      SD = {
        BYTES: 24,
        cx: (CC, DC) => CC.getInt32(DC + 0, !0),
        cy: (CC, DC) => CC.getInt32(DC + 4, !0),
        cz: (CC, DC) => CC.getInt32(DC + 8, !0),
        slot: (CC, DC) => CC.getUint32(DC + 12, !0),
        generation: (CC, DC) => CC.getUint32(DC + 16, !0),
        flags: (CC, DC) => CC.getUint32(DC + 20, !0)
      },
      BD = {
        BYTES: 44,
        pos: (CC, DC, lC) => CC.getFloat64(DC + 0 + 8 * lC, !0),
        sound: (CC, DC) => CC.getUint16(DC + 24, !0),
        flags: (CC, DC) => CC.getUint16(DC + 26, !0),
        handle: (CC, DC) => CC.getUint32(DC + 28, !0),
        volume: (CC, DC) => CC.getFloat32(DC + 32, !0),
        rate: (CC, DC) => CC.getFloat32(DC + 36, !0),
        refDist: (CC, DC) => CC.getFloat32(DC + 40, !0)
      },
      sD = {
        BYTES: 28,
        pos: (CC, DC, lC) => CC.getFloat64(DC + 0 + 8 * lC, !0),
        handle: (CC, DC) => CC.getUint32(DC + 24, !0)
      },
      ZD = {
        BYTES: 16,
        handle: (CC, DC) => CC.getUint32(DC + 0, !0),
        volume: (CC, DC) => CC.getFloat32(DC + 4, !0),
        rate: (CC, DC) => CC.getFloat32(DC + 8, !0),
        refDist: (CC, DC) => CC.getFloat32(DC + 12, !0)
      },
      UD = {
        BYTES: 12,
        handle: (CC, DC) => CC.getUint32(DC + 0, !0),
        to: (CC, DC) => CC.getFloat32(DC + 4, !0),
        ms: (CC, DC) => CC.getUint16(DC + 8, !0),
        flags: (CC, DC) => CC.getUint16(DC + 10, !0)
      },
      TD = {
        BYTES: 4,
        handle: (CC, DC) => CC.getUint32(DC + 0, !0)
      },
      dD = {
        BYTES: 8,
        reason: (CC, DC) => CC.getUint8(DC + 0),
        code: (CC, DC) => CC.getUint8(DC + 1),
        version: (CC, DC) => CC.getUint32(DC + 4, !0)
      },
      MD = {
        BYTES: 4,
        key: (CC, DC) => CC.getUint8(DC + 0),
        tag: (CC, DC) => CC.getUint8(DC + 1)
      },
      ID = {
        BYTES: 16,
        save: (CC, DC) => CC.getUint32(DC + 0, !0),
        index: (CC, DC) => CC.getUint32(DC + 4, !0),
        ptr: (CC, DC) => CC.getUint32(DC + 8, !0),
        len: (CC, DC) => CC.getUint32(DC + 12, !0)
      },
      eD = {
        BYTES: 16,
        save: (CC, DC) => CC.getUint32(DC + 0, !0),
        kind: (CC, DC) => CC.getUint8(DC + 4),
        parts: (CC, DC) => CC.getUint32(DC + 8, !0),
        bytes: (CC, DC) => CC.getUint32(DC + 12, !0)
      },
      qD = {
        BYTES: 4,
        totalTicks: (CC, DC) => CC.getUint32(DC + 0, !0)
      },
      tD = {
        BYTES: 24,
        what: (CC, DC) => CC.getUint8(DC + 0),
        int: (CC, DC) => CC.getInt32(DC + 4, !0),
        x: (CC, DC) => CC.getFloat64(DC + 8, !0),
        y: (CC, DC) => CC.getFloat64(DC + 16, !0)
      },
      FD = {
        BYTES: 8,
        what: (CC, DC) => CC.getUint8(DC + 0),
        kind: (CC, DC) => CC.getUint8(DC + 1),
        save: (CC, DC) => CC.getUint32(DC + 4, !0)
      },
      JD = {
        BYTES: 4,
        IA: (CC, DC) => CC.getUint16(DC + 0, !0)
      },
      OD = {
        BYTES: 360,
        eye: (CC, DC, lC) => CC.getFloat64(DC + 0 + 8 * lC, !0),
        localPos: (CC, DC, lC) => CC.getFloat64(DC + 24 + 8 * lC, !0),
        wlC: (CC, DC, lC) => CC.getFloat64(DC + 48 + 8 * lC, !0),
        viewProj: (CC, DC, lC) => CC.getFloat32(DC + 72 + 4 * lC, !0),
        origin: (CC, DC, lC) => CC.getInt32(DC + 136 + 4 * lC, !0),
        heading: (CC, DC) => CC.getFloat32(DC + 148, !0),
        pitch: (CC, DC) => CC.getFloat32(DC + 152, !0),
        tanHalfFovX: (CC, DC) => CC.getFloat32(DC + 156, !0),
        tanHalfFovY: (CC, DC) => CC.getFloat32(DC + 160, !0),
        viewportCss: (CC, DC, lC) => CC.getFloat32(DC + 164 + 4 * lC, !0),
        localVel: (CC, DC, lC) => CC.getFloat32(DC + 172 + 4 * lC, !0),
        actionDir: (CC, DC, lC) => CC.getFloat32(DC + 184 + 4 * lC, !0),
        localId: (CC, DC) => CC.getInt32(DC + 196, !0),
        playerFlags: (CC, DC) => CC.getUint32(DC + 200, !0),
        targetBlock: (CC, DC, lC) => CC.getInt32(DC + 204 + 4 * lC, !0),
        targetAdjacent: (CC, DC, lC) => CC.getInt32(DC + 216 + 4 * lC, !0),
        targetBlockId: (CC, DC) => CC.getUint32(DC + 228, !0),
        targetNormal: (CC, DC, lC) => CC.getInt8(DC + 232 + 1 * lC),
        targetFlags: (CC, DC) => CC.getUint8(DC + 235),
        pickedEntity: (CC, DC) => CC.getInt32(DC + 236, !0),
        breakingPos: (CC, DC, lC) => CC.getInt32(DC + 240 + 4 * lC, !0),
        breakingProgress: (CC, DC) => CC.getFloat32(DC + 252, !0),
        qB: (CC, DC) => CC.getUint16(DC + 256, !0),
        selectedSlot: (CC, DC) => CC.getUint8(DC + 258),
        heldFlags: (CC, DC) => CC.getUint8(DC + 259),
        heldAttrVersion: (CC, DC) => CC.getUint32(DC + 260, !0),
        inventoryVersion: (CC, DC) => CC.getUint32(DC + 264, !0),
        effectsVersion: (CC, DC) => CC.getUint32(DC + 268, !0),
        entitiesVersion: (CC, DC) => CC.getUint32(DC + 272, !0),
        entRenderPtr: (CC, DC) => CC.getUint32(DC + 276, !0),
        entCapacity: (CC, DC) => CC.getUint32(DC + 280, !0),
        frameMs: (CC, DC) => CC.getFloat32(DC + 284, !0),
        fps: (CC, DC) => CC.getFloat32(DC + 288, !0),
        entVisPtr: (CC, DC) => CC.getUint32(DC + 292, !0),
        momentumFrac: (CC, DC) => CC.getFloat32(DC + 296, !0),
        chunkSlotsPtr: (CC, DC) => CC.getUint32(DC + 300, !0),
        chunkSlotsLen: (CC, DC) => CC.getUint32(DC + 304, !0),
        walkThroughPtr: (CC, DC) => CC.getUint32(DC + 308, !0),
        walkThroughLen: (CC, DC) => CC.getUint32(DC + 312, !0),
        audioViewPtr: (CC, DC) => CC.getUint32(DC + 316, !0),
        inventoryViewPtr: (CC, DC) => CC.getUint32(DC + 320, !0),
        eventOverflowGen: (CC, DC) => CC.getUint32(DC + 324, !0),
        eventOverflowMask: (CC, DC) => CC.getUint32(DC + 328, !0),
        promptEntity: (CC, DC) => CC.getInt32(DC + 332, !0),
        replayViewPtr: (CC, DC) => CC.getUint32(DC + 336, !0),
        slotIcon: (CC, DC) => CC.getUint32(DC + 340, !0),
        localDeaths: (CC, DC) => CC.getUint32(DC + 344, !0),
        cameraFar: (CC, DC) => CC.getFloat32(DC + 348, !0),
        gliderBoostFuel: (CC, DC) => CC.getUint32(DC + 352, !0),
        interactLabel: (CC, DC) => CC.getUint16(DC + 356, !0),
        interactIcon: (CC, DC) => CC.getUint16(DC + 358, !0)
      },
      VD = {
        BYTES: 16,
        voxelsPtr: (CC, DC) => CC.getUint32(DC + 0, !0),
        version: (CC, DC) => CC.getUint32(DC + 4, !0),
        generation: (CC, DC) => CC.getUint32(DC + 8, !0),
        eK: (CC, DC) => CC.getUint32(DC + 12, !0)
      },
      HD = {
        BYTES: 64,
        listener: (CC, DC, lC) => CC.getFloat64(DC + 0 + 8 * lC, !0),
        forward: (CC, DC, lC) => CC.getFloat32(DC + 24 + 4 * lC, !0),
        up: (CC, DC, lC) => CC.getFloat32(DC + 36 + 4 * lC, !0),
        dropped: (CC, DC) => CC.getUint32(DC + 48, !0),
        unfollowed: (CC, DC) => CC.getUint32(DC + 52, !0),
        underwater: (CC, DC) => CC.getUint32(DC + 56, !0),
        waterNear: (CC, DC) => CC.getUint32(DC + 60, !0)
      },
      WD = {
        BYTES: 8,
        item: (CC, DC) => CC.getUint16(DC + 0, !0),
        amount: (CC, DC) => CC.getUint16(DC + 2, !0),
        attrVersion: (CC, DC) => CC.getUint32(DC + 4, !0)
      },
      mD = {
        BYTES: 76,
        version: (CC, DC) => CC.getUint32(DC + 0, !0),
        state: (CC, DC) => CC.getUint8(DC + 4),
        cameraMode: (CC, DC) => CC.getUint8(DC + 5),
        jc: (CC, DC) => CC.getUint32(DC + 8, !0),
        totalTicks: (CC, DC) => CC.getUint32(DC + 12, !0),
        speed: (CC, DC) => CC.getFloat32(DC + 16, !0),
        markIn: (CC, DC) => CC.getUint32(DC + 20, !0),
        markOut: (CC, DC) => CC.getUint32(DC + 24, !0),
        editVersion: (CC, DC) => CC.getUint32(DC + 28, !0),
        drops: (CC, DC, lC) => CC.getUint32(DC + 32 + 4 * lC, !0)
      },
      fD = {
        BYTES: 6,
        flags: (CC, DC) => CC.getUint8(DC + 0),
        harvestType: (CC, DC) => CC.getUint8(DC + 1),
        harvestLevel: (CC, DC) => CC.getUint8(DC + 2),
        attachedTop: (CC, DC) => CC.getUint16(DC + 4, !0)
      },
      GD = {
        BYTES: 3,
        flags: (CC, DC) => CC.getUint8(DC + 0),
        harvests: (CC, DC) => CC.getUint8(DC + 1),
        level: (CC, DC) => CC.getUint8(DC + 2)
      },
      gD = {
        BYTES: 12,
        item: (CC, DC) => CC.getUint32(DC + 0, !0),
        amount: (CC, DC) => CC.getFloat64(DC + 4, !0)
      },
      zD = {
        BYTES: 16,
        recipes: (CC, DC) => CC.getUint32(DC + 0, !0),
        ingredients: (CC, DC) => CC.getUint32(DC + 4, !0),
        craftAllTimes: (CC, DC) => CC.getUint32(DC + 8, !0),
        flags: (CC, DC) => CC.getUint32(DC + 12, !0)
      },
      YD = {
        BYTES: 10,
        item: (CC, DC) => CC.getUint16(DC + 0, !0),
        recipe: (CC, DC) => CC.getUint16(DC + 2, !0),
        produces: (CC, DC) => CC.getUint16(DC + 4, !0),
        requires: (CC, DC) => CC.getUint16(DC + 6, !0),
        flags: (CC, DC) => CC.getUint8(DC + 8)
      },
      ND = {
        BYTES: 4,
        amount: (CC, DC) => CC.getUint16(DC + 0, !0),
        items: (CC, DC) => CC.getUint16(DC + 2, !0)
      },
      pD = {
        BYTES: 8,
        amount: (CC, DC) => CC.getUint32(DC + 0, !0),
        item: (CC, DC) => CC.getUint16(DC + 4, !0),
        from: (CC, DC) => CC.getUint16(DC + 6, !0)
      },
      Cl = {
        BYTES: 16,
        serverId: (CC, DC) => CC.getInt32(DC + 0, !0),
        len: (CC, DC) => CC.getUint32(DC + 4, !0),
        kind: (CC, DC) => CC.getUint16(DC + 8, !0),
        variation: (CC, DC) => CC.getUint16(DC + 10, !0),
        pose: (CC, DC) => CC.getUint8(DC + 12),
        meta: (CC, DC) => CC.getUint8(DC + 13),
        mesh: (CC, DC) => CC.getUint8(DC + 14),
        flags: (CC, DC) => CC.getUint8(DC + 15)
      },
      Dl = {
        BYTES: 104,
        terrainOpaque: (CC, DC) => CC.getUint32(DC + 0, !0),
        terrainTransparent: (CC, DC) => CC.getUint32(DC + 4, !0),
        terrainPack: (CC, DC) => CC.getUint32(DC + 8, !0),
        earthSky: (CC, DC) => CC.getUint32(DC + 12, !0),
        skyMeshes: (CC, DC) => CC.getUint32(DC + 16, !0),
        regular: (CC, DC) => CC.getUint32(DC + 20, !0),
        thin: (CC, DC) => CC.getUint32(DC + 24, !0),
        line: (CC, DC) => CC.getUint32(DC + 28, !0),
        text: (CC, DC) => CC.getUint32(DC + 32, !0),
        particles: (CC, DC) => CC.getUint32(DC + 36, !0),
        terrainParts: (CC, DC) => CC.getUint32(DC + 40, !0),
        terrainCompiling: (CC, DC) => CC.getUint32(DC + 44, !0),
        ringCopiesMax: (CC, DC) => CC.getUint32(DC + 48, !0),
        ringBusyWrites: (CC, DC) => CC.getUint32(DC + 52, !0),
        glCalls: (CC, DC) => CC.getUint32(DC + 56, !0),
        glDraws: (CC, DC) => CC.getUint32(DC + 60, !0),
        glBufferBinds: (CC, DC) => CC.getUint32(DC + 64, !0),
        glRangeBinds: (CC, DC) => CC.getUint32(DC + 68, !0),
        glAttributes: (CC, DC) => CC.getUint32(DC + 72, !0),
        glUniforms: (CC, DC) => CC.getUint32(DC + 76, !0),
        glBufferWrites: (CC, DC) => CC.getUint32(DC + 80, !0),
        glBufferBytes: (CC, DC) => CC.getUint32(DC + 84, !0),
        glTextureUploads: (CC, DC) => CC.getUint32(DC + 88, !0),
        glTextureBytes: (CC, DC) => CC.getUint32(DC + 92, !0),
        glPrograms: (CC, DC) => CC.getUint32(DC + 96, !0),
        glTextureBinds: (CC, DC) => CC.getUint32(DC + 100, !0)
      },
      ll = {
        BYTES: 16,
        fov: (CC, DC) => CC.getFloat32(DC + 0, !0),
        baseFov: (CC, DC) => CC.getFloat32(DC + 4, !0),
        aspect: (CC, DC) => CC.getFloat32(DC + 8, !0),
        bodyHeading: (CC, DC) => CC.getFloat32(DC + 12, !0)
      },
      ol = {
        BYTES: 32,
        eye: (CC, DC, lC) => CC.getFloat64(DC + 0 + 8 * lC, !0),
        heading: (CC, DC) => CC.getFloat32(DC + 24, !0),
        pitch: (CC, DC) => CC.getFloat32(DC + 28, !0)
      },
      al = {
        BYTES: 48,
        feet: (CC, DC, lC) => CC.getFloat64(DC + 0 + 8 * lC, !0),
        eyeHeight: (CC, DC) => CC.getFloat32(DC + 24, !0),
        heading: (CC, DC) => CC.getFloat32(DC + 28, !0),
        headingIsDrawn: (CC, DC) => CC.getUint32(DC + 32, !0),
        pitch: (CC, DC) => CC.getFloat32(DC + 36, !0),
        lookHeading: (CC, DC) => CC.getFloat32(DC + 40, !0)
      },
      Pl = 32,
      Al = 63,
      Kl = {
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

    function Ll(CC, DC, lC, oC, aC) {
      var PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC;
      switch (CC) {
        case 32:
          return 4 === oC && (null === (PC = aC.tickEnd) || void 0 === PC || PC.call(aC, iD.jc(DC, lC)), !0);
        case 33:
          return 12 === oC && (null === (AC = aC.entitySpawned) || void 0 === AC || AC.call(aC, XD.serverId(DC, lC), XD.index(DC, lC), XD.kind(DC, lC)), !0);
        case 34:
          return 12 === oC && (null === (KC = aC.entityDespawned) || void 0 === KC || KC.call(aC, XD.serverId(DC, lC), XD.index(DC, lC), XD.kind(DC, lC)), !0);
        case 39:
          return !(oC < 20) && (null === (LC = aC.changeBlockFail) || void 0 === LC || LC.call(aC, RD.pos(DC, lC, 0), RD.pos(DC, lC, 1), RD.pos(DC, lC, 2), RD.actual(DC, lC), RD.dataLen(DC, lC), lC + 20, oC - 20), !0);
        case 46:
          return 0 === oC && (null === (vC = aC.changeBlockFailEnd) || void 0 === vC || vC.call(aC), !0);
        case 48:
          return 20 === oC && (null === (bC = aC.inventoryEvent) || void 0 === bC || bC.call(aC, ED.what(DC, lC), ED.value(DC, lC), ED.pos(DC, lC, 0), ED.pos(DC, lC, 1), ED.pos(DC, lC, 2), ED.block(DC, lC)), !0);
        case 49:
          return 4 === oC && (null === (cC = aC.heldItemChanged) || void 0 === cC || cC.call(aC, xD.item(DC, lC), xD.slot(DC, lC)), !0);
        case 50:
          return 16 === oC && (null === (hC = aC.shotDamage) || void 0 === hC || hC.call(aC, nD.target(DC, lC), nD.damage(DC, lC), nD.distance(DC, lC), nD.crit(DC, lC)), !0);
        case 51:
          return !(oC < 4) && (null === (kC = aC.enchantOffer) || void 0 === kC || kC.call(aC, wD.slot(DC, lC), lC + 4, oC - 4), !0);
        case 52:
          return !(oC < 20) && (null === (QC = aC.uiEvent) || void 0 === QC || QC.call(aC, uD.what(DC, lC), uD.value(DC, lC), uD.pos(DC, lC, 0), uD.pos(DC, lC, 1), uD.pos(DC, lC, 2), uD.block(DC, lC), lC + 20, oC - 20), !0);
        case 53:
          return 12 === oC && (null === (rC = aC.entityInfoChanged) || void 0 === rC || rC.call(aC, jD.serverId(DC, lC), jD.index(DC, lC), jD.what(DC, lC)), !0);
        case 55:
          return 24 === oC && (null === (yC = aC.chunkSlot) || void 0 === yC || yC.call(aC, SD.cx(DC, lC), SD.cy(DC, lC), SD.cz(DC, lC), SD.slot(DC, lC), SD.generation(DC, lC), SD.flags(DC, lC)), !0);
        case 40:
          return 44 === oC && (null === (iC = aC.playSound) || void 0 === iC || iC.call(aC, BD.pos(DC, lC, 0), BD.pos(DC, lC, 1), BD.pos(DC, lC, 2), BD.sound(DC, lC), BD.flags(DC, lC), BD.handle(DC, lC), BD.volume(DC, lC), BD.rate(DC, lC), BD.refDist(DC, lC)), !0);
        case 41:
          return 28 === oC && (null === (XC = aC.soundPos) || void 0 === XC || XC.call(aC, sD.pos(DC, lC, 0), sD.pos(DC, lC, 1), sD.pos(DC, lC, 2), sD.handle(DC, lC)), !0);
        case 42:
          return 16 === oC && (null === (RC = aC.soundSet) || void 0 === RC || RC.call(aC, ZD.handle(DC, lC), ZD.volume(DC, lC), ZD.rate(DC, lC), ZD.refDist(DC, lC)), !0);
        case 43:
          return 12 === oC && (null === (EC = aC.soundFade) || void 0 === EC || EC.call(aC, UD.handle(DC, lC), UD.to(DC, lC), UD.ms(DC, lC), UD.flags(DC, lC)), !0);
        case 44:
          return 4 === oC && (null === (xC = aC.soundStop) || void 0 === xC || xC.call(aC, TD.handle(DC, lC)), !0);
        case 45:
          return 0 === oC && (null === (nC = aC.soundReset) || void 0 === nC || nC.call(aC), !0);
        case 56:
          return 8 === oC && (null === (wC = aC.replayFailed) || void 0 === wC || wC.call(aC, dD.reason(DC, lC), dD.code(DC, lC), dD.version(DC, lC)), !0);
        case 57:
          return !(oC < 4) && (null === (uC = aC.replayOption) || void 0 === uC || uC.call(aC, MD.key(DC, lC), MD.tag(DC, lC), lC + 4, oC - 4), !0);
        case 58:
          return 16 === oC && (null === (jC = aC.replayFilePart) || void 0 === jC || jC.call(aC, ID.save(DC, lC), ID.index(DC, lC), ID.ptr(DC, lC), ID.len(DC, lC)), !0);
        case 59:
          return 16 === oC && (null === (SC = aC.replayFileReady) || void 0 === SC || SC.call(aC, eD.save(DC, lC), eD.kind(DC, lC), eD.parts(DC, lC), eD.bytes(DC, lC)), !0);
        case 60:
          return !(oC < 4) && (null === (BC = aC.replayOpened) || void 0 === BC || BC.call(aC, qD.totalTicks(DC, lC), lC + 4, oC - 4), !0);
        case 61:
          return !(oC < 24) && (null === (sC = aC.replayUiEvent) || void 0 === sC || sC.call(aC, tD.what(DC, lC), tD.int(DC, lC), tD.x(DC, lC), tD.y(DC, lC), lC + 24, oC - 24), !0);
        case 62:
          return 8 === oC && (null === (ZC = aC.recorderEvent) || void 0 === ZC || ZC.call(aC, FD.what(DC, lC), FD.kind(DC, lC), FD.save(DC, lC)), !0);
        default:
          return !1
      }
    }
    const vl = {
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
    let bl = new Uint8Array(0);

    function cl(CC) {
      return bl.buffer !== CC.buffer && (bl = new Uint8Array(CC.buffer)), bl
    }

    function hl(CC, DC, lC) {
      const oC = CC.rc(66, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint8(oC + 0, lC), !0
    }

    function kl(CC, DC, lC) {
      const oC = CC.rc(67, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint32(oC + 0, lC, !0), !0
    }

    function Ql(CC, DC, lC) {
      const oC = CC.rc(68, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint8(oC + 0, lC), !0
    }

    function rl(CC, DC, lC, oC) {
      const aC = CC.rc(69, DC, 4 + oC.length);
      if (aC < 0) return !1;
      const PC = CC.view;
      return PC.setUint8(aC + 0, lC), cl(PC).set(oC, PC.byteOffset + aC + 4), !0
    }

    function yl(CC, DC, lC, oC, aC) {
      const PC = CC.rc(128, DC, 4 + aC.length);
      if (PC < 0) return !1;
      const AC = CC.view;
      return AC.setUint8(PC + 0, lC), AC.setUint16(PC + 2, oC, !0), cl(AC).set(aC, AC.byteOffset + PC + 4), !0
    }

    function il(CC, DC, lC) {
      const oC = CC.rc(131, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setInt32(oC + 0, lC, !0), !0
    }

    function Xl(CC, DC, lC) {
      const oC = CC.rc(132, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint32(oC + 0, lC, !0), !0
    }

    function Rl(CC, DC, lC) {
      const oC = CC.rc(133, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint32(oC + 0, lC, !0), !0
    }

    function El(CC, DC, lC) {
      const oC = CC.rc(144, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint8(oC + 0, lC), !0
    }

    function xl(CC, DC, lC, oC, aC) {
      const PC = CC.rc(145, DC, 12);
      if (PC < 0) return !1;
      const AC = CC.view;
      return AC.setInt32(PC + 0, lC, !0), AC.setInt32(PC + 4, oC, !0), AC.setInt32(PC + 8, aC, !0), !0
    }

    function nl(CC, DC, lC, oC) {
      const aC = CC.rc(256, DC, 4 + oC.length);
      if (aC < 0) return !1;
      const PC = CC.view;
      return PC.setUint16(aC + 0, lC, !0), cl(PC).set(oC, PC.byteOffset + aC + 4), !0
    }

    function wl(CC, DC, lC) {
      const oC = CC.rc(258, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint8(oC + 0, lC), !0
    }

    function ul(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
      const vC = CC.rc(320, DC, 48 + LC.length);
      if (vC < 0) return !1;
      const bC = CC.view;
      bC.setUint32(vC + 0, lC, !0), bC.setUint16(vC + 4, oC, !0), bC.setUint16(vC + 6, aC, !0), bC.setUint32(vC + 8, PC, !0);
      for (let cC = 0; cC < 3; cC++) bC.setFloat64(vC + 12 + 8 * cC, AC[cC], !0);
      for (let cC = 0; cC < 3; cC++) bC.setFloat32(vC + 36 + 4 * cC, KC[cC], !0);
      return cl(bC).set(LC, bC.byteOffset + vC + 48), !0
    }

    function jl(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
      const vC = CC.rc(321, DC, 48 + LC.length);
      if (vC < 0) return !1;
      const bC = CC.view;
      bC.setUint32(vC + 0, lC, !0), bC.setInt32(vC + 4, oC, !0), bC.setUint16(vC + 8, aC, !0), bC.setUint16(vC + 10, PC, !0);
      for (let cC = 0; cC < 3; cC++) bC.setFloat64(vC + 12 + 8 * cC, AC[cC], !0);
      for (let cC = 0; cC < 3; cC++) bC.setFloat32(vC + 36 + 4 * cC, KC[cC], !0);
      return cl(bC).set(LC, bC.byteOffset + vC + 48), !0
    }

    function Sl(CC, DC, lC, oC, aC, PC, AC) {
      const KC = CC.rc(322, DC, 44 + AC.length);
      if (KC < 0) return !1;
      const LC = CC.view;
      LC.setUint32(KC + 0, lC, !0), LC.setUint32(KC + 4, oC, !0);
      for (let vC = 0; vC < 3; vC++) LC.setFloat64(KC + 8 + 8 * vC, aC[vC], !0);
      for (let vC = 0; vC < 3; vC++) LC.setFloat32(KC + 32 + 4 * vC, PC[vC], !0);
      return cl(LC).set(AC, LC.byteOffset + KC + 44), !0
    }

    function Bl(CC, DC, lC) {
      const oC = CC.rc(323, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint32(oC + 0, lC, !0), !0
    }

    function sl(CC, DC, lC, oC, aC, PC) {
      const AC = CC.rc(324, DC, 32 + PC.length);
      if (AC < 0) return !1;
      const KC = CC.view;
      KC.setUint32(AC + 0, lC, !0), KC.setUint32(AC + 4, oC, !0);
      for (let LC = 0; LC < 3; LC++) KC.setFloat64(AC + 8 + 8 * LC, aC[LC], !0);
      return cl(KC).set(PC, KC.byteOffset + AC + 32), !0
    }

    function Zl(CC, DC) {
      return !(CC.rc(325, DC, 0) < 0)
    }

    function Ul(CC, DC, lC, oC, aC, PC) {
      const AC = CC.rc(384, DC, 16);
      if (AC < 0) return !1;
      const KC = CC.view;
      return KC.setUint32(AC + 0, lC, !0), KC.setUint32(AC + 4, oC, !0), KC.setFloat32(AC + 8, aC, !0), KC.setFloat32(AC + 12, PC, !0), !0
    }

    function Tl(CC, DC, lC, oC, aC, PC, AC) {
      const KC = CC.rc(385, DC, 36 + AC.length);
      if (KC < 0) return !1;
      const LC = CC.view;
      LC.setUint32(KC + 0, lC, !0), LC.setUint32(KC + 4, oC, !0);
      for (let vC = 0; vC < 3; vC++) LC.setFloat64(KC + 8 + 8 * vC, aC[vC], !0);
      return LC.setUint32(KC + 32, PC, !0), cl(LC).set(AC, LC.byteOffset + KC + 36), !0
    }

    function dl(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
      const vC = CC.rc(386, DC, 56 + LC.length);
      if (vC < 0) return !1;
      const bC = CC.view;
      bC.setUint32(vC + 0, lC, !0), bC.setUint8(vC + 4, oC);
      for (let cC = 0; cC < 4; cC++) bC.setFloat32(vC + 8 + 4 * cC, aC[cC], !0);
      for (let cC = 0; cC < 3; cC++) bC.setFloat64(vC + 24 + 8 * cC, PC[cC], !0);
      return bC.setUint32(vC + 48, AC, !0), bC.setUint32(vC + 52, KC, !0), cl(bC).set(LC, bC.byteOffset + vC + 56), !0
    }

    function Ml(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
      const vC = CC.rc(387, DC, 56);
      if (vC < 0) return !1;
      const bC = CC.view;
      bC.setUint32(vC + 0, lC, !0), bC.setUint16(vC + 4, oC, !0), bC.setUint8(vC + 6, aC);
      for (let cC = 0; cC < 3; cC++) bC.setFloat64(vC + 8 + 8 * cC, PC[cC], !0);
      for (let cC = 0; cC < 2; cC++) bC.setFloat32(vC + 32 + 4 * cC, AC[cC], !0);
      bC.setFloat32(vC + 40, KC, !0);
      for (let cC = 0; cC < 3; cC++) bC.setFloat32(vC + 44 + 4 * cC, LC[cC], !0);
      return !0
    }

    function Il(CC, DC, lC) {
      const oC = CC.rc(388, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint32(oC + 0, lC, !0), !0
    }

    function el(CC, DC, lC, oC) {
      const aC = CC.rc(389, DC, 8);
      if (aC < 0) return !1;
      const PC = CC.view;
      return PC.setInt32(aC + 0, lC, !0), PC.setFloat32(aC + 4, oC, !0), !0
    }

    function ql(CC, DC, lC, oC) {
      const aC = CC.rc(390, DC, 8);
      if (aC < 0) return !1;
      const PC = CC.view;
      return PC.setInt32(aC + 0, lC, !0), PC.setFloat32(aC + 4, oC, !0), !0
    }

    function tl(CC, DC, lC, oC, aC, PC) {
      const AC = CC.rc(391, DC, 12);
      if (AC < 0) return !1;
      const KC = CC.view;
      return KC.setFloat32(AC + 0, lC, !0), KC.setFloat32(AC + 4, oC, !0), KC.setUint8(AC + 8, aC), KC.setUint8(AC + 9, PC), !0
    }

    function Fl(CC, DC, lC) {
      const oC = CC.rc(392, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint32(oC + 0, lC, !0), !0
    }

    function Jl(CC, DC, lC, oC, aC) {
      const PC = CC.rc(393, DC, 12);
      if (PC < 0) return !1;
      const AC = CC.view;
      return AC.setUint32(PC + 0, lC, !0), AC.setUint16(PC + 4, oC, !0), AC.setFloat32(PC + 8, aC, !0), !0
    }

    function Ol(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC) {
      const hC = CC.rc(394, DC, 56 + cC.length);
      if (hC < 0) return !1;
      const kC = CC.view;
      kC.setUint32(hC + 0, lC, !0), kC.setUint16(hC + 4, oC, !0), kC.setUint8(hC + 6, aC), kC.setUint8(hC + 7, PC);
      for (let QC = 0; QC < 3; QC++) kC.setFloat64(hC + 8 + 8 * QC, AC[QC], !0);
      kC.setFloat32(hC + 32, KC, !0), kC.setInt32(hC + 36, LC, !0);
      for (let QC = 0; QC < 3; QC++) kC.setFloat32(hC + 40 + 4 * QC, vC[QC], !0);
      return kC.setFloat32(hC + 52, bC, !0), cl(kC).set(cC, kC.byteOffset + hC + 56), !0
    }

    function Vl(CC, DC, lC) {
      const oC = CC.rc(398, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setUint32(oC + 0, lC, !0), !0
    }

    function Hl(CC, DC, lC, oC, aC) {
      const PC = CC.rc(399, DC, 12);
      if (PC < 0) return !1;
      const AC = CC.view;
      return AC.setUint32(PC + 0, lC, !0), AC.setUint32(PC + 4, oC, !0), AC.setFloat32(PC + 8, aC, !0), !0
    }

    function Wl(CC, DC, lC) {
      const oC = CC.rc(448, DC, 4);
      if (oC < 0) return !1;
      return CC.view.setFloat32(oC + 0, lC, !0), !0
    }

    function ml(CC, DC, lC, oC) {
      const aC = CC.rc(450, DC, 12);
      if (aC < 0) return !1;
      const PC = CC.view;
      for (let AC = 0; AC < 2; AC++) PC.setFloat32(aC + 0 + 4 * AC, lC[AC], !0);
      return PC.setUint8(aC + 8, oC), !0
    }

    function fl(CC, DC, lC, oC) {
      const aC = CC.rc(452, DC, 8);
      if (aC < 0) return !1;
      const PC = CC.view;
      return PC.setFloat32(aC + 0, lC, !0), PC.setUint8(aC + 4, oC), !0
    }

    function Gl(CC, DC, lC, oC, aC) {
      const PC = CC.rc(454, DC, 4);
      if (PC < 0) return !1;
      const AC = CC.view;
      return AC.setUint8(PC + 0, lC), AC.setUint8(PC + 1, oC), AC.setUint8(PC + 2, aC), !0
    }

    function gl(CC, DC, lC, oC) {
      const aC = CC.rc(455, DC, 40);
      if (aC < 0) return !1;
      const PC = CC.view;
      for (let AC = 0; AC < 9; AC++) PC.setInt32(aC + 0 + 4 * AC, lC[AC], !0);
      return PC.setUint32(aC + 36, oC, !0), !0
    }

    function zl(CC, DC, lC, oC) {
      const aC = CC.rc(456, DC, 8);
      if (aC < 0) return !1;
      const PC = CC.view;
      return PC.setFloat32(aC + 0, lC, !0), PC.setUint8(aC + 4, oC), !0
    }

    function Yl(CC, DC, lC, oC, aC) {
      const PC = CC.rc(457, DC, 16);
      if (PC < 0) return !1;
      const AC = CC.view;
      for (let KC = 0; KC < 3; KC++) AC.setInt32(PC + 0 + 4 * KC, lC[KC], !0);
      for (let KC = 0; KC < 3; KC++) AC.setInt8(PC + 12 + 1 * KC, oC[KC]);
      return AC.setUint8(PC + 15, aC), !0
    }

    function Nl(CC, DC, lC, oC) {
      const aC = CC.rc(458, DC, 16);
      if (aC < 0) return !1;
      const PC = CC.view;
      for (let AC = 0; AC < 3; AC++) PC.setFloat32(aC + 0 + 4 * AC, lC[AC], !0);
      return PC.setFloat32(aC + 12, oC, !0), !0
    }

    function pl(CC, DC, lC, oC) {
      const aC = CC.rc(530, DC, 4 + oC.length);
      if (aC < 0) return !1;
      const PC = CC.view;
      return PC.setUint8(aC + 0, lC), cl(PC).set(oC, PC.byteOffset + aC + 4), !0
    }

    function Co(CC, DC, lC, oC, aC, PC) {
      const AC = CC.rc(531, DC, 12 + PC.length);
      if (AC < 0) return !1;
      const KC = CC.view;
      return KC.setFloat32(AC + 0, lC, !0), KC.setFloat32(AC + 4, oC, !0), KC.setUint32(AC + 8, aC, !0), cl(KC).set(PC, KC.byteOffset + AC + 12), !0
    }

    function Do(CC, DC, lC, oC, aC, PC) {
      const AC = CC.rc(532, DC, 12 + PC.length);
      if (AC < 0) return !1;
      const KC = CC.view;
      return KC.setInt32(AC + 0, lC, !0), KC.setInt32(AC + 4, oC, !0), KC.setUint32(AC + 8, aC, !0), cl(KC).set(PC, KC.byteOffset + AC + 12), !0
    }

    function oo(CC, DC, lC, oC, aC) {
      const PC = CC.rc(533, DC, 8 + aC.length);
      if (PC < 0) return !1;
      const AC = CC.view;
      return AC.setInt32(PC + 0, lC, !0), AC.setInt32(PC + 4, oC, !0), cl(AC).set(aC, AC.byteOffset + PC + 8), !0
    }

    function ao(CC, DC) {
      return !(CC.rc(576, DC, 0) < 0)
    }

    function Po(CC, DC, lC, oC, aC, PC) {
      const AC = CC.rc(577, DC, 36 + PC.length);
      if (AC < 0) return !1;
      const KC = CC.view;
      KC.setUint8(AC + 0, lC);
      for (let LC = 0; LC < 16; LC++) KC.setUint8(AC + 4 + 1 * LC, oC[LC]);
      for (let LC = 0; LC < 16; LC++) KC.setUint8(AC + 20 + 1 * LC, aC[LC]);
      return cl(KC).set(PC, KC.byteOffset + AC + 36), !0
    }

    function Ao(CC, DC, lC, oC) {
      const aC = CC.rc(578, DC, 4 + oC.length);
      if (aC < 0) return !1;
      const PC = CC.view;
      return PC.setUint8(aC + 0, lC), cl(PC).set(oC, PC.byteOffset + aC + 4), !0
    }

    function Ko(CC, DC, lC, oC, aC, PC, AC, KC) {
      const LC = CC.rc(579, DC, 36);
      if (LC < 0) return !1;
      const vC = CC.view;
      return vC.setFloat64(LC + 0, lC, !0), vC.setFloat64(LC + 8, oC, !0), vC.setFloat64(LC + 16, aC, !0), vC.setFloat64(LC + 24, PC, !0), vC.setUint16(LC + 32, AC, !0), vC.setUint8(LC + 34, KC), !0
    }
    class Lo {
      constructor(CC, DC) {
        this.core = CC, this.afterCall = DC
      }
      canModify(CC, DC, lC) {
        const oC = this.core.KPC(CC, DC, lC);
        return this.afterCall(), oC
      }
      terrainBlocked(CC, DC, lC, oC, aC) {
        const PC = this.core.TAC(CC, DC, lC, oC, aC);
        return this.afterCall(), PC
      }
      zy(CC, DC, lC, oC) {
        const aC = this.core.xk(CC, DC, lC, oC);
        return this.afterCall(), aC
      }
      blockData(CC, DC, lC) {
        const oC = this.core.oPC(CC, DC, lC);
        return this.afterCall(), oC
      }
      cameraSweep(CC, DC, lC, oC, aC, PC, AC) {
        const KC = this.core.PPC(CC, DC, lC, oC, aC, PC, AC);
        return this.afterCall(), KC
      }
      hasServerTarget(CC) {
        const DC = this.core.sPC(CC);
        return this.afterCall(), DC
      }
      entityInteractable(CC) {
        const DC = this.core.nPC(CC);
        return this.afterCall(), DC
      }
      entityCrouching(CC) {
        const DC = this.core.XPC(CC);
        return this.afterCall(), DC
      }
      entityDrawn(CC) {
        const DC = this.core.EPC(CC);
        return this.afterCall(), DC
      }
      predictServerPosition(CC, DC, lC, oC) {
        const aC = this.core.GPC(CC, DC, lC, oC);
        return this.afterCall(), aC
      }
      setOtherEntitySetting(CC, DC, lC) {
        const oC = this.core.iAC(CC, DC, lC);
        return this.afterCall(), oC
      }
      entityInfoBatch(CC) {
        const DC = this.core.xPC(CC);
        return this.afterCall(), DC
      }
      entityName(CC) {
        const DC = this.core.wPC(CC);
        return this.afterCall(), DC
      }
      hasEffect(CC, DC) {
        const lC = this.core.BPC(CC, DC);
        return this.afterCall(), lC
      }
      scratchPtr() {
        const CC = this.core.LAC();
        return this.afterCall(), CC
      }
      invSwap(CC, DC) {
        const lC = this.core.ePC(CC, DC);
        return this.afterCall(), lC
      }
      invMove(CC, DC, lC) {
        const oC = this.core.TPC(CC, DC, lC);
        return this.afterCall(), oC
      }
      invQuickMove(CC, DC, lC, oC) {
        const aC = this.core.dPC(CC, DC, lC, oC);
        return this.afterCall(), aC
      }
      invRemove(CC, DC, lC) {
        const oC = this.core.MPC(CC, DC, lC);
        return this.afterCall(), oC
      }
      invEnchant(CC, DC, lC, oC, aC) {
        const PC = this.core.UPC(CC, DC, lC, oC, aC);
        return this.afterCall(), PC
      }
      craft(CC, DC, lC) {
        const oC = this.core.craft(CC, DC, lC);
        return this.afterCall(), oC
      }
      salvage(CC, DC, lC) {
        const oC = this.core.salvage(CC, DC, lC);
        return this.afterCall(), oC
      }
      selectSlot(CC) {
        const DC = this.core.vAC(CC);
        return this.afterCall(), DC
      }
      closeChest() {
        const CC = this.core.LPC();
        return this.afterCall(), CC
      }
      itemAttributesBatch(CC) {
        const DC = this.core.qPC(CC);
        return this.afterCall(), DC
      }
      itemNames() {
        const CC = this.core.PJ();
        return this.afterCall(), CC
      }
      blockProps() {
        const CC = this.core.aPC();
        return this.afterCall(), CC
      }
      itemProps() {
        const CC = this.core.tPC();
        return this.afterCall(), CC
      }
      salvageRecipe(CC) {
        const DC = this.core.KAC(CC);
        return this.afterCall(), DC
      }
      craftingView(CC, DC, lC) {
        const oC = this.core.hPC(CC, DC, lC);
        return this.afterCall(), oC
      }
      directorView() {
        const CC = this.core.yPC();
        return this.afterCall(), CC
      }
      directorDefaultPose() {
        const CC = this.core.kPC();
        return this.afterCall(), CC
      }
      directorEntity(CC) {
        const DC = this.core.QPC(CC);
        return this.afterCall(), DC
      }
      directorPose(CC, DC, lC, oC, aC, PC) {
        const AC = this.core.rPC(CC, DC, lC, oC, aC, PC);
        return this.afterCall(), AC
      }
      passTimings(CC) {
        const DC = this.core.HPC(CC);
        return this.afterCall(), DC
      }
      drawCensus() {
        const CC = this.core.iPC();
        return this.afterCall(), CC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);