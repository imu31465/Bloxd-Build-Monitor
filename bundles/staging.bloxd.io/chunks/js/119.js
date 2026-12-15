export const id = 119;
export const ids = [119, 120];
export const modules = {
  7271: (OO, yO, EO) => {
    EO.d(yO, {
      $: () => QO,
      $b: () => PO,
      A: () => nO,
      B: () => dO,
      Db: () => TO,
      E: () => kO,
      Eb: () => rO,
      Gb: () => CO,
      Hb: () => YO,
      I: () => zO,
      Kb: () => uO,
      Lb: () => NO,
      M: () => FO,
      Mb: () => qO,
      O: () => Oy,
      Qb: () => DO,
      R: () => VO,
      Sb: () => UO,
      V: () => tO,
      Wb: () => jO,
      Xb: () => mO,
      Z: () => hO,
      _b: () => xO,
      bc: () => IO,
      cb: () => BO,
      cc: () => XO,
      d: () => KO,
      e: () => RO,
      eb: () => fO,
      gb: () => HO,
      gc: () => aO,
      h: () => SO,
      j: () => cO,
      jb: () => bO,
      kc: () => JO,
      m: () => eO,
      nb: () => wO,
      nc: () => pO,
      p: () => gO,
      qb: () => sO,
      qc: () => WO,
      s: () => vO,
      ub: () => iO,
      uc: () => LO,
      vc: () => MO,
      w: () => AO,
      wb: () => lO,
      x: () => ZO,
      y: () => GO,
      zb: () => oO
    });
    const kO = 32,
      LO = 33.333333333333336,
      zO = {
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
      nO = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      dO = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      BO = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      HO = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      QO = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      hO = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      VO = 14,
      tO = {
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
      gO = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      wO = 8,
      bO = 1,
      DO = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      UO = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      RO = 6,
      KO = 1,
      cO = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      FO = {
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
      fO = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      GO = {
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
      ZO = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      vO = 4,
      JO = 4,
      pO = 65535,
      mO = {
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
      jO = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      sO = 88,
      oO = 0,
      iO = 24,
      lO = 48,
      TO = 80,
      uO = {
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
      qO = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      xO = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      NO = {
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
      IO = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      YO = 65535,
      XO = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      aO = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      CO = 2,
      PO = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      rO = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      WO = {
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
      AO = {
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
      eO = {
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
      SO = 8,
      MO = {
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
      Oy = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7266: (OO, yO, EO) => {
    EO.d(yO, {
      Ad: () => JO,
      Bb: () => aO,
      Bc: () => kO.qb,
      C: () => by,
      Cb: () => yy,
      Ce: () => BO,
      Db: () => eO,
      Dd: () => kO.kc,
      E: () => SO,
      Fc: () => kO.ub,
      G: () => kO.m,
      Gb: () => kO.R,
      Gc: () => kO.wb,
      Gd: () => kO.nc,
      Ge: () => uO,
      Hb: () => Ey,
      He: () => Ry,
      I: () => HO,
      Ic: () => kO.zb,
      Jb: () => Ly,
      Je: () => gO,
      K: () => kO.p,
      Kd: () => kO.uc,
      Ld: () => zO,
      Mc: () => kO.Db,
      Nb: () => kO.V,
      Nd: () => DO,
      O: () => Oy,
      P: () => kO.s,
      Qc: () => kO.Hb,
      Qd: () => Qy,
      Rb: () => Vy,
      Rd: () => NO,
      T: () => AO,
      Tc: () => Dy,
      Uc: () => ty,
      V: () => kO.y,
      Vb: () => kO.cb,
      Vd: () => YO,
      Wc: () => ny,
      Wd: () => xO,
      Yb: () => LO.g,
      Yd: () => CO,
      Z: () => kO.A,
      Zc: () => kO.Kb,
      _c: () => kO.Lb,
      ac: () => ZO,
      bb: () => kO.B,
      bc: () => qO,
      c: () => ky,
      cd: () => kO.Mb,
      db: () => hO,
      de: () => XO,
      e: () => bO,
      ed: () => MO,
      fb: () => RO,
      fc: () => jO,
      h: () => wO,
      hc: () => pO,
      hd: () => kO.Wb,
      he: () => rO,
      id: () => kO.Xb,
      jb: () => kO.E,
      jc: () => kO.eb,
      kd: () => kO._b,
      l: () => hy,
      lc: () => sO,
      le: () => PO,
      n: () => vO,
      nb: () => kO.I,
      nc: () => FO,
      nd: () => kO.bc,
      ne: () => Hy,
      o: () => GO,
      od: () => kO.cc,
      oe: () => Uy,
      pb: () => IO,
      pc: () => By,
      qc: () => KO,
      r: () => kO.h,
      rb: () => dy,
      re: () => cO,
      s: () => wy,
      sc: () => gy,
      sd: () => kO.gc,
      u: () => mO,
      uc: () => LO.l,
      vb: () => QO,
      ve: () => WO,
      w: () => nO,
      wd: () => VO,
      we: () => TO,
      xe: () => lO,
      yc: () => UO,
      z: () => oO,
      zb: () => kO.M,
      zc: () => zy,
      ze: () => iO
    });
    var kO = EO(7271),
      LO = EO(4041);
    const zO = Math.round(1e3 / kO.uc),
      nO = 4,
      dO = 2;

    function BO() {
      return crypto.getRandomValues(new Uint32Array(dO))
    }
    const HO = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      QO = 16,
      hO = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      VO = 3,
      tO = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function gO(OO) {
      return (OO.nametagsHidden ? fO.NametagsHidden : 0) | (OO.crouchToggle ? fO.CrouchToggle : 0) | (OO.bhopDisabled ? fO.BhopDisabled : 0) | (OO.disableBobbing ? fO.DisableBobbing : 0) | (null !== OO.ezTowering ? fO.EzTowering : 0) | ("jump" === OO.ezTowering ? fO.EzTowerJump : 0) | (OO.ezBridging ? fO.EzBridging : 0) | (OO.showChunkBorders ? fO.ShowChunkBorders : 0) | (OO.touchWalk ? fO.TouchWalk : 0) | (OO.edgeGuard ? fO.EdgeGuard : 0) | (OO.plainOthers ? fO.PlainOthers : 0)
    }
    const wO = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      bO = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      DO = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      UO = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      RO = 5,
      KO = 4294967295;

    function cO(OO) {
      const yO = {
        off: 0,
        lit: tO.CellLight,
        all: tO.CellLight | tO.CellLightUnlit
      } [OO.cellLight];
      return (OO.showFog ? tO.ShowFog : 0) | (OO.lighting ? tO.Lighting : 0) | (OO.chunkFade ? tO.ChunkFade : 0) | yO
    }
    const FO = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      fO = {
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
      GO = {
        Release: 1,
        KeepTouches: 2
      },
      ZO = {
        Point: 1,
        Stamped: 2
      },
      vO = {
        Add: 1,
        Clear: 2
      },
      JO = 1,
      pO = 8,
      mO = 16777215,
      jO = 4,
      sO = {
        Resume: 1
      },
      oO = {
        Held: 1
      };

    function iO(OO, yO) {
      return (OO | yO << 8) >>> 0
    }

    function lO(OO) {
      return 255 & OO
    }

    function TO(OO) {
      return OO >>> 8
    }

    function uO(OO) {
      return OO + 3 & -4
    }
    const qO = 16777216,
      xO = 20;
    const NO = 8,
      IO = 8,
      YO = 16777216,
      XO = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      aO = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      CO = 16,
      PO = {
        Lost: 0,
        Gone: 1
      },
      rO = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function WO(OO) {
      return OO === rO.WorldgenSeed || OO === rO.Generate
    }
    const AO = 4,
      eO = 99,
      SO = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      MO = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Oy = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      yy = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      Ey = 12,
      ky = 16,
      Ly = 4,
      zy = 12,
      ny = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      dy = 4,
      By = 8,
      Hy = 8,
      Qy = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      hy = {
        Crit: 1,
        HitSelf: 2
      },
      Vy = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      ty = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      gy = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      wy = 12,
      by = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Dy = 67108864;

    function Uy(OO) {
      for (const [yO, EO] of Object.entries(kO.m))
        if (EO === OO) return yO;
      return `Unknown${OO}`
    }

    function Ry(OO) {
      return {
        status: OO[kO.I.Status],
        lastError: OO[kO.I.LastError],
        lastErrorDetail: OO[kO.I.LastErrorDetail],
        errorCount: OO[kO.I.ErrorCount],
        frameIndex: OO[kO.I.FrameIndex],
        tickIndex: OO[kO.I.TickIndex],
        renderPending: OO[kO.I.RenderPending],
        firstView: OO[kO.I.FirstView],
        chunksCancelled: OO[kO.I.ChunksCancelled]
      }
    }
  },
  7262: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO,
      i: () => LO
    });
    var kO = EO(7266);

    function LO(OO) {
      return "none" !== OO
    }

    function zO(OO, yO) {
      if (!OO) return "none";
      switch (yO) {
        case kO.bb.Drawn:
          return "drawn";
        case kO.bb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function nO(OO) {
      return "drawn" === OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);