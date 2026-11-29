SHELL := /bin/bash

ERGOGEN ?= npx --no-install ergogen
CONFIG ?= ergogen
OUT ?= output

.PHONY: help deps submodules generate clean rebuild show version

help:
	@printf "Available targets:\n"
	@printf "  make deps        Check tools and install pinned Ergogen\n"
	@printf "  make submodules  Init/update git submodules\n"
	@printf "  make generate    Generate outlines/pcbs/cases\n"
	@printf "  make clean       Remove generated output\n"
	@printf "  make rebuild     Clean and generate again\n"
	@printf "  make show        List generated files\n"
	@printf "  make version     Print Ergogen version\n"

deps:
	@command -v node >/dev/null || (echo "node is required" && exit 1)
	@command -v npx >/dev/null || (echo "npx is required" && exit 1)
	@test -d node_modules/ergogen || npm ci

submodules:
	@git submodule update --init --recursive

generate: deps
	@$(ERGOGEN) $(CONFIG) -o $(OUT)

clean:
	@rm -rf "$(OUT)"
	@mkdir -p "$(OUT)"

rebuild: clean generate

show:
	@ls -la "$(OUT)"

version:
	@$(ERGOGEN) --version
