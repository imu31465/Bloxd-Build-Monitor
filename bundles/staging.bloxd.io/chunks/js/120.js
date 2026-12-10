export const id = 120;
export const ids = [120];
export const modules = {
  7217: (NN, nN, eN) => {
    eN.d(nN, {
      Ab: () => UN,
      B: () => KN,
      C: () => tN,
      Db: () => pN,
      F: () => VN,
      Gb: () => SN,
      I: () => gN,
      Jb: () => vN,
      K: () => AN,
      M: () => dN,
      Nb: () => hN,
      Ob: () => cN,
      Q: () => LN,
      Qb: () => sN,
      S: () => rN,
      Tb: () => IN,
      V: () => fN,
      Wb: () => aN,
      Z: () => HN,
      _b: () => kN,
      bb: () => JN,
      bc: () => QN,
      cb: () => FN,
      d: () => XN,
      e: () => RN,
      eb: () => TN,
      fc: () => lN,
      g: () => zN,
      i: () => YN,
      ib: () => jN,
      jb: () => oN,
      jc: () => bN,
      k: () => WN,
      m: () => BN,
      mb: () => CN,
      nc: () => GN,
      pc: () => EN,
      q: () => ZN,
      qb: () => MN,
      rb: () => yN,
      rc: () => ON,
      t: () => mN,
      tb: () => DN,
      u: () => wN,
      uc: () => qN,
      v: () => iN,
      vb: () => PN,
      z: () => uN,
      zb: () => xN
    });
    const tN = 32,
      ON = 33.333333333333336,
      VN = {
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
      uN = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      KN = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      HN = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      FN = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      fN = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      rN = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      dN = 14,
      LN = {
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
      BN = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      jN = 8,
      TN = 1,
      hN = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      RN = 6,
      XN = 1,
      YN = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      gN = {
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
      JN = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      iN = {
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
      wN = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      ZN = 4,
      bN = 4,
      GN = 65535,
      sN = {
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
      cN = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      oN = 88,
      yN = 0,
      CN = 24,
      MN = 48,
      DN = 80,
      pN = {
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
      vN = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      IN = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      SN = {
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
      kN = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      UN = 65535,
      QN = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      lN = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      xN = 2,
      aN = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      PN = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      EN = {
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
      mN = {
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
      WN = {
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
      zN = 8,
      qN = {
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
      AN = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7215: (NN, nN, eN) => {
    eN.d(nN, {
      $: () => rN,
      $d: () => lN,
      Ac: () => tN.mb,
      B: () => jn,
      Bb: () => On,
      Bd: () => tN.jc,
      Dc: () => tN.qb,
      De: () => HN,
      Ed: () => tN.nc,
      F: () => qN,
      Fb: () => tN.Q,
      Fc: () => tN.rb,
      Gd: () => tN.rc,
      H: () => tN.k,
      He: () => vN,
      I: () => FN,
      Ib: () => tN.Z,
      Jc: () => tN.tb,
      Jd: () => VN,
      Je: () => Rn,
      K: () => tN.m,
      Kd: () => hN,
      Lc: () => tN.Ab,
      Le: () => BN,
      Mb: () => ON.i,
      Nd: () => fn,
      O: () => Nn,
      Ob: () => ZN,
      Od: () => kN,
      Pc: () => Tn,
      R: () => tN.q,
      Rb: () => IN,
      S: () => WN,
      Sb: () => oN,
      Sd: () => QN,
      Tc: () => dn,
      U: () => tN.v,
      Uc: () => un,
      Ud: () => SN,
      Wb: () => sN,
      Xc: () => tN.Db,
      Xd: () => aN,
      Y: () => tN.z,
      Z: () => tN.B,
      _b: () => tN.bb,
      _c: () => tN.Gb,
      ac: () => yN,
      b: () => tn,
      bb: () => XN,
      cd: () => tN.Jb,
      de: () => EN,
      eb: () => tN.C,
      ec: () => JN,
      f: () => TN,
      fc: () => Hn,
      fd: () => AN,
      gb: () => tN.F,
      gc: () => YN,
      ge: () => PN,
      hb: () => UN,
      i: () => jN,
      jd: () => tN.Ob,
      kb: () => Kn,
      kc: () => Ln,
      ke: () => Fn,
      l: () => rn,
      lb: () => fN,
      ld: () => tN.Qb,
      me: () => hn,
      n: () => bN,
      ne: () => gN,
      o: () => wN,
      ob: () => tN.I,
      oc: () => ON.p,
      p: () => tN.g,
      pd: () => tN.Tb,
      qb: () => xN,
      qe: () => mN,
      rc: () => RN,
      rd: () => tN._b,
      t: () => Bn,
      tb: () => nn,
      td: () => tN.bc,
      te: () => pN,
      ub: () => zN,
      v: () => cN,
      vc: () => Vn,
      vd: () => tN.fc,
      wb: () => tN.M,
      wd: () => dN,
      we: () => DN,
      x: () => uN,
      xb: () => en,
      z: () => CN,
      zc: () => tN.jb,
      zd: () => GN,
      ze: () => MN
    });
    var tN = eN(7217),
      ON = eN(3970);
    const VN = Math.round(1e3 / tN.rc),
      uN = 4,
      KN = 2;

    function HN() {
      return crypto.getRandomValues(new Uint32Array(KN))
    }
    const FN = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      fN = 16,
      rN = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      dN = 3,
      LN = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function BN(NN) {
      return (NN.nametagsHidden ? iN.NametagsHidden : 0) | (NN.crouchToggle ? iN.CrouchToggle : 0) | (NN.bhopDisabled ? iN.BhopDisabled : 0) | (NN.disableBobbing ? iN.DisableBobbing : 0) | (NN.hitFreezeOff ? iN.HitFreezeOff : 0) | (NN.hitFreezeFull ? iN.HitFreezeFull : 0) | (null !== NN.ezTowering ? iN.EzTowering : 0) | ("jump" === NN.ezTowering ? iN.EzTowerJump : 0) | (NN.ezBridging ? iN.EzBridging : 0) | (NN.showChunkBorders ? iN.ShowChunkBorders : 0) | (NN.touchWalk ? iN.TouchWalk : 0) | (NN.edgeGuard ? iN.EdgeGuard : 0) | (NN.edgeGuardLong ? iN.EdgeGuardLong : 0)
    }
    const jN = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      TN = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      hN = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      RN = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      XN = 5,
      YN = 4294967295;

    function gN(NN) {
      const nN = {
        off: 0,
        lit: LN.CellLight,
        all: LN.CellLight | LN.CellLightUnlit
      } [NN.cellLight];
      return (NN.showFog ? LN.ShowFog : 0) | (NN.lighting ? LN.Lighting : 0) | (NN.chunkFade ? LN.ChunkFade : 0) | nN
    }
    const JN = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      iN = {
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
      wN = {
        Release: 1,
        KeepTouches: 2
      },
      ZN = {
        Point: 1,
        Stamped: 2
      },
      bN = {
        Add: 1,
        Clear: 2
      },
      GN = 1,
      sN = 8,
      cN = 16777215,
      oN = 4,
      yN = {
        Resume: 1
      },
      CN = {
        Held: 1
      };

    function MN(NN, nN) {
      return (NN | nN << 8) >>> 0
    }

    function DN(NN) {
      return 255 & NN
    }

    function pN(NN) {
      return NN >>> 8
    }

    function vN(NN) {
      return NN + 3 & -4
    }
    const IN = 16777216,
      SN = 20;
    const kN = 8,
      UN = 8,
      QN = 16777216,
      lN = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      xN = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      aN = 16,
      PN = {
        Lost: 0,
        Gone: 1
      },
      EN = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function mN(NN) {
      return NN === EN.WorldgenSeed || NN === EN.Generate
    }
    const WN = 4,
      zN = 99,
      qN = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      AN = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Nn = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      nn = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      en = 12,
      tn = 16,
      On = 4,
      Vn = 12,
      un = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      Kn = 4,
      Hn = 8,
      Fn = 8,
      fn = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      rn = {
        Crit: 1,
        HitSelf: 2
      },
      dn = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      Ln = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      Bn = 12,
      jn = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Tn = 67108864;

    function hn(NN) {
      for (const [nN, eN] of Object.entries(tN.k))
        if (eN === NN) return nN;
      return `Unknown${NN}`
    }

    function Rn(NN) {
      return {
        status: NN[tN.F.Status],
        lastError: NN[tN.F.LastError],
        lastErrorDetail: NN[tN.F.LastErrorDetail],
        errorCount: NN[tN.F.ErrorCount],
        frameIndex: NN[tN.F.FrameIndex],
        tickIndex: NN[tN.F.TickIndex],
        renderPending: NN[tN.F.RenderPending],
        firstView: NN[tN.F.FirstView],
        chunksCancelled: NN[tN.F.ChunksCancelled]
      }
    }
  },
  7210: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN,
      h: () => ON
    });
    var tN = eN(7215);

    function ON(NN) {
      return "none" !== NN
    }

    function VN(NN, nN) {
      if (!NN) return "none";
      switch (nN) {
        case tN.Z.Drawn:
          return "drawn";
        case tN.Z.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function uN(NN) {
      return "drawn" === NN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);