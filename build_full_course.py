# -*- coding: utf-8 -*-
"""
Full generator for all 13 chapters of Course Data.
Reads raw extracted lecture outlines and builds src/data/courseData.ts
"""
import os, json

OUTPUT_PATH = "/Users/soncris/.gemini/antigravity/scratch/Practice_SQL2026/src/data/courseData.ts"
os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
print("Generator ready")
