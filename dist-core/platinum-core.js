var PlatinumCore = function(exports) {
  "use strict";
  const MORTALITY = {
    // q(x) мужчины, на 1000 живущих, возраст 0–100
    male: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      1.39,
      // 16
      1.75,
      // 17
      1.84,
      // 18
      1.84,
      // 19
      1.85,
      // 20
      1.87,
      // 21
      1.88,
      // 22
      1.88,
      // 23
      1.89,
      // 24
      1.91,
      // 25
      1.92,
      // 26
      1.93,
      // 27
      1.93,
      // 28
      1.94,
      // 29
      1.96,
      // 30
      1.97,
      // 31
      1.97,
      // 32
      1.98,
      // 33
      2,
      // 34
      2.11,
      // 35
      2.27,
      // 36
      2.44,
      // 37
      2.66,
      // 38
      2.89,
      // 39
      3.14,
      // 40
      3.39,
      // 41
      3.66,
      // 42
      3.97,
      // 43
      4.3,
      // 44
      4.69,
      // 45
      5.14,
      // 46
      5.72,
      // 47
      6.34,
      // 48
      7.03,
      // 49
      7.74,
      // 50
      8.46,
      // 51
      9.21,
      // 52
      10,
      // 53
      10.88,
      // 54
      11.88,
      // 55
      13.03,
      // 56
      14.35,
      // 57
      15.81,
      // 58
      17.41,
      // 59
      19.07,
      // 60
      20.83,
      // 61
      22.72,
      // 62
      24.8,
      // 63
      27.14,
      // 64
      29.8,
      // 65
      32.82,
      // 66
      36.22,
      // 67
      40.05,
      // 68
      44.33,
      // 69
      49.11,
      // 70
      54.27,
      // 71
      59.97,
      // 72
      66.27,
      // 73
      73.23,
      // 74
      80.92,
      // 75
      89.42,
      // 76
      98.82,
      // 77
      109.2,
      // 78
      120.67,
      // 79
      133.35,
      // 80
      147.36,
      // 81
      162.84,
      // 82
      179.95,
      // 83
      198.86,
      // 84
      219.76,
      // 85
      242.85,
      // 86
      268.37,
      // 87
      296.57,
      // 88
      327.73,
      // 89
      362.17,
      // 90
      400.22,
      // 91
      442.27,
      // 92
      488.74,
      // 93
      540.09,
      // 94
      596.84,
      // 95
      659.55,
      // 96
      728.85,
      // 97
      805.43,
      // 98
      890.06,
      // 99
      983.58
      // 100
    ],
    // q(x) женщины, на 1000 живущих, возраст 0–100
    female: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      1.06,
      // 16
      1.08,
      // 17
      0.98,
      // 18
      1.01,
      // 19
      1.02,
      // 20
      1.04,
      // 21
      1.06,
      // 22
      1.08,
      // 23
      1.1,
      // 24
      1.11,
      // 25
      1.13,
      // 26
      1.15,
      // 27
      1.17,
      // 28
      1.2,
      // 29
      1.24,
      // 30
      1.28,
      // 31
      1.33,
      // 32
      1.41,
      // 33
      1.48,
      // 34
      1.55,
      // 35
      1.66,
      // 36
      1.75,
      // 37
      1.85,
      // 38
      1.96,
      // 39
      2.06,
      // 40
      2.19,
      // 41
      2.34,
      // 42
      2.51,
      // 43
      2.7,
      // 44
      2.91,
      // 45
      3.14,
      // 46
      3.4,
      // 47
      3.68,
      // 48
      4,
      // 49
      4.33,
      // 50
      4.69,
      // 51
      5.06,
      // 52
      5.44,
      // 53
      5.86,
      // 54
      6.29,
      // 55
      6.8,
      // 56
      7.46,
      // 57
      8.21,
      // 58
      9.04,
      // 59
      9.93,
      // 60
      10.89,
      // 61
      11.9,
      // 62
      13.04,
      // 63
      14.32,
      // 64
      15.79,
      // 65
      17.5,
      // 66
      19.45,
      // 67
      21.76,
      // 68
      24.46,
      // 69
      27.66,
      // 70
      30.94,
      // 71
      34.61,
      // 72
      38.72,
      // 73
      43.32,
      // 74
      48.46,
      // 75
      54.21,
      // 76
      60.64,
      // 77
      67.84,
      // 78
      75.89,
      // 79
      84.9,
      // 80
      94.98,
      // 81
      106.25,
      // 82
      118.86,
      // 83
      132.97,
      // 84
      148.75,
      // 85
      166.4,
      // 86
      186.15,
      // 87
      208.24,
      // 88
      232.95,
      // 89
      260.6,
      // 90
      291.53,
      // 91
      326.13,
      // 92
      364.83,
      // 93
      408.13,
      // 94
      456.57,
      // 95
      510.76,
      // 96
      571.38,
      // 97
      639.19,
      // 98
      715.05,
      // 99
      799.91
      // 100
    ]
  };
  const CI_RATES = {
    // q_ci(x) мужчины, на 1000 живущих
    male: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      0.32,
      // 16
      0.32,
      // 17
      0.32,
      // 18
      0.32,
      // 19
      0.32,
      // 20
      0.35,
      // 21
      0.43,
      // 22
      0.43,
      // 23
      0.45,
      // 24
      0.45,
      // 25
      0.45,
      // 26
      0.42,
      // 27
      0.45,
      // 28
      0.45,
      // 29
      0.53,
      // 30
      0.66,
      // 31
      0.75,
      // 32
      0.91,
      // 33
      1.12,
      // 34
      1.29,
      // 35
      1.55,
      // 36
      1.86,
      // 37
      2.28,
      // 38
      2.77,
      // 39
      3.32,
      // 40
      3.75,
      // 41
      4.35,
      // 42
      4.58,
      // 43
      4.83,
      // 44
      5.27,
      // 45
      5.71,
      // 46
      6.14,
      // 47
      6.9,
      // 48
      7.72,
      // 49
      8.42,
      // 50
      9.31,
      // 51
      10.31,
      // 52
      11.57,
      // 53
      12.59,
      // 54
      13.7,
      // 55
      15.04,
      // 56
      16.58,
      // 57
      17.61,
      // 58
      18.56,
      // 59
      19.39,
      // 60
      23.17,
      // 61
      27.09,
      // 62
      28.81,
      // 63
      30.57,
      // 64
      32.41,
      // 65
      35.97,
      // 66
      39.92,
      // 67
      44.3,
      // 68
      49.16,
      // 69
      54.56,
      // 70
      60.55,
      // 71
      67.2,
      // 72
      74.58,
      // 73
      82.77,
      // 74
      91.86,
      // 75
      101.94,
      // 76
      113.13,
      // 77
      125.55,
      // 78
      139.33,
      // 79
      154.63,
      // 80
      171.61,
      // 81
      190.45,
      // 82
      211.36,
      // 83
      234.56,
      // 84
      260.31,
      // 85
      288.89,
      // 86
      320.6,
      // 87
      355.8,
      // 88
      394.86,
      // 89
      438.21,
      // 90
      486.32,
      // 91
      539.71,
      // 92
      598.96,
      // 93
      664.71,
      // 94
      737.68,
      // 95
      818.66,
      // 96
      908.53,
      // 97
      1008.27,
      // 98
      1118.96,
      // 99
      1241.8
      // 100
    ],
    // q_ci(x) женщины, на 1000 живущих
    female: [
      0,
      // 0
      0,
      // 1
      0,
      // 2
      0,
      // 3
      0,
      // 4
      0,
      // 5
      0,
      // 6
      0,
      // 7
      0,
      // 8
      0,
      // 9
      0,
      // 10
      0,
      // 11
      0,
      // 12
      0,
      // 13
      0,
      // 14
      0,
      // 15
      0.46,
      // 16
      0.46,
      // 17
      0.46,
      // 18
      0.46,
      // 19
      0.46,
      // 20
      0.48,
      // 21
      0.62,
      // 22
      0.68,
      // 23
      0.74,
      // 24
      0.83,
      // 25
      0.93,
      // 26
      0.99,
      // 27
      1.13,
      // 28
      1.22,
      // 29
      1.3,
      // 30
      1.41,
      // 31
      1.62,
      // 32
      1.73,
      // 33
      1.91,
      // 34
      2.1,
      // 35
      2.33,
      // 36
      2.55,
      // 37
      2.77,
      // 38
      2.97,
      // 39
      3.22,
      // 40
      3.5,
      // 41
      3.74,
      // 42
      3.86,
      // 43
      4.1,
      // 44
      4.42,
      // 45
      4.77,
      // 46
      5.12,
      // 47
      5.57,
      // 48
      5.99,
      // 49
      6.35,
      // 50
      6.6,
      // 51
      7.19,
      // 52
      7.69,
      // 53
      7.97,
      // 54
      8.32,
      // 55
      8.81,
      // 56
      9.27,
      // 57
      9.64,
      // 58
      10.39,
      // 59
      10.99,
      // 60
      12.83,
      // 61
      14.78,
      // 62
      15.79,
      // 63
      16.6,
      // 64
      17.5,
      // 65
      19.23,
      // 66
      21.13,
      // 67
      23.21,
      // 68
      25.5,
      // 69
      28.02,
      // 70
      30.78,
      // 71
      33.82,
      // 72
      37.16,
      // 73
      40.83,
      // 74
      44.86,
      // 75
      49.29,
      // 76
      54.15,
      // 77
      59.49,
      // 78
      65.36,
      // 79
      71.81,
      // 80
      78.89,
      // 81
      86.67,
      // 82
      95.22,
      // 83
      104.61,
      // 84
      114.93,
      // 85
      126.27,
      // 86
      138.73,
      // 87
      152.42,
      // 88
      167.46,
      // 89
      183.98,
      // 90
      202.13,
      // 91
      222.07,
      // 92
      243.98,
      // 93
      268.05,
      // 94
      294.49,
      // 95
      323.54,
      // 96
      355.46,
      // 97
      390.53,
      // 98
      429.06,
      // 99
      471.39
      // 100
    ]
  };
  const PRODUCT_CONFIG = {
    // ─── Общие параметры продукта ─────────────────────────────────────────────
    productName: "Pro Life Platinum",
    // Ограничения по возрасту и сроку
    maxAge: 100,
    // максимальный возраст в таблице смертности
    // ⚠️ ПРЕДЕЛЬНЫЙ ВОЗРАСТ — 75 (было 70; решение пользователя, 01.12.2026).
    //    Предел ВКЛЮЧИТЕЛЬНЫЙ: возраст + срок ≤ 75 в целых годах — так считает
    //    Excel, где таблица коммутаций обрывается ровно на «Предельном возрасте».
    //    Раньше стояло 69 при пределе 70, т.е. на год строже Excel.
    maxExitAge: 75,
    // максимальный возраст на конец договора (возраст + срок ≤ 75)
    minAge: 0,
    // минимальный возраст застрахованного (Platinum допускает с 0)
    minTerm: 1,
    // минимальный срок договора (лет)
    maxTerm: 20,
    // максимальный срок договора (лет)
    // Допустимые сроки договора (для Platinum — фиксированный набор)
    allowedTerms: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20],
    // ─── Актуарные параметры ──────────────────────────────────────────────────
    deathTiming: 2,
    // конец года
    l0: 1e6,
    // начальное число живущих
    // Главная ставка по сроку (используется при дисконтировании коммутаций
    // и расчёте аннуитета)
    interestRateByTerm: {
      1: 0.021,
      2: 0.025,
      3: 0.0315,
      4: 0.0349,
      5: 0.0369,
      6: 0.0381,
      7: 0.0389,
      8: 0.0395,
      9: 0.0398,
      10: 0.04,
      15: 0.042,
      20: 0.045
    },
    // Таблица брутто-ставки BP по сроку (главный тариф Platinum)
    bpTable: {
      1: 0.9794319294809012,
      2: 0.9518143961927424,
      3: 0.9111550846526528,
      4: 0.8717790983311025,
      5: 0.834287290507125,
      6: 0.7990332534048397,
      7: 0.7655680071501434,
      8: 0.7335066417784294,
      9: 0.7038039211533378,
      10: 0.6755641688257985,
      15: 0.5394910143334855,
      20: 0.41464285968458453
    },
    // ─── Финансовые параметры ─────────────────────────────────────────────────
    surrenderPenalty: 0.06,
    // G8 — штраф при расторжении (6%)
    bonusRate: 0,
    // Platinum: бонусы не применяются
    annuityExpense: 0,
    // Platinum: G9 = 0 для всех сроков
    // ─── Минимальные взносы по периодичности ─────────────────────────────────
    // (Platinum не задаёт жёстких минимумов в data/config.json)
    minPremium: {
      monthly: 0,
      quarterly: 0,
      semiannual: 0,
      annual: 0
    },
    // Platinum — продукт в долларах: минимальная премия $1000 (по курсу НБРК).
    minPremiumUsd: 1e3,
    // ─── Коэффициенты периодичности взносов ──────────────────────────────────
    frequencyAdjustment: {
      annual: 1,
      semiannual: 0.51,
      quarterly: 0.2575,
      monthly: 0.0875
    },
    // ─── Таблица расходных коэффициентов (по сроку n) ────────────────────────
    // G2 — аквизиция 1-го года
    // G3 — расходы по премиям 1-го года
    // G4 — расходы по премиям 2-го года
    // G5 — расходы по премиям 3-го года
    // G6 — расходы по премиям 4-го года и далее
    // G7 — расходы от страховой суммы
    // G8 — штраф при расторжении (surrender penalty)
    // G9 — расходы на аннуитетные выплаты
    // H4 — единовременная аквизиция (для t=1)
    expenseTable: {
      1: { G2: 7e-3, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      2: { G2: 0.013, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      3: { G2: 0.02, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      4: { G2: 0.025, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      5: { G2: 0.027, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      6: { G2: 0.029, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      7: { G2: 0.03, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      8: { G2: 0.025, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      9: { G2: 0.025, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      10: { G2: 0.025, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      15: { G2: 0.018, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 },
      20: { G2: 0.018, G3: 3e-3, G4: 0, G5: 0, G6: 0, G7: 0, G8: 0.06, G9: 0, H4: 0 }
    },
    // ─── Таблица коэффициентов выкупной суммы (single-pay) ───────────────────
    //
    // Источник: лист «Параметры»!AA4:AU15 эталонного Excel «Pro Life Platinum».
    // Excel-формула выкупной суммы для года k (при условии k < n):
    //     surrender(k) = premium × surrenderFactors[n][k-1]
    // В последний год (k = n) Excel возвращает актуарный резерв = SA.
    //
    // Это договорная (регуляторная) таблица гарантированной выкупной суммы,
    // не выводится напрямую из актуарных формул.
    //
    // surrenderFactors[term] = [factor for year 1, year 2, ..., year term]
    surrenderFactors: {
      1: [1.021],
      2: [1.005, 1.050625],
      3: [1.005, 1.041441, 1.097508005875],
      4: [1.005, 1.041691, 1.075890625, 1.14707957774436],
      5: [1.005, 1.041841, 1.076090625, 1.13107950806006, 1.19862787241089],
      6: [1.005, 1.041941, 1.07622395833333, 1.13124617472673, 1.18611265500764, 1.2515123691521],
      7: [1.005, 1.04201242857143, 1.07631919642857, 1.13136522234578, 1.1862555121505, 1.23985724090285, 1.30621968350341],
      8: [1.005, 1.042066, 1.076390625, 1.13145450806006, 1.18636265500764, 1.24023224090285, 1.29356999041679, 1.36331417201001],
      9: [1.005, 1.04210766666667, 1.07644618055556, 1.13152395250451, 1.18644598834097, 1.24052390756952, 1.29419499041679, 1.3520316291917, 1.42085028222247],
      10: [1.005, 1.042141, 1.076490625, 1.13157950806006, 1.18651265500764, 1.24075724090285, 1.29469499041679, 1.3525316291917, 1.40636238803353, 1.48024428491834],
      15: [1.005, 1.042241, 1.07662395833333, 1.13174617472673, 1.18671265500764, 1.24145724090285, 1.29619499041679, 1.3540316291917, 1.40792208803353, 1.46423897155487, 1.52573700836017, 1.5898179627113, 1.65659031714517, 1.72616711046527, 1.85359899132973],
      20: [1.005, 1.042291, 1.076690625, 1.13182950806006, 1.18681265500764, 1.24180724090285, 1.29694499041679, 1.3547816291917, 1.40870193803353, 1.46505001555487, 1.52658211620817, 1.59069856508892, 1.65750790482265, 1.7271232368252, 1.79966241277186, 1.88064722134659, 1.96527634630719, 2.05371378189101, 2.14613090207611, 2.41171402483741]
    },
    // ─── Тарифы дополнительных покрытий (райдеров) ───────────────────────────
    //
    // UI-разбивка (как в Saqtau Senim):
    //   group1 (radio, SA-linked): accidental_death, traffic_death
    //   group2 (radio, SA-linked): premium_waiver, disability_any_lumpsum, disability_accident_lumpsum
    //   group3 (checkbox, fixed-sum): trauma, trauma_extra, temporary_disability, hospitalization, critical_illness
    //
    riders: {
      accidental_death: {
        tariff: 1e-3,
        expenses: 0.25,
        acquisition: 0.4
      },
      traffic_death: {
        tariff: 336e-6,
        expenses: 0.25,
        acquisition: 0.4
      },
      premium_waiver: {
        type: "waiver"
      },
      disability_any_lumpsum: {
        tariff: 1392e-6,
        expenses: 0.25,
        acquisition: 0.4
      },
      disability_accident_lumpsum: {
        tariff: 47e-5,
        expenses: 0.25,
        acquisition: 0.4
      },
      trauma: {
        tariff: 3e-3,
        expenses: 0.05,
        acquisition: 0.25
      },
      trauma_extra: {
        tariff: 375e-5,
        expenses: 0.05,
        acquisition: 0.25
      },
      temporary_disability: {
        tariff: 2e-3,
        expenses: 0.05,
        acquisition: 0.25
      },
      hospitalization: {
        tariff: 75e-5,
        expenses: 0.05,
        acquisition: 0.25
      },
      critical_illness: {
        type: "ci"
      }
    }
  };
  function tailCumsum(arr) {
    const n = arr.length;
    const result = new Array(n).fill(0);
    result[n - 1] = arr[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      result[i] = result[i + 1] + arr[i];
    }
    return result;
  }
  class CommutationTable {
    /**
     * @param {number[]} qxPer1000  — q(x) на 1000 живущих, массив [0..maxAge]
     * @param {number}   interestRate
     * @param {number}   deathTiming  — 1 (середина года) | 2 (конец года)
     * @param {number}   l0           — начальное число живущих
     * @param {number}   maxAge
     * @param {number}   kMult        — мультипликатор для корректировки таблицы
     * @param {number}   lAdd         — аддитивная поправка
     */
    constructor(qxPer1000, interestRate, deathTiming = 2, l0 = 1e6, maxAge = 100, kMult = 1, lAdd = 0) {
      this.interestRate = interestRate;
      this.v = 1 / (1 + interestRate);
      this.maxAge = maxAge;
      const n = maxAge + 1;
      const adjQx = new Array(n);
      for (let x = 0; x < n; x++) {
        adjQx[x] = (qxPer1000[x] * kMult + lAdd) / 1e3;
      }
      adjQx[maxAge] = 1;
      const lx = new Array(n).fill(0);
      lx[0] = l0;
      for (let x = 1; x < n; x++) {
        lx[x] = lx[x - 1] * (1 - adjQx[x - 1]);
      }
      const Dx = lx.map((l, x) => l * Math.pow(this.v, x));
      const Nx = tailCumsum(Dx);
      const Sx = tailCumsum(Nx);
      const Cx = new Array(n).fill(0);
      for (let x = 0; x < n - 1; x++) {
        const deaths = lx[x] - lx[x + 1];
        if (deathTiming === 2) {
          Cx[x] = deaths * Math.pow(this.v, x + 1);
        } else {
          Cx[x] = deaths * Math.pow(this.v, x + 1) * Math.sqrt(1 + interestRate);
        }
      }
      Cx[n - 1] = lx[n - 1] >= 1 ? 1 : 0;
      const Mx = tailCumsum(Cx);
      const Rx = tailCumsum(Mx);
      this._Dx = Dx;
      this._Nx = Nx;
      this._Sx = Sx;
      this._Cx = Cx;
      this._Mx = Mx;
      this._Rx = Rx;
    }
    _get(arr, age) {
      if (age < 0 || age > this.maxAge) return 0;
      return arr[age];
    }
    Dx(age) {
      return this._get(this._Dx, age);
    }
    Nx(age) {
      return this._get(this._Nx, age);
    }
    Sx(age) {
      return this._get(this._Sx, age);
    }
    Cx(age) {
      return this._get(this._Cx, age);
    }
    Mx(age) {
      return this._get(this._Mx, age);
    }
    Rx(age) {
      return this._get(this._Rx, age);
    }
  }
  class CICommutationTable {
    /**
     * Таблица с двойным декрементом: смерть И критическое заболевание.
     * l(x) убывает от обоих рисков одновременно.
     *
     * @param {number[]} qxDeathPer1000  — смертность на 1000
     * @param {number[]} qxCIPer1000     — ставки КЗ на 1000
     */
    constructor(qxDeathPer1000, qxCIPer1000, interestRate, deathTiming = 2, l0 = 1e6, maxAge = 100) {
      this.interestRate = interestRate;
      this.v = 1 / (1 + interestRate);
      this.maxAge = maxAge;
      const n = maxAge + 1;
      let qd = qxDeathPer1000.map((q) => q / 1e3);
      let qc = qxCIPer1000.map((q) => q / 1e3);
      for (let x = 0; x < n; x++) {
        const total = qd[x] + qc[x];
        if (total > 1) {
          const safe = total > 0 ? total : 1;
          qd[x] = qd[x] / safe;
          qc[x] = qc[x] / safe;
        }
      }
      const lx = new Array(n).fill(0);
      lx[0] = l0;
      for (let x = 1; x < n; x++) {
        lx[x] = Math.max(lx[x - 1] * (1 - qd[x - 1] - qc[x - 1]), 0);
      }
      const Dx = lx.map((l, x) => l * Math.pow(this.v, x));
      const Nx = tailCumsum(Dx);
      const Sx = tailCumsum(Nx);
      const Cx = new Array(n).fill(0);
      for (let x = 0; x < n - 1; x++) {
        const exits = lx[x] - lx[x + 1];
        if (deathTiming === 2) {
          Cx[x] = exits * Math.pow(this.v, x + 1);
        } else {
          Cx[x] = exits * Math.pow(this.v, x + 1) * Math.sqrt(1 + interestRate);
        }
      }
      const Mx = tailCumsum(Cx);
      const Rx = tailCumsum(Mx);
      const AGx = Dx.map((d, x) => d * qc[x]);
      const NxQ = tailCumsum(AGx);
      this._Dx = Dx;
      this._Nx = Nx;
      this._Sx = Sx;
      this._Cx = Cx;
      this._Mx = Mx;
      this._Rx = Rx;
      this._AGx = AGx;
      this._NxQ = NxQ;
    }
    _get(arr, age) {
      if (age < 0 || age > this.maxAge) return 0;
      return arr[age];
    }
    Dx(age) {
      return this._get(this._Dx, age);
    }
    Nx(age) {
      return this._get(this._Nx, age);
    }
    Sx(age) {
      return this._get(this._Sx, age);
    }
    Cx(age) {
      return this._get(this._Cx, age);
    }
    Mx(age) {
      return this._get(this._Mx, age);
    }
    Rx(age) {
      return this._get(this._Rx, age);
    }
    NxQ(age) {
      return this._get(this._NxQ, age);
    }
  }
  class ActuarialEngine {
    /**
     * Актуарный движок: создаёт и кэширует коммутационные таблицы.
     * Таблицы строятся один раз и переиспользуются.
     *
     * Pro Life Platinum: ставка доходности зависит от срока договора n.
     */
    constructor(config = PRODUCT_CONFIG) {
      this.interestRateByTerm = config.interestRateByTerm;
      this.deathTiming = config.deathTiming;
      this.maxAge = config.maxAge;
      this.l0 = config.l0;
      this._commTables = /* @__PURE__ */ new Map();
      this._ciTables = /* @__PURE__ */ new Map();
    }
    /**
     * Возвращает ключ срока в interestRateByTerm с тем же поведением, что и
     * Python-аналог: для term ≤ min — берём min; для term ≥ k — последний
     * подходящий ключ; иначе ближайший меньший.
     */
    _resolveTermKey(term) {
      const keys = Object.keys(this.interestRateByTerm).map(Number).sort((a, b) => a - b);
      if (!keys.length) return null;
      const t = Math.round(term);
      if (t <= keys[0]) return keys[0];
      let chosen = keys[0];
      for (const k of keys) {
        if (t >= k) chosen = k;
      }
      return chosen;
    }
    /**
     * Выбор технической ставки доходности.
     * Platinum: ставка из interestRateByTerm[n].
     *
     * Сигнатура совместима с Saqtau-стилем: первый аргумент — frequency
     * (игнорируется), второй — срок договора.
     */
    getInterestRate(frequency = null, term = null) {
      const key = this._resolveTermKey(term ?? 1);
      return this.interestRateByTerm[key];
    }
    /**
     * Получить (или построить) коммутационную таблицу для заданного пола и ставки.
     * @param {'male'|'female'} gender
     * @param {number} kMult — мультипликатор (по умолчанию 1.0)
     * @param {number} lAdd  — аддитивная поправка (по умолчанию 0.0)
     * @param {number} rate  — ставка доходности
     */
    getCommutationTable(gender, kMult = 1, lAdd = 0, rate) {
      if (rate === void 0) {
        rate = this.getInterestRate(null, 1);
      }
      const key = `${gender}_${rate}_${kMult}_${lAdd}`;
      if (!this._commTables.has(key)) {
        const qx = gender === "male" ? MORTALITY.male : MORTALITY.female;
        this._commTables.set(key, new CommutationTable(
          qx,
          rate,
          this.deathTiming,
          this.l0,
          this.maxAge,
          kMult,
          lAdd
        ));
      }
      return this._commTables.get(key);
    }
    /**
     * Получить (или построить) CI double-decrement таблицу.
     * @param {'male'|'female'} gender
     * @param {number} rate — ставка доходности
     */
    getCITable(gender, rate) {
      if (rate === void 0) {
        rate = this.getInterestRate(null, 1);
      }
      const key = `${gender}_${rate}`;
      if (!this._ciTables.has(key)) {
        const qxDeath = gender === "male" ? MORTALITY.male : MORTALITY.female;
        const qxCI = gender === "male" ? CI_RATES.male : CI_RATES.female;
        this._ciTables.set(key, new CICommutationTable(
          qxDeath,
          qxCI,
          rate,
          this.deathTiming,
          this.l0,
          this.maxAge
        ));
      }
      return this._ciTables.get(key);
    }
    /**
     * Вернуть массив q_ci(x) на 1000 живущих для заданного пола.
     * @param {'male'|'female'} gender
     */
    getCIRatesPer1000(gender) {
      return gender === "male" ? CI_RATES.male : CI_RATES.female;
    }
  }
  function roundHalfUp(value, decimals = 0) {
    const factor = Math.pow(10, decimals);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }
  let _referenceDate = null;
  function setReferenceDate(value) {
    _referenceDate = value ? new Date(value) : null;
  }
  function referenceDate() {
    return _referenceDate ? new Date(_referenceDate) : /* @__PURE__ */ new Date();
  }
  class PolicyCalculator {
    constructor(engine, config = PRODUCT_CONFIG) {
      this.engine = engine;
      this.config = config;
      this.expenseTable = config.expenseTable;
      this.bpTable = config.bpTable;
      this.freqAdj = config.frequencyAdjustment;
      this.surrenderPenalty = config.surrenderPenalty;
      this.annuityExpense = config.annuityExpense ?? 0;
    }
    // ─── Утилиты ────────────────────────────────────────────────────────────────
    /** ⚠️ Дата берётся из referenceDate(), а не из `new Date()` напрямую —
     *  см. пояснение у setReferenceDate выше. По умолчанию это одно и то же. */
    static calculateAge(dob, ref = referenceDate()) {
      const [y, m, d] = dob.split("-").map(Number);
      let age = ref.getFullYear() - y;
      if (ref.getMonth() + 1 < m || ref.getMonth() + 1 === m && ref.getDate() < d) {
        age -= 1;
      }
      return age;
    }
    _freqFactor(frequency) {
      return frequency === "single" ? 1 : this.freqAdj[frequency] ?? 1;
    }
    _resolveTermKey(table, term) {
      const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
      if (!keys.length) return null;
      const t = Math.round(term);
      if (t <= keys[0]) return keys[0];
      let chosen = keys[0];
      for (const k of keys) {
        if (t >= k) chosen = k;
      }
      return chosen;
    }
    _getBPRate(n) {
      const key = this._resolveTermKey(this.bpTable, n);
      return this.bpTable[key];
    }
    /**
     * Расходные коэффициенты по сроку n (Platinum: G2..G9, H4).
     */
    _getExpenses(n) {
      const key = this._resolveTermKey(this.expenseTable, n);
      const e = this.expenseTable[key];
      return {
        G2: e.G2 ?? 0,
        G3: e.G3 ?? 0,
        G4: e.G4 ?? 0,
        G5: e.G5 ?? 0,
        G6: e.G6 ?? 0,
        G7: e.G7 ?? 0,
        G8: e.G8 ?? this.surrenderPenalty,
        G9: e.G9 ?? 0,
        H4: e.H4 ?? 0
      };
    }
    _getRate(frequency, term) {
      return this.engine.getInterestRate(frequency, term);
    }
    // ─── Актуарные значения ──────────────────────────────────────────────────────
    _actuarialValues(comm, x, n, t) {
      const Dx = comm.Dx(x);
      const Dx1 = comm.Dx(x + 1);
      const Dx2 = comm.Dx(x + 2);
      const Dx3 = comm.Dx(x + 3);
      const Dxn = comm.Dx(x + n);
      const Mx = comm.Mx(x);
      const Mxn = comm.Mx(x + n);
      const Nx = comm.Nx(x);
      const Nx3 = comm.Nx(x + 3);
      const Nxn = comm.Nx(x + n);
      const Nxt = comm.Nx(x + t);
      const Ax_n = Dx > 0 ? (Mx - Mxn + Dxn) / Dx : 0;
      const ax_n = Dx > 0 ? (Nx - Nxn) / Dx : 0;
      const ax_t = Dx > 0 ? (Nx - Nxt) / Dx : 0;
      const NP = ax_t > 0 ? Ax_n / ax_t : 0;
      return {
        Dx,
        Dx1,
        Dx2,
        Dx3,
        Dxn,
        Mx,
        Mxn,
        Nx,
        Nx3,
        Nxn,
        Nxt,
        Ax_n,
        ax_n,
        ax_t,
        NP
      };
    }
    // ─── Брутто-ставка (Platinum: lookup по таблице) ────────────────────────────
    calcGrossPremiumRate(x, n, t, gender, frequency, kMult = 1, lAdd = 0) {
      const rate = this._getRate(frequency, n);
      const comm = this.engine.getCommutationTable(gender, kMult, lAdd, rate);
      const vals = this._actuarialValues(comm, x, n, t);
      const expenses = this._getExpenses(n);
      const BP = this._getBPRate(n);
      const { Ax_n, ax_n, ax_t, Dx, Dx1, Dx2, Nx3, Nxn } = vals;
      const denomFormula = ax_t - (expenses.G2 + expenses.G3 + expenses.G4 * (Dx > 0 ? Dx1 / Dx : 0) + expenses.G5 * (Dx > 0 ? Dx2 / Dx : 0) + expenses.G6 * (Dx > 0 ? (Nx3 - Nxn) / Dx : 0));
      const BP_formula = denomFormula > 0 ? (Ax_n + expenses.G7 * ax_n) / denomFormula : 0;
      return { ...vals, ...expenses, BP, BP_formula, NP: vals.NP, interestRate: rate };
    }
    // ─── Расчёт премии по заданной СС ────────────────────────────────────────────
    calculatePremium(dob, gender, term, frequency, sumAssured, kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, frequency, kMult, lAdd);
      const { BP, NP, interestRate } = vals;
      const freqFactor = this._freqFactor(frequency);
      const annualPremium = roundHalfUp(BP * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(BP * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        sumAssured,
        interestRate,
        BP_rate: BP,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    // ─── Расчёт СС по заданной премии ────────────────────────────────────────────
    calculateSumAssured(dob, gender, term, frequency, premium, kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, frequency, kMult, lAdd);
      const { BP, NP, interestRate } = vals;
      const freqFactor = this._freqFactor(frequency);
      let sumAssured;
      if (frequency === "single") {
        sumAssured = BP > 0 ? premium / BP : 0;
      } else {
        sumAssured = BP > 0 ? premium / (BP * freqFactor) : 0;
      }
      sumAssured = Math.round(sumAssured * 100) / 100;
      const annualPremium = roundHalfUp(BP * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(BP * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        sumAssured,
        interestRate,
        BP_rate: BP,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    // ─── Обратный расчёт с учётом райдеров (3-фазный солвер) ─────────────────────
    calculateSumAssuredWithRiders(dob, gender, term, frequency, totalPremium, ridersCalc, saLinkedKeys, fixedRiders, hasWaiver = false, kMult = 1, lAdd = 0) {
      if (!totalPremium || !term) {
        return this.calculateSumAssured(dob, gender, term, frequency, 0, kMult, lAdd);
      }
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const vals = this.calcGrossPremiumRate(x, term, t, gender, frequency, kMult, lAdd);
      const { BP: bpRate, NP, interestRate } = vals;
      if (!bpRate) {
        return this.calculateSumAssured(dob, gender, term, frequency, 0, kMult, lAdd);
      }
      const freqFactor = this._freqFactor(frequency);
      let saLinkedTariffSum = 0;
      for (const rk of saLinkedKeys) {
        saLinkedTariffSum += this._getSimpleRiderGrossTariff(rk);
      }
      const j6 = (() => {
        var _a;
        const rcDis = ((_a = this.config.riders) == null ? void 0 : _a.disability_accident_lumpsum) ?? {};
        const bt = rcDis.tariff ?? 0;
        return roundHalfUp(bt * (1 + (rcDis.expenses ?? 0)) / (1 - (rcDis.acquisition ?? 0)), 4);
      })();
      const waiverActive = hasWaiver && frequency !== "single" && t > 1 && term > 1;
      let fixedTotal = 0;
      for (const [rk, rs] of fixedRiders) {
        const riderSum = parseFloat(rs);
        if (riderSum > 0) {
          if (rk === "critical_illness") {
            const r = ridersCalc.calculateCIRider(x, term, t, gender, riderSum, frequency);
            fixedTotal += r.riderPremium;
          } else {
            const r = ridersCalc.calculateSimpleRider(rk, riderSum, term, frequency);
            fixedTotal += r.riderPremium;
          }
        }
      }
      const waiverPremium = (sa) => {
        if (!waiverActive) return 0;
        const annualPayment = roundHalfUp(bpRate * sa);
        let rSum = 0;
        for (let k = 0; k < term - 1; k++) {
          const remaining = term - 1 - k;
          rSum += roundHalfUp(remaining * annualPayment * j6);
        }
        return roundHalfUp(rSum / (term - 1) * freqFactor);
      };
      const tpSmooth = (sa) => {
        const main = frequency === "single" ? bpRate * sa : bpRate * sa * freqFactor;
        let linked = 0;
        for (const rk of saLinkedKeys) {
          if (rk === "premium_waiver") continue;
          linked += ridersCalc.calculateSimpleRider(rk, sa, term, frequency).riderPremium;
        }
        return main + linked + fixedTotal + waiverPremium(sa);
      };
      const tpRound = (sa) => {
        const sac = roundHalfUp(sa);
        const main = frequency === "single" ? roundHalfUp(bpRate * sac) : roundHalfUp(bpRate * sac * freqFactor);
        let linked = 0;
        for (const rk of saLinkedKeys) {
          if (rk === "premium_waiver") continue;
          linked += ridersCalc.calculateSimpleRider(rk, sac, term, frequency).riderPremium;
        }
        return main + linked + fixedTotal + waiverPremium(sac);
      };
      let saEst = frequency === "single" ? totalPremium / bpRate * 2 : totalPremium / (bpRate * freqFactor) * 2;
      let saLo = 0, saHi = saEst;
      while (tpSmooth(saHi) < totalPremium) {
        saHi *= 2;
        if (saHi > 1e15) break;
      }
      for (let iter = 0; iter < 300; iter++) {
        const mid = (saLo + saHi) / 2;
        if (tpSmooth(mid) < totalPremium) saLo = mid;
        else saHi = mid;
        if (saHi - saLo < 1e-6) break;
      }
      const saSmooth = (saLo + saHi) / 2;
      const pwMult = waiverActive ? j6 * term / 2 : 0;
      const totalRate = waiverActive ? (bpRate * (1 + pwMult) + saLinkedTariffSum) * freqFactor : (bpRate + saLinkedTariffSum) * (frequency === "single" ? 1 : freqFactor);
      const saCont = totalRate > 0 ? (totalPremium - fixedTotal) / totalRate : saSmooth;
      let bestSA = saSmooth;
      let bestDiff = Math.abs(tpRound(saSmooth) - totalPremium);
      const candidates = [];
      for (let off = -5; off <= 5; off++) candidates.push(Math.round(saSmooth) + off);
      for (const d of [-0.5, -0.25, -0.1, -0.01, 0, 0.01, 0.1, 0.25, 0.5]) candidates.push(saSmooth + d);
      candidates.push(saCont);
      for (let off = -5; off <= 5; off++) candidates.push(Math.round(saCont) + off);
      for (const d of [-0.5, -0.25, -0.1, -0.01, 0, 0.01, 0.1, 0.25, 0.5]) candidates.push(saCont + d);
      for (const sa of candidates) {
        if (sa <= 0) continue;
        const diff = Math.abs(tpRound(sa) - totalPremium);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestSA = sa;
        }
      }
      const sumAssured = Math.round(bestSA * 100) / 100;
      const annualPremium = roundHalfUp(bpRate * sumAssured);
      const grossPremium = frequency === "single" ? annualPremium : roundHalfUp(bpRate * sumAssured * freqFactor);
      return {
        age: x,
        term,
        paymentTerm: t,
        gender,
        frequency,
        sumAssured,
        interestRate,
        BP_rate: bpRate,
        NP_rate: NP,
        annualPremium,
        grossPremium,
        netPremium: NP * sumAssured,
        freqFactor,
        actuarial: vals
      };
    }
    _getSimpleRiderGrossTariff(riderKey) {
      var _a;
      const rc = ((_a = this.config.riders) == null ? void 0 : _a[riderKey]) ?? {};
      if (rc.type) return 0;
      const bt = rc.tariff ?? 0;
      return roundHalfUp(bt * (1 + (rc.expenses ?? 0)) / (1 - (rc.acquisition ?? 0)), 4);
    }
    // ─── Таблица резервов (Platinum) ─────────────────────────────────────────────
    /**
     * Возвращает массив коэффициентов выкупной суммы для заданного срока.
     * Берётся из config.surrenderFactors[term]. Для несуществующего ключа —
     * fallback к ближайшему доступному (как в _resolveTermKey).
     */
    _getSurrenderFactors(term) {
      const tbl = this.config.surrenderFactors;
      if (!tbl) return null;
      const key = this._resolveTermKey(tbl, term);
      return tbl[key] ?? null;
    }
    calculateReserves(dob, gender, term, frequency, sumAssured, kMult = 1, lAdd = 0) {
      const x = PolicyCalculator.calculateAge(dob);
      const t = frequency === "single" ? 1 : term;
      const rate = this._getRate(frequency, term);
      const comm = this.engine.getCommutationTable(gender, kMult, lAdd, rate);
      const expenses = this._getExpenses(term);
      const BP = this._getBPRate(term);
      const Dxn = comm.Dx(x + term);
      const Mxn = comm.Mx(x + term);
      const Nxn = comm.Nx(x + term);
      const Nxt = comm.Nx(x + t);
      const Nx3 = comm.Nx(x + 3);
      const Dx_2 = comm.Dx(x + 2);
      const surrFactors = frequency === "single" ? this._getSurrenderFactors(term) : null;
      const premium = BP * sumAssured;
      const reserves = [];
      for (let k = 1; k <= term; k++) {
        const xk = x + k;
        const Dxk = comm.Dx(xk);
        if (Dxk === 0) {
          reserves.push({
            year: k,
            age: xk,
            reserveRate: 0,
            surrenderRate: 0,
            reserve: 0,
            surrender: 0,
            reducedSA: 0
          });
          continue;
        }
        const Mxk = comm.Mx(xk);
        const Nxk = comm.Nx(xk);
        const Ax_n_k = (Mxk - Mxn + Dxn) / Dxk;
        const ax_n_k = (Nxk - Nxn) / Dxk;
        const ax_t_k = k < t ? (Nxk - Nxt) / Dxk : 0;
        let alpha_k;
        if (t === 1) {
          alpha_k = 0;
        } else if (k === 1) {
          alpha_k = expenses.G4 + expenses.G5 * (Dx_2 / Dxk) + expenses.G6 * ((Nx3 - Nxn) / Dxk);
        } else if (k === 2) {
          alpha_k = expenses.G5 + expenses.G6 * ((Nx3 - Nxn) / Dxk);
        } else {
          alpha_k = expenses.G6 * ((Nxk - Nxn) / Dxk);
        }
        const reserveRate = Ax_n_k + expenses.G7 * ax_n_k + BP * (alpha_k - ax_t_k);
        const surrenderRate = reserveRate - (1 - reserveRate) * expenses.G8;
        const reserve = reserveRate * sumAssured;
        let surrender;
        if (surrFactors && k < term) {
          const factor = surrFactors[k - 1];
          surrender = factor !== void 0 ? factor * premium : Math.max(surrenderRate * sumAssured, 0);
        } else if (k === term) {
          surrender = sumAssured;
        } else {
          surrender = Math.max(surrenderRate * sumAssured, 0);
        }
        const reducedSA = Ax_n_k > 0 ? roundHalfUp(surrender / Ax_n_k) : 0;
        reserves.push({
          year: k,
          age: xk,
          Ax_n_k,
          ax_n_k,
          ax_t_k,
          alpha_k,
          reserveRate,
          surrenderRate,
          reserve: Math.round(reserve * 100) / 100,
          surrender: Math.round(surrender * 100) / 100,
          reducedSA
        });
      }
      return reserves;
    }
    // ─── Аннуитет ─────────────────────────────────────────────────────────────────
    calculateAnnuity(x, n, sumAssured, annuityFrequency = "annual", annuityTerm = 0, guaranteedPeriod = 0, gender = "male", frequency = "annual", term = n, kMult = 1, lAdd = 0) {
      if (annuityTerm <= 0) {
        return {
          annuityPayment: 0,
          annuityFactor: 0,
          annuityFrequency,
          annuityTerm,
          guaranteedPeriod
        };
      }
      const i = this._getRate(frequency, term);
      const freqMap = { annual: 1, semiannual: 2, quarterly: 4, monthly: 12 };
      const m = freqMap[annuityFrequency] ?? 1;
      const d_m = Math.pow(1 + i, 1 / m) - 1;
      const v_m = d_m > -1 ? 1 / (1 + d_m) : 0;
      const comm = this.engine.getCommutationTable(gender, kMult, lAdd, i);
      const Dxn = comm.Dx(x + n);
      if (Dxn === 0 || d_m <= 0) {
        return {
          annuityPayment: 0,
          annuityFactor: 0,
          annuityFrequency,
          annuityTerm,
          guaranteedPeriod
        };
      }
      const gp = guaranteedPeriod;
      const nAnn = annuityTerm;
      const guaranteedPart = gp > 0 ? (1 - Math.pow(v_m, gp * m)) / (v_m * d_m) : 0;
      const Nxn_gp = comm.Nx(x + n + gp);
      const Nxn_ann = comm.Nx(x + n + nAnn);
      const Dxn_ann = comm.Dx(x + n + nAnn);
      const lifePart = m * ((Nxn_gp - Nxn_ann) / Dxn - (m - 1) / (2 * m) * (1 - Dxn_ann / Dxn));
      const expenses = this._getExpenses(n);
      const G9 = expenses.G9 ?? this.annuityExpense;
      const addExpense = nAnn === 1 && m === 1 ? 0 : G9;
      const aFactor = (guaranteedPart + lifePart) * (1 + addExpense);
      const annuityPayment = aFactor > 0 ? roundHalfUp(sumAssured / aFactor) : 0;
      return {
        annuityPayment,
        annuityFactor: aFactor,
        annuityFrequency,
        annuityTerm,
        guaranteedPeriod,
        guaranteedPart,
        lifePart,
        annuityExpense: addExpense
      };
    }
    // ─── Полный расчёт ────────────────────────────────────────────────────────────
    fullCalculation(params, ridersCalc = null) {
      const {
        dob,
        gender,
        term,
        frequency,
        mode = "sa_to_premium",
        annuityFrequency = "annual",
        annuityTerm = 0,
        guaranteedPeriod = 0,
        saLinkedKeys = [],
        fixedRiders = [],
        hasWaiver = false,
        kMult = 1,
        lAdd = 0
      } = params;
      let result, sumAssured;
      if (mode === "sa_to_premium") {
        result = this.calculatePremium(
          dob,
          gender,
          term,
          frequency,
          params.sumAssured,
          kMult,
          lAdd
        );
        sumAssured = params.sumAssured;
      } else {
        if (ridersCalc && (saLinkedKeys.length > 0 || fixedRiders.length > 0 || hasWaiver)) {
          result = this.calculateSumAssuredWithRiders(
            dob,
            gender,
            term,
            frequency,
            params.premium,
            ridersCalc,
            saLinkedKeys,
            fixedRiders,
            hasWaiver,
            kMult,
            lAdd
          );
        } else {
          result = this.calculateSumAssured(
            dob,
            gender,
            term,
            frequency,
            params.premium,
            kMult,
            lAdd
          );
        }
        sumAssured = result.sumAssured;
      }
      const reserves = this.calculateReserves(
        dob,
        gender,
        term,
        frequency,
        sumAssured,
        kMult,
        lAdd
      );
      const x = PolicyCalculator.calculateAge(dob);
      const annuity = this.calculateAnnuity(
        x,
        term,
        sumAssured,
        annuityFrequency,
        annuityTerm,
        guaranteedPeriod,
        gender,
        frequency,
        term,
        kMult,
        lAdd
      );
      return { ...result, reserves, annuity, annuityPayment: annuity.annuityPayment };
    }
  }
  class RidersCalculator {
    constructor(engine, config = PRODUCT_CONFIG) {
      this.engine = engine;
      this.config = config;
      this.ridersConfig = config.riders ?? {};
      this.freqAdj = config.frequencyAdjustment;
      this.expenseTable = config.expenseTable;
      this.surrenderPenalty = config.surrenderPenalty;
    }
    _freqFactor(frequency) {
      return frequency === "single" ? 1 : this.freqAdj[frequency] ?? 1;
    }
    _resolveTermKey(table, term) {
      const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
      if (!keys.length) return null;
      const t = Math.round(term);
      if (t <= keys[0]) return keys[0];
      let chosen = keys[0];
      for (const k of keys) {
        if (t >= k) chosen = k;
      }
      return chosen;
    }
    /**
     * Расходные коэффициенты Platinum (G2..G9) по сроку n.
     * Используется в актуарном расчёте CI-райдера.
     */
    _getExpenses(n) {
      const key = this._resolveTermKey(this.expenseTable, n);
      const e = this.expenseTable[key];
      return {
        G2: e.G2 ?? 0,
        G3: e.G3 ?? 0,
        G4: e.G4 ?? 0,
        G5: e.G5 ?? 0,
        G6: e.G6 ?? 0,
        G7: e.G7 ?? 0
      };
    }
    // ─── Простой доп (SA-linked или fixed-sum) ────────────────────────────────
    calculateSimpleRider(riderName, riderSum, term, frequency, kMult = 1, lAdd = 0) {
      const rc = this.ridersConfig[riderName] ?? {};
      const baseTariff = rc.tariff ?? 0;
      const expenseRate = rc.expenses ?? 0;
      const acquisition = rc.acquisition ?? 0;
      const grossTariff = roundHalfUp(
        (baseTariff * kMult + lAdd) * (1 + expenseRate) / (1 - acquisition),
        4
      );
      const freqFactor = this._freqFactor(frequency);
      const annualPremium = grossTariff * riderSum;
      const riderPremium = frequency === "single" ? roundHalfUp(annualPremium * term) : roundHalfUp(annualPremium * freqFactor);
      return {
        riderName,
        baseTariff,
        grossTariff,
        riderSum,
        annualPremium: Math.round(annualPremium * 100) / 100,
        riderPremium,
        frequency
      };
    }
    // ─── Освобождение от уплаты взносов (premium waiver) ───────────────────────
    /**
     * Премия за освобождение от уплаты взносов при инвалидности от НС.
     *
     *   J6 = ROUND(disability.tariff × (1+exp) / (1−acq), 4)
     *   P[k] = ROUND(BP_main × SA, 0)        для k = 0..n-1
     *   Q[k] = SUM(P[k+1] .. P[n-1])
     *   R[k] = ROUND(Q[k] × J6, 0)
     *   waiver_premium = ROUND( SUM(R) / (n-1) × freqFactor, 0 )
     *
     * При frequency='single' или t≤1 — премия 0.
     */
    calculateWaiverRider(x, n, t, gender, sumAssured, BPMain, frequency, kMult = 1, lAdd = 0) {
      if (frequency === "single" || t <= 1 || n <= 1) {
        return {
          riderName: "premium_waiver",
          riderPremium: 0,
          annualPremium: 0,
          grossTariffDis: 0,
          frequency
        };
      }
      const rcDis = this.ridersConfig.disability_accident_lumpsum ?? {};
      const j6 = roundHalfUp(
        (rcDis.tariff * kMult + lAdd) * (1 + (rcDis.expenses ?? 0)) / (1 - (rcDis.acquisition ?? 0)),
        4
      );
      const annualPayment = roundHalfUp(BPMain * sumAssured);
      let rSum = 0;
      for (let k = 0; k < n - 1; k++) {
        const remaining = n - 1 - k;
        const qk = remaining * annualPayment;
        rSum += roundHalfUp(qk * j6);
      }
      const freqFactor = this._freqFactor(frequency);
      const riderPremium = roundHalfUp(rSum / (n - 1) * freqFactor);
      const annualPremium = Math.round(rSum / (n - 1) * 100) / 100;
      return {
        riderName: "premium_waiver",
        grossTariffDis: j6,
        annualPayment,
        riderPremium,
        annualPremium,
        frequency
      };
    }
    // ─── Критические заболевания (CI, double-decrement) ───────────────────────
    /**
     * Премия по CI.
     *
     *   A_ci  = Σ_{k=0..n-1} D_ci(x+k)/D_ci(x) × q_ci(x+k)
     *   ax_n  = (N_ci(x) − N_ci(x+n)) / D_ci(x)
     *   ax_t  = (N_ci(x) − N_ci(x+t)) / D_ci(x)
     *   BP_ci = ROUND( (A_ci + G7·ax_n) /
     *                  (ax_t − (G2 + G3 + G4·D(x+1)/D(x) + G5·D(x+2)/D(x)
     *                          + G6·(N(x+3)−N(x+n))/D(x))), 4 )
     *
     * (Расходная база совпадает с основной формулой Platinum — лист «Расчет»!G7.)
     */
    calculateCIRider(x, n, t, gender, ciSum, frequency, kMult = 1, lAdd = 0) {
      const rate = this.engine.getInterestRate(frequency, n);
      const ciTable = this.engine.getCITable(gender, rate);
      const { G2, G3, G4, G5, G6, G7 } = this._getExpenses(n);
      const Dx_ci = ciTable.Dx(x);
      if (Dx_ci === 0) {
        return {
          riderName: "critical_illness",
          riderPremium: 0,
          annualPremium: 0,
          BP_ci: 0,
          ciSum,
          frequency
        };
      }
      const Nx_ci = ciTable.Nx(x);
      const Nxn_ci = ciTable.Nx(x + n);
      const Nxt_ci = ciTable.Nx(x + t);
      const Dx1_ci = ciTable.Dx(x + 1);
      const Dx2_ci = ciTable.Dx(x + 2);
      const Nx3_ci = ciTable.Nx(x + 3);
      const ciRates = this.engine.getCIRatesPer1000(gender);
      let A_ci = 0;
      for (let k = 0; k < n; k++) {
        const ageK = x + k;
        const qCi = (ciRates[ageK] ?? 0) / 1e3;
        A_ci += ciTable.Dx(ageK) / Dx_ci * qCi;
      }
      const ax_n = (Nx_ci - Nxn_ci) / Dx_ci;
      const ax_t = (Nx_ci - Nxt_ci) / Dx_ci;
      const numerator = A_ci + G7 * ax_n;
      const denominator = ax_t - (G2 + G3 + G4 * (Dx1_ci / Dx_ci) + G5 * (Dx2_ci / Dx_ci) + G6 * ((Nx3_ci - Nxn_ci) / Dx_ci));
      let BP_ci = denominator > 0 ? numerator / denominator : 0;
      BP_ci = roundHalfUp(BP_ci, 4);
      const freqFactor = this._freqFactor(frequency);
      const annualPremium = BP_ci * ciSum;
      const riderPremium = frequency === "single" ? roundHalfUp(annualPremium) : roundHalfUp(BP_ci * ciSum * freqFactor);
      return {
        riderName: "critical_illness",
        BP_ci,
        A_ci,
        ax_n,
        ax_t,
        riderSum: ciSum,
        annualPremium: Math.round(annualPremium * 100) / 100,
        riderPremium,
        frequency
      };
    }
    // ─── Расчёт всех выбранных допов ──────────────────────────────────────────
    /**
     * @param {Object} params
     * @param {number} params.x
     * @param {number} params.n        — срок договора
     * @param {number} params.t        — срок уплаты взносов
     * @param {string} params.gender
     * @param {string} params.frequency
     * @param {number} params.sumAssured
     * @param {number} params.BPMain   — брутто-ставка по основному покрытию (для waiver)
     * @param {Object} params.ridersSelection — { riderName: { enabled, sum } }
     */
    calculateAllRiders(params) {
      const {
        x,
        n,
        t,
        gender,
        frequency,
        sumAssured,
        BPMain = 0,
        ridersSelection = {},
        kMult = 1,
        lAdd = 0
      } = params;
      const results = {};
      let totalRiderPremium = 0;
      const saLinkedRiders = [
        "accidental_death",
        "traffic_death",
        "disability_any_lumpsum",
        "disability_accident_lumpsum"
      ];
      for (const riderName of saLinkedRiders) {
        const sel = ridersSelection[riderName] ?? {};
        if (sel.enabled) {
          const riderSum = sel.sum ?? sumAssured;
          const r = this.calculateSimpleRider(riderName, riderSum, n, frequency, kMult, lAdd);
          results[riderName] = r;
          totalRiderPremium += r.riderPremium;
        }
      }
      const fixedRiders = [
        "trauma",
        "trauma_extra",
        "temporary_disability",
        "hospitalization"
      ];
      for (const riderName of fixedRiders) {
        const sel = ridersSelection[riderName] ?? {};
        if (sel.enabled) {
          const riderSum = sel.sum ?? 0;
          if (riderSum > 0) {
            const r = this.calculateSimpleRider(riderName, riderSum, n, frequency, kMult, lAdd);
            results[riderName] = r;
            totalRiderPremium += r.riderPremium;
          }
        }
      }
      const ciSel = ridersSelection.critical_illness ?? {};
      if (ciSel.enabled) {
        const ciSum = ciSel.sum ?? 0;
        if (ciSum > 0) {
          const r = this.calculateCIRider(x, n, t, gender, ciSum, frequency, kMult, lAdd);
          results.critical_illness = r;
          totalRiderPremium += r.riderPremium;
        }
      }
      const pwSel = ridersSelection.premium_waiver ?? {};
      if (pwSel.enabled) {
        const r = this.calculateWaiverRider(x, n, t, gender, sumAssured, BPMain, frequency, kMult, lAdd);
        results.premium_waiver = r;
        totalRiderPremium += r.riderPremium;
      }
      return { riders: results, totalRiderPremium };
    }
  }
  const GROUP1 = ["accidental_death", "traffic_death"];
  const GROUP2 = ["premium_waiver", "disability_any_lumpsum", "disability_accident_lumpsum"];
  const GROUP3 = ["trauma", "trauma_extra", "temporary_disability", "hospitalization", "critical_illness"];
  const ALLOWED_RIDERS = [...GROUP1, ...GROUP2, ...GROUP3];
  const SA_LINKED_KEYS = [
    "accidental_death",
    "traffic_death",
    "disability_any_lumpsum",
    "disability_accident_lumpsum"
  ];
  const FIXED_SUM_KEYS = [
    "trauma",
    "trauma_extra",
    "temporary_disability",
    "hospitalization",
    "critical_illness"
  ];
  let _engine = null;
  let _calculator = null;
  let _ridersCalc = null;
  function getEngine() {
    if (!_engine) {
      _engine = new ActuarialEngine(PRODUCT_CONFIG);
      _calculator = new PolicyCalculator(_engine, PRODUCT_CONFIG);
      _ridersCalc = new RidersCalculator(_engine, PRODUCT_CONFIG);
    }
    return { engine: _engine, calculator: _calculator, ridersCalc: _ridersCalc };
  }
  function getProductConfig() {
    return PRODUCT_CONFIG;
  }
  function validate(inputs) {
    return withReferenceDate(inputs, () => validateInner(inputs));
  }
  function withReferenceDate(inputs, fn) {
    if (!inputs || !inputs.today) return fn();
    setReferenceDate(inputs.today);
    try {
      return fn();
    } finally {
      setReferenceDate(null);
    }
  }
  function validateInner(inputs) {
    const errors = [];
    const {
      dob,
      gender,
      term,
      frequency,
      mode,
      sumAssured,
      premium,
      enableAnnuity,
      annuityFrequency,
      annuityTerm,
      guaranteedPeriod,
      usdRate = null
    } = inputs;
    const { minTerm, maxTerm, maxExitAge, minAge } = PRODUCT_CONFIG;
    if (!dob) {
      errors.push({ code: "dobRequired" });
    } else {
      const age = PolicyCalculator.calculateAge(dob);
      if (age < 0) {
        errors.push({ code: "dobInvalid" });
      } else if (minAge && age < minAge) {
        errors.push({ code: "minAge", params: { age, min: minAge } });
      } else if (age + minTerm > maxExitAge) {
        errors.push({ code: "ageTooHigh", params: { age, maxAge: maxExitAge - minTerm, max: maxExitAge } });
      }
      const exitAge = age + (term || 0);
      if (term && exitAge > maxExitAge) {
        errors.push({ code: "exitAgeExceeds", params: { exitAge, max: maxExitAge } });
      }
    }
    if (!gender || !["male", "female"].includes(gender)) {
      errors.push({ code: "genderRequired" });
    }
    if (!term || term < minTerm || term > maxTerm) {
      errors.push({ code: "termRange", params: { min: minTerm, max: maxTerm } });
    }
    if (!frequency) {
      errors.push({ code: "frequencyRequired" });
    }
    if (mode === "sa_to_premium") {
      if (!sumAssured || sumAssured <= 0) {
        errors.push({ code: "sumAssuredRequired" });
      }
    } else if (!premium || premium <= 0) {
      errors.push({ code: "premiumRequired" });
    }
    if (mode === "premium_to_sa" && premium > 0) {
      const minUsd = PRODUCT_CONFIG.minPremiumUsd ?? 1e3;
      if (usdRate && usdRate > 0 && premium < minUsd * usdRate) {
        errors.push({ code: "minPremiumUsd", params: { minUsd } });
      }
    }
    if (enableAnnuity) {
      if (!annuityFrequency) errors.push({ code: "annuityFrequencyRequired" });
      if (!annuityTerm || annuityTerm <= 0) errors.push({ code: "annuityTermRequired" });
      if (guaranteedPeriod === void 0 || guaranteedPeriod === null || guaranteedPeriod < 0) {
        errors.push({ code: "guaranteedPeriodRequired" });
      }
      if ((annuityTerm || 0) > 0 && guaranteedPeriod > annuityTerm) {
        errors.push({ code: "guaranteedPeriodMax" });
      }
    }
    return errors;
  }
  function calculate(inputs) {
    return withReferenceDate(inputs, () => calculateInner(inputs));
  }
  function calculateInner(inputs) {
    var _a;
    const errors = validateInner(inputs);
    if (errors.length > 0) {
      return { ok: false, errors, result: null };
    }
    const { calculator, ridersCalc } = getEngine();
    const {
      dob,
      gender,
      term,
      frequency,
      mode = "sa_to_premium",
      sumAssured,
      premium,
      enableAnnuity = false,
      annuityFrequency = "annual",
      annuityTerm = 0,
      guaranteedPeriod = 0,
      riders: ridersSelection = {},
      kMult = 1,
      lAdd = 0
    } = inputs;
    const allowedRidersSelection = Object.fromEntries(
      Object.entries(ridersSelection).filter(([key]) => ALLOWED_RIDERS.includes(key))
    );
    const effectiveAnnuityTerm = enableAnnuity ? annuityTerm : 0;
    const effectiveGuaranteedPeriod = enableAnnuity ? guaranteedPeriod : 0;
    const x = PolicyCalculator.calculateAge(dob);
    const t = frequency === "single" ? 1 : term;
    const saLinkedKeys = SA_LINKED_KEYS.filter((k) => {
      var _a2;
      return (_a2 = allowedRidersSelection[k]) == null ? void 0 : _a2.enabled;
    });
    const fixedRiders = FIXED_SUM_KEYS.filter((k) => {
      var _a2;
      return (_a2 = allowedRidersSelection[k]) == null ? void 0 : _a2.enabled;
    }).map((k) => [k, allowedRidersSelection[k].sum ?? 0]).filter(([, s]) => s > 0);
    const hasWaiver = !!((_a = allowedRidersSelection.premium_waiver) == null ? void 0 : _a.enabled);
    let baseResult = calculator.fullCalculation({
      dob,
      gender,
      term,
      frequency,
      mode,
      sumAssured,
      premium,
      annuityFrequency,
      annuityTerm: effectiveAnnuityTerm,
      guaranteedPeriod: effectiveGuaranteedPeriod,
      saLinkedKeys,
      fixedRiders,
      hasWaiver,
      kMult,
      lAdd
    }, ridersCalc);
    let finalResult = baseResult;
    if (mode === "premium_to_sa" && (saLinkedKeys.length > 0 || fixedRiders.length > 0 || hasWaiver)) {
      finalResult = calculator.calculateSumAssuredWithRiders(
        dob,
        gender,
        term,
        frequency,
        premium,
        ridersCalc,
        saLinkedKeys,
        fixedRiders,
        hasWaiver,
        kMult,
        lAdd
      );
      const reserves = calculator.calculateReserves(
        dob,
        gender,
        term,
        frequency,
        finalResult.sumAssured,
        kMult,
        lAdd
      );
      const annuity = calculator.calculateAnnuity(
        x,
        term,
        finalResult.sumAssured,
        annuityFrequency,
        effectiveAnnuityTerm,
        effectiveGuaranteedPeriod,
        gender,
        frequency,
        term,
        kMult,
        lAdd
      );
      finalResult = {
        ...finalResult,
        reserves,
        annuity,
        annuityPayment: annuity.annuityPayment
      };
    }
    const finalRidersResult = ridersCalc.calculateAllRiders({
      x,
      n: term,
      t,
      gender,
      frequency,
      sumAssured: finalResult.sumAssured,
      BPMain: finalResult.BP_rate,
      ridersSelection: allowedRidersSelection,
      kMult,
      lAdd
    });
    const totalRiderPremium = ALLOWED_RIDERS.reduce((sum, key) => {
      const rider = finalRidersResult.riders[key];
      return sum + ((rider == null ? void 0 : rider.riderPremium) ?? 0);
    }, 0);
    const totalPremium = finalResult.grossPremium + totalRiderPremium;
    const maturityAmount = finalResult.sumAssured;
    const finalSA = finalResult.sumAssured;
    const postErrs = [];
    const hasRiderOverSA = Object.values(allowedRidersSelection).some(
      (r) => (r == null ? void 0 : r.enabled) && typeof r.sum === "number" && r.sum > finalSA
    );
    if (hasRiderOverSA) postErrs.push({ code: "riderSumExceedsSA" });
    const CHILD_MIN_AGE = 7, CHILD_MAX_AGE = 17, CHILD_MAX_SA = 5e6;
    if (x >= CHILD_MIN_AGE && x <= CHILD_MAX_AGE && finalSA > CHILD_MAX_SA) {
      postErrs.push({
        code: "childMaxSA",
        params: { age: x, min: CHILD_MIN_AGE, max: CHILD_MAX_AGE, sa: CHILD_MAX_SA }
      });
    }
    if (postErrs.length > 0) {
      return { ok: false, errors: postErrs, result: null };
    }
    return {
      ok: true,
      errors: [],
      result: {
        ...finalResult,
        riders: finalRidersResult.riders,
        totalRiderPremium,
        totalPremium,
        maturityAmount,
        annuityPayment: enableAnnuity ? finalResult.annuityPayment : 0,
        calcDate: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
      }
    };
  }
  function calculateJson(inputsJson) {
    let parsed;
    try {
      parsed = JSON.parse(inputsJson);
    } catch (e) {
      return JSON.stringify({ ok: false, errors: [{ code: "badInput", params: { message: String(e && e.message) } }], result: null });
    }
    try {
      return JSON.stringify(calculate(parsed));
    } catch (e) {
      return JSON.stringify({ ok: false, errors: [{ code: "internal", params: { message: String(e && e.message) } }], result: null });
    }
  }
  exports.ALLOWED_RIDERS = ALLOWED_RIDERS;
  exports.GROUP1 = GROUP1;
  exports.GROUP2 = GROUP2;
  exports.GROUP3 = GROUP3;
  exports.calculate = calculate;
  exports.calculateJson = calculateJson;
  exports.getProductConfig = getProductConfig;
  exports.validate = validate;
  Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
  return exports;
}({});
