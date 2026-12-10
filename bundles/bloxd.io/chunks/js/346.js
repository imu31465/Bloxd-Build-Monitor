export const id = 346;
export const ids = [346];
export const modules = {
  45087: (ss, ws, Gs) => {
    Gs.d(ws, {
      $: () => bu,
      $c: () => ks,
      $d: () => Gw,
      $e: () => YG,
      Ae: () => aG,
      Af: () => cu,
      Bb: () => cG,
      Bd: () => kw,
      C: () => Xw,
      Cc: () => Ew,
      Db: () => nG,
      Dc: () => Pw,
      Dd: () => bs,
      Df: () => Gu,
      Eb: () => qw,
      Ec: () => zs,
      Ee: () => qG,
      F: () => Ps,
      Fe: () => AG,
      Gc: () => Zw,
      Gf: () => nu,
      Hb: () => bw,
      Hd: () => Zs,
      I: () => Jw,
      Jc: () => ow,
      Je: () => NG,
      Jf: () => Eu,
      Kb: () => ns,
      Ke: () => hG,
      Lb: () => Ms,
      Ld: () => Mw,
      M: () => Os,
      Mb: () => Cw,
      Mc: () => nw,
      N: () => es,
      Nc: () => Fs,
      Nf: () => dG,
      O: () => Is,
      Oc: () => ms,
      Oe: () => tG,
      Pb: () => ds,
      Pc: () => us,
      Pd: () => Nw,
      Pe: () => SG,
      Pf: () => DG,
      Qf: () => MG,
      Rd: () => Ls,
      Rf: () => iG,
      S: () => Yw,
      Sc: () => ys,
      Tb: () => uG,
      Te: () => su,
      U: () => xs,
      Ud: () => xw,
      Vb: () => Bs,
      Ve: () => TG,
      Vf: () => WG,
      Wc: () => jw,
      Wd: () => dw,
      We: () => LG,
      Xf: () => VG,
      Y: () => Ys,
      Yd: () => pw,
      Zb: () => sw,
      _c: () => Qs,
      _e: () => HG,
      _f: () => mG,
      ab: () => GG,
      ac: () => is,
      ae: () => ww,
      ag: () => QG,
      bf: () => vG,
      cf: () => pG,
      cg: () => RG,
      d: () => cs,
      dd: () => qs,
      df: () => ju,
      eb: () => As,
      ec: () => uw,
      ee: () => vs,
      ef: () => FG,
      fc: () => Qw,
      fd: () => KG,
      fg: () => yG,
      h: () => Es,
      hc: () => Ns,
      hf: () => eG,
      i: () => Ds,
      ib: () => sG,
      ie: () => gs,
      ig: () => gG,
      jb: () => wG,
      jc: () => Hs,
      jd: () => jG,
      jf: () => zG,
      kb: () => Xs,
      ke: () => Us,
      kf: () => BG,
      kg: () => XG,
      lg: () => CG,
      m: () => Rs,
      mc: () => Kw,
      mg: () => fG,
      n: () => ZG,
      nc: () => ls,
      nd: () => rs,
      ne: () => oG,
      ob: () => iw,
      of: () => IG,
      og: () => xG,
      pb: () => Ws,
      pg: () => kG,
      q: () => bG,
      qe: () => Ju,
      r: () => Ks,
      rc: () => Cs,
      rd: () => hs,
      rf: () => OG,
      sc: () => Uw,
      sd: () => Ts,
      se: () => wu,
      tb: () => EG,
      tc: () => os,
      uc: () => fw,
      v: () => vw,
      vd: () => ts,
      ve: () => lG,
      vf: () => Ku,
      w: () => aw,
      wb: () => JG,
      xb: () => Vs,
      xc: () => ps,
      xe: () => rG,
      xf: () => uu,
      yc: () => fs,
      z: () => as,
      zc: () => Aw,
      zd: () => Ss
    });
    const us = -2147483648,
      ns = 12,
      cs = 12,
      Es = 4095,
      Ks = {
        Lifeform: 1,
        Throwable: 2,
        Mesh: 3,
        Audio: 4,
        Item: 5
      },
      bs = {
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
      os = {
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
      Zs = {
        Off: 0,
        Key: 1,
        Touch: 2
      },
      Us = {
        Alive: 16
      },
      Ps = 32,
      xs = {
        Stored: 1,
        Unloaded: 2,
        ResetAll: 4
      },
      qs = {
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
      ks = 4294967295,
      Qs = 0,
      Ms = 4294967295,
      ls = 4,
      Cs = 123,
      ms = -2147483648,
      gs = {
        Off: 0,
        All: 1,
        Filter: 2
      },
      rs = 51,
      Ds = 5,
      ys = 4294967295,
      Fs = 4294967295,
      zs = 128,
      Os = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
      Is = 16,
      es = 255,
      Bs = {
        Off: 0,
        On: 1,
        Keep: 2
      },
      Hs = {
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
      Ts = {
        Hotbar: 256,
        Drop: 257
      },
      hs = {
        Down: 1,
        Next: 2,
        Stack: 4,
        Repeat: 8
      },
      Ss = {
        Rate: 0,
        Gyro: 1
      },
      ts = {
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
      Rs = {
        Prevent: 0,
        Allow: 1,
        PreventPlacement: 2
      },
      Ws = {
        None: 0,
        Pose: 1,
        FaceMovement: 2,
        FaceCamera: 3,
        FaceCursor: 4
      },
      Vs = {
        LookPointed: 1,
        Held: 2
      },
      Ls = 3,
      ps = {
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
      vs = {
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
      Ys = {
        Alt: 1,
        Up: 2,
        HasPos: 4,
        AttackOnly: 8
      },
      as = {
        Solid: 1,
        Fluid: 2,
        PlaceOver: 4
      },
      fs = {
        Stackable: 1
      },
      Ns = {
        granule: 1,
        wood: 2,
        rock: 3,
        cuttable: 4
      },
      Xs = {
        Detail: 1,
        RoomForOne: 2
      },
      As = {
        HaveIngredients: 1,
        Listed: 2
      },
      ds = {
        HasOpts: 1
      },
      is = {
        Flat: 0,
        Chevrons: 1,
        FurnaceFire: 2,
        FlatOpaque: 3,
        FlatOnTop: 4
      },
      sw = {
        Up: 1,
        Down: 2
      },
      ww = {
        TwoD: 1,
        Loop: 2
      },
      Gw = {
        StopAfter: 1
      },
      uw = {
        Anchor: 1,
        Visible: 2,
        UvOffset: 4,
        Visibility: 8,
        Scale: 16
      },
      nw = {
        Pose: 1,
        Visible: 2,
        Clip: 4,
        Perch: 8
      },
      Ew = 255,
      Jw = 65535,
      Kw = 255,
      jw = 65535,
      bw = ["standing", "sitting", "zombie", "gliding", "driving", "sleeping", "riding"],
      ow = ["", "Sheared", "Saddled", "Antlers", "skyblockHeldBoss"],
      Zw = ["Box", "BloxdBlock", "Person", "Leaderboard", "ParticleEmitter"],
      Uw = {
        Bytes: 16,
        Hidden: 2147483648,
        Max: 262144
      },
      Pw = 4294967295,
      xw = 4294967295,
      qw = 255,
      kw = {
        PresetNone: 65535,
        HasBox: 1,
        Anchored: 1,
        Local: 2,
        MaxOpts: 4096,
        MaxBurst: 2e3,
        MaxPoints: 512,
        PointBytes: 16,
        MaxKey: 1073741823,
        MaxLiveKeys: 256
      },
      Qw = {
        critical: 123
      },
      Mw = 4294967295,
      lw = {
        BYTES: 4,
        vo: (ss, ws) => ss.getUint32(ws + 0, !0)
      },
      Cw = {
        BYTES: 12,
        serverId: (ss, ws) => ss.getInt32(ws + 0, !0),
        index: (ss, ws) => ss.getUint32(ws + 4, !0),
        kind: (ss, ws) => ss.getUint16(ws + 8, !0)
      },
      mw = {
        BYTES: 20,
        pos: (ss, ws, Gs) => ss.getInt32(ws + 0 + 4 * Gs, !0),
        actual: (ss, ws) => ss.getUint32(ws + 12, !0),
        dataLen: (ss, ws) => ss.getUint32(ws + 16, !0)
      },
      gw = {
        BYTES: 20,
        what: (ss, ws) => ss.getUint8(ws + 0),
        value: (ss, ws) => ss.getInt16(ws + 2, !0),
        pos: (ss, ws, Gs) => ss.getInt32(ws + 4 + 4 * Gs, !0),
        block: (ss, ws) => ss.getUint32(ws + 16, !0)
      },
      rw = {
        BYTES: 4,
        item: (ss, ws) => ss.getUint16(ws + 0, !0),
        slot: (ss, ws) => ss.getUint8(ws + 2)
      },
      Dw = {
        BYTES: 16,
        target: (ss, ws) => ss.getInt32(ws + 0, !0),
        damage: (ss, ws) => ss.getFloat32(ws + 4, !0),
        oU: (ss, ws) => ss.getFloat32(ws + 8, !0),
        crit: (ss, ws) => ss.getUint8(ws + 12)
      },
      yw = {
        BYTES: 4,
        slot: (ss, ws) => ss.getUint16(ws + 0, !0)
      },
      Fw = {
        BYTES: 20,
        what: (ss, ws) => ss.getUint8(ws + 0),
        value: (ss, ws) => ss.getInt16(ws + 2, !0),
        pos: (ss, ws, Gs) => ss.getInt32(ws + 4 + 4 * Gs, !0),
        block: (ss, ws) => ss.getUint32(ws + 16, !0)
      },
      zw = {
        BYTES: 12,
        serverId: (ss, ws) => ss.getInt32(ws + 0, !0),
        index: (ss, ws) => ss.getUint32(ws + 4, !0),
        what: (ss, ws) => ss.getUint16(ws + 8, !0)
      },
      Ow = {
        BYTES: 24,
        cx: (ss, ws) => ss.getInt32(ws + 0, !0),
        cy: (ss, ws) => ss.getInt32(ws + 4, !0),
        cz: (ss, ws) => ss.getInt32(ws + 8, !0),
        slot: (ss, ws) => ss.getUint32(ws + 12, !0),
        generation: (ss, ws) => ss.getUint32(ws + 16, !0),
        flags: (ss, ws) => ss.getUint32(ws + 20, !0)
      },
      Iw = {
        BYTES: 44,
        pos: (ss, ws, Gs) => ss.getFloat64(ws + 0 + 8 * Gs, !0),
        sound: (ss, ws) => ss.getUint16(ws + 24, !0),
        flags: (ss, ws) => ss.getUint16(ws + 26, !0),
        handle: (ss, ws) => ss.getUint32(ws + 28, !0),
        volume: (ss, ws) => ss.getFloat32(ws + 32, !0),
        rate: (ss, ws) => ss.getFloat32(ws + 36, !0),
        refDist: (ss, ws) => ss.getFloat32(ws + 40, !0)
      },
      ew = {
        BYTES: 28,
        pos: (ss, ws, Gs) => ss.getFloat64(ws + 0 + 8 * Gs, !0),
        handle: (ss, ws) => ss.getUint32(ws + 24, !0)
      },
      Bw = {
        BYTES: 16,
        handle: (ss, ws) => ss.getUint32(ws + 0, !0),
        volume: (ss, ws) => ss.getFloat32(ws + 4, !0),
        rate: (ss, ws) => ss.getFloat32(ws + 8, !0),
        refDist: (ss, ws) => ss.getFloat32(ws + 12, !0)
      },
      Hw = {
        BYTES: 12,
        handle: (ss, ws) => ss.getUint32(ws + 0, !0),
        to: (ss, ws) => ss.getFloat32(ws + 4, !0),
        ms: (ss, ws) => ss.getUint16(ws + 8, !0),
        flags: (ss, ws) => ss.getUint16(ws + 10, !0)
      },
      Tw = {
        BYTES: 4,
        handle: (ss, ws) => ss.getUint32(ws + 0, !0)
      },
      hw = {
        BYTES: 8,
        reason: (ss, ws) => ss.getUint8(ws + 0),
        code: (ss, ws) => ss.getUint8(ws + 1),
        version: (ss, ws) => ss.getUint32(ws + 4, !0)
      },
      Sw = {
        BYTES: 4,
        key: (ss, ws) => ss.getUint8(ws + 0),
        tag: (ss, ws) => ss.getUint8(ws + 1)
      },
      tw = {
        BYTES: 16,
        save: (ss, ws) => ss.getUint32(ws + 0, !0),
        index: (ss, ws) => ss.getUint32(ws + 4, !0),
        ptr: (ss, ws) => ss.getUint32(ws + 8, !0),
        len: (ss, ws) => ss.getUint32(ws + 12, !0)
      },
      Rw = {
        BYTES: 16,
        save: (ss, ws) => ss.getUint32(ws + 0, !0),
        kind: (ss, ws) => ss.getUint8(ws + 4),
        parts: (ss, ws) => ss.getUint32(ws + 8, !0),
        bytes: (ss, ws) => ss.getUint32(ws + 12, !0)
      },
      Ww = {
        BYTES: 4,
        totalTicks: (ss, ws) => ss.getUint32(ws + 0, !0)
      },
      Vw = {
        BYTES: 24,
        what: (ss, ws) => ss.getUint8(ws + 0),
        int: (ss, ws) => ss.getInt32(ws + 4, !0),
        x: (ss, ws) => ss.getFloat64(ws + 8, !0),
        y: (ss, ws) => ss.getFloat64(ws + 16, !0)
      },
      Lw = {
        BYTES: 8,
        what: (ss, ws) => ss.getUint8(ws + 0),
        kind: (ss, ws) => ss.getUint8(ws + 1),
        save: (ss, ws) => ss.getUint32(ws + 4, !0)
      },
      pw = {
        BYTES: 4,
        Go: (ss, ws) => ss.getUint16(ws + 0, !0)
      },
      vw = {
        BYTES: 360,
        eye: (ss, ws, Gs) => ss.getFloat64(ws + 0 + 8 * Gs, !0),
        localPos: (ss, ws, Gs) => ss.getFloat64(ws + 24 + 8 * Gs, !0),
        Dns: (ss, ws, Gs) => ss.getFloat64(ws + 48 + 8 * Gs, !0),
        viewProj: (ss, ws, Gs) => ss.getFloat32(ws + 72 + 4 * Gs, !0),
        origin: (ss, ws, Gs) => ss.getInt32(ws + 136 + 4 * Gs, !0),
        heading: (ss, ws) => ss.getFloat32(ws + 148, !0),
        pitch: (ss, ws) => ss.getFloat32(ws + 152, !0),
        tanHalfFovX: (ss, ws) => ss.getFloat32(ws + 156, !0),
        tanHalfFovY: (ss, ws) => ss.getFloat32(ws + 160, !0),
        viewportCss: (ss, ws, Gs) => ss.getFloat32(ws + 164 + 4 * Gs, !0),
        localVel: (ss, ws, Gs) => ss.getFloat32(ws + 172 + 4 * Gs, !0),
        actionDir: (ss, ws, Gs) => ss.getFloat32(ws + 184 + 4 * Gs, !0),
        localId: (ss, ws) => ss.getInt32(ws + 196, !0),
        playerFlags: (ss, ws) => ss.getUint32(ws + 200, !0),
        targetBlock: (ss, ws, Gs) => ss.getInt32(ws + 204 + 4 * Gs, !0),
        targetAdjacent: (ss, ws, Gs) => ss.getInt32(ws + 216 + 4 * Gs, !0),
        targetBlockId: (ss, ws) => ss.getUint32(ws + 228, !0),
        targetNormal: (ss, ws, Gs) => ss.getInt8(ws + 232 + 1 * Gs),
        targetFlags: (ss, ws) => ss.getUint8(ws + 235),
        pickedEntity: (ss, ws) => ss.getInt32(ws + 236, !0),
        breakingPos: (ss, ws, Gs) => ss.getInt32(ws + 240 + 4 * Gs, !0),
        breakingProgress: (ss, ws) => ss.getFloat32(ws + 252, !0),
        Sy: (ss, ws) => ss.getUint16(ws + 256, !0),
        selectedSlot: (ss, ws) => ss.getUint8(ws + 258),
        heldFlags: (ss, ws) => ss.getUint8(ws + 259),
        heldAttrVersion: (ss, ws) => ss.getUint32(ws + 260, !0),
        inventoryVersion: (ss, ws) => ss.getUint32(ws + 264, !0),
        effectsVersion: (ss, ws) => ss.getUint32(ws + 268, !0),
        entitiesVersion: (ss, ws) => ss.getUint32(ws + 272, !0),
        entRenderPtr: (ss, ws) => ss.getUint32(ws + 276, !0),
        entCapacity: (ss, ws) => ss.getUint32(ws + 280, !0),
        frameMs: (ss, ws) => ss.getFloat32(ws + 284, !0),
        fps: (ss, ws) => ss.getFloat32(ws + 288, !0),
        entVisPtr: (ss, ws) => ss.getUint32(ws + 292, !0),
        momentumFrac: (ss, ws) => ss.getFloat32(ws + 296, !0),
        chunkSlotsPtr: (ss, ws) => ss.getUint32(ws + 300, !0),
        chunkSlotsLen: (ss, ws) => ss.getUint32(ws + 304, !0),
        walkThroughPtr: (ss, ws) => ss.getUint32(ws + 308, !0),
        walkThroughLen: (ss, ws) => ss.getUint32(ws + 312, !0),
        audioViewPtr: (ss, ws) => ss.getUint32(ws + 316, !0),
        inventoryViewPtr: (ss, ws) => ss.getUint32(ws + 320, !0),
        eventOverflowGen: (ss, ws) => ss.getUint32(ws + 324, !0),
        eventOverflowMask: (ss, ws) => ss.getUint32(ws + 328, !0),
        promptEntity: (ss, ws) => ss.getInt32(ws + 332, !0),
        replayViewPtr: (ss, ws) => ss.getUint32(ws + 336, !0),
        slotIcon: (ss, ws) => ss.getUint32(ws + 340, !0),
        localDeaths: (ss, ws) => ss.getUint32(ws + 344, !0),
        cameraFar: (ss, ws) => ss.getFloat32(ws + 348, !0),
        gliderBoostFuel: (ss, ws) => ss.getUint32(ws + 352, !0),
        interactLabel: (ss, ws) => ss.getUint16(ws + 356, !0),
        interactIcon: (ss, ws) => ss.getUint16(ws + 358, !0)
      },
      Yw = {
        BYTES: 16,
        voxelsPtr: (ss, ws) => ss.getUint32(ws + 0, !0),
        version: (ss, ws) => ss.getUint32(ws + 4, !0),
        generation: (ss, ws) => ss.getUint32(ws + 8, !0),
        held: (ss, ws) => ss.getUint32(ws + 12, !0)
      },
      aw = {
        BYTES: 64,
        listener: (ss, ws, Gs) => ss.getFloat64(ws + 0 + 8 * Gs, !0),
        forward: (ss, ws, Gs) => ss.getFloat32(ws + 24 + 4 * Gs, !0),
        up: (ss, ws, Gs) => ss.getFloat32(ws + 36 + 4 * Gs, !0),
        dropped: (ss, ws) => ss.getUint32(ws + 48, !0),
        unfollowed: (ss, ws) => ss.getUint32(ws + 52, !0),
        underwater: (ss, ws) => ss.getUint32(ws + 56, !0),
        waterNear: (ss, ws) => ss.getUint32(ws + 60, !0)
      },
      fw = {
        BYTES: 8,
        item: (ss, ws) => ss.getUint16(ws + 0, !0),
        amount: (ss, ws) => ss.getUint16(ws + 2, !0),
        attrVersion: (ss, ws) => ss.getUint32(ws + 4, !0)
      },
      Nw = {
        BYTES: 76,
        version: (ss, ws) => ss.getUint32(ws + 0, !0),
        state: (ss, ws) => ss.getUint8(ws + 4),
        cameraMode: (ss, ws) => ss.getUint8(ws + 5),
        vo: (ss, ws) => ss.getUint32(ws + 8, !0),
        totalTicks: (ss, ws) => ss.getUint32(ws + 12, !0),
        speed: (ss, ws) => ss.getFloat32(ws + 16, !0),
        markIn: (ss, ws) => ss.getUint32(ws + 20, !0),
        markOut: (ss, ws) => ss.getUint32(ws + 24, !0),
        editVersion: (ss, ws) => ss.getUint32(ws + 28, !0),
        drops: (ss, ws, Gs) => ss.getUint32(ws + 32 + 4 * Gs, !0)
      },
      Xw = {
        BYTES: 6,
        flags: (ss, ws) => ss.getUint8(ws + 0),
        harvestType: (ss, ws) => ss.getUint8(ws + 1),
        harvestLevel: (ss, ws) => ss.getUint8(ws + 2),
        attachedTop: (ss, ws) => ss.getUint16(ws + 4, !0)
      },
      Aw = {
        BYTES: 3,
        flags: (ss, ws) => ss.getUint8(ws + 0),
        harvests: (ss, ws) => ss.getUint8(ws + 1),
        level: (ss, ws) => ss.getUint8(ws + 2)
      },
      dw = {
        BYTES: 12,
        item: (ss, ws) => ss.getUint32(ws + 0, !0),
        amount: (ss, ws) => ss.getFloat64(ws + 4, !0)
      },
      iw = {
        BYTES: 16,
        recipes: (ss, ws) => ss.getUint32(ws + 0, !0),
        ingredients: (ss, ws) => ss.getUint32(ws + 4, !0),
        craftAllTimes: (ss, ws) => ss.getUint32(ws + 8, !0),
        flags: (ss, ws) => ss.getUint32(ws + 12, !0)
      },
      sG = {
        BYTES: 10,
        item: (ss, ws) => ss.getUint16(ws + 0, !0),
        recipe: (ss, ws) => ss.getUint16(ws + 2, !0),
        produces: (ss, ws) => ss.getUint16(ws + 4, !0),
        requires: (ss, ws) => ss.getUint16(ws + 6, !0),
        flags: (ss, ws) => ss.getUint8(ws + 8)
      },
      wG = {
        BYTES: 4,
        amount: (ss, ws) => ss.getUint16(ws + 0, !0),
        items: (ss, ws) => ss.getUint16(ws + 2, !0)
      },
      GG = {
        BYTES: 8,
        amount: (ss, ws) => ss.getUint32(ws + 0, !0),
        item: (ss, ws) => ss.getUint16(ws + 4, !0),
        from: (ss, ws) => ss.getUint16(ws + 6, !0)
      },
      uG = {
        BYTES: 16,
        serverId: (ss, ws) => ss.getInt32(ws + 0, !0),
        len: (ss, ws) => ss.getUint32(ws + 4, !0),
        kind: (ss, ws) => ss.getUint16(ws + 8, !0),
        variation: (ss, ws) => ss.getUint16(ws + 10, !0),
        pose: (ss, ws) => ss.getUint8(ws + 12),
        meta: (ss, ws) => ss.getUint8(ws + 13),
        mesh: (ss, ws) => ss.getUint8(ws + 14),
        flags: (ss, ws) => ss.getUint8(ws + 15)
      },
      nG = {
        BYTES: 104,
        terrainOpaque: (ss, ws) => ss.getUint32(ws + 0, !0),
        terrainTransparent: (ss, ws) => ss.getUint32(ws + 4, !0),
        terrainPack: (ss, ws) => ss.getUint32(ws + 8, !0),
        earthSky: (ss, ws) => ss.getUint32(ws + 12, !0),
        skyMeshes: (ss, ws) => ss.getUint32(ws + 16, !0),
        regular: (ss, ws) => ss.getUint32(ws + 20, !0),
        thin: (ss, ws) => ss.getUint32(ws + 24, !0),
        line: (ss, ws) => ss.getUint32(ws + 28, !0),
        text: (ss, ws) => ss.getUint32(ws + 32, !0),
        particles: (ss, ws) => ss.getUint32(ws + 36, !0),
        terrainParts: (ss, ws) => ss.getUint32(ws + 40, !0),
        terrainCompiling: (ss, ws) => ss.getUint32(ws + 44, !0),
        ringCopiesMax: (ss, ws) => ss.getUint32(ws + 48, !0),
        ringBusyWrites: (ss, ws) => ss.getUint32(ws + 52, !0),
        glCalls: (ss, ws) => ss.getUint32(ws + 56, !0),
        glDraws: (ss, ws) => ss.getUint32(ws + 60, !0),
        glBufferBinds: (ss, ws) => ss.getUint32(ws + 64, !0),
        glRangeBinds: (ss, ws) => ss.getUint32(ws + 68, !0),
        glAttributes: (ss, ws) => ss.getUint32(ws + 72, !0),
        glUniforms: (ss, ws) => ss.getUint32(ws + 76, !0),
        glBufferWrites: (ss, ws) => ss.getUint32(ws + 80, !0),
        glBufferBytes: (ss, ws) => ss.getUint32(ws + 84, !0),
        glTextureUploads: (ss, ws) => ss.getUint32(ws + 88, !0),
        glTextureBytes: (ss, ws) => ss.getUint32(ws + 92, !0),
        glPrograms: (ss, ws) => ss.getUint32(ws + 96, !0),
        glTextureBinds: (ss, ws) => ss.getUint32(ws + 100, !0)
      },
      cG = {
        BYTES: 16,
        fov: (ss, ws) => ss.getFloat32(ws + 0, !0),
        baseFov: (ss, ws) => ss.getFloat32(ws + 4, !0),
        aspect: (ss, ws) => ss.getFloat32(ws + 8, !0),
        bodyHeading: (ss, ws) => ss.getFloat32(ws + 12, !0)
      },
      EG = {
        BYTES: 32,
        eye: (ss, ws, Gs) => ss.getFloat64(ws + 0 + 8 * Gs, !0),
        heading: (ss, ws) => ss.getFloat32(ws + 24, !0),
        pitch: (ss, ws) => ss.getFloat32(ws + 28, !0)
      },
      JG = {
        BYTES: 48,
        feet: (ss, ws, Gs) => ss.getFloat64(ws + 0 + 8 * Gs, !0),
        eyeHeight: (ss, ws) => ss.getFloat32(ws + 24, !0),
        heading: (ss, ws) => ss.getFloat32(ws + 28, !0),
        headingIsDrawn: (ss, ws) => ss.getUint32(ws + 32, !0),
        pitch: (ss, ws) => ss.getFloat32(ws + 36, !0),
        lookHeading: (ss, ws) => ss.getFloat32(ws + 40, !0),
        armourWorn: (ss, ws) => ss.getUint32(ws + 44, !0)
      },
      KG = 32,
      jG = 63,
      bG = {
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

    function oG(ss, ws, Gs, us, ns) {
      var cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys, Fs, zs, Os, Is, es;
      switch (ss) {
        case 32:
          return 4 === us && (null === (cs = ns.tickEnd) || void 0 === cs || cs.call(ns, lw.vo(ws, Gs)), !0);
        case 33:
          return 12 === us && (null === (Es = ns.entitySpawned) || void 0 === Es || Es.call(ns, Cw.serverId(ws, Gs), Cw.index(ws, Gs), Cw.kind(ws, Gs)), !0);
        case 34:
          return 12 === us && (null === (Ks = ns.entityDespawned) || void 0 === Ks || Ks.call(ns, Cw.serverId(ws, Gs), Cw.index(ws, Gs), Cw.kind(ws, Gs)), !0);
        case 39:
          return !(us < 20) && (null === (bs = ns.changeBlockFail) || void 0 === bs || bs.call(ns, mw.pos(ws, Gs, 0), mw.pos(ws, Gs, 1), mw.pos(ws, Gs, 2), mw.actual(ws, Gs), mw.dataLen(ws, Gs), Gs + 20, us - 20), !0);
        case 46:
          return 0 === us && (null === (os = ns.changeBlockFailEnd) || void 0 === os || os.call(ns), !0);
        case 48:
          return 20 === us && (null === (Zs = ns.inventoryEvent) || void 0 === Zs || Zs.call(ns, gw.what(ws, Gs), gw.value(ws, Gs), gw.pos(ws, Gs, 0), gw.pos(ws, Gs, 1), gw.pos(ws, Gs, 2), gw.block(ws, Gs)), !0);
        case 49:
          return 4 === us && (null === (Us = ns.heldItemChanged) || void 0 === Us || Us.call(ns, rw.item(ws, Gs), rw.slot(ws, Gs)), !0);
        case 50:
          return 16 === us && (null === (Ps = ns.shotDamage) || void 0 === Ps || Ps.call(ns, Dw.target(ws, Gs), Dw.damage(ws, Gs), Dw.oU(ws, Gs), Dw.crit(ws, Gs)), !0);
        case 51:
          return !(us < 4) && (null === (xs = ns.enchantOffer) || void 0 === xs || xs.call(ns, yw.slot(ws, Gs), Gs + 4, us - 4), !0);
        case 52:
          return !(us < 20) && (null === (qs = ns.uiEvent) || void 0 === qs || qs.call(ns, Fw.what(ws, Gs), Fw.value(ws, Gs), Fw.pos(ws, Gs, 0), Fw.pos(ws, Gs, 1), Fw.pos(ws, Gs, 2), Fw.block(ws, Gs), Gs + 20, us - 20), !0);
        case 53:
          return 12 === us && (null === (ks = ns.entityInfoChanged) || void 0 === ks || ks.call(ns, zw.serverId(ws, Gs), zw.index(ws, Gs), zw.what(ws, Gs)), !0);
        case 55:
          return 24 === us && (null === (Qs = ns.chunkSlot) || void 0 === Qs || Qs.call(ns, Ow.cx(ws, Gs), Ow.cy(ws, Gs), Ow.cz(ws, Gs), Ow.slot(ws, Gs), Ow.generation(ws, Gs), Ow.flags(ws, Gs)), !0);
        case 40:
          return 44 === us && (null === (Ms = ns.playSound) || void 0 === Ms || Ms.call(ns, Iw.pos(ws, Gs, 0), Iw.pos(ws, Gs, 1), Iw.pos(ws, Gs, 2), Iw.sound(ws, Gs), Iw.flags(ws, Gs), Iw.handle(ws, Gs), Iw.volume(ws, Gs), Iw.rate(ws, Gs), Iw.refDist(ws, Gs)), !0);
        case 41:
          return 28 === us && (null === (ls = ns.soundPos) || void 0 === ls || ls.call(ns, ew.pos(ws, Gs, 0), ew.pos(ws, Gs, 1), ew.pos(ws, Gs, 2), ew.handle(ws, Gs)), !0);
        case 42:
          return 16 === us && (null === (Cs = ns.soundSet) || void 0 === Cs || Cs.call(ns, Bw.handle(ws, Gs), Bw.volume(ws, Gs), Bw.rate(ws, Gs), Bw.refDist(ws, Gs)), !0);
        case 43:
          return 12 === us && (null === (ms = ns.soundFade) || void 0 === ms || ms.call(ns, Hw.handle(ws, Gs), Hw.to(ws, Gs), Hw.ms(ws, Gs), Hw.flags(ws, Gs)), !0);
        case 44:
          return 4 === us && (null === (gs = ns.soundStop) || void 0 === gs || gs.call(ns, Tw.handle(ws, Gs)), !0);
        case 45:
          return 0 === us && (null === (rs = ns.soundReset) || void 0 === rs || rs.call(ns), !0);
        case 56:
          return 8 === us && (null === (Ds = ns.replayFailed) || void 0 === Ds || Ds.call(ns, hw.reason(ws, Gs), hw.code(ws, Gs), hw.version(ws, Gs)), !0);
        case 57:
          return !(us < 4) && (null === (ys = ns.replayOption) || void 0 === ys || ys.call(ns, Sw.key(ws, Gs), Sw.tag(ws, Gs), Gs + 4, us - 4), !0);
        case 58:
          return 16 === us && (null === (Fs = ns.replayFilePart) || void 0 === Fs || Fs.call(ns, tw.save(ws, Gs), tw.index(ws, Gs), tw.ptr(ws, Gs), tw.len(ws, Gs)), !0);
        case 59:
          return 16 === us && (null === (zs = ns.replayFileReady) || void 0 === zs || zs.call(ns, Rw.save(ws, Gs), Rw.kind(ws, Gs), Rw.parts(ws, Gs), Rw.bytes(ws, Gs)), !0);
        case 60:
          return !(us < 4) && (null === (Os = ns.replayOpened) || void 0 === Os || Os.call(ns, Ww.totalTicks(ws, Gs), Gs + 4, us - 4), !0);
        case 61:
          return !(us < 24) && (null === (Is = ns.replayUiEvent) || void 0 === Is || Is.call(ns, Vw.what(ws, Gs), Vw.int(ws, Gs), Vw.x(ws, Gs), Vw.y(ws, Gs), Gs + 24, us - 24), !0);
        case 62:
          return 8 === us && (null === (es = ns.recorderEvent) || void 0 === es || es.call(ns, Lw.what(ws, Gs), Lw.kind(ws, Gs), Lw.save(ws, Gs)), !0);
        default:
          return !1
      }
    }
    const ZG = {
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
    let UG = new Uint8Array(0);

    function PG(ss) {
      return UG.buffer !== ss.buffer && (UG = new Uint8Array(ss.buffer)), UG
    }

    function xG(ss, ws, Gs) {
      const us = ss.Io(66, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint8(us + 0, Gs), !0
    }

    function qG(ss, ws, Gs) {
      const us = ss.Io(67, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint32(us + 0, Gs, !0), !0
    }

    function kG(ss, ws, Gs) {
      const us = ss.Io(68, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint8(us + 0, Gs), !0
    }

    function QG(ss, ws, Gs, us) {
      const ns = ss.Io(69, ws, 4 + us.length);
      if (ns < 0) return !1;
      const cs = ss.view;
      return cs.setUint8(ns + 0, Gs), PG(cs).set(us, cs.byteOffset + ns + 4), !0
    }

    function MG(ss, ws, Gs, us, ns) {
      const cs = ss.Io(128, ws, 4 + ns.length);
      if (cs < 0) return !1;
      const Es = ss.view;
      return Es.setUint8(cs + 0, Gs), Es.setUint16(cs + 2, us, !0), PG(Es).set(ns, Es.byteOffset + cs + 4), !0
    }

    function lG(ss, ws, Gs) {
      const us = ss.Io(131, ws, 4);
      if (us < 0) return !1;
      return ss.view.setInt32(us + 0, Gs, !0), !0
    }

    function CG(ss, ws, Gs) {
      const us = ss.Io(132, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint32(us + 0, Gs, !0), !0
    }

    function mG(ss, ws, Gs) {
      const us = ss.Io(133, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint32(us + 0, Gs, !0), !0
    }

    function gG(ss, ws, Gs) {
      const us = ss.Io(144, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint8(us + 0, Gs), !0
    }

    function rG(ss, ws, Gs, us, ns) {
      const cs = ss.Io(145, ws, 12);
      if (cs < 0) return !1;
      const Es = ss.view;
      return Es.setInt32(cs + 0, Gs, !0), Es.setInt32(cs + 4, us, !0), Es.setInt32(cs + 8, ns, !0), !0
    }

    function DG(ss, ws, Gs, us) {
      const ns = ss.Io(256, ws, 4 + us.length);
      if (ns < 0) return !1;
      const cs = ss.view;
      return cs.setUint16(ns + 0, Gs, !0), PG(cs).set(us, cs.byteOffset + ns + 4), !0
    }

    function yG(ss, ws, Gs) {
      const us = ss.Io(258, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint8(us + 0, Gs), !0
    }

    function FG(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
      const os = ss.Io(320, ws, 48 + bs.length);
      if (os < 0) return !1;
      const Zs = ss.view;
      Zs.setUint32(os + 0, Gs, !0), Zs.setUint16(os + 4, us, !0), Zs.setUint16(os + 6, ns, !0), Zs.setUint32(os + 8, cs, !0);
      for (let Us = 0; Us < 3; Us++) Zs.setFloat64(os + 12 + 8 * Us, Es[Us], !0);
      for (let Us = 0; Us < 3; Us++) Zs.setFloat32(os + 36 + 4 * Us, Ks[Us], !0);
      return PG(Zs).set(bs, Zs.byteOffset + os + 48), !0
    }

    function zG(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
      const os = ss.Io(321, ws, 48 + bs.length);
      if (os < 0) return !1;
      const Zs = ss.view;
      Zs.setUint32(os + 0, Gs, !0), Zs.setInt32(os + 4, us, !0), Zs.setUint16(os + 8, ns, !0), Zs.setUint16(os + 10, cs, !0);
      for (let Us = 0; Us < 3; Us++) Zs.setFloat64(os + 12 + 8 * Us, Es[Us], !0);
      for (let Us = 0; Us < 3; Us++) Zs.setFloat32(os + 36 + 4 * Us, Ks[Us], !0);
      return PG(Zs).set(bs, Zs.byteOffset + os + 48), !0
    }

    function OG(ss, ws, Gs, us, ns, cs, Es) {
      const Ks = ss.Io(322, ws, 44 + Es.length);
      if (Ks < 0) return !1;
      const bs = ss.view;
      bs.setUint32(Ks + 0, Gs, !0), bs.setUint32(Ks + 4, us, !0);
      for (let os = 0; os < 3; os++) bs.setFloat64(Ks + 8 + 8 * os, ns[os], !0);
      for (let os = 0; os < 3; os++) bs.setFloat32(Ks + 32 + 4 * os, cs[os], !0);
      return PG(bs).set(Es, bs.byteOffset + Ks + 44), !0
    }

    function IG(ss, ws, Gs) {
      const us = ss.Io(323, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint32(us + 0, Gs, !0), !0
    }

    function eG(ss, ws, Gs, us, ns, cs) {
      const Es = ss.Io(324, ws, 32 + cs.length);
      if (Es < 0) return !1;
      const Ks = ss.view;
      Ks.setUint32(Es + 0, Gs, !0), Ks.setUint32(Es + 4, us, !0);
      for (let bs = 0; bs < 3; bs++) Ks.setFloat64(Es + 8 + 8 * bs, ns[bs], !0);
      return PG(Ks).set(cs, Ks.byteOffset + Es + 32), !0
    }

    function BG(ss, ws) {
      return !(ss.Io(325, ws, 0) < 0)
    }

    function HG(ss, ws, Gs, us, ns, cs) {
      const Es = ss.Io(384, ws, 16);
      if (Es < 0) return !1;
      const Ks = ss.view;
      return Ks.setUint32(Es + 0, Gs, !0), Ks.setUint32(Es + 4, us, !0), Ks.setFloat32(Es + 8, ns, !0), Ks.setFloat32(Es + 12, cs, !0), !0
    }

    function TG(ss, ws, Gs, us, ns, cs, Es) {
      const Ks = ss.Io(385, ws, 36 + Es.length);
      if (Ks < 0) return !1;
      const bs = ss.view;
      bs.setUint32(Ks + 0, Gs, !0), bs.setUint32(Ks + 4, us, !0);
      for (let os = 0; os < 3; os++) bs.setFloat64(Ks + 8 + 8 * os, ns[os], !0);
      return bs.setUint32(Ks + 32, cs, !0), PG(bs).set(Es, bs.byteOffset + Ks + 36), !0
    }

    function hG(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
      const os = ss.Io(386, ws, 56 + bs.length);
      if (os < 0) return !1;
      const Zs = ss.view;
      Zs.setUint32(os + 0, Gs, !0), Zs.setUint8(os + 4, us);
      for (let Us = 0; Us < 4; Us++) Zs.setFloat32(os + 8 + 4 * Us, ns[Us], !0);
      for (let Us = 0; Us < 3; Us++) Zs.setFloat64(os + 24 + 8 * Us, cs[Us], !0);
      return Zs.setUint32(os + 48, Es, !0), Zs.setUint32(os + 52, Ks, !0), PG(Zs).set(bs, Zs.byteOffset + os + 56), !0
    }

    function SG(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
      const os = ss.Io(387, ws, 56);
      if (os < 0) return !1;
      const Zs = ss.view;
      Zs.setUint32(os + 0, Gs, !0), Zs.setUint16(os + 4, us, !0), Zs.setUint8(os + 6, ns);
      for (let Us = 0; Us < 3; Us++) Zs.setFloat64(os + 8 + 8 * Us, cs[Us], !0);
      for (let Us = 0; Us < 2; Us++) Zs.setFloat32(os + 32 + 4 * Us, Es[Us], !0);
      Zs.setFloat32(os + 40, Ks, !0);
      for (let Us = 0; Us < 3; Us++) Zs.setFloat32(os + 44 + 4 * Us, bs[Us], !0);
      return !0
    }

    function tG(ss, ws, Gs) {
      const us = ss.Io(388, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint32(us + 0, Gs, !0), !0
    }

    function RG(ss, ws, Gs, us) {
      const ns = ss.Io(389, ws, 8);
      if (ns < 0) return !1;
      const cs = ss.view;
      return cs.setInt32(ns + 0, Gs, !0), cs.setFloat32(ns + 4, us, !0), !0
    }

    function WG(ss, ws, Gs, us) {
      const ns = ss.Io(390, ws, 8);
      if (ns < 0) return !1;
      const cs = ss.view;
      return cs.setInt32(ns + 0, Gs, !0), cs.setFloat32(ns + 4, us, !0), !0
    }

    function VG(ss, ws, Gs, us, ns, cs) {
      const Es = ss.Io(391, ws, 12);
      if (Es < 0) return !1;
      const Ks = ss.view;
      return Ks.setFloat32(Es + 0, Gs, !0), Ks.setFloat32(Es + 4, us, !0), Ks.setUint8(Es + 8, ns), Ks.setUint8(Es + 9, cs), !0
    }

    function LG(ss, ws, Gs) {
      const us = ss.Io(392, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint32(us + 0, Gs, !0), !0
    }

    function pG(ss, ws, Gs, us, ns) {
      const cs = ss.Io(393, ws, 12);
      if (cs < 0) return !1;
      const Es = ss.view;
      return Es.setUint32(cs + 0, Gs, !0), Es.setUint16(cs + 4, us, !0), Es.setFloat32(cs + 8, ns, !0), !0
    }

    function vG(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us) {
      const Ps = ss.Io(394, ws, 56 + Us.length);
      if (Ps < 0) return !1;
      const xs = ss.view;
      xs.setUint32(Ps + 0, Gs, !0), xs.setUint16(Ps + 4, us, !0), xs.setUint8(Ps + 6, ns), xs.setUint8(Ps + 7, cs);
      for (let qs = 0; qs < 3; qs++) xs.setFloat64(Ps + 8 + 8 * qs, Es[qs], !0);
      xs.setFloat32(Ps + 32, Ks, !0), xs.setInt32(Ps + 36, bs, !0);
      for (let qs = 0; qs < 3; qs++) xs.setFloat32(Ps + 40 + 4 * qs, os[qs], !0);
      return xs.setFloat32(Ps + 52, Zs, !0), PG(xs).set(Us, xs.byteOffset + Ps + 56), !0
    }

    function YG(ss, ws, Gs) {
      const us = ss.Io(398, ws, 4);
      if (us < 0) return !1;
      return ss.view.setUint32(us + 0, Gs, !0), !0
    }

    function aG(ss, ws, Gs, us, ns) {
      const cs = ss.Io(399, ws, 12);
      if (cs < 0) return !1;
      const Es = ss.view;
      return Es.setUint32(cs + 0, Gs, !0), Es.setUint32(cs + 4, us, !0), Es.setFloat32(cs + 8, ns, !0), !0
    }

    function fG(ss, ws, Gs) {
      const us = ss.Io(448, ws, 4);
      if (us < 0) return !1;
      return ss.view.setFloat32(us + 0, Gs, !0), !0
    }

    function NG(ss, ws, Gs, us) {
      const ns = ss.Io(450, ws, 12);
      if (ns < 0) return !1;
      const cs = ss.view;
      for (let Es = 0; Es < 2; Es++) cs.setFloat32(ns + 0 + 4 * Es, Gs[Es], !0);
      return cs.setUint8(ns + 8, us), !0
    }

    function XG(ss, ws, Gs, us) {
      const ns = ss.Io(452, ws, 8);
      if (ns < 0) return !1;
      const cs = ss.view;
      return cs.setFloat32(ns + 0, Gs, !0), cs.setUint8(ns + 4, us), !0
    }

    function AG(ss, ws, Gs, us, ns) {
      const cs = ss.Io(454, ws, 4);
      if (cs < 0) return !1;
      const Es = ss.view;
      return Es.setUint8(cs + 0, Gs), Es.setUint8(cs + 1, us), Es.setUint8(cs + 2, ns), !0
    }

    function dG(ss, ws, Gs, us) {
      const ns = ss.Io(455, ws, 40);
      if (ns < 0) return !1;
      const cs = ss.view;
      for (let Es = 0; Es < 9; Es++) cs.setInt32(ns + 0 + 4 * Es, Gs[Es], !0);
      return cs.setUint32(ns + 36, us, !0), !0
    }

    function iG(ss, ws, Gs, us) {
      const ns = ss.Io(456, ws, 8);
      if (ns < 0) return !1;
      const cs = ss.view;
      return cs.setFloat32(ns + 0, Gs, !0), cs.setUint8(ns + 4, us), !0
    }

    function su(ss, ws, Gs, us, ns) {
      const cs = ss.Io(457, ws, 16);
      if (cs < 0) return !1;
      const Es = ss.view;
      for (let Ks = 0; Ks < 3; Ks++) Es.setInt32(cs + 0 + 4 * Ks, Gs[Ks], !0);
      for (let Ks = 0; Ks < 3; Ks++) Es.setInt8(cs + 12 + 1 * Ks, us[Ks]);
      return Es.setUint8(cs + 15, ns), !0
    }

    function wu(ss, ws, Gs, us) {
      const ns = ss.Io(458, ws, 16);
      if (ns < 0) return !1;
      const cs = ss.view;
      for (let Es = 0; Es < 3; Es++) cs.setFloat32(ns + 0 + 4 * Es, Gs[Es], !0);
      return cs.setFloat32(ns + 12, us, !0), !0
    }

    function Gu(ss, ws, Gs, us) {
      const ns = ss.Io(530, ws, 4 + us.length);
      if (ns < 0) return !1;
      const cs = ss.view;
      return cs.setUint8(ns + 0, Gs), PG(cs).set(us, cs.byteOffset + ns + 4), !0
    }

    function uu(ss, ws, Gs, us, ns, cs) {
      const Es = ss.Io(531, ws, 12 + cs.length);
      if (Es < 0) return !1;
      const Ks = ss.view;
      return Ks.setFloat32(Es + 0, Gs, !0), Ks.setFloat32(Es + 4, us, !0), Ks.setUint32(Es + 8, ns, !0), PG(Ks).set(cs, Ks.byteOffset + Es + 12), !0
    }

    function nu(ss, ws, Gs, us, ns, cs) {
      const Es = ss.Io(532, ws, 12 + cs.length);
      if (Es < 0) return !1;
      const Ks = ss.view;
      return Ks.setInt32(Es + 0, Gs, !0), Ks.setInt32(Es + 4, us, !0), Ks.setUint32(Es + 8, ns, !0), PG(Ks).set(cs, Ks.byteOffset + Es + 12), !0
    }

    function cu(ss, ws, Gs, us, ns) {
      const cs = ss.Io(533, ws, 8 + ns.length);
      if (cs < 0) return !1;
      const Es = ss.view;
      return Es.setInt32(cs + 0, Gs, !0), Es.setInt32(cs + 4, us, !0), PG(Es).set(ns, Es.byteOffset + cs + 8), !0
    }

    function Eu(ss, ws) {
      return !(ss.Io(576, ws, 0) < 0)
    }

    function Ju(ss, ws, Gs, us, ns, cs) {
      const Es = ss.Io(577, ws, 36 + cs.length);
      if (Es < 0) return !1;
      const Ks = ss.view;
      Ks.setUint8(Es + 0, Gs);
      for (let bs = 0; bs < 16; bs++) Ks.setUint8(Es + 4 + 1 * bs, us[bs]);
      for (let bs = 0; bs < 16; bs++) Ks.setUint8(Es + 20 + 1 * bs, ns[bs]);
      return PG(Ks).set(cs, Ks.byteOffset + Es + 36), !0
    }

    function Ku(ss, ws, Gs, us) {
      const ns = ss.Io(578, ws, 4 + us.length);
      if (ns < 0) return !1;
      const cs = ss.view;
      return cs.setUint8(ns + 0, Gs), PG(cs).set(us, cs.byteOffset + ns + 4), !0
    }

    function ju(ss, ws, Gs, us, ns, cs, Es, Ks) {
      const bs = ss.Io(579, ws, 36);
      if (bs < 0) return !1;
      const os = ss.view;
      return os.setFloat64(bs + 0, Gs, !0), os.setFloat64(bs + 8, us, !0), os.setFloat64(bs + 16, ns, !0), os.setFloat64(bs + 24, cs, !0), os.setUint16(bs + 32, Es, !0), os.setUint8(bs + 34, Ks), !0
    }
    class bu {
      constructor(ss, ws) {
        this.core = ss, this.afterCall = ws
      }
      canModify(ss, ws, Gs) {
        const us = this.core.SJs(ss, ws, Gs);
        return this.afterCall(), us
      }
      terrainBlocked(ss, ws, Gs, us, ns) {
        const cs = this.core.wjs(ss, ws, Gs, us, ns);
        return this.afterCall(), cs
      }
      jk(ss, ws, Gs, us) {
        const ns = this.core.hU(ss, ws, Gs, us);
        return this.afterCall(), ns
      }
      blockData(ss, ws, Gs) {
        const us = this.core.NEs(ss, ws, Gs);
        return this.afterCall(), us
      }
      cameraSweep(ss, ws, Gs, us, ns, cs, Es) {
        const Ks = this.core.hJs(ss, ws, Gs, us, ns, cs, Es);
        return this.afterCall(), Ks
      }
      hasServerTarget(ss) {
        const ws = this.core.uKs(ss);
        return this.afterCall(), ws
      }
      entityInteractable(ss) {
        const ws = this.core.dJs(ss);
        return this.afterCall(), ws
      }
      entityCrouching(ss) {
        const ws = this.core.NJs(ss);
        return this.afterCall(), ws
      }
      entityDrawn(ss) {
        const ws = this.core.XJs(ss);
        return this.afterCall(), ws
      }
      predictServerPosition(ss, ws, Gs, us) {
        const ns = this.core.lKs(ss, ws, Gs, us);
        return this.afterCall(), ns
      }
      setOtherEntitySetting(ss, ws, Gs) {
        const us = this.core.LKs(ss, ws, Gs);
        return this.afterCall(), us
      }
      entityInfoBatch(ss) {
        const ws = this.core.AJs(ss);
        return this.afterCall(), ws
      }
      entityName(ss) {
        const ws = this.core.aEs(ss);
        return this.afterCall(), ws
      }
      hasEffect(ss, ws) {
        const Gs = this.core.fEs(ss, ws);
        return this.afterCall(), Gs
      }
      scratchPtr() {
        const ss = this.core.HKs();
        return this.afterCall(), ss
      }
      invSwap(ss, ws) {
        const Gs = this.core.bKs(ss, ws);
        return this.afterCall(), Gs
      }
      invMove(ss, ws, Gs) {
        const us = this.core.EKs(ss, ws, Gs);
        return this.afterCall(), us
      }
      invQuickMove(ss, ws, Gs, us) {
        const ns = this.core.KKs(ss, ws, Gs, us);
        return this.afterCall(), ns
      }
      invRemove(ss, ws, Gs) {
        const us = this.core.jKs(ss, ws, Gs);
        return this.afterCall(), us
      }
      invEnchant(ss, ws, Gs, us, ns) {
        const cs = this.core.cKs(ss, ws, Gs, us, ns);
        return this.afterCall(), cs
      }
      craft(ss, ws, Gs) {
        const us = this.core.craft(ss, ws, Gs);
        return this.afterCall(), us
      }
      salvage(ss, ws, Gs) {
        const us = this.core.salvage(ss, ws, Gs);
        return this.afterCall(), us
      }
      selectSlot(ss) {
        const ws = this.core.TKs(ss);
        return this.afterCall(), ws
      }
      closeChest() {
        const ss = this.core.tJs();
        return this.afterCall(), ss
      }
      itemAttributesBatch(ss) {
        const ws = this.core.oKs(ss);
        return this.afterCall(), ws
      }
      itemNames() {
        const ss = this.core.JV();
        return this.afterCall(), ss
      }
      blockProps() {
        const ss = this.core.TJs();
        return this.afterCall(), ss
      }
      itemProps() {
        const ss = this.core.ZKs();
        return this.afterCall(), ss
      }
      salvageRecipe(ss) {
        const ws = this.core.BKs(ss);
        return this.afterCall(), ws
      }
      craftingView(ss, ws, Gs) {
        const us = this.core.LJs(ss, ws, Gs);
        return this.afterCall(), us
      }
      directorView() {
        const ss = this.core.aJs();
        return this.afterCall(), ss
      }
      directorDefaultPose() {
        const ss = this.core.pJs();
        return this.afterCall(), ss
      }
      directorEntity(ss) {
        const ws = this.core.vJs(ss);
        return this.afterCall(), ws
      }
      directorPose(ss, ws, Gs, us, ns, cs) {
        const Es = this.core.YJs(ss, ws, Gs, us, ns, cs);
        return this.afterCall(), Es
      }
      passTimings(ss) {
        const ws = this.core.qKs(ss);
        return this.afterCall(), ws
      }
      drawCensus() {
        const ss = this.core.fJs();
        return this.afterCall(), ss
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);