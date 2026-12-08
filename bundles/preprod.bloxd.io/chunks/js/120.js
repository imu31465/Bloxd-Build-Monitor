export const id = 120;
export const ids = [120];
export const modules = {
  6854: (PP, JP, RP) => {
    RP.d(JP, {
      $: () => lP,
      A: () => TP,
      Ab: () => cP,
      Db: () => qP,
      E: () => SP,
      Fb: () => FP,
      G: () => GP,
      H: () => AP,
      Ib: () => xP,
      K: () => sP,
      Lb: () => mP,
      N: () => nP,
      O: () => uP,
      Pb: () => WP,
      R: () => jP,
      S: () => vP,
      Tb: () => kP,
      V: () => gP,
      X: () => IP,
      Xb: () => CP,
      Yb: () => eP,
      Zb: () => KP,
      bc: () => BP,
      cb: () => DP,
      d: () => HP,
      eb: () => wP,
      fc: () => YP,
      g: () => LP,
      gb: () => pP,
      gc: () => iP,
      hb: () => zP,
      ib: () => OP,
      j: () => VP,
      jb: () => XP,
      kc: () => UP,
      l: () => ZP,
      lc: () => fP,
      n: () => bP,
      nb: () => oP,
      o: () => yP,
      pc: () => EP,
      r: () => aP,
      rb: () => rP,
      t: () => tP,
      ub: () => NP,
      w: () => hP,
      wb: () => MP,
      xb: () => QP,
      zb: () => dP
    });
    const AP = 32,
      fP = 33.333333333333336,
      sP = {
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
      SP = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      GP = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      lP = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      wP = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      IP = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      gP = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      jP = 14,
      vP = {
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
      yP = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      zP = 8,
      pP = 1,
      xP = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      LP = 6,
      HP = 1,
      ZP = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      nP = {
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
      DP = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      TP = {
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
      hP = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      aP = 4,
      YP = 4,
      iP = 65535,
      WP = {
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
      mP = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      OP = 88,
      rP = 0,
      XP = 24,
      oP = 48,
      NP = 80,
      cP = {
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
      FP = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      kP = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      qP = {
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
      eP = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      dP = 65535,
      KP = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      BP = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      QP = 2,
      CP = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      MP = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      UP = {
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
      tP = {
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
      bP = {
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
      VP = 8,
      EP = {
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
      uP = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6846: (PP, JP, RP) => {
    RP.d(JP, {
      $: () => HP,
      A: () => EP,
      Ad: () => xP,
      B: () => AP.n,
      Be: () => yP,
      Cb: () => RJ,
      Cc: () => AP.ub,
      Dd: () => IJ,
      E: () => wP,
      Ec: () => AP.zb,
      Ed: () => eP,
      Gb: () => fJ,
      Gc: () => pJ,
      H: () => AP.o,
      Ib: () => AP.S,
      Ic: () => jJ,
      Id: () => KP,
      Jb: () => AP.$,
      Jc: () => SJ,
      Jd: () => qP,
      Kb: () => fP.e,
      L: () => PJ,
      N: () => AP.r,
      Nc: () => AP.Ab,
      Nd: () => CP,
      Ob: () => aP,
      P: () => bP,
      Pb: () => kP,
      Pc: () => AP.Db,
      Q: () => AP.A,
      Qb: () => OP,
      Rc: () => AP.Fb,
      Rd: () => BP,
      T: () => AP.E,
      Ub: () => WP,
      Ud: () => UP,
      Vc: () => uP,
      Wd: () => MP,
      X: () => AP.G,
      Y: () => gP,
      Yb: () => AP.cb,
      Zc: () => AP.Lb,
      _d: () => wJ,
      ac: () => rP,
      ad: () => AP.Pb,
      b: () => AJ,
      bc: () => DP,
      be: () => xJ,
      c: () => pP,
      cb: () => AP.H,
      cc: () => lJ,
      de: () => nP,
      e: () => zP,
      ed: () => AP.Tb,
      fb: () => AP.K,
      fc: () => ZP,
      fd: () => AP.Yb,
      g: () => gJ,
      gc: () => vJ,
      ge: () => tP,
      hb: () => dP,
      hd: () => AP.Zb,
      id: () => AP.bc,
      j: () => YP,
      k: () => hP,
      kc: () => fP.h,
      ke: () => cP,
      l: () => AP.j,
      lb: () => GJ,
      md: () => jP,
      nb: () => IP,
      nc: () => LP,
      ne: () => NP,
      oc: () => sJ,
      od: () => iP,
      p: () => yJ,
      qb: () => AP.N,
      qd: () => AP.fc,
      qe: () => oP,
      rd: () => AP.gc,
      s: () => mP,
      sb: () => QP,
      sc: () => AP.ib,
      tc: () => AP.jb,
      te: () => lP,
      ub: () => JJ,
      ud: () => AP.lc,
      v: () => SP,
      ve: () => FP,
      w: () => XP,
      wb: () => VP,
      wd: () => sP,
      xc: () => AP.nb,
      xe: () => LJ,
      yb: () => AP.R,
      z: () => zJ,
      zc: () => AP.rb
    });
    var AP = RP(6854),
      fP = RP(3827);
    const sP = Math.round(1e3 / AP.lc),
      SP = 4,
      GP = 2;

    function lP() {
      return crypto.getRandomValues(new Uint32Array(GP))
    }
    const wP = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      IP = 16,
      gP = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      jP = 3,
      vP = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function yP(PP) {
      return (PP.nametagsHidden ? TP.NametagsHidden : 0) | (PP.crouchToggle ? TP.CrouchToggle : 0) | (PP.bhopDisabled ? TP.BhopDisabled : 0) | (PP.disableBobbing ? TP.DisableBobbing : 0) | (PP.hitFreezeOff ? TP.HitFreezeOff : 0) | (PP.hitFreezeFull ? TP.HitFreezeFull : 0) | (null !== PP.ezTowering ? TP.EzTowering : 0) | ("jump" === PP.ezTowering ? TP.EzTowerJump : 0) | (PP.ezBridging ? TP.EzBridging : 0) | (PP.showChunkBorders ? TP.ShowChunkBorders : 0) | (PP.touchWalk ? TP.TouchWalk : 0) | (PP.edgeGuard ? TP.EdgeGuard : 0) | (PP.edgeGuardLong ? TP.EdgeGuardLong : 0)
    }
    const zP = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      pP = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      xP = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      LP = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      HP = 5,
      ZP = 4294967295;

    function nP(PP) {
      const JP = {
        off: 0,
        lit: vP.CellLight,
        all: vP.CellLight | vP.CellLightUnlit
      } [PP.cellLight];
      return (PP.showFog ? vP.ShowFog : 0) | (PP.lighting ? vP.Lighting : 0) | (PP.chunkFade ? vP.ChunkFade : 0) | JP
    }
    const DP = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      TP = {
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
        HitFreezeOff: 2048,
        HitFreezeFull: 4096,
        All: 8191
      },
      hP = {
        Release: 1,
        KeepTouches: 2
      },
      aP = {
        Point: 1,
        Stamped: 2
      },
      YP = {
        Add: 1,
        Clear: 2
      },
      iP = 1,
      WP = 8,
      mP = 16777215,
      OP = 4,
      rP = {
        Resume: 1
      },
      XP = {
        Held: 1
      };

    function oP(PP, JP) {
      return (PP | JP << 8) >>> 0
    }

    function NP(PP) {
      return 255 & PP
    }

    function cP(PP) {
      return PP >>> 8
    }

    function FP(PP) {
      return PP + 3 & -4
    }
    const kP = 16777216,
      qP = 20;
    const eP = 8,
      dP = 8,
      KP = 16777216,
      BP = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      QP = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      CP = 16,
      MP = {
        Lost: 0,
        Gone: 1
      },
      UP = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function tP(PP) {
      return PP === UP.WorldgenSeed || PP === UP.Generate
    }
    const bP = 4,
      VP = 99,
      EP = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      uP = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      PJ = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      JJ = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      RJ = 12,
      AJ = 16,
      fJ = 4,
      sJ = 12,
      SJ = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      GJ = 4,
      lJ = 8,
      wJ = 8,
      IJ = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      gJ = {
        Crit: 1,
        HitSelf: 2
      },
      jJ = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      vJ = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      yJ = 12,
      zJ = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      pJ = 67108864;

    function xJ(PP) {
      for (const [JP, RP] of Object.entries(AP.n))
        if (RP === PP) return JP;
      return `Unknown${PP}`
    }

    function LJ(PP) {
      return {
        status: PP[AP.K.Status],
        lastError: PP[AP.K.LastError],
        lastErrorDetail: PP[AP.K.LastErrorDetail],
        errorCount: PP[AP.K.ErrorCount],
        frameIndex: PP[AP.K.FrameIndex],
        tickIndex: PP[AP.K.TickIndex],
        renderPending: PP[AP.K.RenderPending],
        firstView: PP[AP.K.FirstView],
        chunksCancelled: PP[AP.K.ChunksCancelled]
      }
    }
  },
  6837: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP,
      k: () => fP
    });
    var AP = RP(6846);

    function fP(PP) {
      return "none" !== PP
    }

    function sP(PP, JP) {
      if (!PP) return "none";
      switch (JP) {
        case AP.X.Drawn:
          return "drawn";
        case AP.X.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function SP(PP) {
      return "drawn" === PP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);