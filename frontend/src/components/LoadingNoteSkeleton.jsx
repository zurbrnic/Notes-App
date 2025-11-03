import React from "react"
import { Flex, Stack, HStack } from "@chakra-ui/react"
import {
    Skeleton,
    SkeletonCircle,
    SkeletonText,
} from "@/components/ui/skeleton"


function LoadingNoteSkeleton() {
    return (
        <Flex
            justify="flex-start" // Align items to the start of the row
            gap={4}
            px={4}
            py={5}
            border={10}
            borderColor="black"
            borderRadius="sm"
            boxShadow="md"
        >
            <Stack gap="6" width={320} maxW={320}>
                <HStack width="full">
                    <SkeletonText noOfLines={3} />
                    <SkeletonCircle size="10" />
                </HStack>
                <Skeleton height="200px" />
            </Stack>
        </Flex>
    )
}

export default LoadingNoteSkeleton