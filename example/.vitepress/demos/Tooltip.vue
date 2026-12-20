<template>
    <TooltipProvider :delay-duration="150">
        <TooltipRoot>
            <TooltipTrigger as-child>
                <Button>Release status</Button>
            </TooltipTrigger>
            <TooltipPortal>
                <TooltipContent side="top">
                    Available in the preview channel
                    <TooltipArrow />
                </TooltipContent>
            </TooltipPortal>
        </TooltipRoot>
    </TooltipProvider>
</template>

<script lang="ts" setup>
import {
    Button,
    TooltipProvider,
    TooltipRoot,
    TooltipTrigger,
    TooltipContent,
    TooltipPortal,
    TooltipArrow,
} from '@rat.md/fur';
</script>
