export const id = 105;
export const ids = [105, 106];
export const modules = {
  5685: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      $: () => xJ,
      $b: () => YJ,
      Ab: () => yJ,
      C: () => WJ,
      Eb: () => KJ,
      F: () => PJ,
      G: () => eJ,
      H: () => nJ,
      Hb: () => dJ,
      I: () => IJ,
      Lb: () => uJ,
      M: () => TJ,
      P: () => hJ,
      Pb: () => MJ,
      Rb: () => gJ,
      T: () => SJ,
      Tb: () => vJ,
      U: () => iJ,
      W: () => FJ,
      Xb: () => aJ,
      Z: () => wJ,
      db: () => tJ,
      dc: () => DJ,
      e: () => qJ,
      eb: () => CJ,
      h: () => pJ,
      hb: () => zJ,
      hc: () => OJ,
      j: () => XJ,
      kb: () => VJ,
      kc: () => lJ,
      l: () => jJ,
      m: () => fJ,
      n: () => RJ,
      nb: () => GJ,
      oc: () => NJ,
      qc: () => EJ,
      r: () => bJ,
      rb: () => QJ,
      t: () => mJ,
      tc: () => HJ,
      ub: () => kJ,
      uc: () => rJ,
      w: () => AJ,
      xc: () => sJ,
      y: () => LJ,
      yb: () => BJ,
      yc: () => UJ
    });
    const eJ = 32,
      sJ = 33.333333333333336,
      nJ = {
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
      WJ = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      PJ = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      xJ = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      FJ = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16
      },
      iJ = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      hJ = 14,
      SJ = {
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
      RJ = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      CJ = 8,
      tJ = 1,
      gJ = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      pJ = 6,
      qJ = 1,
      jJ = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      IJ = {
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
      wJ = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      LJ = {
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
      AJ = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      bJ = 4,
      EJ = 4,
      HJ = 65535,
      aJ = {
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
      vJ = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      zJ = 88,
      QJ = 0,
      VJ = 24,
      GJ = 48,
      kJ = 80,
      dJ = {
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
      MJ = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      YJ = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      uJ = {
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
      OJ = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      KJ = 65535,
      lJ = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      NJ = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      yJ = 2,
      DJ = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      BJ = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      rJ = {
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
      mJ = {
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
      fJ = {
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
      XJ = 8,
      UJ = {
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
      TJ = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  5680: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      Ab: () => UJ,
      Bc: () => eJ.kb,
      C: () => TJ,
      Cd: () => aJ,
      Ce: () => qZ,
      De: () => CJ,
      Eb: () => eJ.P,
      Ec: () => eJ.nb,
      G: () => eJ.m,
      Gc: () => eJ.rb,
      Gd: () => eJ.qc,
      H: () => FJ,
      Hd: () => eJ.tc,
      Ib: () => cZ,
      Jc: () => eJ.ub,
      Kb: () => sZ,
      Kc: () => eJ.Eb,
      L: () => eJ.n,
      Ld: () => eJ.xc,
      Mb: () => eJ.T,
      Mc: () => gZ,
      Nb: () => sJ.f,
      Nc: () => SZ,
      O: () => JZ,
      Od: () => nJ,
      Pb: () => EJ,
      Pd: () => pJ,
      Qd: () => iZ,
      Rc: () => WZ,
      S: () => eJ.r,
      Sc: () => eJ.Hb,
      Sd: () => KJ,
      Tb: () => uJ,
      Vc: () => eJ.Lb,
      Vd: () => NJ,
      W: () => XJ,
      Xb: () => QJ,
      Yc: () => eJ.Pb,
      Yd: () => OJ,
      Z: () => eJ.y,
      Zb: () => vJ,
      _b: () => eJ.Z,
      ad: () => oJ,
      ae: () => BJ,
      b: () => eZ,
      bb: () => eJ.C,
      cc: () => VJ,
      cd: () => eJ.Tb,
      db: () => eJ.F,
      dc: () => LJ,
      de: () => yJ,
      e: () => gJ,
      ee: () => mJ,
      fb: () => hJ,
      g: () => tJ,
      gb: () => jJ,
      gc: () => xZ,
      gd: () => eJ.Xb,
      he: () => rJ,
      i: () => hZ,
      ib: () => eJ.G,
      k: () => HJ,
      kc: () => IJ,
      kd: () => eJ.$b,
      l: () => bJ,
      le: () => FZ,
      m: () => eJ.j,
      mb: () => eJ.H,
      mc: () => RZ,
      ne: () => pZ,
      ob: () => lJ,
      oc: () => sJ.l,
      od: () => eJ.hc,
      oe: () => wJ,
      pb: () => PZ,
      q: () => CZ,
      rb: () => iJ,
      rc: () => qJ,
      s: () => zJ,
      sd: () => eJ.kc,
      se: () => fJ,
      te: () => MJ,
      u: () => WJ,
      ub: () => eJ.I,
      uc: () => nZ,
      ue: () => dJ,
      vb: () => DJ,
      ve: () => kJ,
      w: () => GJ,
      wd: () => eJ.oc,
      we: () => xJ,
      y: () => tZ,
      yb: () => ZZ,
      yc: () => eJ.hb,
      yd: () => SJ,
      ye: () => YJ
    });
    var eJ = cJ(5685),
      sJ = cJ(3445);
    const nJ = Math.round(1e3 / eJ.xc),
      WJ = 4,
      PJ = 2;

    function xJ() {
      return crypto.getRandomValues(new Uint32Array(PJ))
    }
    const FJ = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      iJ = 16,
      hJ = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      SJ = 3,
      RJ = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function CJ(JJ) {
      return (JJ.nametagsHidden ? AJ.NametagsHidden : 0) | (JJ.crouchToggle ? AJ.CrouchToggle : 0) | (JJ.bhopDisabled ? AJ.BhopDisabled : 0) | (JJ.disableBobbing ? AJ.DisableBobbing : 0) | (null !== JJ.ezTowering ? AJ.EzTowering : 0) | ("jump" === JJ.ezTowering ? AJ.EzTowerJump : 0) | (JJ.ezBridging ? AJ.EzBridging : 0) | (JJ.showChunkBorders ? AJ.ShowChunkBorders : 0) | (JJ.touchWalk ? AJ.TouchWalk : 0) | (JJ.edgeGuard ? AJ.EdgeGuard : 0) | (JJ.edgeGuardLong ? AJ.EdgeGuardLong : 0)
    }
    const tJ = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      gJ = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      pJ = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      qJ = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      jJ = 5,
      IJ = 4294967295;

    function wJ(JJ) {
      const ZJ = {
        off: 0,
        lit: RJ.CellLight,
        all: RJ.CellLight | RJ.CellLightUnlit
      } [JJ.cellLight];
      return (JJ.showFog ? RJ.ShowFog : 0) | (JJ.lighting ? RJ.Lighting : 0) | (JJ.chunkFade ? RJ.ChunkFade : 0) | ZJ
    }
    const LJ = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      AJ = {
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
      bJ = {
        Release: 1,
        KeepTouches: 2
      },
      EJ = {
        Point: 1,
        Stamped: 2
      },
      HJ = {
        Add: 1,
        Clear: 2
      },
      aJ = 1,
      vJ = 8,
      zJ = 16777215,
      QJ = 4,
      VJ = {
        Resume: 1
      },
      GJ = {
        Held: 1
      };

    function kJ(JJ, ZJ) {
      return (JJ | ZJ << 8) >>> 0
    }

    function dJ(JJ) {
      return 255 & JJ
    }

    function MJ(JJ) {
      return JJ >>> 8
    }

    function YJ(JJ) {
      return JJ + 3 & -4
    }
    const uJ = 16777216,
      OJ = 20;
    const KJ = 8,
      lJ = 8,
      NJ = 16777216,
      yJ = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      DJ = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      BJ = 16,
      rJ = {
        Lost: 0,
        Gone: 1
      },
      mJ = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function fJ(JJ) {
      return JJ === mJ.WorldgenSeed || JJ === mJ.Generate
    }
    const XJ = 4,
      UJ = 99,
      TJ = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      oJ = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      JZ = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      ZZ = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      cZ = 12,
      eZ = 16,
      sZ = 4,
      nZ = 12,
      WZ = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      PZ = 4,
      xZ = 8,
      FZ = 8,
      iZ = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      hZ = {
        Crit: 1,
        HitSelf: 2
      },
      SZ = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      RZ = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      CZ = 12,
      tZ = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      gZ = 67108864;

    function pZ(JJ) {
      for (const [ZJ, cJ] of Object.entries(eJ.m))
        if (cJ === JJ) return ZJ;
      return `Unknown${JJ}`
    }

    function qZ(JJ) {
      return {
        status: JJ[eJ.H.Status],
        lastError: JJ[eJ.H.LastError],
        lastErrorDetail: JJ[eJ.H.LastErrorDetail],
        errorCount: JJ[eJ.H.ErrorCount],
        frameIndex: JJ[eJ.H.FrameIndex],
        tickIndex: JJ[eJ.H.TickIndex],
        renderPending: JJ[eJ.H.RenderPending],
        firstView: JJ[eJ.H.FirstView],
        chunksCancelled: JJ[eJ.H.ChunksCancelled]
      }
    }
  },
  5674: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      g: () => nJ,
      h: () => sJ
    });
    var eJ = cJ(5680);

    function sJ(JJ) {
      return "none" !== JJ
    }

    function nJ(JJ, ZJ) {
      if (!JJ) return "none";
      switch (ZJ) {
        case eJ.db.Drawn:
          return "drawn";
        case eJ.db.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function WJ(JJ) {
      return "drawn" === JJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);