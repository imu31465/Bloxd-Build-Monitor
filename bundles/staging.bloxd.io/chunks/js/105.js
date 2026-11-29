export const id = 105;
export const ids = [105, 106];
export const modules = {
  5538: (XX, RX, CX) => {
    CX.d(RX, {
      $b: () => IX,
      A: () => zX,
      Bb: () => wX,
      D: () => SX,
      Eb: () => DX,
      F: () => AX,
      Gb: () => qX,
      H: () => oX,
      Hb: () => yX,
      I: () => fX,
      Jb: () => vX,
      Lb: () => kX,
      M: () => nX,
      Mb: () => eX,
      O: () => uX,
      Pb: () => BX,
      Q: () => tX,
      Tb: () => pX,
      U: () => dX,
      W: () => hX,
      Xb: () => mX,
      _: () => cX,
      bb: () => LX,
      cc: () => KX,
      e: () => QX,
      eb: () => jX,
      f: () => bX,
      gb: () => iX,
      gc: () => lX,
      j: () => gX,
      jb: () => NX,
      kc: () => YX,
      mb: () => GX,
      mc: () => ZX,
      n: () => TX,
      nc: () => JX,
      o: () => OX,
      ob: () => VX,
      pb: () => UX,
      pc: () => HX,
      rc: () => aX,
      s: () => PX,
      sc: () => EX,
      tb: () => FX,
      u: () => WX,
      ub: () => MX,
      x: () => sX,
      xb: () => xX
    });
    const fX = 32,
      aX = 33.333333333333336,
      nX = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      AX = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      oX = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      iX = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      LX = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      cX = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      dX = 14,
      hX = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      PX = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      GX = 8,
      NX = 1,
      eX = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      bX = 6,
      QX = 1,
      TX = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      uX = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      jX = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      SX = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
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
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      zX = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      WX = 4,
      ZX = 4,
      JX = 65535,
      pX = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      BX = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      VX = 88,
      MX = 0,
      UX = 24,
      FX = 48,
      xX = 80,
      yX = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      kX = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      mX = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      vX = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      KX = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      qX = 65535,
      lX = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      YX = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      DX = 2,
      IX = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      wX = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      HX = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      sX = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      OX = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      gX = 8,
      EX = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      tX = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  5536: (XX, RX, CX) => {
    CX.d(RX, {
      Ac: () => fX.xb,
      B: () => AX,
      Bb: () => EX,
      Bd: () => nX,
      E: () => FX,
      Eb: () => fX.U,
      Ec: () => fX.Gb,
      Ed: () => bX,
      G: () => NR,
      Gc: () => eR,
      Gd: () => cR,
      Hb: () => CR,
      Hd: () => qX,
      Ib: () => aR,
      Id: () => YX,
      J: () => tX,
      Jb: () => fX.W,
      Jc: () => hR,
      Kb: () => aX.h,
      L: () => fX.o,
      Mc: () => AR,
      Md: () => KX,
      Nb: () => ZX,
      Nc: () => fX.Hb,
      Nd: () => wX,
      P: () => LX,
      Qb: () => vX,
      Rc: () => fX.Jb,
      Rd: () => DX,
      S: () => fX.s,
      Td: () => sX,
      U: () => XR,
      Ub: () => MX,
      Vc: () => fX.Lb,
      Xb: () => BX,
      Xd: () => HX,
      Y: () => fX.u,
      Yb: () => fX.eb,
      Yd: () => LR,
      Zc: () => rX,
      Zd: () => bR,
      _b: () => UX,
      ab: () => gX,
      ac: () => SX,
      b: () => fR,
      bb: () => fX.D,
      bd: () => fX.Pb,
      be: () => jX,
      cb: () => fX.F,
      cc: () => iR,
      cd: () => fX.Tb,
      ce: () => OX,
      e: () => eX,
      eb: () => fX.H,
      ec: () => uX,
      fc: () => PR,
      fe: () => kX,
      gd: () => fX.Xb,
      hb: () => dX,
      hc: () => aX.l,
      i: () => NX,
      ic: () => QX,
      id: () => fX.cc,
      jb: () => TX,
      je: () => yX,
      kb: () => fX.I,
      lb: () => fX.M,
      m: () => dR,
      mc: () => nR,
      md: () => fX.gc,
      me: () => xX,
      nb: () => lX,
      oc: () => fX.ob,
      od: () => fX.kc,
      oe: () => iX,
      p: () => JX,
      pe: () => mX,
      qb: () => oR,
      qe: () => QR,
      rc: () => fX.pb,
      s: () => WX,
      sd: () => hX,
      se: () => GX,
      t: () => fX.j,
      ub: () => cX,
      ud: () => pX,
      v: () => GR,
      vb: () => fX.O,
      vc: () => fX.tb,
      wb: () => IX,
      wd: () => fX.mc,
      xb: () => RR,
      xd: () => fX.nc,
      z: () => VX,
      zc: () => fX.ub,
      zd: () => fX.rc
    });
    var fX = CX(5538),
      aX = CX(3440);
    const nX = Math.round(1e3 / fX.rc),
      AX = 4,
      oX = 2;

    function iX() {
      return crypto.getRandomValues(new Uint32Array(oX))
    }
    const LX = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      cX = 16,
      dX = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      hX = 3,
      PX = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function GX(XX) {
      return (XX.nametagsHidden ? zX.NametagsHidden : 0) | (XX.crouchToggle ? zX.CrouchToggle : 0) | (XX.bhopDisabled ? zX.BhopDisabled : 0) | (XX.disableBobbing ? zX.DisableBobbing : 0) | (null !== XX.ezTowering ? zX.EzTowering : 0) | ("jump" === XX.ezTowering ? zX.EzTowerJump : 0) | (XX.ezBridging ? zX.EzBridging : 0) | (XX.showChunkBorders ? zX.ShowChunkBorders : 0) | (XX.touchWalk ? zX.TouchWalk : 0) | (XX.edgeGuard ? zX.EdgeGuard : 0) | (XX.edgeGuardLong ? zX.EdgeGuardLong : 0)
    }
    const NX = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      eX = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      bX = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      QX = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      TX = 5,
      uX = 4294967295;

    function jX(XX) {
      const RX = {
        off: 0,
        lit: PX.CellLight,
        all: PX.CellLight | PX.CellLightUnlit
      } [XX.cellLight];
      return (XX.showFog ? PX.ShowFog : 0) | (XX.lighting ? PX.Lighting : 0) | (XX.chunkFade ? PX.ChunkFade : 0) | RX
    }
    const SX = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      zX = {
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
        All: 2047
      },
      WX = {
        Release: 1,
        KeepTouches: 2
      },
      ZX = {
        Point: 1,
        Stamped: 2
      },
      JX = {
        Add: 1,
        Clear: 2
      },
      pX = 1,
      BX = 8,
      VX = 16777215,
      MX = 4,
      UX = {
        Resume: 1
      },
      FX = {
        Held: 1
      };

    function xX(XX, RX) {
      return (XX | RX << 8) >>> 0
    }

    function yX(XX) {
      return 255 & XX
    }

    function kX(XX) {
      return XX >>> 8
    }

    function mX(XX) {
      return XX + 3 & -4
    }
    const vX = 16777216,
      KX = 20;
    const qX = 8,
      lX = 8,
      YX = 16777216,
      DX = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      IX = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      wX = 16,
      HX = {
        Lost: 0,
        Gone: 1
      },
      sX = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function OX(XX) {
      return XX === sX.WorldgenSeed || XX === sX.Generate
    }
    const gX = 4,
      EX = 99,
      tX = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      rX = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      XR = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      RR = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      CR = 12,
      fR = 16,
      aR = 4,
      nR = 12,
      AR = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      oR = 4,
      iR = 8,
      LR = 8,
      cR = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      dR = {
        Crit: 1,
        HitSelf: 2
      },
      hR = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      PR = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      GR = 12,
      NR = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      eR = 67108864;

    function bR(XX) {
      for (const [RX, CX] of Object.entries(fX.o))
        if (CX === XX) return RX;
      return `Unknown${XX}`
    }

    function QR(XX) {
      return {
        status: XX[fX.M.Status],
        lastError: XX[fX.M.LastError],
        lastErrorDetail: XX[fX.M.LastErrorDetail],
        errorCount: XX[fX.M.ErrorCount],
        frameIndex: XX[fX.M.FrameIndex],
        tickIndex: XX[fX.M.TickIndex],
        renderPending: XX[fX.M.RenderPending],
        firstView: XX[fX.M.FirstView],
        chunksCancelled: XX[fX.M.ChunksCancelled]
      }
    }
  },
  5532: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      i: () => nX,
      j: () => aX
    });
    var fX = CX(5536);

    function aX(XX) {
      return "none" !== XX
    }

    function nX(XX, RX) {
      if (!XX) return "none";
      switch (RX) {
        case fX.eb.Drawn:
          return "drawn";
        case fX.eb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function AX(XX) {
      return "drawn" === XX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);