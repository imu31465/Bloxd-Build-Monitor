export const id = 122;
export const ids = [122, 123];
export const modules = {
  7546: (DD, JD, FD) => {
    FD.d(JD, {
      $: () => jD,
      $b: () => bD,
      A: () => cD,
      Bb: () => OD,
      D: () => ID,
      E: () => xD,
      F: () => dD,
      Fb: () => PD,
      Ib: () => oD,
      J: () => kD,
      Kb: () => MD,
      M: () => UD,
      Mb: () => RD,
      Q: () => nD,
      Qb: () => ND,
      Sb: () => GD,
      U: () => DJ,
      Wb: () => BD,
      Y: () => tD,
      Yb: () => TD,
      Z: () => eD,
      bb: () => zD,
      bc: () => aD,
      cc: () => lD,
      e: () => SD,
      eb: () => uD,
      ec: () => HD,
      gb: () => qD,
      h: () => LD,
      hb: () => pD,
      hc: () => gD,
      i: () => WD,
      ib: () => rD,
      k: () => fD,
      kb: () => hD,
      kc: () => vD,
      lc: () => ZD,
      n: () => wD,
      nc: () => VD,
      ob: () => iD,
      oc: () => QD,
      q: () => yD,
      qc: () => sD,
      rb: () => KD,
      tb: () => ED,
      tc: () => AD,
      u: () => CD,
      xb: () => mD,
      y: () => XD,
      zb: () => YD
    });
    const kD = 32,
      sD = 33.333333333333336,
      UD = {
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
      xD = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      dD = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      uD = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      pD = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      zD = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      jD = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      tD = 14,
      eD = {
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
      yD = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      hD = 8,
      rD = 1,
      GD = {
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
      BD = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      LD = 6,
      SD = 1,
      fD = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      nD = {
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
      qD = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      ID = {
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
      cD = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      CD = 4,
      ZD = 4,
      VD = 65535,
      bD = {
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
      TD = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      iD = 88,
      mD = 0,
      KD = 24,
      ED = 48,
      YD = 80,
      MD = {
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
      ND = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      aD = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      RD = {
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
      HD = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      oD = 65535,
      gD = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      vD = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      PD = 2,
      lD = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      OD = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      QD = {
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
      XD = {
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
      wD = {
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
      WD = 8,
      AD = {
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
      DJ = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7543: (DD, JD, FD) => {
    FD.d(JD, {
      $b: () => sD.f,
      Ad: () => GD,
      B: () => xD,
      Bc: () => sD.l,
      Be: () => yD,
      Cb: () => vD,
      Cd: () => zJ,
      D: () => mD,
      Dc: () => BD,
      Ec: () => UJ,
      F: () => rJ,
      Fc: () => kD.ob,
      Fd: () => RD,
      Gb: () => JJ,
      Gd: () => oD,
      Hc: () => kD.rb,
      Id: () => aD,
      J: () => WD,
      Jb: () => wD,
      Jc: () => kD.tb,
      Kb: () => kD.Y,
      Kc: () => kD.xb,
      Ld: () => PD,
      N: () => kD.n,
      Nc: () => kD.zb,
      O: () => pD,
      Ob: () => FJ,
      Oc: () => kD.Ib,
      Pb: () => sJ,
      Q: () => kD.q,
      Qc: () => GJ,
      Sb: () => kD.Z,
      Sd: () => gD,
      Tc: () => eJ,
      U: () => DJ,
      Vd: () => OD,
      Wb: () => tJ,
      Wc: () => xJ,
      Y: () => kD.u,
      Yc: () => kD.Kb,
      Zc: () => kD.Mb,
      Zd: () => lD,
      _: () => XD,
      _b: () => kD.eb,
      bc: () => cD,
      bd: () => kD.Qb,
      be: () => pJ,
      c: () => kJ,
      cb: () => kD.D,
      d: () => rD,
      dd: () => AD,
      ec: () => ND,
      ed: () => kD.Yb,
      fb: () => kD.E,
      fc: () => TD,
      fd: () => kD.$b,
      fe: () => BJ,
      gd: () => kD.bc,
      h: () => hD,
      he: () => fD,
      i: () => jJ,
      ib: () => kD.F,
      jc: () => VD,
      kd: () => kD.ec,
      l: () => CD,
      ld: () => kD.hc,
      le: () => QD,
      mb: () => jD,
      mc: () => kD.gb,
      md: () => kD.kc,
      me: () => YD,
      nc: () => iD,
      od: () => tD,
      p: () => ID,
      pb: () => LD,
      pc: () => nD,
      pd: () => ZD,
      qb: () => kD.J,
      qe: () => ED,
      r: () => kD.i,
      sb: () => kD.M,
      sd: () => kD.lc,
      se: () => KD,
      tc: () => uJ,
      td: () => kD.nc,
      te: () => uD,
      v: () => hJ,
      vb: () => HD,
      vd: () => kD.qc,
      ve: () => MD,
      wb: () => dJ,
      wc: () => SD,
      wd: () => UD,
      xc: () => yJ,
      yb: () => zD,
      z: () => bD,
      zb: () => kD.Q,
      ze: () => LJ
    });
    var kD = FD(7546),
      sD = FD(4121);
    const UD = Math.round(1e3 / kD.qc),
      xD = 4,
      dD = 2;

    function uD() {
      return crypto.getRandomValues(new Uint32Array(dD))
    }
    const pD = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      zD = 16,
      jD = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      tD = 3,
      eD = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function yD(DD) {
      return (DD.nametagsHidden ? qD.NametagsHidden : 0) | (DD.crouchToggle ? qD.CrouchToggle : 0) | (DD.bhopDisabled ? qD.BhopDisabled : 0) | (DD.disableBobbing ? qD.DisableBobbing : 0) | (DD.ezTowering ? qD.EzTowering | qD.EzTowerJump : 0) | (DD.ezBridging ? qD.EzBridging : 0) | (DD.showChunkBorders ? qD.ShowChunkBorders : 0) | (DD.touchWalk ? qD.TouchWalk : 0) | (DD.edgeGuard ? qD.EdgeGuard : 0) | (DD.plainOthers ? qD.PlainOthers : 0)
    }
    const hD = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      rD = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      GD = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      BD = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      LD = 5,
      SD = 4294967295;

    function fD(DD) {
      const JD = {
        off: 0,
        lit: eD.CellLight,
        all: eD.CellLight | eD.CellLightUnlit
      } [DD.cellLight];
      return (DD.showFog ? eD.ShowFog : 0) | (DD.lighting ? eD.Lighting : 0) | (DD.chunkFade ? eD.ChunkFade : 0) | JD
    }
    const nD = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      qD = {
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
      ID = {
        Release: 1,
        KeepTouches: 2
      },
      cD = {
        Point: 1,
        Stamped: 2
      },
      CD = {
        Add: 1,
        Clear: 2
      },
      ZD = 1,
      VD = 8,
      bD = 16777215,
      TD = 4,
      iD = {
        Resume: 1
      },
      mD = {
        Held: 1
      };

    function KD(DD, JD) {
      return (DD | JD << 8) >>> 0
    }

    function ED(DD) {
      return 255 & DD
    }

    function YD(DD) {
      return DD >>> 8
    }

    function MD(DD) {
      return DD + 3 & -4
    }
    const ND = 16777216,
      aD = 20;
    const RD = 8,
      HD = 8,
      oD = 16777216,
      gD = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      vD = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      PD = 16,
      lD = {
        Lost: 0,
        Gone: 1
      },
      OD = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function QD(DD) {
      return DD === OD.WorldgenSeed || DD === OD.Generate
    }
    const XD = 4,
      wD = 99,
      WD = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      AD = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      DJ = {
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
      FJ = 12,
      kJ = 16,
      sJ = 4,
      UJ = 12,
      xJ = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      dJ = 4,
      uJ = 8,
      pJ = 8,
      zJ = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      jJ = {
        Crit: 1,
        HitSelf: 2
      },
      tJ = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      eJ = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      yJ = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      hJ = 12,
      rJ = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      GJ = 67108864;

    function BJ(DD) {
      for (const [JD, FD] of Object.entries(kD.n))
        if (FD === DD) return JD;
      return `Unknown${DD}`
    }

    function LJ(DD) {
      return {
        status: DD[kD.M.Status],
        lastError: DD[kD.M.LastError],
        lastErrorDetail: DD[kD.M.LastErrorDetail],
        errorCount: DD[kD.M.ErrorCount],
        frameIndex: DD[kD.M.FrameIndex],
        tickIndex: DD[kD.M.TickIndex],
        renderPending: DD[kD.M.RenderPending],
        firstView: DD[kD.M.FirstView],
        chunksCancelled: DD[kD.M.ChunksCancelled]
      }
    }
  },
  7537: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      e: () => UD,
      h: () => sD
    });
    var kD = FD(7543);

    function sD(DD) {
      return "none" !== DD
    }

    function UD(DD, JD) {
      if (!DD) return "none";
      switch (JD) {
        case kD.ib.Drawn:
          return "drawn";
        case kD.ib.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function xD(DD) {
      return "drawn" === DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);