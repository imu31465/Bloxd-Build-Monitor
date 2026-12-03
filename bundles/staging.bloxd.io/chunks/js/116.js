export const id = 116;
export const ids = [116];
export const modules = {
  6434: (UU, uU, FU) => {
    FU.d(uU, {
      $: () => NU,
      A: () => PU,
      C: () => GU,
      Cb: () => lU,
      D: () => pU,
      Db: () => XU,
      E: () => nU,
      Gb: () => rU,
      I: () => tU,
      K: () => gU,
      Kb: () => BU,
      L: () => iU,
      Ob: () => IU,
      P: () => DU,
      Pb: () => bU,
      R: () => WU,
      S: () => KU,
      Tb: () => zU,
      Ub: () => cU,
      V: () => oU,
      Vb: () => kU,
      Xb: () => OU,
      Yb: () => MU,
      Z: () => AU,
      ac: () => RU,
      cb: () => sU,
      cc: () => fU,
      e: () => CU,
      eb: () => dU,
      fc: () => EU,
      gc: () => yU,
      h: () => qU,
      ib: () => eU,
      ic: () => HU,
      kb: () => LU,
      kc: () => aU,
      l: () => YU,
      nc: () => VU,
      ob: () => JU,
      p: () => vU,
      q: () => wU,
      qb: () => ZU,
      s: () => xU,
      sb: () => jU,
      u: () => hU,
      ub: () => SU,
      vb: () => QU,
      y: () => mU,
      yb: () => TU
    });
    const tU = 32,
      aU = 33.333333333333336,
      gU = {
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
      pU = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      nU = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      NU = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      dU = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      AU = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      oU = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      WU = 14,
      KU = {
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
      xU = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      LU = 8,
      eU = 1,
      bU = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      qU = 6,
      CU = 1,
      vU = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      iU = {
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
      sU = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      GU = {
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
      PU = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      hU = 4,
      EU = 4,
      yU = 65535,
      cU = {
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
      zU = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      JU = 88,
      SU = 0,
      ZU = 24,
      jU = 48,
      QU = 80,
      rU = {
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
      IU = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      kU = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      BU = {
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
      MU = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      XU = 65535,
      RU = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      fU = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      lU = 2,
      OU = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      TU = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      HU = {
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
      mU = {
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
      wU = {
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
      YU = 8,
      VU = {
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
      DU = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  6432: (UU, uU, FU) => {
    FU.d(uU, {
      Ac: () => tU.ub,
      Ad: () => gU,
      Ae: () => qu,
      Bb: () => uu,
      C: () => pU,
      Cb: () => YU,
      Cd: () => bU,
      Dc: () => tU.vb,
      E: () => ZU,
      Eb: () => tU.R,
      Ee: () => xU,
      F: () => Lu,
      Fc: () => tU.Db,
      Fd: () => Au,
      G: () => VU,
      Gc: () => eu,
      Hb: () => Fu,
      Id: () => MU,
      J: () => tU.q,
      Jd: () => RU,
      Kc: () => Wu,
      Lb: () => au,
      M: () => dU,
      Md: () => BU,
      N: () => tU.s,
      Oc: () => pu,
      P: () => Uu,
      Pb: () => tU.S,
      Pc: () => tU.Gb,
      Pd: () => OU,
      Rb: () => tU.$,
      S: () => tU.u,
      Sb: () => aU.g,
      Tc: () => tU.Kb,
      Vb: () => hU,
      W: () => wU,
      Wb: () => kU,
      X: () => tU.C,
      Xc: () => tU.Ob,
      Xd: () => fU,
      Yb: () => JU,
      Z: () => tU.D,
      Zb: () => cU,
      Zd: () => HU,
      _: () => tU.E,
      _c: () => DU,
      ab: () => oU,
      bc: () => tU.cb,
      bd: () => tU.Tb,
      be: () => TU,
      cc: () => SU,
      cd: () => tU.Ub,
      d: () => tu,
      de: () => du,
      eb: () => CU,
      ec: () => sU,
      ed: () => tU.Vb,
      f: () => eU,
      fe: () => bu,
      gb: () => tU.I,
      gc: () => Nu,
      hd: () => tU.Yb,
      i: () => LU,
      je: () => iU,
      kb: () => tU.K,
      kc: () => vU,
      ke: () => mU,
      l: () => ou,
      ld: () => tU.ac,
      mc: () => Ku,
      md: () => tU.cc,
      me: () => rU,
      n: () => EU,
      nd: () => WU,
      ob: () => XU,
      oe: () => QU,
      p: () => PU,
      pc: () => aU.m,
      qe: () => jU,
      rc: () => qU,
      rd: () => yU,
      sb: () => nu,
      sc: () => gu,
      sd: () => tU.fc,
      t: () => tU.l,
      tb: () => AU,
      tc: () => tU.ob,
      te: () => NU,
      vc: () => tU.qb,
      vd: () => tU.gc,
      wb: () => tU.L,
      wc: () => tU.sb,
      we: () => IU,
      x: () => xu,
      xd: () => tU.kc,
      y: () => zU,
      yb: () => lU
    });
    var tU = FU(6434),
      aU = FU(3850);
    const gU = Math.round(1e3 / tU.kc),
      pU = 4,
      nU = 2;

    function NU() {
      return crypto.getRandomValues(new Uint32Array(nU))
    }
    const dU = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      AU = 16,
      oU = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      WU = 3,
      KU = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function xU(UU) {
      return (UU.nametagsHidden ? GU.NametagsHidden : 0) | (UU.crouchToggle ? GU.CrouchToggle : 0) | (UU.bhopDisabled ? GU.BhopDisabled : 0) | (UU.disableBobbing ? GU.DisableBobbing : 0) | (UU.hitFreezeOff ? GU.HitFreezeOff : 0) | (UU.hitFreezeFull ? GU.HitFreezeFull : 0) | (null !== UU.ezTowering ? GU.EzTowering : 0) | ("jump" === UU.ezTowering ? GU.EzTowerJump : 0) | (UU.ezBridging ? GU.EzBridging : 0) | (UU.showChunkBorders ? GU.ShowChunkBorders : 0) | (UU.touchWalk ? GU.TouchWalk : 0) | (UU.edgeGuard ? GU.EdgeGuard : 0) | (UU.edgeGuardLong ? GU.EdgeGuardLong : 0)
    }
    const LU = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      eU = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      bU = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      qU = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      CU = 5,
      vU = 4294967295;

    function iU(UU) {
      const uU = {
        off: 0,
        lit: KU.CellLight,
        all: KU.CellLight | KU.CellLightUnlit
      } [UU.cellLight];
      return (UU.showFog ? KU.ShowFog : 0) | (UU.lighting ? KU.Lighting : 0) | (UU.chunkFade ? KU.ChunkFade : 0) | uU
    }
    const sU = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      GU = {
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
      PU = {
        Release: 1,
        KeepTouches: 2
      },
      hU = {
        Point: 1,
        Stamped: 2
      },
      EU = {
        Add: 1,
        Clear: 2
      },
      yU = 1,
      cU = 8,
      zU = 16777215,
      JU = 4,
      SU = {
        Resume: 1
      },
      ZU = {
        Held: 1
      };

    function jU(UU, uU) {
      return (UU | uU << 8) >>> 0
    }

    function QU(UU) {
      return 255 & UU
    }

    function rU(UU) {
      return UU >>> 8
    }

    function IU(UU) {
      return UU + 3 & -4
    }
    const kU = 16777216,
      BU = 20;
    const MU = 8,
      XU = 8,
      RU = 16777216,
      fU = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      lU = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      OU = 16,
      TU = {
        Lost: 0,
        Gone: 1
      },
      HU = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function mU(UU) {
      return UU === HU.WorldgenSeed || UU === HU.Generate
    }
    const wU = 4,
      YU = 99,
      VU = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      DU = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Uu = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      uu = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Fu = 12,
      tu = 16,
      au = 4,
      gu = 12,
      pu = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      nu = 4,
      Nu = 8,
      du = 8,
      Au = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      ou = {
        Crit: 1,
        HitSelf: 2
      },
      Wu = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Ku = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      xu = 12,
      Lu = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      eu = 67108864;

    function bu(UU) {
      for (const [uU, FU] of Object.entries(tU.q))
        if (FU === UU) return uU;
      return `Unknown${UU}`
    }

    function qu(UU) {
      return {
        status: UU[tU.K.Status],
        lastError: UU[tU.K.LastError],
        lastErrorDetail: UU[tU.K.LastErrorDetail],
        errorCount: UU[tU.K.ErrorCount],
        frameIndex: UU[tU.K.FrameIndex],
        tickIndex: UU[tU.K.TickIndex],
        renderPending: UU[tU.K.RenderPending],
        firstView: UU[tU.K.FirstView],
        chunksCancelled: UU[tU.K.ChunksCancelled]
      }
    }
  },
  6425: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      e: () => gU,
      f: () => aU
    });
    var tU = FU(6432);

    function aU(UU) {
      return "none" !== UU
    }

    function gU(UU, uU) {
      if (!UU) return "none";
      switch (uU) {
        case tU._.Drawn:
          return "drawn";
        case tU._.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function pU(UU) {
      return "drawn" === UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);